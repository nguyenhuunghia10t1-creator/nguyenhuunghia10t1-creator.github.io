// Bake broad contact shadows into vertex paint at export time. Orthographic
// depth passes around each rigid part keep articulation free of baked ghosts.
export function bake(pos, normal, rgb) {
  const size = 384,
    scale = 41,
    count = pos.length / 3;
  const screen = new Float32Array(pos.length),
    depth = new Float32Array(size * size);
  const occluded = new Float32Array(count),
    weights = new Float32Array(count);
  const views = 32;
  for (let j = 0; j < views; j++) {
    const y = ((j + 0.5) * 2) / views - 1,
      radius = Math.sqrt(1 - y * y),
      c = Math.cos(2.39996323 * j),
      s = Math.sin(2.39996323 * j);
    depth.fill(-1000);
    for (let i = 0; i < pos.length; i += 3) {
      const X = pos[i],
        Y = pos[i + 1],
        Z = pos[i + 2],
        l = X * c + Z * s;
      screen[i] = size * 0.5 + scale * (X * s - Z * c);
      screen[i + 1] = size * 0.5 + scale * (Y * radius - y * l);
      screen[i + 2] = radius * l + Y * y;
    }
    for (let i = 0; i < screen.length; i += 9) {
      const x = screen[i],
        v = screen[i + 1],
        z = screen[i + 2],
        a = screen[i + 3] - x,
        b = screen[i + 4] - v,
        d = screen[i + 6] - x,
        e = screen[i + 7] - v,
        det = a * e - b * d;
      if (Math.abs(det) < 0.04) continue;
      const left = Math.max(0, Math.ceil(x + Math.min(0, a, d))),
        right = Math.min(size - 1, x + Math.max(0, a, d));
      const bottom = Math.min(size - 1, v + Math.max(0, b, e));
      for (
        let r = Math.max(0, Math.ceil(v + Math.min(0, b, e)));
        r <= bottom;
        r++
      )
        for (let t = left; t <= right; t++) {
          const u = ((t - x) * e - (r - v) * d) / det,
            k = ((r - v) * a - (t - x) * b) / det;
          if (u < 0 || k < 0 || u + k > 1) continue;
          const at = r * size + t;
          depth[at] = Math.max(
            depth[at],
            z + u * (screen[i + 5] - z) + k * (screen[i + 8] - z),
          );
        }
    }
    for (let i = 0, n = 0; i < pos.length; i += 3, n++) {
      const w =
        (normal[i] * c + normal[i + 2] * s) * radius + normal[i + 1] * y;
      if (w <= 0) continue;
      const u = Math.round(screen[i]),
        v = Math.round(screen[i + 1]);
      weights[n] += w;
      if (
        u >= 0 &&
        u < size &&
        v >= 0 &&
        v < size &&
        depth[v * size + u] - screen[i + 2] > 0.019 / w
      )
        occluded[n] += w;
    }
  }
  for (let n = 0, i = 0; n < count; n++, i += 3) {
    const f = 1 - (0.82 * occluded[n]) / (weights[n] || 1);
    for (let k = 0; k < 3; k++) rgb[i + k] *= f;
  }
}
