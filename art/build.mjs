// Original art for Iron Dusk. All dimensions are in fictional scene units.
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { Document, NodeIO } from "@gltf-transform/core";
import { weld } from "@gltf-transform/functions";
import fs from "node:fs";
fs.mkdirSync("public/fleet", { recursive: true });
// paint, secondary, wheel count, body height, length, roof width, cupola style, profile, gun length, equipment
const designs = [
  [0x657041, 0x555b38, 5, 1.72, 6.1, 1.2, "cast", 0.83, 4.7, "drums"],
  [0x596342, 0x7a714b, 6, 1.87, 6.65, 1.35, "cast", 0.97, 5.95, "drums"],
  [0xa69469, 0x635d39, 8, 1.92, 6.42, 1.45, "drum", 1.11, 5.43, "box"],
  [0x777a77, 0x4c554d, 8, 1.71, 5.93, 1.23, "facet", 0.99, 4.3, "skirts"],
  [0x737448, 0x575d3e, 6, 1.98, 5.75, 1.19, "cast", 1.1, 3.64, "packs"],
  [0x687048, 0x484f37, 6, 1.7, 6.56, 1.41, "cast", 0.96, 5.71, "packs"],
  [0x99814d, 0x51552f, 6, 1.6, 5.46, 1.01, "drum", 0.93, 2.74, "rivet"],
  [0x887545, 0x645037, 6, 1.73, 5.72, 1.19, "facet", 1.1, 4.48, "rivet"],
  [0x70816c, 0x91764c, 8, 1.84, 5.4, 1.02, "cast", 1.05, 3.04, "apron"],
  [0x67704a, 0x9f8452, 12, 2.08, 6.5, 0.99, "cast", 1.06, 2.64, "wrap"],
  [0x697257, 0x4c5046, 5, 1.63, 6.27, 1.23, "square", 0.94, 4.18, "box"],
  [0x536350, 0x676846, 11, 1.79, 7.45, 1.3, "square", 0.97, 4.35, "wrap"],
];
const tau = Math.PI * 2;
for (const [
  id,
  [paint, tone, N, H, L, W, shape, A, G, kit],
] of designs.entries()) {
  const doc = new Document(),
    buf = doc.createBuffer(),
    scene = doc.createScene(),
    io = new NodeIO();
  const dark = 0x292925,
    iron = 0x58534a,
    rim = 0x948977,
    cloth = 0x8b7757;
  let pos = [],
    norm = [],
    rgb = [],
    uv = [];
  function put(g, x, y, z, c, rx = 0, ry = 0, rz = 0) {
    if (g.index) g = g.toNonIndexed();
    g.rotateX(rx);
    g.rotateY(ry);
    g.rotateZ(rz);
    g.translate(x, y, z);
    const p = g.attributes.position,
      n = g.attributes.normal,
      col = new T.Color(c);
    for (let i = 0; i < p.count; i++) {
      const X = p.getX(i),
        Y = p.getY(i),
        Z = p.getZ(i),
        a = n.getX(i),
        b = n.getY(i),
        d = n.getZ(i);
      pos.push(X, Y, Z);
      norm.push(a, b, d);
      const v = 0.79 + 0.21 * Math.min(1, Math.max(0, Y + 0.38));
      rgb.push(col.r * v, col.g * v, col.b * v);
      uv.push(
        (Math.abs(a) > 0.68 ? Z : X) * 0.44,
        (Math.abs(b) > 0.68 ? Z : Y) * 0.44,
      );
    }
  }
  function part(name, x = 0, y = 0, z = 0) {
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
  function shell(levels, segments, e, c) {
    const verts = [],
      loops = levels.map(([y, w, l, z]) =>
        Array.from({ length: segments }, (_, i) => {
          const a = (tau * (i + 0.5)) / segments,
            f = (t) => Math.sign(t) * Math.abs(t) ** e;
          return [w * f(Math.cos(a)), y, z + l * f(Math.sin(a))];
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
    put(g, 0, 0, 0, c);
  }
  const wrap = kit === "wrap",
    long = L / 2,
    b = wrap ? H - 0.17 : 1.15;
  const slope = [
    0.75, 0.66, 0.15, 0.28, 0.84, 0.65, 0.51, 0.44, 0.39, 0.14, 0.08, 0.17,
  ][id];
  box(0, 0.8, 0, 2.16, 0.94, L - 0.8, tone, 0.14);
  shell(
    [
      [0.61, 1.05, long - 0.48, 0],
      [1.12, 1.51, long - 0.05, 0],
      [H - 0.06, 1.25, long - 0.22 - slope * 0.56, slope * 0.45],
      [H, 1.22, long - 0.26 - slope * 0.56, slope * 0.45],
    ],
    12,
    0.19,
    paint,
  );
  for (const s of [-1, 1]) {
    const x = s * 1.38,
      span = L - 1.57,
      r = Math.min(0.55, (span / N) * 0.51);
    for (let i = 0; i < N; i++) {
      const z = span * ((i + 0.5) / N - 0.5),
        xx = x + (id === 2 && i % 2 ? 0.09 : 0);
      cyl(xx, r + 0.1, z, r, 0.51, dark, "x", 22);
      cyl(xx + s * 0.26, r + 0.1, z, r * 0.88, 0.063, paint, "x", 22);
      cyl(xx + s * 0.3, r + 0.1, z, r * 0.61, 0.065, tone, "x");
      cyl(xx + s * 0.34, r + 0.1, z, r * 0.32, 0.104, paint, "x", 12);
      for (let j = 0; j < 8; j++)
        cyl(
          xx + s * 0.34,
          r + 0.1 + r * 0.46 * Math.sin((j * tau) / 8),
          z + r * 0.46 * Math.cos((j * tau) / 8),
          0.024,
          0.03,
          rim,
          "x",
          5,
        );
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
    box(x, b + 0.117, 0, 0.77, 0.079, L - 0.48, paint, 0.032);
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
    if (["skirts", "apron", "wrap"].includes(kit))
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
    if (kit === "rivet")
      for (let j = 0; j < 24; j++)
        cyl(s * 1.42, 1.41, j * 0.19 - 2.1, 0.037, 0.061, rim, "x", 7);
    cyl(
      s * 0.84,
      H - 0.18,
      -long + 0.15 + slope * 0.51,
      0.152,
      0.23,
      iron,
      "z",
    );
    cyl(
      s * 0.84,
      H - 0.18,
      -long + 0.024 + slope * 0.51,
      0.122,
      0.033,
      0xdacc99,
      "z",
    );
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
  part("Chassis");
  const offset = [
    -0.43, -0.27, 0, -0.24, -0.31, -0.12, -0.22, -0.36, -0.22, -0.6, -0.21, 0,
  ][id];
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
  shell(
    form.map(([y, w, l, z]) => [y * A, W * w, (l * W) / 1.25, z]),
    shape === "cast" ? 32 : shape === "facet" ? 8 : shape === "square" ? 8 : 24,
    shape === "cast"
      ? 0.83
      : shape === "square"
        ? 0.09
        : shape === "drum"
          ? 0.92
          : 0.58,
    paint,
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
  cyl(0.63, A + 0.866, 0.75, 0.015, 1.89, iron, "y", 6);
  cyl(0.63, A + 0.089, 0.75, 0.069, 0.21, dark);
  for (const s of [-1, 1]) {
    for (let i = -2; i <= 2; i++)
      cyl(
        s * (W * 0.929),
        A * 0.29,
        0.155 + i * 0.215,
        0.034,
        0.081,
        rim,
        "x",
        6,
      );
    if (kit === "box" || kit === "skirts")
      box(s * W * 0.851, A * 0.54, 1.01, 0.35, 0.55, 0.79, tone, 0.064);
    if (kit === "packs") cyl(s * W, A * 0.44, 0.48, 0.158, 1.19, cloth, "z");
  }
  box(0, A * 0.523, -W * 0.93, 0.98, 0.65, 0.49, tone, 0.123);
  if (shape === "square" || id === 2)
    box(0, A * 0.53, 1.43, 1.68, 0.69, 0.63, paint, 0.077);
  part("Crown", 0, H, offset);
  function barrel(start, end, r, color, tip = r) {
    cyl(0, 0, -(start + end) / 2, r, end - start, color, "z", 24, tip);
  }
  barrel(0, 0.57, 0.278, paint);
  barrel(0.57, G - W, 0.137, paint, 0.094);
  barrel(0.32, 0.47, 0.297, tone);
  barrel(0.57, 0.7, 0.173, iron);
  const end = G - W;
  if ([1, 2, 3, 5, 7].includes(id)) {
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
