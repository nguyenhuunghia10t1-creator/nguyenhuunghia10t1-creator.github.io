import type { Unit, World } from "./game";
import { clamp } from "./catalog";
import expansion from "./expansion.json";
const tilt = [
  0.75, 0.66, 0.15, 0.28, 0.84, 0.65, 0.51, 0.44, 0.39, 0.14, 0.08, 0.17,
];
const domes = [
  0.23, 0.21, 0.06, 0.13, 0.24, 0.21, 0.11, 0.12, 0.28, 0.29, 0.04, 0.08,
];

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
  ...expansion.map((m) => [
    m.guard,
    m.power,
    m.length,
    m.deck,
    m.width,
    m.offset,
    m.deck + m.height,
  ]),
].map(([guard, power, length, deck, width, offset, roof], i) => ({
  hullTilt: (tilt[i] ?? expansion[i - 12].slope) * 0.47,
  crownTilt: domes[i] ?? expansion[i - 12].crownTilt,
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
  ny: number;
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
  const speed = Math.hypot(b.dx, b.dz, b.dy);
  // The hull uses sloping game panels. An ellipse alone would give a false
  // side contact as soon as a player rotates the hull under a stationary turret.
  const x = b.x - unit.x,
    z = b.z - unit.z;
  const X = x * cos + z * sin,
    Z = z * cos - x * sin;
  const dx = b.dx * cos + b.dz * sin,
    dz = b.dz * cos - b.dx * sin;
  function record(
    at: number,
    nx: number,
    ny: number,
    nz: number,
    face: number,
    turret: boolean,
  ) {
    if (at < 0 || at > limit || (best && best.at <= at)) return;
    const mag = Math.hypot(nx, ny, nz);
    nx /= mag;
    ny /= mag;
    nz /= mag;
    best = {
      unit,
      at,
      nx,
      ny,
      nz,
      face,
      turret,
      incidence: clamp(-(nx * b.dx + ny * b.dy + nz * b.dz) / speed, 0, 1),
    };
  }
  if (Math.min(b.y, b.y + b.dy * limit) <= p.deck) {
    let enter = -Infinity,
      exit = limit,
      rx = 0,
      ry = 0,
      rz = 0;
    function clip(a: number, h: number, c: number, edge: number) {
      const gap = edge - (a * X + h * b.y + c * Z),
        rate = a * dx + h * b.dy + c * dz;
      if (Math.abs(rate) < 1e-9) {
        if (gap < 0) exit = -Infinity;
        return;
      }
      const t = gap / rate;
      if (rate > 0) exit = Math.min(exit, t);
      else if (t > enter) {
        enter = t;
        rx = a;
        ry = h;
        rz = c;
      }
    }
    const l = p.length / 2,
      front = p.hullTilt,
      side = front * 0.32;
    clip(0, 1, 0, p.deck);
    clip(0, -1, 0, 0);
    clip(0, 0, -1, l);
    clip(0, front, -1, l + front * 0.88);
    clip(0, 0.08, 1, l);
    for (const s of [-1, 1]) {
      clip(s, 0, 0, 1.74);
      clip(s, side, 0, 1.74 + side * 0.98);
      for (const f of [-1, 1]) clip(s, 0.04, f, l + 1.31);
    }
    if (exit >= Math.max(0, enter))
      record(
        Math.max(0, enter),
        rx * cos - rz * sin,
        ry,
        rx * sin + rz * cos,
        -rz,
        false,
      );
  }
  // Turret pivots independently. Only the local surface tilt follows the crown.
  if (
    Math.max(b.y, b.y + b.dy * limit) >= p.deck &&
    Math.min(b.y, b.y + b.dy * limit) <= p.roof
  ) {
    const u = Math.sin(unit.yaw),
      v = Math.cos(unit.yaw),
      tx = x + sin * p.offset,
      tz = z - cos * p.offset,
      w = p.width,
      l = w * 1.16,
      a = (tx * v + tz * u) / w,
      c = (tz * v - tx * u) / l,
      da = (b.dx * v + b.dz * u) / w,
      dc = (b.dz * v - b.dx * u) / l,
      d = da * da + dc * dc,
      h = da * a + dc * c,
      disc = h * h - d * (a * a + c * c - 1);
    if (disc >= 0) {
      const root = Math.sqrt(disc),
        enter = (-h - root) / d,
        exit = (-h + root) / d,
        y0 = b.dy ? (p.deck - b.y) / b.dy : -Infinity,
        y1 = b.dy ? (p.roof - b.y) / b.dy : Infinity,
        at = Math.max(0, enter, Math.min(y0, y1));
      if (at <= Math.min(exit, limit, Math.max(y0, y1))) {
        if (at > enter + 1e-6 && b.dy)
          record(at, 0, -Math.sign(b.dy), 0, 0, true);
        else {
          const rx = (a + da * at) / w,
            rz = (c + dc * at) / l,
            r = Math.hypot(rx, rz) || 1;
          record(
            at,
            (rx * v - rz * u) / r,
            p.crownTilt,
            (rx * u + rz * v) / r,
            -rz / r,
            true,
          );
        }
      }
    }
  }
  return best;
}

// Bounded arcade modifier in points. Front, flank and rear have separate bases.
export function effectiveArmor(hit: Contact) {
  const guard = profiles[hit.unit.model].guard;
  const base = guard * (0.82 + 0.18 * hit.face);
  const angleBonus = 1 + Math.min(0.95, (1 - hit.incidence) * 1.42);
  return Math.round(base * angleBonus);
}
export function resolveArmor(
  hit: Contact,
  model: number,
  he: boolean,
  roll: number,
) {
  const power = profiles[model].power;
  if (!he && hit.incidence < 0.48) return "bounce";
  const resistance = effectiveArmor(hit);
  const score = power + (roll - 0.5) * 20 - (he ? 10 : 0);
  return score >= resistance
    ? "pierce"
    : !he && hit.incidence < 0.78
      ? "bounce"
      : "block";
}
