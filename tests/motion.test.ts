import { test } from "node:test";
import assert from "node:assert/strict";
import { Game, idle, solo } from "../src/game";
import { Motion } from "../src/motion";
import { delta } from "../src/catalog";

function fixture() {
  const seats = solo(0, 0, 0);
  return new Game(seats.slice(0, 2), "teams").w;
}
test("10Hz jittered snapshots drive a smooth 60Hz camera without changing server state", () => {
  const motion = new Motion(),
    cmd = { ...idle(), gas: 1 };
  let packet = 0,
    last = 0,
    moving = 0,
    peak = 0,
    auth = fixture();
  const delay = [0, 8, 27, 2, 6, 0, 17, 10, 0, 22];
  for (let frame = 0; frame < 300; frame++) {
    const now = (frame * 1000) / 60;
    if (now >= packet * 100 + delay[packet % delay.length]) {
      auth = fixture();
      auth.time -= packet * 0.1;
      auth.units[0].z = 214 - 1.7 * packet;
      auth.units[0].v = 17;
      motion.push(auth, now);
      packet++;
    }
    const before = auth.units[0].z;
    const pos = motion.sample(now, 1 / 60, "me", cmd).units[0].z;
    assert.equal(auth.units[0].z, before);
    if (frame > 10) {
      if (last - pos > 0.001) moving++;
      peak = Math.max(peak, Math.abs(last - pos));
    }
    last = pos;
  }
  assert.ok(moving > 280);
  assert.ok(peak < 0.44);
});
test("interpolate the short turn, stop extrapolating on lost connection, snap on new round", () => {
  const motion = new Motion(),
    w = fixture();
  w.units[1].a = Math.PI - 0.08;
  motion.push(w, 0);
  const next = structuredClone(w);
  next.time -= 0.1;
  next.units[1].a = -Math.PI + 0.08;
  motion.push(next, 100);
  const cmd = { ...idle(), gas: 1 };
  let frame = motion.sample(140, 0.016, "me", cmd);
  assert.ok(Math.abs(delta(frame.units[1].a - Math.PI)) < 0.001);
  for (let i = 0; i < 100; i++)
    frame = motion.sample(200 + 16 * i, 0.016, "me", cmd);
  assert.ok(Math.abs(frame.units[0].z - w.units[0].z) < 0.3);
  const reset = fixture();
  reset.round++;
  reset.units[0].z = -80;
  motion.push(reset, 1900);
  assert.equal(motion.sample(1900, 0.016, "me", idle()).units[0].z, -80);
  motion.reset();
  assert.equal(motion.ready, false);
});
test("predicted car stops at a wall and cannot move during a tracked state", () => {
  const motion = new Motion(),
    w = fixture();
  const car = w.units[0];
  car.x = 9;
  car.z = 84.4;
  car.v = 17;
  motion.push(w, 0);
  const cmd = { ...idle(), gas: 1 };
  const z = motion.sample(110, 0.016, "me", cmd).units[0].z;
  assert.ok(z >= 82 + 0.5 + 1.85 && z <= car.z);
  const blocked = structuredClone(w);
  blocked.time -= 0.1;
  blocked.units[0].track = 4;
  blocked.units[0].v = 0;
  motion.push(blocked, 120);
  assert.equal(motion.sample(150, 0.016, "me", cmd).units[0].z, car.z);
});
