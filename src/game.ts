import {
  map,
  clamp,
  delta,
  dist,
  bearing,
  fleet,
  stages,
  type Point,
  type Prop,
} from "./catalog";
import { contact, effectiveArmor, resolveArmor, type Contact } from "./armor";
export type Mode = "solo" | "teams" | "rounds";
export type Seat = {
  id: string;
  name: string;
  team: number;
  model: number;
  bot: boolean;
  ready: boolean;
  offline?: boolean;
};
export type Input = {
  gas: number;
  turn: number;
  yaw: number;
  pitch: number;
  fire: boolean;
  smoke: boolean;
  he: boolean;
};
export const idle = (yaw = 0): Input => ({
  gas: 0,
  turn: 0,
  yaw,
  pitch: 0,
  fire: false,
  smoke: false,
  he: false,
});
export type Unit = Seat &
  Point & {
    a: number;
    yaw: number;
    pitch: number;
    v: number;
    hp: number;
    reload: number;
    k: number;
    d: number;
    damage: number;
    track: number;
    burn: number;
    owner: string;
    smoke: number;
    shield: number;
    dead: number;
    rack: boolean;
  };
export type FX = Point & {
  kind: string;
  deflect?: number;
  armor?: number;
  crown?: boolean;
  who: string;
  amount: number;
  target: string;
  y: number;
};
export type World = {
  units: Unit[];
  time: number;
  score: number[];
  mode: Mode;
  round: number;
  over: boolean;
  wait: number;
  winner: number;
  broken: number[];
  clouds: (Point & { life: number })[];
  shots: (Point & {
    y: number;
    dx: number;
    dz: number;
    dy: number;
    who: string;
    he: boolean;
  })[];
};
export const STEP = 0.05;
export function solo(model: number, stage: number, allies: number): Seat[] {
  const seat = (id: string, name: string, team: number, model: number) => ({
    id,
    name,
    team,
    model,
    ready: true,
    bot: id !== "me",
  });
  return [
    seat("me", "You", 0, model),
    ...Array.from({ length: allies }, (_, i) =>
      seat("a" + i, "A" + (i + 1), 0, 0),
    ),
    ...stages[stage][2].map((m, i) => seat("b" + i, "B" + (i + 1), 1, m)),
  ];
}
export function obscured(w: World, a: Point, b: Point) {
  const dx = b.x - a.x,
    dz = b.z - a.z;
  return w.clouds.some((p) => {
    const f = clamp(
      ((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1),
      0,
      1,
    );
    return Math.hypot(p.x - a.x - f * dx, p.z - a.z - f * dz) < 12;
  });
}
const inside = (p: Prop, x: number, z: number, r = 0) =>
  Math.abs(p.x - x) < p.w + r && Math.abs(p.z - z) < p.d + r;
export function rayBox(p: Prop, a: Point, dx: number, dz: number, r = 0) {
  const x1 = (p.x - p.w - r - a.x) / (dx || 1e-9),
    x2 = (p.x + p.w + r - a.x) / (dx || 1e-9);
  const z1 = (p.z - p.d - r - a.z) / (dz || 1e-9),
    z2 = (p.z + p.d + r - a.z) / (dz || 1e-9);
  return (
    Math.max(0, Math.min(x1, x2), Math.min(z1, z2)) <=
    Math.min(1, Math.max(x1, x2), Math.max(z1, z2))
  );
}
export function visible(w: World, a: Point, b: Point) {
  return (
    !obscured(w, a, b) &&
    !map.some(
      (p) =>
        p.h > 1.6 &&
        p.type !== "oak" &&
        rayBox(p, a, b.x - a.x, b.z - a.z) &&
        !w.broken.includes(p.id),
    )
  );
}
export class Game {
  w: World;
  events: FX[] = [];
  inputs = new Map<string, Input>();
  tick = 0;
  private hits = new Map<number, number>();
  private botCommands = new Map<string, Input>();
  constructor(
    seats: Seat[],
    mode: Mode,
    public stage = 0,
  ) {
    this.w = {
      units: [],
      time: 0,
      mode,
      score: [0, 0],
      round: 1,
      over: false,
      wait: 0,
      winner: -1,
      broken: [],
      clouds: [],
      shots: [],
    };
    for (const s of seats)
      this.w.units.push({ ...s, k: 0, d: 0, damage: 0 } as Unit);
    this.reset();
  }
  spawn(t: Unit, respawn = false) {
    const w = this.w,
      sign = t.team ? -1 : 1,
      a = t.team ? Math.PI : 0;
    const i = w.units.filter((u) => u.team === t.team).indexOf(t);
    let x = [0, 22, -22, 46, -46, 58][i] * sign,
      z = sign * (w.mode === "solo" ? 118 : 214);
    if (w.mode === "solo") {
      x = [0, 12, -12, 45, -45, 58][i];
      z = sign * (i === 0 ? 60 : 120 + i * 13);
    }
    for (let n = 0; n < 90; n++) {
      const px = x + Math.sin(n * 2.4) * n * 0.8,
        pz = z + Math.cos(n * 2.4) * n * 0.8;
      if (
        !map.some((p) => inside(p, px, pz, 3)) &&
        !w.units.some(
          (o) => o !== t && o.hp && Math.hypot(px - o.x, pz - o.z) < 7,
        )
      ) {
        x = px;
        z = pz;
        break;
      }
    }
    Object.assign(t, {
      x,
      z,
      a,
      yaw: a,
      pitch: 0,
      v: 0,
      hp: fleet[t.model].hp,
      reload: t.bot ? 1 + Math.random() * 2 : 0,
      track: 0,
      burn: 0,
      owner: "",
      smoke: 0,
      shield: respawn ? 3 : 0,
      dead: 0,
      rack: false,
    });
    this.inputs.delete(t.id);
  }
  reset() {
    const w = this.w;
    w.shots = [];
    w.broken = [];
    w.clouds = [];
    w.wait = 0;
    w.winner = -1;
    w.time = w.mode === "teams" ? 480 : w.mode === "rounds" ? 240 : 0;
    this.hits.clear();
    this.botCommands.clear();
    w.units.forEach((t) => (t.hp = 0));
    w.units.forEach((t) => this.spawn(t));
  }
  fx(kind: string, p: Point, who = "", amount = 0, target = "", y = 1.8) {
    const event: FX = { kind, x: p.x, z: p.z, y, who, amount, target };
    this.events.push(event);
    return event;
  }
  break(p: Prop, force = 1) {
    if (
      p.type === "stone" ||
      p.type === "chapel" ||
      this.w.broken.includes(p.id)
    )
      return;
    const hits = (this.hits.get(p.id) || 0) + force;
    this.hits.set(p.id, hits);
    if (
      hits >=
      (p.type === "house"
        ? 5
        : p.type === "barn"
          ? 3
          : p.type === "wall"
            ? 2
            : 1)
    ) {
      this.w.broken.push(p.id);
      this.fx("collapse", p, "", p.id);
    }
  }
  hurt(t: Unit, s: Unit, amount: number, bonus = "") {
    if (t.shield || !t.hp || t.team === s.team) return;
    amount = Math.min(t.hp, amount);
    t.hp -= amount;
    s.damage += amount;
    if (t.hp) {
      if (bonus === "track" && !t.track) t.track = 5;
      if (bonus === "fire") {
        t.burn = 4;
        t.owner = s.id;
      }
    } else {
      t.d++;
      s.k++;
      t.dead = 8;
      t.v = t.burn = t.track = 0;
      t.rack = bonus === "rack";
      if (this.w.mode === "teams") this.w.score[s.team]++;
      bonus = t.rack ? "rack" : "kill";
    }
    return this.fx(bonus || "hit", t, s.id, amount, t.id);
  }
  ai(t: Unit) {
    const w = this.w;
    if (this.tick % 5 && this.botCommands.has(t.id))
      return this.botCommands.get(t.id)!;
    const opponents = w.units
      .filter((u) => u.team !== t.team && u.hp)
      .sort((a, b) => dist(a, t) - dist(b, t));
    const enemy = opponents.find((u) => visible(w, t, u)) || opponents[0];
    if (!enemy) return idle(t.yaw);
    const d = dist(t, enemy),
      a = bearing(t, enemy),
      clear = visible(w, t, enemy),
      side = t.id.charCodeAt(t.id.length - 1) % 2 ? 1 : -1;
    let goal = a + side * (clear ? (d < 85 ? 0.9 : 0.16) : 0.35);
    const obstacle = (angle: number) =>
      map.find(
        (p) =>
          p.type !== "oak" &&
          p.type !== "fence" &&
          rayBox(p, t, Math.sin(angle) * 13, -Math.cos(angle) * 13, 2) &&
          !w.broken.includes(p.id),
      );
    const block = obstacle(goal);
    if (block)
      for (let i = 1; i <= 9; i++) {
        const trial = goal + side * i * 0.36;
        if (!obstacle(trial)) {
          goal = trial;
          break;
        }
      }
    const turn = delta(goal - t.a),
      aim =
        a +
        (Math.random() - 0.5) *
          (w.mode === "solo" ? 0.062 - this.stage * 0.009 : 0.033);
    const shoot = clear
      ? d < 195
      : !!block &&
        block.type !== "stone" &&
        block.type !== "chapel" &&
        !obscured(w, t, enemy);
    const cmd = {
      gas:
        Math.abs(turn) > 1.2
          ? 0.08
          : d < 21
            ? -0.45
            : clear && d < 62
              ? 0.18
              : 0.97,
      turn: clamp(turn * 2, -1, 1),
      yaw: aim,
      pitch: 0,
      fire: shoot && Math.abs(delta(t.yaw - a)) < 0.055,
      smoke: t.hp < 30 && clear && d < 45,
      he: !clear,
    };
    this.botCommands.set(t.id, cmd);
    return cmd;
  }
  step() {
    const w = this.w,
      dt = STEP;
    if (w.winner !== -1 && !w.wait) return;
    if (w.wait) {
      if ((w.wait -= dt) <= 0) {
        w.round++;
        this.reset();
      }
      return;
    }
    this.tick++;
    w.time += w.mode === "solo" ? dt : -dt;
    w.clouds = w.clouds.filter((c) => (c.life -= dt) > 0);
    for (const t of w.units) {
      if (!t.hp) {
        if (w.mode === "teams" && (t.dead -= dt) <= 0) this.spawn(t, true);
        continue;
      }
      const spec = fleet[t.model],
        cmd = t.bot ? this.ai(t) : this.inputs.get(t.id) || idle(t.yaw);
      for (const k of ["reload", "track", "burn", "smoke", "shield"] as const)
        t[k] = Math.max(0, t[k] - dt);
      if (t.burn && this.tick % 10 === 0) {
        this.hurt(
          t,
          w.units.find((u) => u.id === t.owner)!,
          2,
          "burn",
        );
        if (!t.hp) continue;
      }
      t.yaw += clamp(delta(cmd.yaw - t.yaw), -0.103, 0.103);
      t.pitch = clamp(cmd.pitch, -0.32, 0.48);
      t.a += t.track ? 0 : cmd.turn * dt * (0.65 + spec.speed / 27);
      t.v = t.track
        ? 0
        : t.v +
          clamp(
            cmd.gas * spec.speed * (cmd.gas < 0 ? 0.64 : 1) - t.v,
            -0.68,
            0.56,
          );
      const x = clamp(t.x + Math.sin(t.a) * dt * t.v, -296, 296),
        z = clamp(t.z - Math.cos(t.a) * dt * t.v, -296, 296);
      let blocked = false;
      for (const p of map)
        if (inside(p, x, z, 1.85) && !w.broken.includes(p.id)) {
          if (p.type === "oak" || p.type === "fence") this.break(p);
          else blocked = true;
        }
      if (
        !blocked &&
        !w.units.some(
          (u) => u !== t && u.hp && Math.hypot(u.x - x, u.z - z) < 4,
        )
      ) {
        t.x = x;
        t.z = z;
      } else t.v = 0;
      if (cmd.smoke && !t.smoke) {
        t.smoke = 28;
        w.clouds.push({ x: t.x, z: t.z, life: 9 });
        this.fx("smoke", t, t.id);
      }
      if (cmd.fire && !t.reload) {
        t.shield = 0;
        t.reload =
          spec.cycle *
          (t.bot && w.mode === "solo" ? 1.65 - this.stage * 0.12 : 1);
        w.shots.push({
          x: t.x,
          z: t.z,
          y: 2.05,
          dx: Math.sin(t.yaw),
          dz: -Math.cos(t.yaw),
          dy: Math.tan(t.pitch),
          who: t.id,
          he: cmd.he,
        });
        this.fx("shot", t, t.id, spec.damage);
      }
    }
    w.shots = w.shots.filter((b) => {
      const s = w.units.find((u) => u.id === b.who)!;
      // One continuous sweep per shot. Walls and units compete for the earliest contact.
      let limit = 10,
        boundary = false,
        obstacle: Prop | undefined,
        hit: Contact | undefined;
      const edge = (pos: number, speed: number, lo: number, hi: number) =>
        speed ? ((speed > 0 ? hi : lo) - pos) / speed : Infinity;
      const bounds = Math.min(
        edge(b.x, b.dx, -310, 310),
        edge(b.z, b.dz, -310, 310),
        edge(b.y, b.dy, 0, 35),
      );
      if (bounds <= limit) {
        limit = bounds;
        boundary = true;
      }
      for (const p of map) {
        const wX = p.w + 0.18,
          wZ = p.d + 0.18;
        if (
          Math.abs(p.x - b.x) > wX + limit ||
          Math.abs(p.z - b.z) > wZ + limit ||
          w.broken.includes(p.id)
        )
          continue;
        const x1 = (p.x - wX - b.x) / (b.dx || 1e-10),
          x2 = (p.x + wX - b.x) / (b.dx || 1e-10),
          z1 = (p.z - wZ - b.z) / (b.dz || 1e-10),
          z2 = (p.z + wZ - b.z) / (b.dz || 1e-10);
        const at = Math.max(
          0,
          Math.min(x1, x2),
          Math.min(z1, z2),
          b.dy < 0 ? (p.h - b.y) / b.dy : 0,
        );
        if (
          at > limit ||
          at > Math.min(Math.max(x1, x2), Math.max(z1, z2)) ||
          b.y + at * b.dy > p.h + 0.0001
        )
          continue;
        obstacle = p;
        limit = at;
      }
      for (const t of w.units) {
        if (t === s || !t.hp) continue;
        const c = contact(b, t, limit);
        if (c && (!obstacle || c.at < limit)) {
          hit = c;
          limit = c.at;
        }
      }
      b.x += b.dx * limit;
      b.z += b.dz * limit;
      b.y += b.dy * limit;
      if (!hit) {
        if (!obstacle && !boundary) return true;
        if (obstacle) this.break(obstacle, b.he ? 3 : 1);
        this.fx("dust", b, b.who, 0, "", b.y);
        return false;
      }
      const t = hit.unit;
      if (s.team === t.team || t.shield) return false;
      const result = resolveArmor(hit, s.model, b.he, Math.random());
      let event: FX | undefined;
      if (result !== "pierce") {
        event = this.fx(result, b, s.id, 0, t.id, b.y);
        if (result === "bounce") {
          const projection =
            2 * (hit.nx * b.dx + hit.ny * b.dy + hit.nz * b.dz);
          event.deflect = Math.atan2(
            b.dx - projection * hit.nx,
            b.dz - projection * hit.nz,
          );
        }
      } else {
        const roll = Math.random(),
          base = fleet[s.model].damage;
        const bonus = b.he
          ? "fire"
          : b.y < 1.15 || roll < 0.2
            ? "track"
            : roll < 0.39
              ? "fire"
              : roll < 0.74
                ? "rack"
                : "";
        const amount = Math.round(base * (b.he ? 0.72 : 1));
        event = this.hurt(
          t,
          s,
          amount,
          bonus === "rack" && t.hp > amount ? "" : bonus,
        );
      }
      if (event) {
        event.armor = effectiveArmor(hit);
        event.crown = hit.turret;
      }
      return false;
    });
    const alive = [0, 1].map((team) =>
      w.units.filter((u) => u.hp && u.team === team),
    );
    const compare = (a: number, b: number) => (a === b ? 2 : a > b ? 0 : 1);
    if (w.mode === "solo") {
      if (!w.units[0].hp || !alive[1].length) w.winner = w.units[0].hp ? 0 : 1;
    } else if (w.mode === "teams") {
      if (w.time <= 0 || Math.max(...w.score) >= 15) {
        const result = compare(w.score[0], w.score[1]);
        if (result === 2 && !w.over) {
          w.over = true;
          w.time = 60;
        } else w.winner = result;
      } else if (w.over && w.score[0] !== w.score[1])
        w.winner = compare(w.score[0], w.score[1]);
    } else if (w.time <= 0 || alive.some((a) => !a.length)) {
      let result = compare(alive[0].length, alive[1].length);
      if (result === 2) {
        const hp = alive.map((team) =>
          team.reduce((v, u) => v + u.hp / fleet[u.model].hp, 0),
        );
        result = compare(hp[0], hp[1]);
      }
      w.winner = result;
      if (result === 2 || ++w.score[result] < 3) w.wait = 4;
    }
  }
  drain() {
    return this.events.splice(0);
  }
}
