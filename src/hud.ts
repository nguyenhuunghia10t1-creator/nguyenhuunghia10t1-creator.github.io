import { fleet, map, dist, shortName } from "./catalog";
import { visible, type FX, type World, type Unit } from "./game";
import type { View } from "./view";
export type Translate = (vi: string, en: string) => string;
const canvas = document.querySelector<HTMLCanvasElement>("#hud")!,
  g = canvas.getContext("2d")!;
const landmarks = map.filter((p) => p.type !== "oak");
const white = "#f3f0df",
  gold = "#f4cd8d",
  cyan = "#89e2ea",
  red = "#ff8a73",
  bg = "#111714d9";
function text(
  s: string,
  x: number,
  y: number,
  size: number,
  c = white,
  align: CanvasTextAlign = "center",
) {
  g.font = "bold " + size + "px Arial";
  g.textAlign = align;
  g.fillStyle = c;
  g.shadowColor = "#111";
  g.shadowBlur = 5;
  g.fillText(s, x, y);
  g.shadowBlur = 0;
}
function rect(x: number, y: number, w: number, h: number, c = bg) {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
}
function dot(x: number, y: number, r: number, c: string, stroke = false) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.strokeStyle = g.fillStyle = c;
  g.lineWidth = 1.75;
  stroke ? g.stroke() : g.fill();
}
const labels: Record<string, [string, string]> = {
  bounce: ["NẢY ĐẠN", "RICOCHET"],
  block: ["KHÔNG XUYÊN", "NO PENETRATION"],
  breached: ["XUYÊN GIÁP", "PENETRATED"],
  saved: ["GIÁP ĐÃ CHẶN", "ARMOR BLOCKED"],
  deflected: ["ĐÃ ĐẨY LỆCH ĐẠN", "DEFLECTED"],
  track: ["ĐỨT XÍCH", "TRACKED"],
  fire: ["BỐC CHÁY", "ON FIRE"],
  kill: ["HẠ GỤC", "DESTROYED"],
  rack: ["VĂNG THÁP", "AMMO RACK"],
  burn: ["", ""],
  hit: ["", ""],
};
export class HUD {
  hits: (FX & { born: number })[] = [];
  event(e: FX, id: string) {
    if (e.who === id && labels[e.kind])
      this.hits.push({ ...e, born: performance.now() });
    else if (e.target === id && e.armor)
      this.hits.push({
        ...e,
        kind: e.amount
          ? "breached"
          : e.kind === "block"
            ? "saved"
            : "deflected",
        born: performance.now(),
      });
  }
  draw(
    w: World,
    t: Unit,
    me: Unit,
    v: View,
    tr: Translate,
    zoom: number,
    he: boolean,
    fps: number,
  ) {
    const W = innerWidth,
      H = innerHeight,
      x = W / 2,
      y = H / 2,
      s = Math.min(1.25, Math.max(0.79, W / 1500));
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    g.clearRect(0, 0, W, H);
    const time = Math.ceil(Math.max(0, w.time)),
      clock = Math.floor(time / 60) + ":" + String(time % 60).padStart(2, "0");
    const a = w.units.filter((u) => u.hp && !u.team).length,
      b = w.units.filter((u) => u.hp && u.team).length;
    rect(x - 169, 18, 338, 51);
    text(String(w.mode === "solo" ? a : w.score[0]), x - 123, 53, 27, cyan);
    text(String(w.mode === "solo" ? b : w.score[1]), x + 123, 53, 27, red);
    text(clock, x, 51, 24);
    text(
      w.mode === "rounds"
        ? tr("HIỆP ", "ROUND ") + w.round
        : w.over
          ? tr("HIỆP PHỤ", "OVERTIME")
          : w.mode === "solo"
            ? tr("CHIẾN DỊCH", "CAMPAIGN")
            : tr("ĐẤU ĐỘI", "TEAM DEATHMATCH"),
      x,
      88,
      12,
    );
    text("ESC  /  " + tr("Tùy chọn", "Options"), 24, 37, 14, white, "left");
    text(Math.round(fps) + " FPS", W - 24, 37, 13, white, "right");
    const r = 86 * s,
      mx = W - r - 25,
      my = H - r - 26;
    rect(mx - r - 4, my - r - 4, 2 * r + 8, 2 * r + 8);
    for (const p of landmarks)
      if (!w.broken.includes(p.id))
        rect(
          mx + ((p.x - p.w) * r) / 300,
          my + ((p.z - p.d) * r) / 300,
          Math.max(1, (p.w * r) / 150),
          Math.max(1, (p.d * r) / 150),
          "#96968366",
        );
    for (const u of w.units) {
      const friend = u.team === me.team;
      if (!u.hp || (!friend && (dist(t, u) > 245 || !visible(w, t, u))))
        continue;
      const c = u === t ? white : friend ? cyan : red;
      dot(mx + (u.x * r) / 300, my + (u.z * r) / 300, u === t ? 4.7 : 3.3, c);
      if (u === t) continue;
      const pt = v.project(u.x, 4.3, u.z);
      if (!pt.visible) continue;
      text(u.name + "  ·  " + shortName(u.model), pt.x, pt.y - 12, 12, c);
      rect(pt.x - 31, pt.y - 6, 62, 5);
      rect(pt.x - 30, pt.y - 5, (60 * u.hp) / fleet[u.model].hp, 3, c);
    }
    const k = fleet[t.model];
    rect(24, H - 122, 269, 96);
    text(
      shortName(t.model),
      41,
      H - 94,
      shortName(t.model).length > 14 ? 14 : 19,
      white,
      "left",
    );
    text(Math.round(t.hp) + " / " + k.hp, 274, H - 94, 15, gold, "right");
    rect(41, H - 80, 232, 8, "#ffffff30");
    rect(41, H - 80, (232 * t.hp) / k.hp, 8, t.hp < k.hp * 0.3 ? red : cyan);
    text(
      Math.round(Math.abs(t.v) * 3.6) + " km/h",
      41,
      H - 46,
      16,
      white,
      "left",
    );
    text(
      tr("Hạ ", "Kills ") +
        me.k +
        "     " +
        tr("Sát thương ", "DMG ") +
        me.damage,
      274,
      H - 46,
      13,
      white,
      "right",
    );
    const f = v.project(
      t.x + Math.sin(t.yaw) * 90,
      2.05 + Math.tan(t.pitch) * 90,
      t.z - Math.cos(t.yaw) * 90,
    );
    if (zoom >= 3) {
      const grad = g.createRadialGradient(x, y, H * 0.28, x, y, H * 0.67);
      grad.addColorStop(0, "#0000");
      grad.addColorStop(1, "#000e");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H);
    }
    dot(x, y, 2, white);
    dot(x, y, 18, "#fff8", true);
    for (const j of [-1, 1]) {
      rect(x + j * 27 - 6, y - 1, 12, 2, white);
      rect(x - 1, y + j * 27 - 6, 2, 12, white);
    }
    if (f.visible) dot(f.x, f.y, 9, t.reload ? gold : cyan, true);
    text(
      t.reload ? t.reload.toFixed(1) + " s" : tr("SẴN SÀNG", "READY"),
      x,
      y + 56,
      13,
      t.reload ? gold : cyan,
    );
    rect(x - 176, H - 75, 352, 44);
    text("[1] AP     [2] HE", x - 108, H - 48, 13);
    text(he ? "HE" : "AP", x - 26, H - 48, 16, gold);
    text(
      "[E] " +
        tr("Khói", "Smoke") +
        (t.smoke ? " " + Math.ceil(t.smoke) + "s" : ""),
      x + 49,
      H - 48,
      14,
      t.smoke ? white : cyan,
    );
    text(zoom.toFixed(1) + "×", x + 141, H - 48, 14);
    text(
      [
        t.track ? tr("ĐỨT XÍCH ", "TRACKED ") + Math.ceil(t.track) : "",
        t.burn ? tr("ĐANG CHÁY", "ON FIRE") : "",
        t.shield ? tr("BẢO VỆ", "SHIELD") : "",
      ].join("  "),
      x,
      H - 106,
      18,
      red,
    );
    if (!me.hp)
      text(
        w.mode === "teams"
          ? tr("Hồi sinh sau ", "Respawn in ") + Math.ceil(me.dead) + "s"
          : tr("Đang theo dõi đồng đội", "Spectating teammate"),
        x,
        H * 0.69,
        23,
      );
    if (w.wait)
      text(
        (w.winner === 2
          ? tr("Hòa", "Draw")
          : w.winner === me.team
            ? tr("Thắng hiệp", "Round won")
            : tr("Thua hiệp", "Round lost")) +
          "  ·  " +
          Math.ceil(w.wait),
        x,
        y - 88,
        30,
      );
    this.hits = this.hits.filter((e) => {
      const age = (performance.now() - e.born) / 1000;
      if (age > 1.3) return false;
      g.globalAlpha = Math.min(1, (1.3 - age) * 3);
      const saved = e.target === me.id;
      text(
        (e.amount ? "−" + e.amount + "  " : "") + tr(...labels[e.kind]),
        saved ? x - 92 : x + 92,
        y - 26 - age * 52,
        19,
        saved ? (e.amount ? red : cyan) : e.amount ? gold : white,
        saved ? "right" : "left",
      );
      if (e.armor)
        text(
          (e.crown ? tr("Tháp", "Turret") : tr("Thân", "Hull")) +
            tr(" · Giáp hiệu dụng ", " · Effective armor ") +
            e.armor,
          saved ? x - 92 : x + 92,
          y - 6 - age * 52,
          14,
          saved ? (e.amount ? red : cyan) : white,
          saved ? "right" : "left",
        );
      g.globalAlpha = 1;
      return true;
    });
  }
}
