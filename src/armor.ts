import type { Unit, World } from "./game";
import { clamp } from "./catalog";

// Arcade points and silhouette sizes in game space. Keep in roster order.
export const profiles = [
  // guard, power, length, deck height, turret radius, turret offset, roof
  [57, 66, 6.1, 1.72, 1.21, -0.43, 2.55],
  [70, 85, 6.65, 1.87, 1.35, -0.27, 2.84],
  [69, 76, 6.42, 1.92, 1.45, 0, 3.03],
  [51, 65, 5.93, 1.71, 1.23, -0.24, 2.7],
  [57, 64, 5.75, 1.98, 1.19, -0.31, 3.08],
  [66, 78, 6.56, 1.7, 1.41, -0.12, 2.66],
  [44, 58, 5.46, 1.6, 1.01, -0.22, 2.53],
  [50, 69, 5.72, 1.73, 1.19, -0.36, 2.83],
  [58, 61, 5.4, 1.84, 1.02, -0.22, 2.89],
  [71, 73, 6.5, 2.08, 0.99, -0.6, 3.14],
  [48, 62, 6.27, 1.63, 1.23, -0.21, 2.57],
  [74, 72, 7.45, 1.79, 1.3, 0, 2.76],
].map(([guard, power, length, deck, width, offset, roof]) => ({
  guard,
  power,
  length,
  deck,
  width,
  offset,
  roof,
}));

type Shot = World["shots"][number];
export type Contact = {
  unit: Unit;
  at: number;
  nx: number;
  nz: number;
  incidence: number;
  face: number;
  turret: boolean;
};

// Sweep the whole frame, clipping to both bands of an oriented silhouette.
// A grazing contact can be much shorter than one simulation step.
export function contact(
  b: Shot,
  unit: Unit,
  limit: number,
): Contact | undefined {
  if (Math.abs(b.x - unit.x) > limit + 4 || Math.abs(b.z - unit.z) > limit + 4)
    return;
  const p = profiles[unit.model],
    sin = Math.sin(unit.a),
    cos = Math.cos(unit.a);
  let best: Contact | undefined;
  for (let i = 0; i < 2; i++) {
    const low = i ? p.deck : 0,
      high = i ? p.roof : p.deck;
    if (
      Math.min(b.y, b.y + b.dy * limit) > high ||
      Math.max(b.y, b.y + b.dy * limit) < low
    )
      continue;
    const u = i ? Math.sin(unit.yaw) : sin,
      v = i ? Math.cos(unit.yaw) : cos,
      x = b.x - unit.x + (i ? sin * p.offset : 0),
      z = b.z - unit.z - (i ? cos * p.offset : 0),
      w = i ? p.width : 1.74,
      l = i ? p.width * 1.16 : p.length * 0.5;
    const X = (x * v + z * u) / w,
      Z = (z * v - x * u) / l,
      dx = (b.dx * v + b.dz * u) / w,
      dz = (b.dz * v - b.dx * u) / l,
      a = dx * dx + dz * dz,
      h = dx * X + dz * Z,
      disc = h * h - a * (X * X + Z * Z - 1);
    if (disc < 0) continue;
    const root = Math.sqrt(disc),
      enter = (-h - root) / a,
      exit = (-h + root) / a;
    const y0 = b.dy ? (low - b.y) / b.dy : -Infinity,
      y1 = b.dy ? (high - b.y) / b.dy : Infinity;
    const at = Math.max(0, enter, Math.min(y0, y1));
    if (at > Math.min(exit, limit, Math.max(y0, y1)) || (best && at >= best.at))
      continue;
    const cap = at > enter + 1e-6;
    const rx = (X + dx * at) / w,
      rz = (Z + dz * at) / l,
      r = Math.hypot(rx, rz) || 1;
    const nx = cap ? -b.dx : (rx * v - rz * u) / r,
      nz = cap ? -b.dz : (rx * u + rz * v) / r;
    best = {
      unit,
      at,
      nx,
      nz,
      incidence: cap ? 1 : clamp(-(nx * b.dx + nz * b.dz), 0, 1),
      face: cap ? 0 : -rz / r,
      turret: !!i,
    };
  }
  return best;
}

export function resolveArmor(
  hit: Contact,
  model: number,
  he: boolean,
  roll: number,
) {
  const guard = profiles[hit.unit.model].guard,
    power = profiles[model].power;
  if (!he && hit.incidence < 0.48) return "bounce";
  const resistance =
    guard * (0.82 + 0.18 * hit.face) + (1 - hit.incidence) * 29;
  const score = power + (roll - 0.5) * 20 - (he ? 10 : 0);
  return score >= resistance
    ? "pierce"
    : !he && hit.incidence < 0.78
      ? "bounce"
      : "block";
}
