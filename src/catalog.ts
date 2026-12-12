import expansion from "./expansion.json";
export const nations = [
  ["Liên Xô", "Soviet Union", "SU"],
  ["Đức", "Germany", "DE"],
  ["Mỹ", "USA", "US"],
  ["Nhật Bản", "Japan", "JP"],
  ["Pháp", "France", "FR"],
  ["Anh", "Britain", "GB"],
  ["Ba Lan", "Poland", "PL"],
];
export const fleet = [
  ["T-34-85", 125, 17, 32, 2.7],
  ["IS-2", 165, 11, 74, 6.8],
  ["Tiger I", 165, 12, 46, 4.1],
  ["Panzer IV", 117, 16, 35, 2.9],
  ["M4 Sherman", 135, 16, 33, 2.8],
  ["M26 Pershing", 155, 13, 51, 4.6],
  ["Type 97 Chi-Ha", 100, 20, 25, 2],
  ["Type 3 Chi-Nu", 115, 17, 40, 3.3],
  ["Somua S35", 132, 16, 29, 2.4],
  ["Char B1 bis", 185, 10, 48, 4.6],
  ["Cromwell", 110, 21, 29, 2.4],
  ["Churchill VII", 195, 9, 43, 4.2],
  ...expansion.map((m) => [m.name, m.hp, m.speed, m.damage, m.cycle]),
].map(([name, hp, speed, damage, cycle], id) => ({
  id,
  name: String(name),
  country: expansion[id - 12]?.country ?? Math.floor(id / 2),
  hp: +hp,
  speed: +speed,
  damage: +damage,
  cycle: +cycle,
}));
export const shortName = (id: number) => fleet[id].name.split(" / ")[0];
export const stages = [
  ["Bình minh", "First light", [3, 3]],
  ["Ngã tư", "Crossroads", [3, 3, 3]],
  ["Chạm trán", "Heavy contact", [3, 2, 3, 3]],
  ["Phòng tuyến vỡ", "Broken line", [2, 3, 2, 3, 3]],
  ["Trận cuối", "Last stand", [2, 3, 2, 3, 2, 3]],
] as const;
export function random(seed: number) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
export type Point = { x: number; z: number };
export type Prop = Point & {
  type: "oak" | "house" | "barn" | "wall" | "fence" | "chapel" | "stone";
  w: number;
  d: number;
  h: number;
  id: number;
};
export const map: Prop[] = [];
const rng = random(1944);
function place(
  type: Prop["type"],
  x: number,
  z: number,
  w: number,
  d: number,
  h: number,
) {
  map.push({ type, x, z, w, d, h, id: map.length });
}
place("chapel", -29, -21, 8, 13, 12);
for (const side of [-1, 1]) {
  for (let row = -3; row <= 3; row++) {
    for (let col = 0; col < 3; col++) {
      if (!col && row === 0 && side < 0) continue;
      const x = side * (29 + col * 49),
        z = row * 54 + (col % 2 ? 14 : -12);
      if ((Math.abs(row) + col) % 4 === 0) continue;
      place(
        (row + col) % 3 ? "house" : "barn",
        x,
        z,
        7 + Math.floor(rng() * 4),
        8 + Math.floor(rng() * 4),
        5 + Math.floor(rng() * 4),
      );
      place("fence", x, z + 16, 12, 0.25, 1.4);
      place("wall", x + side * 14, z - 7, 0.45, 9, 2.6);
    }
  }
  for (const z of [-82, 82]) place("wall", side * 9, z, 6, 0.5, 2.7);
  for (let i = 0; i < 42; i++) {
    const x = side * (16 + rng() * 267),
      z = rng() * 560 - 280;
    if (
      (Math.abs(x) < 142 && Math.abs(z) < 194) ||
      (Math.abs(x) < 60 && Math.abs(z) > 200)
    )
      continue;
    place("stone", x, z, 4, 4, 4);
  }
}
for (let i = 0; i < 540; i++) {
  const x = rng() * 588 - 294,
    z = rng() * 588 - 294;
  if (
    Math.abs(x) < 16 ||
    Math.abs(z) < 9 ||
    (Math.abs(x) < 65 && Math.abs(z) > 190) ||
    map.some((p) => Math.abs(x - p.x) < p.w + 3 && Math.abs(z - p.z) < p.d + 3)
  )
    continue;
  place("oak", x, z, 0.65, 0.65, 7 + rng() * 9);
}
export const clamp = (n: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, n));
export const delta = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);
export const bearing = (a: Point, b: Point) => Math.atan2(b.x - a.x, a.z - b.z);
