import { clamp, delta, fleet, map } from "./catalog";
import { STEP, type Input, type Unit, type World } from "./game";

const MAX_PREDICTION = 0.15;
const hardProps = map.filter((p) => p.type !== "fence" && p.type !== "oak");

// Project just the local pose between two authoritative messages. Never predict
// damage, status, destruction or a result. Stop at solid scenery and other cars.
function predict(t: Unit, w: World, input: Input, ahead: number) {
  const spec = fleet[t.model];
  while (ahead > 1e-6) {
    const dt = Math.min(STEP, ahead),
      fraction = dt / STEP;
    ahead -= dt;
    t.yaw += clamp(
      delta(input.yaw - t.yaw),
      -0.103 * fraction,
      0.103 * fraction,
    );
    if (t.track > 0) {
      t.v = 0;
      continue;
    }
    t.a += input.turn * dt * (0.65 + spec.speed / 27);
    t.v += clamp(
      input.gas * spec.speed * (input.gas < 0 ? 0.64 : 1) - t.v,
      -0.68 * fraction,
      0.56 * fraction,
    );
    if (!t.v) continue;
    const x = clamp(t.x + Math.sin(t.a) * dt * t.v, -296, 296),
      z = clamp(t.z - Math.cos(t.a) * dt * t.v, -296, 296);
    if (
      hardProps.some(
        (p) =>
          Math.abs(x - p.x) < p.w + 1.85 &&
          Math.abs(z - p.z) < p.d + 1.85 &&
          !w.broken.includes(p.id),
      ) ||
      w.units.some(
        (u) => u.id !== t.id && u.hp && (u.x - x) ** 2 + (u.z - z) ** 2 < 16,
      )
    ) {
      t.v = 0;
    } else {
      t.x = x;
      t.z = z;
    }
  }
}

function blend(u: Unit, a: Unit, b: Unit, f: number) {
  u.x = a.x + (b.x - a.x) * f;
  u.z = a.z + (b.z - a.z) * f;
  u.a = a.a + delta(b.a - a.a) * f;
  u.yaw = a.yaw + delta(b.yaw - a.yaw) * f;
  u.pitch = a.pitch + (b.pitch - a.pitch) * f;
}

export class Motion {
  private previous?: World;
  private latest?: World;
  private rendered?: World;
  private arrival = 0;
  private base = 0;
  private interval = 0;
  private local?: Unit;
  private testPose?: Unit;
  private previousLocal?: Unit;
  get ready() {
    return !!this.rendered;
  }
  reset() {
    this.previous = this.latest = this.rendered = undefined;
    this.local = this.previousLocal = this.testPose = undefined;
    this.arrival = this.base = this.interval = 0;
  }
  push(w: World, now: number) {
    const last = this.latest;
    const step = last ? last.time - w.time : 0;
    const continuous =
      last &&
      last.round === w.round &&
      !last.wait &&
      !w.wait &&
      step > 0.001 &&
      step <= 0.35 &&
      now - this.arrival < 450;
    if (continuous) {
      // A packet arriving late must not rewind the animation clock.
      const expected = this.base + step * 1000;
      this.base = expected + clamp((now - expected) * 0.065, -2.5, 2.5);
      this.base = clamp(this.base, now - 100, now + 45);
      this.previous = last;
      this.interval = step;
    } else {
      this.reset();
      this.base = now;
    }
    this.arrival = now;
    this.latest = w;
    this.rendered = {
      ...w,
      units: w.units.map((u) => ({ ...u })),
      shots: w.shots.map((s) => ({ ...s })),
    };
  }
  sample(now: number, dt: number, id: string, cmd: Input): World {
    const w = this.latest!,
      out = this.rendered!;
    const elapsed = (now - this.base) * 0.001;
    const ahead = clamp(elapsed + 0.035, 0, MAX_PREDICTION);
    const phase = this.interval
      ? clamp(1 + (elapsed - 0.09) / this.interval, 0, 1.25)
      : 1;
    for (let i = 0; i < w.units.length; i++) {
      const u = out.units[i],
        b = w.units[i],
        a = this.previous?.units[i];
      const jump =
        !a ||
        a.id !== b.id ||
        !a.hp ||
        !b.hp ||
        b.d !== a.d ||
        Math.hypot(a.x - b.x, a.z - b.z) > 9;
      if (b.id === id) {
        if (!b.hp || w.wait) {
          this.local = undefined;
          continue;
        }
        const target = (this.testPose ??= { ...b });
        Object.assign(target, b);
        predict(target, w, cmd, ahead);
        if (!this.local || (jump && this.previousLocal !== b) || dt > 0.18)
          this.local = { ...b };
        const local = this.local;
        this.previousLocal = b;
        // Integrate controls on each animation frame, then reconcile gradually.
        if (elapsed < MAX_PREDICTION) {
          local.track = b.track;
          predict(local, w, cmd, Math.min(dt, 0.06));
        }
        const k = 1 - Math.exp(-dt * (b.track || !b.v ? 20 : 10));
        blend(local, local, target, k);
        if (b.track) {
          local.x = b.x;
          local.z = b.z;
          local.a = b.a;
        }
        local.v += (target.v - local.v) * k;
        blend(u, b, local, 1);
      } else if (!jump) blend(u, a, b, phase);
    }
    // Keep tracers on the same continuous clock as the remote vehicles.
    const travel = (clamp(elapsed - 0.09, -0.09, 0.08) * 10) / STEP;
    for (let i = 0; i < w.shots.length; i++) {
      const s = w.shots[i],
        o = out.shots[i];
      const offset =
        travel < 0 && !this.previous?.shots.some((p) => p.who === s.who)
          ? 0
          : travel;
      o.x = s.x + s.dx * offset;
      o.y = s.y + s.dy * offset;
      o.z = s.z + s.dz * offset;
    }
    return out;
  }
}
