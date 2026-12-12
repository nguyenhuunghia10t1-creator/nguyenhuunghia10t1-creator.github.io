import { test } from "node:test";
import assert from "node:assert/strict";
import { Game, solo } from "../src/game";
import { contact, effectiveArmor, profiles, resolveArmor } from "../src/armor";
import { map, fleet } from "../src/catalog";

function scene(model = 6, enemy = 11, x = 0, y = 2.05, he = false) {
  const g = new Game(
    solo(0, 0, 0)
      .slice(0, 2)
      .map((seat, i) => ({ ...seat, bot: false, model: i ? enemy : model })),
    "teams",
  );
  const [a, b] = g.w.units;
  a.x = b.x = 0;
  a.z = 10;
  b.z = 0;
  const shot = { x, z: 6, y, dx: 0, dz: -1, dy: 0, who: a.id, he };
  g.w.shots.push(shot);
  return { g, a, b, shot };
}
test("armor blocks both AP and HE without side effects or damage", () => {
  for (const he of [true, false]) {
    const { g, a, b } = scene(6, 11, 0, 2.05, he);
    b.hp = 1;
    g.step();
    assert.equal(b.hp, 1);
    assert.equal(b.track + b.burn + a.damage + b.d + a.k, 0);
    assert.equal(g.w.shots.length, 0);
    const [e] = g.drain();
    assert.equal(e.kind, "block");
    assert.equal(e.amount, 0);
    assert.equal(e.target, b.id);
    assert.equal(e.who, a.id);
  }
});
test("a glancing touch emits a reflected tracer only once even on a lethal shot", () => {
  const { g, a, b } = scene(1, 11, 1.29);
  b.hp = 1;
  g.step();
  const [e] = g.drain();
  assert.equal(e.kind, "bounce");
  assert.ok(Number.isFinite(e.deflect) && Math.sin(e.deflect!) > 0);
  assert.equal(e.amount, 0);
  assert.equal(a.damage, 0);
  assert.equal(b.hp, 1);
  assert.equal(b.track + b.burn, 0);
  assert.equal(g.w.shots.length, 0);
  g.step();
  assert.equal(g.events.length, 0);
});
test("collision follows the rotating turret separately, and misses above the model", () => {
  const { b, shot } = scene();
  const c = contact(shot, b, 10)!;
  assert.equal(c.turret, true);
  assert.ok(c.incidence > 0.99);
  b.yaw += Math.PI / 2;
  const rotated = contact(shot, b, 10)!;
  assert.ok(rotated.at > c.at);
  shot.y = 1;
  assert.equal(contact(shot, b, 10)!.turret, false);
  shot.y = 3.6;
  assert.equal(contact(shot, b, 10), undefined);
});
test("closer wall takes priority, friendlies and spawn shield never award hits", () => {
  const p = map.find((p) => p.type === "wall" && p.z === 82)!;
  const { g, shot, b } = scene();
  shot.x = b.x = p.x;
  shot.z = p.z + 4;
  b.z = p.z - 3;
  g.step();
  assert.equal(g.events[0].kind, "dust");
  assert.equal(g.w.shots.length, 0);
  for (const friend of [true, false]) {
    const { g, a, b } = scene(1, 6);
    if (friend) b.team = a.team;
    else b.shield = 2;
    g.step();
    assert.equal(a.damage, 0);
    assert.equal(g.events.length, 0);
  }
});
test("each vehicle can score and resist damage, both extremes of the roll tested", () => {
  assert.equal(profiles.length, fleet.length);
  for (const { id } of fleet) {
    const { b, shot } = scene(id, id);
    const c = contact(shot, b, 10)!;
    assert.equal(resolveArmor(c, id, false, 1), "pierce");
    assert.equal(
      resolveArmor({ ...c, incidence: 0.3 }, id, false, 1),
      "bounce",
    );
    assert.notEqual(resolveArmor(c, id, true, 0), "pierce");
  }
});
test("rotating a hull changes effective points independently of crown yaw", () => {
  const { b, shot } = scene(0, 0, 0, 1.43);
  const head = contact(shot, b, 10)!;
  assert.equal(head.turret, false);
  const front = effectiveArmor(head);
  assert.ok(front > profiles[0].guard);
  shot.y = 2.05;
  const turret = contact(shot, b, 10)!;
  b.a += 0.43;
  const fixedCrown = contact(shot, b, 10)!;
  assert.ok(fixedCrown.turret && turret.turret);
  assert.ok(Math.abs(effectiveArmor(fixedCrown) - effectiveArmor(turret)) <= 2);
  shot.y = 1.43;
  const turned = contact(shot, b, 10)!;
  assert.ok(effectiveArmor(turned) > front);
  assert.equal(resolveArmor(head, 0, false, 0.5), "pierce");
  assert.notEqual(resolveArmor(turned, 0, false, 0.5), "pierce");
  b.a -= 0.86;
  assert.equal(effectiveArmor(contact(shot, b, 10)!), effectiveArmor(turned));
});
test("incline responds to vertical motion and reports points with impact events", () => {
  const { b, g, shot } = scene(6, 13, 0, 1.22);
  const c = contact(shot, b, 10)!;
  assert.ok(c.ny > 0);
  const up = contact({ ...shot, y: 1.22 - 0.08 * c.at, dy: 0.08 }, b, 10)!;
  const down = contact({ ...shot, y: 1.22 + 0.08 * c.at, dy: -0.08 }, b, 10)!;
  assert.ok(effectiveArmor(up) > effectiveArmor(down));
  g.step();
  const e = g.drain()[0];
  assert.equal(e.armor, effectiveArmor(c));
  assert.equal(e.crown, false);
  assert.equal(e.amount, 0);
});
test("all models have a finite score at both heights on crossing shots", () => {
  for (const m of fleet) {
    const { b, shot } = scene(m.id, m.id);
    const p = profiles[m.id];
    for (let j = 0; j < 36; j++) {
      b.a = (j * Math.PI) / 18;
      b.yaw = -b.a;
      for (const y of [1.37, p.deck + 0.31]) {
        const hit = contact({ ...shot, y }, b, 10)!;
        assert.ok(hit && Number.isFinite(effectiveArmor(hit)), m.name);
        assert.ok(hit.at >= 0 && hit.at < 10);
      }
    }
  }
});
