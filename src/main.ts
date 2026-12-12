import "./style.css";
import { Motion } from "./motion";
const motion = new Motion();
import { View, loadModel } from "./view";
import { HUD } from "./hud";
import { Sound } from "./sound";
import { Game, idle, solo, STEP, type World, type FX, type Unit } from "./game";
import { clamp, delta, fleet } from "./catalog";
import { layout, tr, pref, popup, type Screen, type Lobby } from "./ui";

const panel = document.querySelector("main")!,
  modal = document.querySelector("dialog")!,
  toast = document.querySelector<HTMLElement>("#toast")!;
const canvas = document.querySelector<HTMLCanvasElement>("#world")!;
const audio = new Sound(),
  hud = new HUD();
let view: View,
  screen: Screen = pref.code ? "online" : "home",
  lastMessage = 0,
  loading = false;
let lobby: Lobby | undefined,
  world: World | undefined,
  game: Game | undefined,
  socket: WebSocket | undefined,
  id = "me";
let yaw = 0,
  pitch = 0,
  zoom = 1,
  he = false,
  fire = false,
  tap = false,
  smoke = false,
  cruise = 0,
  drag = false,
  free = false,
  gunYaw = 0;
let last = performance.now(),
  dtSum = 0,
  fps = 60,
  sendTime = 0,
  tries = 0,
  retry = 0,
  connection = 0;
const keys = new Set<string>();
function note(s: string, time = 3500) {
  toast.textContent = s;
  clearTimeout(lastMessage);
  lastMessage = window.setTimeout(() => (toast.textContent = ""), time);
}
function fail(e: unknown) {
  console.error(e);
  note(
    tr(
      "Không tải được dữ liệu. Kiểm tra kết nối và tải lại trang.",
      "Loading failed. Check your connection and reload.",
    ),
    12000,
  );
}
function release() {
  keys.clear();
  fire = tap = smoke = free = false;
  cruise = 0;
}
function lock() {
  if (
    screen === "play" &&
    !modal.open &&
    document.pointerLockElement !== canvas
  )
    try {
      canvas
        .requestPointerLock()
        ?.catch(() =>
          note(
            tr(
              "Nhấn vào màn hình để điều khiển",
              "Click the screen to control",
            ),
          ),
        );
    } catch {}
}
function render() {
  document.documentElement.lang = pref.en ? "en" : "vi";
  document.body.className = screen;
  if (screen !== "play") {
    panel.innerHTML = layout(screen, audio.muted, id, lobby, world);
    const selected = panel.querySelector<HTMLElement>(".picker .on");
    if (selected) selected.scrollIntoView({ block: "nearest" });
    loadModel(pref.model).catch(fail);
  }
}
function go(next: Screen) {
  if (screen === "play" && next !== "play") {
    document.exitPointerLock?.();
    release();
    modal.close();
    view.clear();
    audio.move();
  }
  if (next === "play") {
    view.clear();
    motion.reset();
    hud.hits = [];
    release();
    pitch = 0;
    zoom = 1;
    he = false;
    dtSum = 0;
  }
  screen = next;
  render();
}
function show(kind: string) {
  release();
  modal.innerHTML = popup(kind, screen === "play", !!lobby);
  modal.showModal();
  document.exitPointerLock?.();
}
function home() {
  connection++;
  clearTimeout(retry);
  if (socket) {
    send({ type: "leave" });
    socket.close();
    socket = undefined;
  }
  history.replaceState(null, "", location.pathname);
  modal.close();
  game = world = lobby = undefined;
  motion.reset();
  id = "me";
  pref.stage = 0;
  pref.nation = -1;
  view.clear();
  go("home");
}
function send(p: object) {
  if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(p));
}
const errors: Record<string, [string, string]> = {
  update: [
    "Cả nhóm cần tải lại game rồi tạo phòng mới để chọn xe mới.",
    "Everyone must reload and create a new room for the expanded roster.",
  ],
  missing: ["Không tìm thấy phòng", "Room not found"],
  full: ["Phòng hoặc đội đã đầy", "Room or team full"],
  ready: [
    "Cần 2 người thật, đủ hai đội và tất cả sẵn sàng.",
    "Two players, both teams and all ready are required.",
  ],
  removed: ["Bạn đã rời phòng", "Removed from room"],
  started: ["Trận đấu đang diễn ra", "Match in progress"],
};
const endpoint =
  import.meta.env.VITE_ROOMS ||
  "wss://iron-dusk-rooms-v2.nguyenhuunghia10t1.workers.dev/v2/";
