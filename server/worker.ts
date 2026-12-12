import { Game, type Seat, type Mode } from "../src/game";
import { fleet, clamp } from "../src/catalog";

type Env = { ROOMS: DurableObjectNamespace };
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const code = () =>
  Array.from(
    crypto.getRandomValues(new Uint8Array(6)),
    (n) => alphabet[n % 32],
  ).join("");
const allowed = (origin: string, local: boolean) =>
  origin === "https://verdefsoft.me" ||
  (local && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin));
const rates = new Map<string, { count: number; until: number }>();
function limited(ip: string) {
  const now = Date.now();
  if (rates.size > 4096) rates.clear();
  let r = rates.get(ip);
  if (!r || r.until <= now) {
    r = { count: 0, until: now + 60000 };
    rates.set(ip, r);
  }
  return ++r.count > 40;
}
export default {
  async fetch(req: Request, env: Env) {
    const url = new URL(req.url);
    if (url.pathname === "/health")
      return Response.json({ ok: true, version: 2 });
    if (
      req.headers.get("Upgrade")?.toLowerCase() !== "websocket" ||
      !allowed(
        req.headers.get("Origin") || "",
        ["127.0.0.1", "localhost"].includes(url.hostname),
      )
    )
      return new Response("Forbidden", { status: 403 });
    if (limited(req.headers.get("CF-Connecting-IP") || "local"))
      return new Response("Busy", { status: 429 });
    const create = url.pathname === "/v2/new";
    const room = create ? code() : url.pathname.split("/").pop()!;
    if (!create && !/^\/v2\/[A-HJ-NP-Z2-9]{6}$/.test(url.pathname))
      return new Response("Missing", { status: 404 });
    const stub = env.ROOMS.get(env.ROOMS.idFromName(room), {
      locationHint: "apac-se",
    });
    return stub.fetch(
      new Request("https://room/" + room + (create ? "?new" : ""), req),
    );
  },
};
type Client = {
  ws: WebSocket;
  id: string;
  rate: number;
  start: number;
  last: number;
  pressedFire?: boolean;
  pressedSmoke?: boolean;
  heldFire?: boolean;
};
export class Room {
  private clients = new Set<Client>();
  private users: Seat[] = [];
  private keys = new Map<string, string>();
  private away = new Map<string, number>();
  // Protect open 2.1 tabs from receiving vehicle IDs their renderer cannot load.
  private roster = 12;
  private host = "";
  private room = "";
  private mode: Mode = "teams";
  private game?: Game;
  private timer?: ReturnType<typeof setInterval>;
  private touched = Date.now();
  private previous = 0;
  private state: "lobby" | "game" | "result" = "lobby";
  private send(ws: WebSocket, p: unknown) {
    try {
      ws.send(JSON.stringify(p));
    } catch {}
  }
  private broadcast(p: unknown) {
    const data = JSON.stringify(p);
    for (const c of this.clients)
      if (c.id)
        try {
          c.ws.send(data);
        } catch {}
  }
  private sync() {
    this.broadcast({
      type: "lobby",
      room: this.room,
      users: this.users,
      host: this.host,
      mode: this.mode,
      state: this.state,
    });
  }
  private result() {
    this.state = "result";
    this.sync();
    this.broadcast({ type: "result", w: this.game!.w });
  }
  fetch(req: Request) {
    const url = new URL(req.url),
      create = url.searchParams.has("new");
    const pair = new WebSocketPair(),
      ws = pair[1];
    ws.accept();
    const response = new Response(null, { status: 101, webSocket: pair[0] });
    if (this.clients.size >= 12 || create === !!this.room) {
      this.send(ws, {
        type: "error",
        message: !this.room ? "missing" : "full",
      });
      ws.close(1000, "unavailable");
      return response;
    }
    if (create) this.room = url.pathname.slice(1);
    const c: Client = {
      ws,
      id: "",
      rate: 0,
      start: Date.now(),
      last: Date.now(),
    };
    this.clients.add(c);
    ws.addEventListener("message", (e) => {
      try {
        const now = Date.now();
        if (now - c.start > 1000) {
          c.rate = 0;
          c.start = now;
        }
        if (
          ++c.rate > 42 ||
          typeof e.data !== "string" ||
          e.data.length > 768
        ) {
          ws.close(1008, "limit");
          return;
        }
        const p = JSON.parse(e.data);
        if (p && typeof p === "object") this.action(c, p);
      } catch {
        ws.close(1008, "packet");
      }
    });
    ws.addEventListener("close", () => this.drop(c));
    ws.addEventListener("error", () => this.drop(c));
    if (!this.timer) {
      this.previous = Date.now();
      this.touched = Date.now();
      this.timer = setInterval(() => this.loop(), 50);
    }
    return response;
  }
  private drop(c: Client) {
    if (!this.clients.delete(c) || !c.id) return;
    const s = this.users.find((u) => u.id === c.id);
    if (!s) return;
    s.offline = true;
    s.ready = false;
    this.away.set(s.id, Date.now());
    this.game?.inputs.delete(s.id);
    if (this.host === s.id)
      this.host = this.users.find((u) => !u.bot && !u.offline)?.id || "";
    this.sync();
  }
  private remove(id: string, kicked = false) {
    this.users = this.users.filter((u) => u.id !== id);
    this.keys.delete(id);
    this.away.delete(id);
    for (const c of this.clients)
      if (c.id === id) {
        this.clients.delete(c);
        if (kicked) this.send(c.ws, { type: "error", message: "removed" });
        c.ws.close(1000, kicked ? "removed" : "left");
      }
    if (this.host === id)
      this.host = this.users.find((u) => !u.bot && !u.offline)?.id || "";
    const u = this.game?.w.units.find((t) => t.id === id);
    if (u) u.bot = true;
    this.sync();
  }
  private action(c: Client, p: Record<string, unknown>) {
    const error = (message: string) =>
      this.send(c.ws, { type: "error", message });
    const count = (team: number) =>
      this.users.filter((u) => u.team === team).length;
    if (!c.id) {
      if (p.type !== "join") return;
      const supported = p.roster === fleet.length ? fleet.length : 12;
      if (!this.users.length) this.roster = supported;
      if (supported < this.roster) {
        error("update");
        c.ws.close(1000, "refresh");
        return;
      }
      let s = this.users.find(
        (u) => u.offline && this.keys.get(u.id) === p.token && !!p.token,
      );
      if (!s) {
        if (this.state !== "lobby" || this.users.length >= 8) {
          error(this.state !== "lobby" ? "started" : "full");
          c.ws.close(1000, "busy");
          return;
        }
        const name =
          String(p.name || "")
            .replace(/[^\p{L}\p{N} _.-]/gu, "")
            .trim()
            .slice(0, 18) || "Guest";
        s = {
          id: crypto.randomUUID().slice(0, 8),
          name,
          model: 0,
          team: count(0) <= count(1) ? 0 : 1,
          bot: false,
          ready: false,
        };
        this.users.push(s);
        this.keys.set(s.id, crypto.randomUUID());
      }
      s.offline = false;
      this.away.delete(s.id);
      c.id = s.id;
      if (!this.host) this.host = s.id;
      this.send(c.ws, {
        type: "welcome",
        id: s.id,
        token: this.keys.get(s.id),
        room: this.room,
      });
      this.sync();
      if (this.state === "result")
        this.send(c.ws, { type: "result", w: this.game!.w });
      this.touched = Date.now();
      return;
    }
    const s = this.users.find((u) => u.id === c.id);
    if (!s) return;
    if (p.type === "leave") {
      this.remove(s.id);
      return;
    }
    if (p.type === "input" && this.state === "game") {
      const val = (x: unknown, b = 1) =>
        typeof x === "number" && Number.isFinite(x) ? clamp(x, -b, b) : 0;
      // Multiple packets may arrive before a simulation tick. Preserve taps
      // while letting the newest packet control movement and held buttons.
      c.heldFire = p.fire === true;
      c.pressedFire ||= c.heldFire;
      c.pressedSmoke ||= p.smoke === true;
      this.game!.inputs.set(s.id, {
        gas: val(p.gas),
        turn: val(p.turn),
        yaw: val(p.yaw, Math.PI),
        pitch: val(p.pitch, 0.5),
        fire: c.pressedFire,
        he: p.he === true,
        smoke: c.pressedSmoke,
      });
      c.last = Date.now();
      return;
    }
    if (this.state === "result" && s.id === this.host && p.type === "again") {
      this.game = undefined;
      this.state = "lobby";
      this.users.forEach((u) => (u.ready = u.bot));
      this.sync();
      return;
    }
    if (this.state !== "lobby") return;
    this.touched = Date.now();
    const team = p.team === 1 ? 1 : 0;
    if (p.type === "team") {
      if (count(team) >= 4) return error("full");
      s.team = team;
      s.ready = false;
    } else if (
      p.type === "pick" &&
      typeof p.model === "number" &&
      fleet[p.model]
    ) {
      if (p.model >= this.roster) return error("update");
      s.model = p.model;
      s.ready = false;
    } else if (p.type === "ready") s.ready = !s.ready;
    else if (s.id === this.host) {
      if (p.type === "bot" && count(team) < 4)
        this.users.push({
          id: crypto.randomUUID().slice(0, 8),
          bot: true,
          ready: true,
          name: "BOT " + (1 + count(team)),
          model: Math.floor(Math.random() * this.roster),
          team,
        });
      else if (p.type === "kick" && typeof p.id === "string" && p.id !== s.id) {
        this.remove(p.id, true);
        return;
      } else if (
        p.type === "mode" &&
        (p.mode === "teams" || p.mode === "rounds")
      ) {
        this.mode = p.mode;
        this.users.forEach((u) => (u.ready = u.bot));
      } else if (p.type === "start") {
        if (
          this.users.filter((u) => !u.bot).length < 2 ||
          !count(0) ||
          !count(1) ||
          this.users.some((u) => !u.ready || u.offline)
        )
          return error("ready");
        this.game = new Game(this.users, this.mode);
        this.state = "game";
        this.previous = Date.now();
      } else return;
    } else return;
    this.sync();
  }
  private loop() {
    const now = Date.now();
    for (const c of this.clients) {
      if (!c.id && now - c.last > 7000) {
        c.ws.close(1000, "timeout");
        this.drop(c);
      }
      if (c.id && now - c.last > 450) this.game?.inputs.delete(c.id);
    }
    for (const [id, since] of this.away)
      if (now - since >= 30000) this.remove(id);
    if (
      (!this.clients.size && !this.away.size) ||
      (this.state !== "game" && now - this.touched > 900000)
    ) {
      for (const c of this.clients) c.ws.close(1000, "expired");
      this.clients.clear();
      this.away.clear();
      this.keys.clear();
      this.room = this.host = "";
      this.users = [];
      this.game = undefined;
      this.state = "lobby";
      clearInterval(this.timer);
      this.timer = undefined;
      return;
    }
    if (this.state !== "game" || !this.game) return;
    this.touched = now;
    if (now - this.previous > 250) this.previous = now - 250;
    while (now - this.previous >= 50) {
      this.previous += 50;
      this.game.step();
      for (const c of this.clients) {
        if (!c.pressedFire && !c.pressedSmoke) continue;
        const cmd = this.game.inputs.get(c.id);
        if (cmd) {
          cmd.fire = !!c.heldFire;
          cmd.smoke = false;
        }
        c.pressedFire = c.pressedSmoke = false;
      }
      if (this.game.w.winner !== -1 && !this.game.w.wait) {
        this.broadcast({
          type: "world",
          w: this.game.w,
          events: this.game.drain(),
        });
        this.result();
        return;
      }
    }
    if (this.previous - (this.lastSend || 0) >= 100) {
      this.lastSend = this.previous;
      this.broadcast({
        type: "world",
        w: this.game.w,
        events: this.game.drain(),
      });
    }
  }
  private lastSend = 0;
}
