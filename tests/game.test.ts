import { createHash } from "node:crypto";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Game, solo, idle, obscured } from "../src/game";
import { map, fleet } from "../src/catalog";
import { readFileSync } from "node:fs";
const pair = () =>
  solo(0, 0, 0)
    .slice(0, 2)
    .map((s) => ({ ...s, bot: false }));
test("24 unique GLBs with separate animated parts", () => {
  assert.equal(fleet.length, 24);
  assert.equal(new Set(fleet.map((m) => m.name)).size, 24);
  const seen = new Set<string>();
  for (const t of fleet) {
    const bytes = readFileSync("public/fleet/" + t.id + ".glb");
    assert.equal(bytes.readUInt32LE(8), bytes.length);
    seen.add(createHash("sha256").update(bytes).digest("hex"));
    const glb = JSON.parse(
      bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString(),
    );
    let full = 0,
      distant = 0;
    for (const acc of glb.accessors) {
      for (const n of [...(acc.min ?? []), ...(acc.max ?? [])])
        assert.ok(Number.isFinite(n));
    }
    for (const node of glb.nodes) {
      const elements =
        glb.accessors[glb.meshes[node.mesh].primitives[0].indices].count;
      assert.equal(node.extras.near % 3, 0);
      assert.ok(node.extras.near > 0 && node.extras.near <= elements);
      full += elements;
      distant += node.extras.near;
    }
    assert.ok(
      distant <= full * 0.7,
      "distant geometry should save at least 30%",
    );
    assert.deepEqual(
      glb.nodes.map((n: { name: string }) => n.name),
      ["Chassis", "Crown", "Recoil"],
    );
  }
  assert.equal(seen.size, 24);
});
test("all 5 stages, all vehicles and squad limits", () => {
  for (const m of fleet)
    for (let stage = 0; stage < 5; stage++)
      for (const n of [0, 5]) {
        const g = new Game(solo(m.id, stage, n), "solo", stage);
        assert.equal(g.w.units.length, stage + n + 3);
        g.w.units.filter((u) => u.team).forEach((u) => (u.hp = 0));
        g.step();
        assert.equal(g.w.winner, 0);
      }
});
test("one shot, no friendly fire, track and burn timers, lethal special event", () => {
  const g = new Game(pair(), "teams"),
    [a, b] = g.w.units;
  a.x = b.x = 0;
  a.z = 10;
  b.z = -10;
  g.inputs.set(a.id, { ...idle(), fire: true });
  g.step();
  g.step();
  assert.equal(g.w.units[1].hp, fleet[b.model].hp - 32);
  g.inputs.clear();
  g.hurt(a, a, 19);
  assert.equal(a.hp, 125);
  g.hurt(b, a, 2, "track");
  g.hurt(b, a, 2, "fire");
  assert.equal(b.track, 5);
  assert.equal(b.burn, 4);
  const hp = b.hp;
  for (let i = 0; i < 101; i++) g.step();
  assert.equal(b.track, 0);
  assert.ok(b.hp < hp);
  g.hurt(b, a, 500, "rack");
  assert.equal(b.rack, true);
  assert.equal(g.w.score[0], 1);
  for (let i = 0; i < 161; i++) g.step();
  assert.equal(b.hp, fleet[b.model].hp);
  assert.ok(b.shield > 0);
});
test("smoke, destructible props and reset", () => {
  const g = new Game(pair(), "teams"),
    [a, b] = g.w.units;
  g.inputs.set(a.id, { ...idle(), smoke: true });
  g.step();
  assert.ok(obscured(g.w, a, b));
  g.inputs.clear();
  for (const kind of ["house", "barn", "oak", "fence", "wall"] as const) {
    const p = map.find((o) => o.type === kind)!;
    g.break(p, 3);
    g.break(p, 3);
    assert.ok(g.w.broken.includes(p.id));
  }
  g.reset();
  assert.equal(g.w.broken.length, 0);
  assert.equal(g.w.clouds.length, 0);
});
test("team victory, overtime and timed draw", () => {
  const g = new Game(pair(), "teams");
  g.w.time = 0.01;
  g.step();
  assert.equal(g.w.time, 60);
  g.w.time = 0.01;
  g.step();
  assert.equal(g.w.winner, 2);
  const h = new Game(pair(), "teams");
  h.w.score = [14, 13];
  h.hurt(h.w.units[1], h.w.units[0], 300);
  h.step();
  assert.equal(h.w.winner, 0);
});
test("elimination first to three, timeout and ties", () => {
  const g = new Game(pair(), "rounds");
  g.w.time = 0.01;
  g.step();
  assert.ok(g.w.wait);
  assert.equal(g.w.winner, 2);
  for (let i = 0; i < 3; i++) {
    while (g.w.wait) g.step();
    g.w.units[1].hp = 0;
    g.step();
  }
  assert.equal(g.w.winner, 0);
  assert.equal(g.w.score[0], 3);
  assert.equal(g.w.wait, 0);
});
test("bots can finish without human inputs", () => {
  const g = new Game(solo(0, 0, 0), "solo");
  for (let i = 0; i < 2000 && g.w.winner < 0; i++) {
    g.step();
    g.drain();
  }
  assert.equal(g.w.winner, 1);
});
