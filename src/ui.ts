import { profiles } from "./armor";
import { fleet, nations, stages, shortName } from "./catalog";
import type { Seat, World, Mode } from "./game";
export type Screen =
  "home" | "garage" | "solo" | "online" | "room" | "result" | "play";
export const pref = {
  en: localStorage.lang === "en",
  model: 0,
  nation: -1,
  compare: 2,
  stage: 0,
  squad: 1,
  code:
    new URLSearchParams(location.search)
      .get("room")
      ?.toUpperCase()
      .slice(0, 6) || "",
  name: localStorage.nickname || "",
  quality: Number(localStorage.quality ?? 2),
  shake: Number(localStorage.shake ?? 0.62),
  sense: Number(localStorage.sense ?? 1),
};
export const tr = (v: string, e: string) => (pref.en ? e : v);
export type Lobby = {
  room: string;
  host: string;
  users: Seat[];
  mode: Mode;
  state: string;
};
const icons: Record<string, string> = {
  play: "M7 4l13 8-13 8z",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M22 21v-2a4 4 0 0 0-3-4M16 3a4 4 0 0 1 0 8",
  garage: "M3 21V8l9-5 9 5v13M6 21V10h12v11M7 14h10M7 18h10",
  settings:
    "M4 6h7m4 0h5M4 12h3m4 0h9M4 18h10m4 0h2M11 4v4h4V4zM7 10v4h4v-4zM14 16v4h4v-4z",
  audio: "M3 9v6h4l6 5V4L7 9H3 M16 8q4 4 0 8 M19 5q7 7 0 14",
  mute: "M3 9v6h4l6 5V4L7 9H3 M16 9l6 6m0-6-6 6",
  next: "M8 5l7 7-7 7",
  prev: "M16 5l-7 7 7 7",
  back: "M20 12H4m8-8-8 8 8 8",
  copy: "M8 8h12v13H8zM16 5V3H4v14h1",
  close: "M5 5l14 14M19 5 5 19",
  help: "M3 5h18v14H3zM6 9h1m2 0h1m2 0h1m2 0h2m-9 6h8",
};
const svg = (id: string) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true"><path d="' +
  icons[id] +
  '"/></svg>';
export const btn = (action: string, label: string, style = "", title = "") =>
  '<button data-do="' +
  action +
  '" class="' +
  style +
  '" ' +
  (title ? 'aria-label="' + title + '" title="' + title + '"' : "") +
  ">" +
  label +
  "</button>";
const opt = (i: string | number, name: string, sel: boolean) =>
  '<option value="' +
  i +
  '" ' +
  (sel ? "selected" : "") +
  ">" +
  name +
  "</option>";
