// Original art for Iron Dusk. All dimensions are in fictional scene units.
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { Document, NodeIO } from "@gltf-transform/core";
import { weld } from "@gltf-transform/functions";
import { bake } from "./bake.mjs";
import fs from "node:fs";
import { addBody, addCrown, outlineFor } from "./expansion.mjs";
const extra = JSON.parse(
  fs.readFileSync(new URL("../src/expansion.json", import.meta.url)),
);
fs.mkdirSync("public/fleet", { recursive: true });
// paint, secondary, wheel count, body height, length, roof width, cupola style, profile, gun length, equipment
const designs = [
  [0x616843, 0x474f31, 5, 1.72, 6.1, 1.2, "cast", 0.83, 4.7, "drums"],
  [0x515b43, 0x485039, 6, 1.87, 6.65, 1.35, "cast", 0.97, 5.95, "drums"],
  [0xb29d72, 0x88754d, 8, 1.92, 6.42, 1.45, "drum", 1.11, 5.43, "box"],
  [0xae9969, 0x786845, 8, 1.71, 5.93, 1.23, "facet", 0.99, 4.3, "skirts"],
  [0x68694c, 0x55573d, 6, 1.98, 5.75, 1.19, "cast", 1.1, 3.64, "packs"],
  [0x687048, 0x484f37, 6, 1.7, 6.56, 1.41, "cast", 0.96, 5.71, "packs"],
  [0x94784e, 0x51552f, 6, 1.6, 5.46, 1.01, "drum", 0.93, 2.74, "rivet"],
  [0x887545, 0x645037, 6, 1.73, 5.72, 1.19, "facet", 1.1, 4.48, "rivet"],
  [0x7c8260, 0x74694a, 8, 1.84, 5.4, 1.02, "cast", 1.05, 3.04, "apron"],
  [0x797548, 0x605937, 12, 2.08, 6.5, 0.99, "cast", 1.06, 2.64, "wrap"],
  [0x697257, 0x4c5046, 5, 1.63, 6.27, 1.23, "square", 0.94, 4.18, "box"],
  [0x536350, 0x676846, 11, 1.79, 7.45, 1.3, "square", 0.97, 4.35, "wrap"],
  ...extra.map((m) => [
    parseInt(m.paint, 16),
    parseInt(m.tone, 16),
    m.wheels,
    m.deck,
    m.length,
    m.width,
    m.shape,
    m.height,
    m.reach,
    m.kit,
  ]),
];
const tau = Math.PI * 2;
for (const [
  id,
  [paint, tone, N, H, L, W, shape, A, G, kit],
] of designs.entries()) {
  const spec = extra[id - 12];
  const doc = new Document(),
    buf = doc.createBuffer(),
    scene = doc.createScene(),
    io = new NodeIO();
  const dark = 0x292925,
    iron = 0x49453d,
    rim = 0x766957,
    cloth = 0x8b7757;
  let pos = [],
    norm = [],
    rgb = [],
    uv = [];
  // Sort small details to the end of the index stream. The renderer can
  // skip them for distant vehicles without a second download or GPU buffer.
  let detail = [],
    marking = false,
    turret = false;
  function put(g, x, y, z, c, rx = 0, ry = 0, rz = 0) {
    const { radiusTop, width, height, depth } = g.parameters || {};
    const fine =
      radiusTop !== undefined
        ? radiusTop < 0.087
        : width !== undefined && width * height * depth < 0.003;
    if (g.index) g = g.toNonIndexed();
    g.rotateX(rx);
    g.rotateY(ry);
    g.rotateZ(rz);
    g.translate(x, y, z);
    const p = g.attributes.position,
      n = g.attributes.normal,
      col = new T.Color(c);
    const code =
      c === paint || c === tone
        ? (id + 1 + (marking ? 12 : 0) + (spec ? 12 : 0)) * 16
        : 0;
    let side = false,
      horizontal = false;
    for (let i = 0; i < p.count; i++) {
      if (i % 3 === 0) {
        if (fine) detail.push(pos.length / 3);
        const ax = Math.abs(n.getX(i)),
          ay = Math.abs(n.getY(i)),
          az = Math.abs(n.getZ(i));
        side = ax > ay && ax > az;
        horizontal = ay > ax && ay > az;
      }
      const X = p.getX(i),
        Y = p.getY(i),
        Z = p.getZ(i),
        a = n.getX(i),
        b = n.getY(i),
        d = n.getZ(i);
      pos.push(X, Y, Z);
      norm.push(a, b, d);
      const v =
        (turret
          ? 0.81 + 0.19 * Math.min(1, Y * 3 + 0.4)
          : 0.55 + 0.45 * Math.min(1, Y * 0.69)) *
        (0.95 + 0.09 * b);
      rgb.push(col.r * v, col.g * v, col.b * v);
      uv.push((side ? Z : X) * 0.61 + code, (horizontal ? Z : Y) * 0.61);
    }
  }
  function part(name, x = 0, y = 0, z = 0) {
    bake(pos, norm, rgb);
    let near = pos.length / 3;
    for (let k = detail.length - 1; k >= 0; k--) {
      near -= 3;
      for (const attr of [pos, norm, rgb, uv]) {
        const stride = attr === uv ? 2 : 3;
        for (let j = 0; j < 3 * stride; j++) {
          const i = detail[k] * stride + j,
            t = near * stride + j;
          [attr[i], attr[t]] = [attr[t], attr[i]];
        }
      }
    }
    detail = [];
    const acc = (type, data) =>
      doc
        .createAccessor()
        .setBuffer(buf)
        .setType(type)
        .setArray(new Float32Array(data));
    const prim = doc
      .createPrimitive()
      .setAttribute("POSITION", acc("VEC3", pos))
      .setAttribute("NORMAL", acc("VEC3", norm))
      .setAttribute("COLOR_0", acc("VEC3", rgb))
      .setAttribute("TEXCOORD_0", acc("VEC2", uv));
    scene.addChild(
      doc
        .createNode(name)
        .setExtras({ near })
        .setMesh(doc.createMesh(name).addPrimitive(prim))
        .setTranslation([x, y, z]),
    );
    pos = [];
    norm = [];
    rgb = [];
    uv = [];
  }
  const box = (x, y, z, w, h, l, c, r = 0, a = 0, b = 0) =>
    put(
      r ? new RoundedBoxGeometry(w, h, l, 1, r) : new T.BoxGeometry(w, h, l),
      x,
      y,
      z,
      c,
      a,
      b,
    );
  const cyl = (x, y, z, r, h, c, axis = "y", n = 16, r2 = r) =>
    put(
      new T.CylinderGeometry(r, r2, h, n),
      x,
      y,
      z,
      c,
      axis === "z" ? Math.PI / 2 : 0,
      0,
      axis === "x" ? Math.PI / 2 : 0,
    );
  function shell(levels, segments, e, c, smooth = false) {
    const verts = [],
      loops = levels.map(([y, w, l, z, taper = 0]) =>
        Array.from({ length: segments }, (_, i) => {
          const a = (tau * (i + 0.5)) / segments,
            f = (t) => Math.sign(t) * Math.abs(t) ** e;
          return [
            w * f(Math.cos(a)) * (1 + taper * f(Math.sin(a))),
            y,
            z + l * f(Math.sin(a)),
          ];
        }),
      );
    for (let j = 1; j < loops.length; j++)
      for (let i = 0; i < segments; i++) {
        const k = (i + 1) % segments,
          a = loops[j - 1],
          b = loops[j];
        verts.push(...a[i], ...b[i], ...a[k], ...a[k], ...b[i], ...b[k]);
        if (j === loops.length - 1) verts.push(...b[k], ...b[i], 0, b[i][1], 0);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    g.computeVertexNormals();
    if (smooth) {
      const sums = new Map(),
        n = g.attributes.normal;
      for (let i = 0; i < n.count; i++) {
        const key = verts.slice(i * 3, i * 3 + 3).join(",");
        if (!sums.has(key)) sums.set(key, new T.Vector3());
        sums.get(key).add(new T.Vector3().fromBufferAttribute(n, i));
      }
      for (let i = 0; i < n.count; i++) {
        const v = sums.get(verts.slice(i * 3, i * 3 + 3).join(",")).normalize();
        n.setXYZ(i, v.x, v.y, v.z);
      }
    }
    put(g, 0, 0, 0, c);
  }
  const wrap = kit === "wrap",
    long = L / 2,
    b = wrap ? H - 0.17 : 1.15;
  const slope =
    spec?.slope ??
    [0.75, 0.66, 0.15, 0.28, 0.84, 0.65, 0.51, 0.44, 0.39, 0.14, 0.08, 0.17][
      id
    ];
  box(0, 0.8, 0, 2.16, 0.94, L - 0.8, tone, 0.14);
  const shoulder =
    spec?.shoulder ??
    [1.1, 1.19, 1.52, 1.34, 1.37, 1.46, 1.21, 1.26, 1.13, 1.09, 1.4, 1.1][id];
  const front = long - 0.17 - slope,
    back = long - 0.25;
  const stepped = [2, 3, 6, 7, 9, 10, 11].includes(id);
  shell(
    [
      [0.45, 0.97, long - 0.64, 0],
      [1.04, wrap ? 1.08 : 1.44, long - 0.08, 0],
      [1.18, wrap ? 1.08 : 1.49, long - 0.08, 0],
      ...(stepped
        ? [[1.36, shoulder, (back + front) / 2, (back - front) / 2]]
        : []),
      [H - 0.045, shoulder, (back + front) / 2, (back - front) / 2],
      [H, shoulder - 0.048, (back + front) / 2 - 0.035, (back - front) / 2],
    ],
    id === 8 ? 28 : 12,
    id === 8 ? 0.38 : 0.09,
    paint,
    id === 8,
  );
  const rail = (pts, r, color) => {
    const path = new T.CatmullRomCurve3(pts.map((q) => new T.Vector3(...q)));
    put(new T.TubeGeometry(path, pts.length * 3, r, 6, false), 0, 0, 0, color);
  };
  const hoop = (x, y, z, r, t, c, axis = "z") =>
    put(
      new T.TorusGeometry(r, t, 6, 18),
      x,
      y,
      z,
      c,
      axis === "y" ? Math.PI / 2 : 0,
      axis === "x" ? Math.PI / 2 : 0,
    );
  const fasteners = (x, y, z, w, count, c = iron) => {
    for (let j = 0; j < count; j++)
      cyl(x + (w * j) / (count - 1), y, z, 0.029, 0.032, c, "z", 6);
  };
  // Relief, hinges, lifting eyes and a cast hatch on the nose.
  const incline = Math.atan2(slope + 0.09, H - 1.18);
  const faceZ = (y) => -long + 0.08 + (y - 1.18) * Math.tan(incline);
  if (!stepped) {
    box(
      -0.48,
      H - 0.19,
      faceZ(H - 0.19) - 0.047,
      0.78,
      0.46,
      0.107,
      tone,
      0.052,
      incline,
    );
    for (const xx of [-0.66, -0.32]) {
      box(
        xx,
        H - 0.104,
        faceZ(H - 0.104) - 0.11,
        0.23,
        0.127,
        0.123,
        paint,
        0.026,
        incline,
      );
      box(
        xx,
        H - 0.091,
        faceZ(H - 0.104) - 0.174,
        0.16,
        0.042,
        0.037,
        0x181e1d,
        0,
        incline,
      );
    }
    cyl(
      0.54,
      H - 0.235,
      faceZ(H - 0.235) - 0.048,
      0.221,
      0.135,
      paint,
      "z",
      24,
      0.14,
    );
    cyl(0.54, H - 0.235, faceZ(H - 0.235) - 0.125, 0.093, 0.117, dark, "z");
  } else {
    box(-0.45, H - 0.205, -front - 0.034, 0.65, 0.22, 0.1, tone, 0.024);
    box(-0.45, H - 0.205, -front - 0.089, 0.41, 0.063, 0.037, 0x121417);
    fasteners(-0.92, H - 0.065, -front - 0.016, 1.84, 9);
    if (id !== 9) {
      cyl(0.58, H - 0.217, -front - 0.048, 0.18, 0.14, paint, "z", 18, 0.126);
      cyl(0.58, H - 0.217, -front - 0.13, 0.082, 0.134, dark, "z");
    }
  }
  for (const s of [-1, 1]) {
    box(0.84 * s, 0.93, -long + 0.086, 0.19, 0.213, 0.219, tone, 0.026);
    hoop(0.84 * s, 0.835, -long - 0.031, 0.115, 0.036, iron);
    box(0.82 * s, 1.14, long - 0.105, 0.21, 0.29, 0.201, tone);
    hoop(0.82 * s, 1.06, long + 0.025, 0.112, 0.037, iron);
    rail(
      [
        [s * 0.89, H + 0.01, -0.98],
        [s * 0.9, H + 0.132, -1.06],
        [s * 0.9, H + 0.14, -1.41],
        [s * 0.9, H + 0.01, -1.46],
      ],
      0.024,
      iron,
    );
    // Rear grille with inset fins
    box(s * 0.54, H + 0.018, long - 0.853, 0.952, 0.044, 0.942, dark);
    box(s * 0.46, 1.28, long - 0.059, 0.74, 0.386, 0.132, tone, 0.046);
    for (let j = 0; j < 5; j++)
      box(
        s * 0.46,
        1.14 + 0.066 * j,
        long + 0.011,
        0.61,
        0.038,
        0.075,
        iron,
        0,
        0.34,
      );
    if (id === 2) {
      cyl(s * 0.64, 1.53, long + 0.19, 0.16, 1.08, iron);
      cyl(s * 0.64, 2.064, long + 0.19, 0.214, 0.071, dark);
      cyl(s * 0.64, 1.21, long + 0.19, 0.242, 0.703, paint);
    }
  }
  if ([1, 2, 3, 10].includes(id)) {
    for (let j = -4; j <= 4; j++) {
      box(j * 0.178, 1.005, -long + 0.013, 0.166, 0.41, 0.101, iron);
      for (const y of [0.885, 1.1])
        box(j * 0.178, y, -long - 0.045, 0.172, 0.063, 0.052, rim);
    }
    box(0, 0.995, -long - 0.086, 1.72, 0.069, 0.052, tone);
  }
  for (const s of [-1, 1]) {
    const x = s * 1.38,
      span = L - 1.57,
      r = id === 2 ? 0.438 : Math.min(0.544, (span / N) * 0.51);
    for (let i = 0; i < N; i++) {
      const z = span * ((i + 0.5) / N - 0.5),
        xx = x - s * (id === 2 && i % 2 ? 0.159 : 0);
      cyl(xx, r + 0.1, z, r, 0.51, dark, "x", 22);
      cyl(xx + s * 0.26, r + 0.1, z, r * 0.88, 0.063, paint, "x", 22);
      cyl(xx + s * 0.3, r + 0.1, z, r * 0.61, 0.065, tone, "x");
      cyl(xx + s * 0.34, r + 0.1, z, r * 0.32, 0.104, paint, "x", 12);
      for (let j = 0; j < 8; j++)
        cyl(
          xx + s * 0.34,
          r + 0.1 + r * 0.46 * Math.sin((j * tau) / 8),
          z + r * 0.46 * Math.cos((j * tau) / 8),
          [0, 1, 5, 10].includes(id) ? 0.049 : 0.024,
          0.032,
          [0, 1, 5, 10].includes(id) ? dark : rim,
          "x",
          5,
        );
      if (id === 4 && i % 2 === 0) {
        const center = z + span / (2 * N);
        for (const side of [-1, 1])
          box(
            xx + s * 0.399,
            0.579,
            center + side * 0.164,
            0.084,
            0.134,
            0.532,
            paint,
            0.022,
            side * 0.8,
          );
        cyl(xx + s * 0.39, 1.03, center, 0.134, 0.123, iron, "x");
        box(xx + s * 0.409, 0.868, center, 0.093, 0.188, 0.36, paint);
      }
      if (id === 4 && i % 2 === 0)
        box(xx + s * 0.37, 0.73, z + 0.335, 0.12, 0.3, 0.52, tone, 0.04);
    }
    for (const u of [-1, 1]) {
      const z = u * (long - 0.47);
      cyl(x, b * 0.61, z, 0.37, 0.53, tone, "x", 20);
      cyl(x + s * 0.28, b * 0.61, z, 0.28, 0.06, iron, "x", 16);
      cyl(x + s * 0.33, b * 0.61, z, 0.115, 0.12, paint, "x", 10);
      for (let j = 0; j < 10; j++)
        cyl(
          x + s * 0.32,
          b * 0.61 + 0.206 * Math.sin((j * tau) / 10),
          z + 0.206 * Math.cos((j * tau) / 10),
          0.043,
          0.023,
          dark,
          "x",
          7,
        );
    }
    const path = [
      [-long + 0.89, 0.089],
      [long - 0.89, 0.089],
      [long - 0.19, b * 0.41],
      [long - 0.11, b * 0.72],
      [long - 0.25, b * 0.91],
      [long - 0.47, b],
      [-long + 0.47, b],
      [-long + 0.25, b * 0.93],
      [-long + 0.11, b * 0.71],
      [-long + 0.16, b * 0.44],
      [-long + 0.89, 0.089],
    ];
    for (let j = 1; j < path.length; j++) {
      const [z0, y0] = path[j - 1],
        [z1, y1] = path[j],
        l = Math.hypot(z1 - z0, y1 - y0),
        n = Math.ceil(l / 0.175),
        a = -Math.atan2(y1 - y0, z1 - z0);
      for (let i = 0; i < n; i++) {
        const f = (i + 0.5) / n,
          y = y0 + (y1 - y0) * f,
          z = z0 + (z1 - z0) * f;
        box(x, y, z, 0.635, 0.131, (0.96 * l) / n, iron, 0, a);
        box(
          x,
          y - 0.081 * Math.cos(a),
          z - 0.081 * Math.sin(a),
          0.68,
          0.04,
          0.055,
          rim,
          0,
          a,
        );
        cyl(x + s * 0.33, y, z, 0.04, 0.036, dark, "x", 6);
      }
    }
    if (kit === "rivet" || id === 5 || id === 3) {
      for (let j = -1; j <= 1; j++) {
        cyl(x, b - 0.213, j * 1.14, 0.147, 0.468, dark, "x");
        cyl(x + s * 0.238, b - 0.213, j * 1.14, 0.093, 0.058, tone, "x");
      }
    }
    if (id !== 9) box(x, b + 0.117, 0, 0.77, 0.079, L - 0.48, paint, 0.032);
    if (id === 9 || id === 11) {
      box(s * 1.76, b - 0.48, 0, 0.138, 1.01, L - 1.02, paint, 0.066);
      box(s * 1.85, b - 0.44, 0, 0.091, 0.812, 0.953, tone, 0.045);
      if (id === 11) hoop(s * 1.91, b - 0.44, 0, 0.346, 0.04, iron, "x");
      else
        for (let i = 0; i < 17; i++)
          box(s * 1.91, b - 0.51, 0.59 + i * 0.085, 0.062, 0.562, 0.04, iron);
      for (let j = 0; j < 26; j++)
        for (const y of [b - 0.077, b - 0.86])
          cyl(
            s * 1.841,
            y,
            (j / 25 - 0.5) * (L - 1.21),
            0.034,
            0.044,
            rim,
            "x",
            6,
          );
    }
    for (const u of [-1, 1])
      box(
        x,
        b + 0.027,
        u * (long - 0.197),
        0.76,
        0.082,
        0.47,
        paint,
        0,
        0.43 * u,
      );
    if (["skirts", "apron"].includes(kit))
      for (let j = 0; j < 6; j++) {
        box(
          s * 1.78,
          b - 0.29,
          (L - 0.62) * ((j + 0.5) / 6 - 0.5),
          0.077,
          wrap ? 0.95 : 0.83,
          (L - 0.69) / 6,
          j % 3 ? paint : tone,
          0.032,
        );
        for (const y of [b - 0.45, b - 0.01])
          cyl(
            s * 1.831,
            y,
            (L - 0.62) * ((j + 0.5) / 6 - 0.5),
            0.043,
            0.04,
            iron,
            "x",
            6,
          );
      }
    for (let i = 0; i < 3; i++) {
      const z = long - 0.84 - i * 0.85;
      if (kit === "drums") {
        cyl(s * 1.53, 1.59, z, 0.265, 0.798, paint, "z", 20);
        for (const o of [-0.27, 0.27])
          cyl(s * 1.53, 1.59, z + o, 0.28, 0.049, iron, "z", 20);
      } else if (!wrap) {
        box(x, b + 0.313, z, 0.56, 0.338, 0.78, i === 0 ? tone : paint, 0.032);
        box(x, b + 0.488, z, 0.6, 0.04, 0.81, paint);
        box(s * 1.671, b + 0.39, z, 0.042, 0.113, 0.07, iron);
      }
    }
    if (kit === "rivet") {
      cyl(s * 1.678, 1.661, long - 1.01, 0.144, 1.01, iron, "z");
      for (let j = 0; j < 9; j++)
        cyl(s * 1.678, 1.661, long - 1.44 + j * 0.11, 0.152, 0.038, tone, "z");
    }
    if (kit === "rivet")
      for (let j = 0; j < 24; j++)
        cyl(
          s * (shoulder - 0.016),
          1.451,
          j * 0.169 - 1.927,
          0.037,
          0.061,
          rim,
          "x",
          7,
        );
    if (s < 0 || id > 1) {
      const lx = s * 1.397,
        ly = b + 0.327,
        lz = -long + 0.492;
      box(lx, ly - 0.112, lz, 0.076, 0.209, 0.096, iron);
      cyl(lx, ly, lz, 0.13, 0.226, iron, "z");
      cyl(lx, ly, lz - 0.114, 0.098, 0.022, 0xbcac87, "z");
      hoop(lx, ly, lz - 0.125, 0.112, 0.018, paint);
      rail(
        [
          [lx - 0.17, ly - 0.16, lz],
          [lx - 0.15, ly + 0.136, lz],
          [lx, ly + 0.195, lz],
          [lx + 0.15, ly + 0.136, lz],
          [lx + 0.17, ly - 0.16, lz],
        ],
        0.017,
        iron,
      );
    }
    cyl(s * 0.77, 1.31, long - 0.091, 0.14, 0.2, dark, "z");
    for (let j = 0; j < 13; j++)
      box(
        s * 0.54,
        H + 0.021,
        long - 0.46 - j * 0.066,
        0.89,
        0.061,
        0.038,
        iron,
      );
    box(s * 0.8, H + 0.02, -1.29, 0.57, 0.075, 0.58, tone, 0.035);
  }
  if (id === 9) cyl(0.53, 1.39, -long, 0.17, 1.51, iron, "z");
  if (kit === "packs")
    for (let j = -2; j <= 2; j++)
      box(0.44 * j, H + 0.22, long - 0.62, 0.42, 0.51, 0.6, cloth, 0.13);
  // Deck cable, louver borders, rolled canvas and tie downs visible from chase camera.
  for (const s of [-1, 1]) {
    rail(
      [
        [s * 0.96, H + 0.015, long - 1.34],
        [s * 1.04, H + 0.105, long - 1.12],
        [s * 1.05, H + 0.114, long - 0.39],
        [s * 0.89, H + 0.089, long - 0.222],
        [s * 0.18, H + 0.061, long - 0.23],
      ],
      0.027,
      iron,
    );
    for (let j = 0; j < 3; j++)
      box(
        s * 0.54,
        H + 0.062,
        long - 0.43 - 0.398 * j,
        0.924,
        0.051,
        0.048,
        tone,
      );
    for (const z of [long - 0.452, long - 1.2])
      box(s * 1.044, H + 0.097, z, 0.132, 0.104, 0.064, tone);
    box(s * 0.962, 1.28, long - 0.024, 0.136, 0.157, 0.114, iron);
    cyl(s * 0.962, 1.28, long + 0.04, 0.054, 0.029, 0x962214, "z", 10);
  }
  if (kit === "rivet" || shape === "square" || id === 1) {
    cyl(0, H + 0.16, long - 1.549, 0.18, 1.64, cloth, "x", 18);
    for (const s of [-1, 1]) {
      cyl(s * 0.539, H + 0.16, long - 1.549, 0.19, 0.071, tone, "x", 18);
      cyl(s * 0.82, H + 0.16, long - 1.549, 0.111, 0.037, iron, "x", 14);
    }
  }
  if (kit === "packs")
    for (let i = -2; i <= 2; i++)
      for (const sx of [-0.125, 0.125])
        box(i * 0.44 + sx, H + 0.23, long - 0.62, 0.052, 0.527, 0.611, tone);
  if (spec) addBody({ id, box, cyl, rail, H, L, paint, tone, iron, rim, dark });
  part("Chassis");
  turret = true;
  const offset =
    spec?.offset ??
    [-0.43, -0.27, 0, -0.24, -0.31, -0.12, -0.22, -0.36, -0.22, -0.6, -0.21, 0][
      id
    ];
  cyl(0, 0.043, 0, W * 0.84, 0.17, dark, "y", 32);
  const form =
    shape === "cast"
      ? [
          [0.09, 0.74, 1.15, 0],
          [0.21, 0.97, 1.37, 0.09],
          [0.46, 1, 1.4, 0.14],
          [0.74, 0.945, 1.35, 0.16],
          [0.94, 0.81, 1.21, 0.19],
          [1, 0.65, 1.05, 0.21],
        ]
      : [
          [0.08, 0.87, 1.17, 0],
          [0.17, 1, 1.36, 0.09],
          [0.94, shape === "square" ? 0.99 : 0.88, 1.27, 0.16],
          [1, 0.84, 1.19, 0.17],
        ];
  const outline =
    outlineFor(id) ||
    [
      [
        [0.06, 0.71, 1.2, 0.12],
        [0.22, 0.97, 1.56, 0.23],
        [0.51, 1, 1.57, 0.24],
        [0.84, 0.91, 1.46, 0.28],
        [0.96, 0.82, 1.35, 0.28],
        [1, 0.75, 1.27, 0.28],
      ],
      [
        [0.04, 0.8, 1.21, 0],
        [0.22, 0.95, 1.45, 0.14],
        [0.47, 1, 1.54, 0.16],
        [0.8, 0.93, 1.46, 0.21],
        [0.96, 0.75, 1.33, 0.24],
        [1, 0.68, 1.22, 0.24],
      ],
      [
        [0.035, 0.93, 1.17, 0.06],
        [0.09, 0.95, 1.19, 0.06],
        [0.95, 0.95, 1.19, 0.06],
        [1, 0.91, 1.15, 0.06],
      ],
      null,
      [
        [0.05, 0.82, 1.1, 0],
        [0.18, 0.98, 1.28, 0.02],
        [0.46, 1, 1.33, 0.03],
        [0.82, 0.92, 1.23, 0.06],
        [0.97, 0.77, 1.08, 0.05],
        [1, 0.62, 0.99, 0.05],
      ],
      [
        [0.04, 0.81, 1.26, 0.069],
        [0.18, 0.99, 1.49, 0.16],
        [0.53, 1, 1.56, 0.18],
        [0.8, 0.96, 1.51, 0.2],
        [0.94, 0.85, 1.38, 0.22],
        [1, 0.68, 1.23, 0.21],
      ],
      [
        [0.044, 0.86, 1.21, 0.06],
        [0.12, 0.92, 1.27, 0.06],
        [0.93, 0.854, 1.19, 0.065],
        [1, 0.76, 1.12, 0.06],
      ],
      [
        [0.06, 0.89, 1.31, 0.04],
        [0.13, 1.02, 1.49, 0.096],
        [0.93, 0.94, 1.38, 0.15],
        [1, 0.88, 1.28, 0.15],
      ],
      ...[8, 9].map(() => [
        [0.05, 0.79, 1.16, 0],
        [0.2, 1, 1.36, 0.02],
        [0.5, 0.92, 1.32, 0.05],
        [0.87, 0.74, 1.06, 0.08],
        [1, 0.59, 0.89, 0.09],
      ]),
      null,
      [
        [0.05, 0.88, 1.21, 0],
        [0.16, 0.99, 1.31, 0],
        [0.85, 0.99, 1.31, 0],
        [0.99, 0.89, 1.21, 0.04],
        [1, 0.81, 1.1, 0.04],
      ],
    ][id] ||
    form;
  marking = true;
  shell(
    outline.map(([y, w, l, z]) => [
      y * A,
      W * w,
      (l * W) / 1.25,
      z,
      spec?.taper ??
        [0.08, 0.04, 0, 0.03, -0.08, -0.076, 0, 0.07, 0, 0, 0, 0][id],
    ]),
    shape === "cast"
      ? 40
      : shape === "facet"
        ? id === 7
          ? 6
          : 8
        : shape === "square"
          ? id === 11
            ? 16
            : 8
          : 32,
    shape === "cast"
      ? [0, 1, 5].includes(id)
        ? 0.71
        : 0.91
      : shape === "square"
        ? 0.09
        : shape === "drum"
          ? 0.92
          : 0.58,
    paint,
    shape === "cast" || shape === "drum",
  );
  marking = false;
  if (id === 4) box(0, A * 0.59, 1.117, 1.36, 0.585, 0.64, paint, 0.145);
  if (id === 6) {
    const loop = new T.TorusGeometry(1.052, 0.031, 6, 48);
    loop.scale(1, 1.16, 1);
    put(loop, 0, A + 0.113, 0.09, tone, Math.PI / 2);
    for (let j = 0; j < 8; j++)
      cyl(
        Math.sin((j * tau) / 8) * 0.991,
        A - 0.036,
        0.09 + Math.cos((j * tau) / 8) * 1.153,
        0.028,
        0.313,
        iron,
        "y",
        6,
      );
  }
  for (const s of [-1, 1]) {
    if ([0, 1, 5].includes(id)) {
      rail(
        [
          [s * W * 0.81, A * 0.84, -0.52],
          [s * (W + 0.071), A * 0.85, -0.46],
          [s * (W + 0.107), A * 0.85, 0.19],
          [s * (W + 0.065), A * 0.85, 0.75],
          [s * W * 0.79, A * 0.84, 0.84],
        ],
        0.024,
        iron,
      );
    }
    if (!spec && (shape === "square" || shape === "facet")) {
      for (const z of [-0.852, 0.814])
        for (let j = 0; j < 5; j++)
          cyl(
            s * W * (shape === "square" ? 0.966 : 0.835),
            A * (0.23 + j * 0.144),
            z,
            0.051,
            0.091,
            tone,
            "x",
            7,
          );
    }
    hoop(0.67 * s, A, 0, 0.101, 0.029, iron);
    box(0.518 * s, A + 0.04, -0.396, 0.233, 0.137, 0.161, tone, 0.018);
    box(0.518 * s, A + 0.049, -0.479, 0.19, 0.067, 0.013, 0x152325);
  }
  const mx =
    spec?.mask ??
    [1.23, 1.66, 2.29, 1.21, 1.47, 1.83, 0.86, 1.19, 0.78, 0.82, 1.11, 1.46][
      id
    ];
  box(0, A * 0.52, -W * 0.915, mx, 0.71, 0.438, paint, 0.102);
  for (const side of [-1, 1])
    for (const h of [-0.198, 0.198])
      cyl(
        side * mx * 0.384,
        A * 0.52 + h,
        -W * 0.915 - 0.229,
        0.041,
        0.037,
        iron,
        "z",
        6,
      );
  cyl(-0.39, A + 0.14, 0.39, 0.401, 0.326, tone, "y", 22);
  cyl(-0.39, A + 0.307, 0.39, 0.421, 0.09, paint, "y", 24);
  cyl(-0.39, A + 0.365, 0.39, 0.321, 0.036, iron);
  for (let j = 0; j < 8; j++) {
    const a = (j * tau) / 8;
    box(
      -0.39 + 0.395 * Math.sin(a),
      A + 0.17,
      0.39 + 0.395 * Math.cos(a),
      0.159,
      0.07,
      0.038,
      dark,
      0,
      0,
      a,
    );
  }
  cyl(0.431, A + 0.035, 0.06, 0.317, 0.083, paint, "y", 24);
  for (const [x, z] of [
    [-0.39, 0.39],
    [0.431, 0.06],
  ]) {
    rail(
      [
        [x - 0.108, A + (x < 0 ? 0.36 : 0.06), z],
        [x - 0.087, A + (x < 0 ? 0.454 : 0.137), z],
        [x + 0.087, A + (x < 0 ? 0.454 : 0.137), z],
        [x + 0.108, A + (x < 0 ? 0.36 : 0.06), z],
      ],
      0.018,
      iron,
    );
    box(x, A + (x < 0 ? 0.349 : 0.064), z + 0.29, 0.229, 0.073, 0.102, tone);
  }
  cyl(0.53, A + 0.866, 0.54, 0.009, 1.89, iron, "y", 6);
  cyl(0.53, A + 0.045, 0.54, 0.062, 0.29, dark);
  for (const s of [-1, 1]) {
    for (let i = -2; i <= 2; i++)
      cyl(
        s * (W * (shape === "facet" ? 0.833 : shape === "drum" ? 0.884 : 0.92)),
        A * 0.29,
        0.155 + i * 0.215,
        0.034,
        0.081,
        rim,
        "x",
        6,
      );
    if (id === 2 || shape === "square") {
      box(s * 0.539, A * 0.48, 1.752, 0.077, 0.495, 0.102, tone);
      box(s * 0.539, A * 0.603, 1.81, 0.089, 0.118, 0.061, iron);
    }
    if (!spec && (kit === "box" || kit === "skirts"))
      box(s * W * 0.851, A * 0.54, 1.01, 0.35, 0.55, 0.79, tone, 0.064);
    if (kit === "packs") {
      cyl(s * W, A * 0.31, 0.48, 0.136, 1.19, cloth, "z");
      for (const z of [0.127, 0.841])
        cyl(s * W, A * 0.31, z, 0.145, 0.076, tone, "z");
    }
  }

  if (shape === "square" || id === 2) {
    box(0, A * 0.53, 1.43, 1.68, 0.69, 0.63, paint, 0.077);
    box(0, A * 0.53 + 0.316, 1.44, 1.703, 0.069, 0.686, tone, 0.021);
    rail(
      [
        [-0.21, A * 0.51, 1.72],
        [-0.177, A * 0.51, 1.841],
        [0.177, A * 0.51, 1.841],
        [0.21, A * 0.51, 1.72],
      ],
      0.022,
      iron,
    );
  }
  if (spec)
    addCrown({ id, box, cyl, rail, A, W, paint, tone, iron, dark, cloth });
  part("Crown", 0, H, offset);
  function barrel(start, end, r, color, tip = r) {
    for (const x of id === 23 ? [-0.39, 0.39] : [0])
      cyl(x, 0, -(start + end) / 2, r, end - start, color, "z", 24, tip);
  }
  barrel(-0.16, 0.47, 0.302, paint, 0.213);
  barrel(0.43, G - W, 0.121, paint, 0.081);
  barrel(0.32, 0.41, 0.255, tone);
  barrel(0.47, 0.59, 0.152, iron);
  const end = G - W;
  if ([1, 2, 3, 5, 7, 12, 13, 14, 16, 17, 19, 20, 21, 22].includes(id)) {
    barrel(end - 0.45, end, 0.183, iron);
    barrel(end - 0.51, end - 0.43, 0.151, tone);
    for (const s of [-1, 1])
      for (const m of [0.13, 0.293])
        box(s * 0.172, 0, -end + m, 0.04, 0.155, 0.103, dark);
  } else barrel(end - 0.14, end, 0.119, iron);
  barrel(end, end + 0.013, 0.084, 0x070707);
  part("Recoil", 0, A * 0.523, -W);
  await doc.transform(weld());
  await io.write("public/fleet/" + id + ".glb", doc);
}
