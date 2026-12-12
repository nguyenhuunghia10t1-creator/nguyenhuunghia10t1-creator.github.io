import WebSocket from "ws";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";
const base = "wss://iron-dusk-rooms-v2.nguyenhuunghia10t1.workers.dev/v2/";
const clients = [];
async function until(check, timeout = 12000) {
  const start = Date.now();
  while (!check()) {
    if (Date.now() - start > timeout) throw new Error("Timeout: " + check);
    await delay(80);
  }
}
async function join(code = "new") {
  const c = {
    ws: new WebSocket(base + code, { origin: "https://verdefsoft.me" }),
    send(data) {
      this.ws.send(JSON.stringify(data));
    },
  };
  c.ws.on("open", () =>
    c.send({ type: "join", roster: 24, name: "QA " + clients.length }),
  );
  c.ws.on("message", (m) => {
    const p = JSON.parse(m);
    c[p.type] = p;
    if (p.type === "error") console.error(p);
  });
  clients.push(c);
  await until(() => c.welcome && c.lobby);
  return c;
}
try {
  const a = await join();
  a.send({ type: "mode", mode: "rounds" });
  for (let i = 0; i < 7; i++) await join(a.welcome.room);
  await until(() => a.lobby.users.length === 8);
  for (const c of clients) {
    c.send({ type: "pick", model: 10 });
    c.send({ type: "ready" });
  }
  await until(() => a.lobby.users.every((u) => u.ready));
  a.send({ type: "start" });
  await until(() => clients.every((c) => c.world));
  let round = 0;
  for (let i = 0; i < 1800 && !a.result; i++) {
    const w = a.world.w;
    if (w.round !== round) {
      round = w.round;
      console.log("round", round, w.score);
    }
    for (const c of clients) {
      const unit = w.units.find((u) => u.id === c.welcome.id);
      if (unit.team || !unit.hp) continue;
      if (Math.abs(unit.x) > 1) continue;
      const next = w.units
        .filter((t) => t.team && t.hp)
        .sort((t, u) => Math.abs(t.x) - Math.abs(u.x))[0];
      if (!next) continue;
      c.send({
        type: "input",
        yaw: Math.atan2(next.x, unit.z - next.z),
        gas: unit.z > -195 ? 1 : 0,
        fire: unit.z < -186 || next.x === 0,
        he: false,
      });
    }
    await delay(130);
  }
  console.log(
    a.world.w.score,
    a.world.w.units.map((u) => [Math.round(u.x), Math.round(u.z), u.hp]),
  );
  await until(() => clients.every((c) => c.result));
  assert.ok(
    clients.every((c) => JSON.stringify(c.result) === JSON.stringify(a.result)),
  );
  console.log("All clients agree on final scores and units");
  a.send({ type: "again" });
  await until(() =>
    clients.every(
      (c) => c.lobby.state === "lobby" && c.lobby.users.every((u) => !u.ready),
    ),
  );
  console.log("Rematch ready");
} finally {
  for (const c of clients) {
    if (c.ws.readyState === 1) c.send({ type: "leave" });
    c.ws.close();
  }
}