const clean = (s: string) => s.replace(/[<>"&']/g, "");
const models = (id: number) =>
  fleet.map((m) => opt(m.id, m.name, id === m.id)).join("");
const title = (a: string, b: string) =>
  '<div class="eyebrow">' + a + "</div><h2>" + b + "</h2>";
const flag = (i: number) => nations[i][+pref.en];
const rules = (mode: Mode) =>
  mode === "teams"
    ? tr("Đấu đội · 8 phút / 15 điểm", "Team deathmatch · 8 min / 15 points")
    : tr("Đấu loại · Thắng 3 hiệp", "Elimination · First to 3");
export function layout(
  screen: Screen,
  muted: boolean,
  id: string,
  l?: Lobby,
  w?: World,
) {
  const { model, nation, stage, squad, compare } = pref,
    m = fleet[model];
  const toolbar =
    '<div class="toolbar">' +
    btn("lang", pref.en ? "VI" : "EN", "", tr("Tiếng Anh", "Vietnamese")) +
    btn("audio", svg(muted ? "mute" : "audio"), "", tr("Âm thanh", "Sound")) +
    btn("settings", svg("settings"), "", tr("Cài đặt", "Settings")) +
    "</div>";
  const head =
    "<header>" +
    (screen === "home"
      ? '<div class="brand"><img src="./crest.svg" alt="">ASHEN VILLAGE</div>'
      : btn(
          "back",
          svg("back") +
            (l ? tr("Rời phòng", "Leave room") : tr("Trang chủ", "Home")),
          "ghost",
        )) +
    toolbar +
    "</header>";
  const foot =
    '<footer><div class="row">' +
    btn("help", svg("help") + tr("Điều khiển", "Controls"), "ghost") +
    btn("credits", tr("Tác giả", "Credits"), "ghost") +
    "</div><span>IRON DUSK　 /　 2.2</span></footer>";
  const preview =
    '<aside class="preview"><small>' +
    flag(m.country) +
    "　 /　 " +
    String(model + 1).padStart(2, "0") +
    " — " +
    fleet.length +
    '</small><div class="row">' +
    btn("prev", svg("prev"), "", tr("Xe trước", "Previous")) +
    "<strong>" +
    m.name +
    "</strong>" +
    btn("next", svg("next"), "", tr("Xe sau", "Next")) +
    "</div></aside>";
  let html = "";
  if (screen === "home") {
    const item = (id: string, icon: string, t: string, style = "") =>
      btn(id, svg(icon) + t + svg("next"), "big " + style);
    html =
      '<div class="hero"><div class="eyebrow">' +
      tr("Mặt trận châu Âu", "European front") +
      '　 /　 1944</div><h1>IRON<span>DUSK</span></h1><div class="nav">' +
      item("solo", "play", tr("Chơi đơn", "Campaign"), "primary") +
      item("online", "users", tr("Chơi cùng bạn", "Multiplayer")) +
      item("garage", "garage", tr("Gara xe", "Garage")) +
      "</div></div>" +
      preview;
  } else if (screen === "garage" || screen === "solo") {
    const garage = screen === "garage";
    const stats = (i: number) => [
      fleet[i].hp,
      fleet[i].damage,
      fleet[i].speed,
      fleet[i].cycle,
      profiles[i].guard,
      profiles[i].power,
    ];
    const bars = stats(model)
      .map(
        (v, i) =>
          '<div class="bar"><span>' +
          [
            tr("Độ bền", "Health"),
            tr("Sát thương", "Damage"),
            tr("Tốc độ", "Speed"),
            tr("Nạp lại", "Reload"),
            tr("Giáp gốc", "Base armor"),
            tr("Sức xuyên", "Penetration"),
          ][i] +
          '</span><i style="--v:' +
          (100 * v) / [200, 80, 22, 7, 100, 100][i] +
          '%"></i><b>' +
          v +
          (i === 3 ? "s" : "") +
          "</b></div>",
      )
      .join("");
    html =
      '<section class="sheet config">' +
      title(
        garage
          ? tr(
              "Bộ sưu tập / " + fleet.length + " xe",
              "Collection / " + fleet.length + " vehicles",
            )
          : tr("Chiến dịch · Màn ", "Campaign · Stage ") + (stage + 1) + " / 5",
        garage ? shortName(model) : (stages[stage][+pref.en] as string),
      ) +
      '<select id="nation" aria-label="Country">' +
      opt(-1, tr("Tất cả quốc gia", "All nations"), nation === -1) +
      opt(-2, tr("★ 12 xe mới", "★ 12 new vehicles"), nation === -2) +
      nations.map((n, i) => opt(i, flag(i), i === nation)).join("") +
      '</select><div class="picker">' +
      fleet
        .filter((t) =>
          nation === -2 ? t.id >= 12 : nation === -1 || t.country === nation,
        )
        .map((t) =>
          btn(
            "pick:" + t.id,
            "<em>" + nations[t.country][2] + "</em>" + shortName(t.id),
            t.id === model ? "on" : "",
          ),
        )
        .join("") +
      '</div><div class="bars">' +
      bars +
      '</div><div class="stack">' +
      (garage
        ? "<label>" +
          tr("So sánh với", "Compare with") +
          '<select id="compare">' +
          models(compare) +
          "</select></label><small>" +
          stats(compare)
            .map((v, i) => v + (i === 3 ? "s" : ""))
            .join("  /  ") +
          "</small>" +
          btn("solo", tr("Chọn xe và chơi", "Select and play"), "primary")
        : '<div class="spread"><small>' +
          tr("Đồng minh", "Allies") +
          "　" +
          squad +
          "　 /　 " +
          stages[stage][2].length +
          tr(" địch", " enemies") +
          '</small><div class="row">' +
          btn("minus", "−") +
          btn("plus", "+") +
          "</div></div>" +
          btn("start", tr("Vào trận", "Deploy"), "big primary")) +
      "</div></section>" +
      preview;
  } else if (screen === "online") {
    html =
      '<section class="sheet center narrow">' +
      title("Ashen Village", tr("Chơi cùng bạn", "Multiplayer")) +
      '<div class="stack"><label>' +
      tr("Biệt danh", "Nickname") +
      '<input id="name" maxlength="18" value="' +
      clean(pref.name) +
      '" placeholder="' +
      tr("Nhập tên của bạn", "Enter a name") +
      '"></label>' +
      btn(
        "create",
        tr("Tạo phòng riêng", "Create private room"),
        "primary big",
      ) +
      "<hr><label>" +
      tr("Mã phòng", "Room code") +
      '<input id="code" maxlength="6" placeholder="AB7K2X" value="' +
      clean(pref.code) +
      '" style="text-transform:uppercase;letter-spacing:.2em"></label>' +
      btn("join", tr("Vào phòng", "Join room"), "big") +
      "<p>" +
      tr(
        "2–8 người · Mời bằng liên kết hoặc mã phòng.",
        "2–8 players · Invite with a link or room code.",
      ) +
      "</p></div></section>";
  } else if (screen === "room" && l) {
    const me = l.users.find((u) => u.id === id)!,
      host = id === l.host;
    const team = (i: number) => {
      const players = l.users.filter((u) => u.team === i);
      return (
        '<div class="team ' +
        (i ? "red" : "") +
        '"><div class="spread"><h3>' +
        (i ? tr("Đội đỏ", "Red team") : tr("Đội xanh", "Blue team")) +
        "</h3>" +
        players.length +
        " / 4</div>" +
        players
          .map(
            (u) =>
              '<div class="member"><span>' +
              (l.host === u.id ? "★ " : "") +
              clean(u.name) +
              (u.id === id ? " •" : "") +
              "</span><span>" +
              shortName(u.model) +
              '</span><span class="ok">' +
              (u.offline ? "↻" : u.ready ? "✓" : "…") +
              "</span>" +
              (host && u.id !== id
                ? btn("kick:" + u.id, "×", "", tr("Xóa", "Remove"))
                : "") +
              "</div>",
          )
          .join("") +
        '<div class="row">' +
        (players.length < 4 && me.team !== i
          ? btn("team:" + i, tr("Vào đội", "Join team"))
          : "") +
        (host && players.length < 4
          ? btn("bot:" + i, tr("+ Thêm bot", "+ Add bot"))
          : "") +
        "</div></div>"
      );
    };
    html =
      '<section class="sheet center"><div class="spread wrap"><div class="row"><span class="code">' +
      l.room +
      "</span>" +
      btn("copy", svg("copy") + tr("Sao chép link", "Copy link")) +
      "</div><div>" +
      (host
        ? '<select id="mode">' +
          ["teams", "rounds"]
            .map((k) => opt(k, rules(k as Mode), k === l.mode))
            .join("") +
          "</select>"
        : rules(l.mode)) +
      '</div></div><div class="tabs">' +
      team(0) +
      team(1) +
      '</div><div class="spread wrap"><div><select id="roomModel">' +
      models(me.model) +
      '</select></div><div class="row">' +
      btn(
        "ready",
        me.ready ? tr("Hủy sẵn sàng", "Cancel ready") : tr("Sẵn sàng", "Ready"),
        me.ready ? "on" : "",
      ) +
      (host
        ? btn("launch", tr("Bắt đầu trận", "Start battle"), "primary")
        : "") +
      "</div></div></section>";
  } else if (screen === "result" && w) {
    const me = w.units.find((u) => u.id === id)!,
      win = w.winner === me.team;
    const units = [...w.units].sort(
      (a, b) => b.k - a.k || b.damage - a.damage || a.d - b.d,
    );
    html =
      '<section class="sheet center">' +
      title(
        "Ashen Village · " +
          (w.mode === "solo"
            ? tr("Màn ", "Stage ") + (stage + 1)
            : w.score.join(" — ")),
        w.winner === 2
          ? tr("Hòa", "Draw")
          : win
            ? tr("Chiến thắng", "Victory")
            : tr("Thất bại", "Defeat"),
      ) +
      "<table><thead><tr>" +
      [
        tr("Người chơi", "Player"),
        tr("Xe", "Vehicle"),
        tr("Hạ", "Kills"),
        tr("Bị loại", "Deaths"),
        tr("Sát thương", "Damage"),
      ]
        .map((s) => "<th>" + s + "</th>")
        .join("") +
      "</tr></thead><tbody>" +
      units
        .map(
          (u, i) =>
            '<tr style="color:var(--' +
            (u.team ? "red" : "cyan") +
            ')"><td>' +
            (i ? "" : "★ MVP　") +
            (u.id === id ? tr("Bạn", "You") : clean(u.name)) +
            "</td><td>" +
            fleet[u.model].name +
            "</td><td>" +
            u.k +
            "</td><td>" +
            u.d +
            "</td><td>" +
            u.damage +
            "</td></tr>",
        )
        .join("") +
      '</tbody></table><br><div class="row">' +
      (l
        ? l.host === id
          ? btn("again", tr("Tái đấu", "Rematch"), "primary")
          : tr("Đang chờ chủ phòng", "Waiting for host")
        : btn(
            "retry",
            win
              ? stage === 4
                ? tr("Chiến dịch mới", "New campaign")
                : tr("Màn tiếp theo", "Next stage")
              : tr("Thử lại", "Retry"),
            "primary",
          )) +
      "</div></section>";
  }
  return head + html + foot;
}
export function popup(kind: string, playing: boolean, online: boolean) {
  const titleText =
    kind === "help"
      ? tr("Điều khiển", "Controls")
      : kind === "credits"
        ? tr("Tác giả", "Credits")
        : tr("Cài đặt", "Settings");
  const body =
    kind === "help"
      ? [
          ["W / S · A / D", tr("Tiến, lùi · Xoay xe", "Drive · Turn")],
          ["R / F", tr("Ga tự động", "Cruise control")],
          [tr("Chuột trái / Space", "LMB / Space"), tr("Bắn", "Fire")],
          [
            tr("Chuột phải / Cuộn", "RMB / Wheel"),
            tr("Ống ngắm / Zoom", "Optics / Zoom"),
          ],
          ["1 / 2", tr("Đạn AP / HE phá vật cản", "AP / HE for obstacles")],
          [
            tr("Giáp", "Armor"),
            tr(
              "Chặn / nảy đạn ⟶ giữ nguyên máu",
              "Block / ricochet ⟶ no HP lost",
            ),
          ],
          [
            tr("Giáp nghiêng", "Slope"),
            tr(
              "Tăng điểm giáp hiệu dụng khi va chạm xiên",
              "Angled impacts increase effective armor",
            ),
          ],
          ["E", tr("Tạo màn khói", "Smoke screen")],
          ["Alt", tr("Nhìn tự do", "Free look")],
          ["M / Esc", tr("Tắt tiếng / Tùy chọn", "Mute / Options")],
        ]
          .map(
            ([a, b]) => '<div class="spread"><b>' + a + "</b>" + b + "</div>",
          )
          .join("")
      : kind === "credits"
        ? '<p>IRON DUSK · VerdefSoft</p><p>Dry Field — Greg Zaal · Poly Haven (CC0)<br>Engine loop — Nayckron, qubodup (CC BY 3.0)<br>Sound effects — Kenney, Spring Spring (CC0)<br>Oswald — Oswald Project Authors (OFL)</p><a href="./CREDITS.txt" target="_blank" rel="noopener">' +
          tr("Nguồn và giấy phép", "Sources and licenses") +
          "</a>"
        : "<label>" +
          tr("Đồ họa", "Graphics") +
          '<select id="quality">' +
          [
            tr("Thấp", "Low"),
            tr("Trung bình", "Medium"),
            tr("Cao", "High"),
            "Ultra",
          ]
            .map((s, i) => opt(i, s, i === pref.quality))
            .join("") +
          "</select></label><label>" +
          tr("Độ nhạy", "Sensitivity") +
          '<input id="sense" type="range" min=".25" max="2" step=".05" value="' +
          pref.sense +
          '"></label><label>' +
          tr("Rung camera", "Camera shake") +
          '<input id="shake" type="range" min="0" max="1" step=".05" value="' +
          pref.shake +
          '"></label>' +
          btn("audio", tr("Bật / tắt tiếng", "Toggle audio")) +
          (playing
            ? "<p>" +
              (online
                ? tr("Trận online vẫn tiếp tục.", "Online match continues.")
                : tr("Đã tạm dừng.", "Paused.")) +
              "</p>" +
              btn("help", tr("Điều khiển", "Controls")) +
              btn("back", tr("Rời trận", "Leave battle"))
            : "");
  return (
    title("Iron Dusk", titleText) +
    '<div class="stack">' +
    body +
    btn(
      "close",
      playing ? tr("Tiếp tục", "Resume") : tr("Đóng", "Close"),
      "primary",
    ) +
    "</div>"
  );
}
