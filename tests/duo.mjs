// One measured Chrome player + an independent WebSocket player; the Worker owns six bots.
import { chromium } from "playwright-core";
import WebSocket from "ws";
import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";
const url = process.argv[2] || "https://verdefsoft.me/tank-war/";
const endpoint =
  process.env.WS_URL ||
  "wss://iron-dusk-rooms-v2.nguyenhuunghia10t1.workers.dev/v2/";
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--ignore-gpu-blocklist"],
});
let guest, interval;
const gaps = [],
  packets = [];
try {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    // Sample world-camera displacement independently of the FPS counter.
    const proto = WebGL2RenderingContext.prototype,
      loc = proto.getUniformLocation,
      set = proto.uniformMatrix4fv;
    const views = new WeakSet();
    proto.getUniformLocation = function (program, name) {
      const r = loc.call(this, program, name);
      if (r && name === "viewMatrix") views.add(r);
      return r;
    };
    proto.uniformMatrix4fv = function (u, transpose, m, ...args) {
      if (views.has(u) && m[10] > 0.92)
        window.cameraZ = -(m[8] * m[12] + m[9] * m[13] + m[10] * m[14]);
      return set.call(this, u, transpose, m, ...args);
    };
  });
  await p.goto(url, { waitUntil: "networkidle", timeout: 50000 });
  const click = (k) => p.click('[data-do="' + k + '"]');
  await click("online");
  await p.fill("#name", "Driver");
  await click("create");
  const room = await p.innerText(".room .code");
  await p.selectOption("#roomModel", "13");
  await p.waitForFunction(
    () =>
      document.querySelector(".member span:nth-child(2)")?.textContent ===
      "IS-3",
  );
  let prev = 0,
    latest;
  guest = new WebSocket(endpoint + room, { origin: "https://verdefsoft.me" });
  const send = (msg) => guest.send(JSON.stringify(msg));
  guest.on("message", (raw) => {
    const msg = JSON.parse(raw);
    if (msg.type === "world") {
      const now = performance.now();
      if (prev) gaps.push(now - prev);
      prev = now;
      packets.push(raw.length);
      latest = msg.w;
    }
  });
  await new Promise((r, j) => {
    guest.once("open", r);
    guest.once("error", j);
  });
  send({ type: "join", roster: 24, name: "Driver B" });
  await p.waitForFunction(
    () => document.querySelectorAll(".member").length === 2,
  );
  for (let i = 0; i < 6; i++) {
    await click("bot:" + (i % 2));
    await p.waitForFunction(
      (n) => document.querySelectorAll(".member").length === n,
      i + 3,
    );
  }
  send({ type: "pick", model: 23 });
  await p.waitForFunction(() =>
    [...document.querySelectorAll(".member span:nth-child(2)")].some(
      (el) => el.textContent === "E 65 Zwilling",
    ),
  );
  send({ type: "ready" });
  await p.waitForLoadState("networkidle");
  await click("ready");
  await p.waitForFunction(
    () =>
      [...document.querySelectorAll(".member .ok")].filter(
        (e) => e.textContent === "✓",
      ).length === 8,
  );
  await click("launch");
  await p.waitForSelector("body.play", { state: "attached" });
  interval = setInterval(() => {
    if (guest.readyState === 1) send({ type: "input", gas: 0, yaw: Math.PI });
  }, 64);
  await wait(1800);
  await p.keyboard.down("w");
  await wait(2100);
  const sample = async (phase) => {
    const result = await p.evaluate(async () => {
      const g = document.querySelector("#world").getContext("webgl2");
      let t = await new Promise(requestAnimationFrame),
        start = t,
        last = window.cameraZ,
        steps = 0,
        stalls = 0;
      const times = [],
        moves = [];
      while (t - start < 5300) {
        const now = await new Promise(requestAnimationFrame);
        times.push(now - t);
        const dz = Math.abs(window.cameraZ - last);
        if (dz > 0.001) steps++;
        if (now - t > 50) stalls++;
        moves.push(dz);
        last = window.cameraZ;
        t = now;
      }
      const pct = (list) =>
        list.sort((a, b) => a - b)[Math.floor(list.length * 0.95)];
      return {
        resolution: [g.drawingBufferWidth, g.drawingBufferHeight],
        fps: (times.length * 1000) / (t - start),
        p95: pct(times),
        stalls,
        changed: steps,
        frames: times.length,
        p95Move: pct(moves),
        z: window.cameraZ,
      };
    });
    console.log(phase, JSON.stringify(result));
    assert.ok(Number.isFinite(result.z));
    if (phase === "drive")
      assert.ok(
        result.changed / result.frames > 0.8,
        "camera stalls while driving",
      );
    console.log(
      "driver at",
      latest?.units[0]?.z,
      "clouds",
      latest?.clouds.length,
    );
  };
  await sample("drive");
  await p.keyboard.press("e");
  await sample("smoke");
  await p.keyboard.up("w");
  console.log(
    "snapshots",
    packets.length,
    "avg bytes",
    Math.round(packets.reduce((a, b) => a + b, 0) / packets.length),
    "p95 gap",
    gaps.sort((a, b) => a - b)[Math.floor(gaps.length * 0.95)],
    "max gap",
    gaps.at(-1),
    "bots",
    latest?.units.filter((t) => t.bot).length,
  );
  assert.equal(latest.units.filter((t) => t.bot).length, 6);
  assert.deepEqual(
    latest.units.filter((t) => !t.bot).map((t) => t.model),
    [13, 23],
  );
  assert.deepEqual(errors, []);
} finally {
  clearInterval(interval);
  if (guest?.readyState === 1) {
    guest.send(JSON.stringify({ type: "leave" }));
    guest.close();
  }
  await browser.close();
}