function connect(code: string, token?: string) {
  const seq = ++connection;
  socket?.close();
  motion.reset();
  let welcomed = false,
    terminal = false;
  const ws = (socket = new WebSocket(endpoint + code));
  const timeout = setTimeout(() => {
    if (!welcomed) ws.close();
  }, 7500);
  ws.onopen = () => {
    if (seq === connection)
      send({ type: "join", name: pref.name, token, roster: fleet.length });
  };
  ws.onmessage = (e) => {
    if (seq !== connection) return;
    const p = JSON.parse(e.data);
    if (p.type === "error") {
      if (!welcomed || p.message === "removed") terminal = true;
      note(tr(...(errors[p.message] || errors.missing)));
    } else if (p.type === "welcome") {
      welcomed = true;
      clearTimeout(timeout);
      tries = 0;
      id = p.id;
      pref.code = p.room;
      sessionStorage.setItem("iron-" + p.room, p.token);
      history.replaceState(null, "", "?room=" + p.room);
      note("");
    } else if (p.type === "lobby") {
      lobby = p;
      if (p.state === "lobby") {
        if (screen !== "room") {
          world = undefined;
          go("room");
        } else render();
        for (const u of p.users) loadModel(u.model).catch(fail);
        if (!token) {
          const me = p.users.find((s: Unit) => s.id === id);
          if (me && me.model !== pref.model)
            send({ type: "pick", model: pref.model });
          token = "sent";
        }
      }
    } else if (p.type === "world") {
      world = p.w;
      if (screen !== "play") {
        for (const u of world!.units) loadModel(u.model).catch(fail);
        yaw = mine()!.yaw;
        go("play");
        note(
          tr("Nhấn vào màn hình để điều khiển", "Click the screen to control"),
        );
      }
      motion.push(world!, performance.now());
      effects(p.events);
    } else if (p.type === "result") {
      world = p.w;
      go("result");
    }
  };
  ws.onclose = () => {
    clearTimeout(timeout);
    if (seq !== connection) return;
    if (!terminal && lobby && tries++ < 10) {
      note(
        tr("Mất kết nối · Đang kết nối lại…", "Disconnected · Reconnecting…"),
      );
      retry = window.setTimeout(
        () =>
          connect(
            pref.code,
            sessionStorage.getItem("iron-" + pref.code) || undefined,
          ),
        1500,
      );
    } else {
      socket = undefined;
      if (!terminal)
        note(
          tr(
            "Không thể kết nối máy chủ. Bạn vẫn có thể chơi đơn.",
            "Server unavailable. Campaign is available.",
          ),
        );
      if (lobby) home();
    }
  };
}
const mine = () => world?.units.find((u) => u.id === id);

