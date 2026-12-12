// Browser sees the event, unchanged HP and a single instanced batch for sparks.
import { chromium } from "playwright-core";
import WebSocket from "ws";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const url = process.argv[2] || "https://verdefsoft.me/tank-war-beta/";
const base =
  process.env.WS_URL ||
  "wss://iron-dusk-rooms-v2.nguyenhuunghia10t1.workers.dev/v2/";
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--ignore-gpu-blocklist"],
});
let guest;
try {
  mkdirSync("checks", { recursive: true });
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  p.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.error(m.text().slice(0, 400));
  });
  p.on("response", (r) => {
    if (!r.ok()) console.log(r.status(), r.url());
  });
  await p.addInitScript(() => {
    window.labels = [];
    const canvas = CanvasRenderingContext2D.prototype,
      text = canvas.fillText;
    canvas.fillText = function (label, ...rest) {
      if (
        ["GIÁP ĐÃ CHẶN", "ĐÃ ĐẨY LỆCH ĐẠN"].includes(label) &&
        window.labels.at(-1) !== label
      )
        window.labels.push(label);
      return text.call(this, label, ...rest);
    };
    const gl = WebGL2RenderingContext.prototype,
      draw = gl.drawElementsInstanced;
    window.batches = 0;
    gl.drawElementsInstanced = function (...args) {
      if (args[1] === 36 && args[4] === 11) window.batches++;
      return draw.apply(this, args);
    };
  });
  const click = (k) => p.click('[data-do="' + k + '"]');
  await p.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await click("online");
  await p.fill("#name", "Test A");
  await click("create");
  const room = await p.innerText(".room .code");
  await p.selectOption("#roomModel", "11");
  guest = new WebSocket(base + room, { origin: "https://verdefsoft.me" });
  let world;
  const send = (data) => guest.send(JSON.stringify(data));
  guest.on("message", (raw) => {
    const msg = JSON.parse(raw);
    if (msg.type === "world") world = msg.w;
    if (msg.type === "welcome") {
      send({ type: "pick", model: 6 });
      send({ type: "ready" });
    }
  });
  await new Promise((r, j) => {
    guest.once("open", r);
    guest.once("error", j);
  });
  send({ type: "join", roster: 24, name: "Test B" });
  await p.waitForFunction(
    () =>
      document.querySelectorAll(".member").length === 2 &&
      document.querySelector("#roomModel")?.value === "11" &&
      [...document.querySelectorAll(".member .ok")].some(
        (el) => el.textContent === "✓",
      ),
  );
  await click("ready");
  await p.waitForFunction(() =>
    [...document.querySelectorAll(".member .ok")].every(
      (e) => e.textContent === "✓",
    ),
  );
  await click("launch");
  await p.waitForSelector("body.play", { state: "attached" });
  await p.waitForTimeout(1100);
  for (const [i, yaw] of [Math.PI, Math.PI - Math.atan2(1.28, 428)].entries()) {
    const count = await p.evaluate(() => window.batches);
    send({ type: "input", yaw, fire: true });
    await p.waitForFunction((n) => window.labels.length > n, i, {
      timeout: 9000,
    });
    await p.screenshot({ path: "checks/impact" + i + ".jpg", quality: 92 });
    const result = await p.evaluate(() => [
      window.labels.at(-1),
      window.batches,
    ]);
    assert.equal(result[0], i ? "ĐÃ ĐẨY LỆCH ĐẠN" : "GIÁP ĐÃ CHẶN");
    assert.ok(result[1] > count, "missing impact batch");
    assert.equal(world.units[0].hp, 195);
    console.log(
      "PASS",
      result[0],
      "HP",
      world.units[0].hp,
      "spark frames",
      result[1] - count,
    );
  }
  assert.deepEqual(errors, []);
} finally {
  if (guest?.readyState === 1) {
    guest.send(JSON.stringify({ type: "leave" }));
    guest.close();
  }
  await browser.close();
}
