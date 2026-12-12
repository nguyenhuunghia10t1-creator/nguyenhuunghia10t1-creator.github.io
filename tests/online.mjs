import WebSocket from "ws";
import assert from "node:assert/strict";
const base =
  process.env.WS_URL ||
  "wss://iron-dusk-rooms-v2.nguyenhuunghia10t1.workers.dev/v2/";
const all = [];
async function connect(room = "new", token) {
  const c = {
    ws: new WebSocket(base + room, { origin: "https://verdefsoft.me" }),
    send(p) {
      this.ws.send(JSON.stringify(p));
    },
    queue: [],
    async get(type, fn = () => true) {
      for (let i = 0; i < 200; i++) {
        const j = this.queue.findIndex((p) => p.type === type && fn(p));
        if (j >= 0) return this.queue.splice(j, 1)[0];
        await new Promise((r) => setTimeout(r, 60));
      }
      throw Error(
        "timeout " +
          type +
          JSON.stringify(this.queue.map((p) => p.type).slice(-8)),
      );
    },
  };
  c.ws.on("error", (e) => console.log(e.message));
  c.ws.on("message", (v) => c.queue.push(JSON.parse(v)));
  await new Promise((resolve, reject) => {
    c.ws.once("open", resolve);
    c.ws.once("error", reject);
  });
  c.send({ type: "join", name: "Test " + all.length, token, roster: 24 });
  all.push(c);
  return c;
}
try {
  for (const mode of ["rounds", "teams"]) {
    const a = await connect(),
      first = await a.get("welcome"),
      room = first.room;
    console.log("created", mode);
    const b = await connect(room),
      second = await b.get("welcome");
    b.send({ type: "mode", mode: "rounds" });
    b.send({ type: "kick", id: first.id });
    b.send({ type: "pick", model: 11 });
    const s = await a.get("lobby", (p) => p.users[1]?.model === 11);
    assert.equal(s.mode, "teams");
    assert.equal(s.host, first.id);
    a.send({ type: "mode", mode });
    await b.get("lobby", (p) => p.mode === mode && p.users[1]?.model === 11);
    const group = [a, b];
    while (group.length < 8) {
      const c = await connect(room);
      await c.get("welcome");
      group.push(c);
    }
    const extra = await connect(room);
    assert.equal((await extra.get("error")).message, "full");
    a.send({ type: "start" });
    assert.equal((await a.get("error")).message, "ready");
    for (const c of group) c.send({ type: "ready" });
    await a.get(
      "lobby",
      (p) => p.users.length === 8 && p.users.every((u) => u.ready),
    );
    a.send({ type: "start" });
    const w = await Promise.all(group.map((c) => c.get("world")));
    assert.ok(w.every((o) => o.w.mode === mode && o.w.units.length === 8));
    a.send({ type: "input", gas: 1, turn: 0, yaw: 0, fire: true, smoke: true });
    a.send({
      type: "input",
      gas: 1,
      turn: 0,
      yaw: 0,
      fire: false,
      smoke: false,
    });
    await b.get(
      "world",
      (p) =>
        p.w.clouds.length === 1 &&
        p.w.units[0].v > 0 &&
        p.w.units[0].reload > 0,
    );
    b.ws.close();
    await a.get("lobby", (p) => p.users[1]?.offline);
    const recon = await connect(room, second.token);
    assert.equal((await recon.get("welcome")).id, second.id);
    await recon.get("world");
    a.ws.close();
    await recon.get("lobby", (p) => p.host === second.id);
    console.log(
      "PASS 8 clients, room bounds, input, reconnect, host transfer",
      mode,
    );
    for (const c of all)
      if (c.ws.readyState === 1) {
        c.send({ type: "leave" });
        c.ws.close();
      }
  }
  const a = await connect();
  const first = await a.get("welcome");
  const b = await connect(first.room);
  await b.get("welcome");
  for (let model = 12; model < 24; model++) {
    a.send({ type: "pick", model });
    await a.get("lobby", (m) => m.users[0].model === model);
  }
  console.log("PASS room selection for all 12 additions");
  a.send({ type: "pick", model: 6 });
  b.send({ type: "pick", model: 11 });
  await a.get(
    "lobby",
    (m) => m.users[0].model === 6 && m.users[1]?.model === 11,
  );
  for (const c of [a, b]) c.send({ type: "ready" });
  await a.get("lobby", (m) => m.users.every((u) => u.ready));
  a.send({ type: "start" });
  const initial = (await a.get("world")).w;
  for (const [kind, yaw] of [
    ["block", 0],
    ["bounce", Math.atan2(1.28, 428)],
  ]) {
    a.send({ type: "input", fire: true, yaw });
    const [left, right] = await Promise.all(
      [a, b].map((c) =>
        c.get("world", (m) => m.events.some((e) => e.kind === kind)),
      ),
    );
    assert.deepEqual(left, right);
    const hit = left.events.find((e) => e.kind === kind);
    assert.ok(Number.isInteger(hit.armor) && hit.crown === true);
    assert.equal(hit.amount, 0);
    assert.equal(left.w.units[1].hp, initial.units[1].hp);
    assert.equal(left.w.units[0].damage, 0);
    if (kind === "bounce") assert.ok(Number.isFinite(hit.deflect));
    console.log("PASS", kind, "both clients agree, HP", left.w.units[1].hp);
  }
  const scores = [];
  for (let i = 0; i < 2; i++) {
    if (i) {
      b.send({ type: "input", turn: 1, yaw: Math.PI });
      await new Promise((r) => setTimeout(r, 365));
      b.send({ type: "input", turn: 0, yaw: Math.PI });
    }
    a.send({ type: "input", yaw: 0, fire: true, pitch: -0.0015 });
    const [left, right] = await Promise.all(
      [a, b].map((c) =>
        c.get("world", (m) => m.events.some((e) => e.crown === false)),
      ),
    );
    assert.deepEqual(left, right);
    const impact = left.events.find((e) => e.crown === false);
    assert.equal(impact.amount, 0);
    scores.push(impact.armor);
  }
  assert.ok(scores[1] > scores[0]);
  console.log("PASS effective armor, straight and turned", scores);
  for (const c of [a, b]) c.send({ type: "leave" });
} finally {
  for (const c of all) c.ws.close();
}