function effects(events: FX[]) {
  const me = mine();
  if (!me) return;
  for (const e of events) {
    view.event(e, id);
    hud.event(e, id);
    audio.event(e, me, yaw);
  }
}
async function start() {
  if (loading) return;
  loading = true;
  const seats = solo(pref.model, pref.stage, pref.squad);
  try {
    note(tr("Đang tải trận…", "Loading battle…"));
    await Promise.all(seats.map((s) => loadModel(s.model)));
    if (screen !== "solo") return;
    game = new Game(seats, "solo", pref.stage);
    world = game.w;
    yaw = 0;
    note("");
    go("play");
    lock();
  } catch (e) {
    fail(e);
  } finally {
    loading = false;
  }
}
function choose(value: number) {
  pref.model = (value + fleet.length) % fleet.length;
  if (pref.nation === -2 && pref.model < 12) pref.nation = -1;
  if (pref.nation >= 0) pref.nation = fleet[pref.model].country;
  render();
}
async function action(cmd: string) {
  const [a, arg] = cmd.split(":");
  audio.unlock().catch(fail);
  audio.play("click", 0.17, 1.6);
  switch (a) {
    case "back":
      home();
      break;
    case "audio":
      audio.muted = !audio.muted;
      audio.volume();
      render();
      note(
        audio.muted
          ? tr("Đã tắt tiếng", "Muted")
          : tr("Đã bật tiếng", "Sound on"),
      );
      break;
    case "lang":
      pref.en = !pref.en;
      localStorage.lang = pref.en ? "en" : "vi";
      render();
      break;
    case "help":
    case "settings":
    case "credits":
      show(a);
      break;
    case "close":
      modal.close();
      lock();
      break;
    case "solo":
    case "garage":
    case "online":
      go(a);
      break;
    case "next":
    case "prev":
      {
        const rows = fleet.filter((m) =>
          pref.nation === -2
            ? m.id >= 12
            : pref.nation === -1 || pref.nation === m.country,
        );
        const i = rows.findIndex((m) => m.id === pref.model);
        choose(
          rows[(i + (a === "next" ? 1 : -1) + rows.length) % rows.length].id,
        );
      }
      break;
    case "pick":
      choose(+arg);
      break;
    case "plus":
    case "minus":
      pref.squad = clamp(pref.squad + (a === "plus" ? 1 : -1), 0, 5);
      render();
      break;
    case "start":
      await start();
      break;
    case "retry":
      if (world?.winner === 0) pref.stage = (pref.stage + 1) % 5;
      world = game = undefined;
      go("solo");
      break;
    case "create":
    case "join": {
      if (!pref.name.trim())
        return note(tr("Nhập biệt danh", "Enter your name"));
      if (a === "join" && !/^[A-HJ-NP-Z2-9]{6}$/.test(pref.code))
        return note(tr("Mã phòng gồm 6 ký tự", "Enter a six-character code"));
      localStorage.nickname = pref.name;
      tries = 0;
      note(tr("Đang kết nối…", "Connecting…"));
      connect(
        a === "create" ? "new" : pref.code,
        a === "join"
          ? sessionStorage.getItem("iron-" + pref.code) || undefined
          : undefined,
      );
      break;
    }
    case "copy": {
      const link = location.href;
      try {
        await navigator.clipboard.writeText(link);
        note(tr("Đã sao chép liên kết mời", "Invite link copied"));
      } catch {
        window.prompt(tr("Liên kết mời", "Invite link"), link);
      }
      break;
    }
    case "kick":
      send({ type: a, id: arg });
      break;
    case "bot":
    case "team":
      send({ type: a, team: +arg });
      break;
    case "ready":
    case "launch": {
      if (!lobby) break;
      const snapshot = lobby;
      await Promise.all(snapshot.users.map((u) => loadModel(u.model)));
      if (
        lobby &&
        lobby.state === "lobby" &&
        lobby.mode === snapshot.mode &&
        lobby.users.every((u) =>
          snapshot.users.some(
            (prev) =>
              prev.id === u.id &&
              prev.model === u.model &&
              prev.team === u.team,
          ),
        )
      )
        send({ type: a === "launch" ? "start" : "ready" });
      else
        note(
          tr(
            "Phòng vừa thay đổi. Hãy thử lại.",
            "Room changed. Please try again.",
          ),
        );
      break;
    }
    case "again":
      send({ type: a });
      break;
  }
}
document.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
    "button[data-do]",
  );
  if (btn) action(btn.dataset.do!).catch(fail);
});
document.addEventListener("input", (e) => {
  const el = e.target as HTMLInputElement,
    v = el.value;
  switch (el.id) {
    case "name":
      pref.name = v;
      break;
    case "code":
      pref.code = v.trim().toUpperCase();
      break;
    case "sense":
      pref.sense = +v;
      localStorage.sense = v;
      break;
    case "shake":
      pref.shake = +v;
      view.strength = +v;
      localStorage.shake = v;
      break;
    case "quality":
      pref.quality = view.quality = +v;
      view.resize();
      localStorage.quality = v;
      break;
    case "nation":
      pref.nation = +v;
      if (+v === -2) pref.model = 12;
      else if (+v >= 0) pref.model = fleet.find((t) => t.country === +v)!.id;
      render();
      break;
    case "compare":
      pref.compare = +v;
      render();
      break;
    case "mode":
      send({ type: "mode", mode: v });
      break;
    case "roomModel":
      pref.model = +v;
      send({ type: "pick", model: +v });
      break;
  }
});
modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  modal.close();
  lock();
});
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onmousedown = (e) => {
  if (modal.open) return;
  if (screen === "garage" || screen === "solo") {
    drag = true;
    return;
  }
  if (screen !== "play") return;
  if (!document.pointerLockElement) {
    note("");
    lock();
    return;
  }
  if (!e.button) {
    fire = true;
    tap = true;
  }
  if (e.button === 2) zoom = zoom >= 3 ? 1 : 5;
};
addEventListener("mouseup", () => {
  fire = false;
  drag = false;
});
addEventListener("mousemove", (e) => {
  if (drag) {
    view.angle -= e.movementX * 0.009;
    view.tilt = clamp(view.tilt + e.movementY * 0.029, 0.86, 8);
  }
  if (screen !== "play" || !document.pointerLockElement || modal.open) return;
  const factor = (0.0022 * pref.sense) / (zoom >= 3 ? zoom : 1);
  yaw = delta(yaw + e.movementX * factor);
  pitch = clamp(pitch - e.movementY * factor, -0.32, 0.48);
});
canvas.onwheel = (e) => {
  if (screen === "play")
    zoom = clamp(zoom * Math.pow(1.31, -Math.sign(e.deltaY)), 0.72, 9);
  if (screen === "garage" || screen === "solo")
    view.radius = clamp(view.radius + Math.sign(e.deltaY) * 0.6, 6, 16);
};
addEventListener("keydown", (e) => {
  if (modal.open || /SELECT|INPUT/.test((e.target as HTMLElement).tagName))
    return;
  const k = e.code;
  if (k === "KeyM" && !e.repeat) action("audio");
  if (screen !== "play") return;
  e.preventDefault();
  keys.add(k);
  if (e.repeat) return;
  if (k === "Escape") show("settings");
  if (k === "KeyE") smoke = true;
  if (k === "Space") tap = true;
  if (k === "Digit1" || k === "Digit2") he = k === "Digit2";
  if (k === "KeyR" || k === "KeyF")
    cruise = clamp(cruise + (k === "KeyR" ? 0.5 : -0.5), -1, 1);
  if (k === "KeyW" || k === "KeyS") cruise = 0;
  if (k === "AltLeft") {
    gunYaw = yaw;
    free = true;
  }
});
addEventListener("keyup", (e) => {
  keys.delete(e.code);
  if (e.code === "AltLeft" && free) {
    yaw = gunYaw;
    free = false;
  }
});
addEventListener("blur", () => {
  release();
  if (screen === "play" && !modal.open && !lobby) show("settings");
});
document.addEventListener("pointerlockchange", () => {
  if (!document.pointerLockElement && screen === "play" && !modal.open)
    show("settings");
});
function command() {
  if (modal.open) return idle(mine()?.yaw);
  const down = (k: string) => +keys.has(k);
  return {
    gas: down("KeyW") - down("KeyS") || cruise,
    turn: down("KeyD") - down("KeyA"),
    yaw: delta(free ? gunYaw : yaw),
    pitch,
    fire: fire || tap || keys.has("Space"),
    he,
    smoke,
  };
}
function loop(now: number) {
  requestAnimationFrame(loop);
  const dt = clamp((now - last) * 0.001, 0.001, 0.19);
  last = now;
  fps += (1 / dt - fps) * 0.06;
  if (screen === "play" && world) {
    if (game && !modal.open) {
      dtSum += dt;
      while (dtSum >= STEP) {
        game.inputs.set(id, command());
        game.step();
        smoke = tap = false;
        dtSum -= STEP;
        effects(game.drain());
        if (world.winner >= 0) {
          go("result");
          return;
        }
      }
    }
    const cmd = command();
    if (
      lobby &&
      socket?.readyState === WebSocket.OPEN &&
      socket.bufferedAmount < 1024 &&
      (now - sendTime >= 49 || ((tap || smoke) && now - sendTime >= 27))
    ) {
      send({ type: "input", ...cmd });
      smoke = tap = false;
      sendTime = now;
    }
    const frame =
      lobby && motion.ready ? motion.sample(now, dt, id, cmd) : world;
    const me = frame.units.find((u) => u.id === id);
    const t = me?.hp
      ? me
      : frame.units.find((u) => u.team === me?.team && u.hp) || me;
    if (!t || !me) return;
    if (!me.hp) {
      yaw = t.yaw;
      pitch = t.pitch;
    }
    view.draw(dt, frame, t, pref.model, yaw, pitch, zoom, false);
    hud.draw(frame, t, me, view, tr, zoom, he, fps);
    audio.move(modal.open ? undefined : t);
  } else if (!document.hidden && now - lastMenu > 31) {
    lastMenu = now;
    view.draw(
      dt,
      undefined,
      undefined,
      pref.model,
      0,
      0,
      1,
      screen === "garage" || screen === "solo",
    );
  }
}
let lastMenu = 0;
async function init() {
  view = new View();
  view.quality = pref.quality;
  view.strength = pref.shake;
  view.resize();
  await Promise.all([loadModel(0), document.fonts.load("24px Oswald")]);
  render();
  requestAnimationFrame(loop);
}
init().catch((e) => {
  panel.innerHTML =
    '<div class="boot">IRON DUSK<br>WebGL 2 · ' +
    tr("Tải lại trang", "Reload") +
    "</div>";
  fail(e);
});
