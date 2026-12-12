import * as T from "three";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { map, random } from "./catalog";
const loader = new T.TextureLoader();
export function surface(key: string, tint: number, repeat = 1, rough = 0.89) {
  const texture = (name: string) => {
    const t = loader.load("./" + key + "-" + name + ".jpg");
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.setScalar(repeat);
    t.anisotropy = 4;
    if (name === "Diffuse") t.colorSpace = T.SRGBColorSpace;
    return t;
  };
  return new T.MeshStandardMaterial({
    color: tint,
    map: texture("Diffuse"),
    normalMap: texture("nor_gl"),
    roughnessMap: texture("Rough"),
    roughness: rough,
  });
}
export function landscape(scene: T.Scene) {
  const rng = random(470),
    deg = Math.PI / 2;
  const sky = new T.Mesh(
    new T.SphereGeometry(740, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(93.1,43.7)))*43876.613);}
 float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(v);vec3 sun=normalize(vec3(-.57,.168,-1.));
 float r=distance(d,sun);
 vec2 p=d.xz/(max(.04,d.y)+.1)*1.65;
 float n=0.,a=.55;for(int i=0;i<6;i++){n+=noise(p)*a;a*=.5;p=p*2.11+15.;}
 vec3 col=mix(vec3(.95,.49,.21),vec3(.067,.126,.196),smoothstep(-.055,.385,d.y));
 col=mix(col,vec3(1.03,.79,.55)*max(.23,1.59-1.64*n),smoothstep(.36,.71,n)*smoothstep(0.,.13,d.y));
 col+=vec3(1.,.58,.24)*(.065/(r+.069)+.71*exp(-r*9.));
 col+=vec3(8.,6.,3.)*(1.-smoothstep(.027,.03,r));gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
    }),
  );
  // The sky shader evaluates six layers of noise. Draw it after opaque
  // scenery so already covered pixels fail the depth test first.
  sky.renderOrder = 1000;
  scene.add(sky);
  new HDRLoader().load("./dry_field.hdr", (t) => {
    t.mapping = T.EquirectangularReflectionMapping;
    scene.environment = t;
    scene.environmentIntensity = 0.72;
  });
  scene.fog = new T.FogExp2(0xcbbda6, 0.0052);
  const sun = new T.DirectionalLight(0xffc887, 2.58);
  sun.castShadow = true;
  sun.shadow.normalBias = 0.033;
  sun.shadow.bias = -0.00024;
  Object.assign(sun.shadow.camera, {
    near: 1,
    far: 310,
    left: -48,
    right: 48,
    top: 48,
    bottom: -48,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.setScalar(2048);
  scene.add(sun, sun.target, new T.HemisphereLight(0xfff3e5, 0x988576, 0.88));
  const land = surface("aerial_grass_rock", 0xd2bd8c, 59),
    soil = surface("brown_mud_leaves_01", 0xe6ceaa, 1);
  const track = surface("rocky_terrain_02", 0xdbc4a0, 1);
  function floor(
    mat: T.MeshStandardMaterial,
    x: number,
    z: number,
    w: number,
    d: number,
    h: number,
  ) {
    const g = new T.PlaneGeometry(w, d);
    if (mat === track || mat === soil) {
      const u = g.attributes.uv;
      for (let i = 0; i < u.count; i++)
        u.setXY(i, (u.getX(i) * w) / 8, (u.getY(i) * d) / 8);
    }
    const m = new T.Mesh(g, mat);
    m.rotation.x = -deg;
    m.position.set(x, h, z);
    m.receiveShadow = true;
    scene.add(m);
  }
  floor(land, 0, 0, 1350, 1350, 0);
  for (const x of [0, -51, 51, -102, 102])
    floor(track, x, 0, x ? 10 : 21, 644, 0.013);
  for (const z of [0, -96, 96, -200, 200]) floor(track, 0, z, 640, 11, 0.02);
  floor(track, 0, 0, 36, 39, 0.024);
  floor(soil, 0, 224, 20, 34, 0.029);
  const brick = surface("brick_wall_001", 0xdfb99c, 4),
    wood = surface("worn_planks", 0x99795e, 3),
    roof = surface("roof_tiles_14", 0x9f7766, 3);
  const plain = new T.MeshStandardMaterial({ roughness: 0.96 });
  const box = new T.BoxGeometry(),
    round = new T.CylinderGeometry(0.45, 0.58, 1, 7),
    bush = new T.DodecahedronGeometry(0.64, 0),
    spire = new T.ConeGeometry(0.73, 1, 4);
  const gable = new T.ConeGeometry(0.5, 1, 4);
  gable.rotateY(Math.PI / 4);
  gable.scale(Math.SQRT2, 1, Math.SQRT2);
  gable.translate(0, 0.5, 0);
  const leaf = document.createElement("canvas");
  leaf.width = leaf.height = 256;
  const c = leaf.getContext("2d")!,
    leafRand = random(98);
  for (let i = 0; i < 100; i++) {
    const a = i * 2.4,
      r = 95 * Math.sqrt(leafRand()),
      u = 128 + Math.sin(a) * r,
      v = 128 + Math.cos(a) * r;
    c.strokeStyle = "#4c4033";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(128, 159);
    c.lineTo(u, v);
    c.stroke();
    for (let j = 0; j < 98; j++) {
      const b = j * 2.4,
        l = 26 * Math.sqrt(leafRand()),
        k = Math.floor(104 + leafRand() * 96 + (160 - v) * 0.4);
      c.fillStyle = "rgb(" + k + "," + k + "," + k + ")";
      c.beginPath();
      c.ellipse(u + l * Math.sin(b), v + l * Math.cos(b), 4, 2, b, 0, 7);
      c.fill();
    }
  }
  const tex = new T.CanvasTexture(leaf);
  tex.colorSpace = T.SRGBColorSpace;
  const spray = new T.PlaneGeometry(),
    leaves = new T.MeshStandardMaterial({
      map: tex,
      side: T.DoubleSide,
      alphaTest: 0.49,
      roughness: 1,
    });
  const grassGeom = new T.BufferGeometry();
  grassGeom.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [-0.038, -0.5, 0, 0.042, -0.5, 0, 0.08, 0.5, 0],
      3,
    ),
  );
  grassGeom.computeVertexNormals();
  const grassMat = new T.MeshLambertMaterial({ side: T.DoubleSide });
  const batches = new Map<
    string,
    {
      g: T.BufferGeometry;
      m: T.Material;
      parts: { mat: T.Matrix4; color: T.Color; id: number }[];
    }
  >();
  let owner = -1;
  const dummy = new T.Object3D();
  function add(
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    m: T.Material = plain,
    a = 0,
    b = 0,
    r = 0,
  ) {
    const key =
      g.uuid +
      "/" +
      m.uuid +
      (g === spray || owner >= 0 || g === grassGeom
        ? "/" + Math.floor(x / 145) + "/" + Math.floor(z / 145)
        : "");
    if (!batches.has(key)) batches.set(key, { g, m, parts: [] });
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(a, b, r);
    dummy.updateMatrix();
    batches.get(key)!.parts.push({
      mat: dummy.matrix.clone(),
      color: new T.Color(c),
      id: owner,
    });
  }
  for (const p of map) {
    const { x, z, w, d, h, type } = p;
    owner = p.id;
    if (type === "oak") {
      add(round, x, h * 0.31, z, 0.06 * h, h * 0.63, 0.062 * h, 0x493b2d);
      const shade = [
        0x8e6625, 0x6c632d, 0x755027, 0x465033, 0xab632c, 0x574829,
      ][p.id % 6];
      for (let i = 0; i < 8; i++) {
        const a = i * 2.4,
          l = h * (0.09 + 0.135 * rng());
        add(
          round,
          x + Math.sin(a) * l * 0.51,
          h * 0.51,
          z + Math.cos(a) * l * 0.51,
          0.022 * h,
          0.39 * h,
          0.02 * h,
          0x524337,
          plain,
          0.65 * Math.cos(a),
          0,
          -0.65 * Math.sin(a),
        );
        const yy = h * (0.55 + rng() * 0.28),
          hh = h * (0.37 + 0.18 * rng());
        for (let j = 0; j < 2; j++)
          add(
            spray,
            x + Math.sin(a) * l,
            yy,
            z + Math.cos(a) * l,
            h * 0.49,
            hh,
            1,
            shade,
            leaves,
            0.24,
            i + deg * j,
            a,
          );
      }
      continue;
    }
    if (type === "stone") {
      add(
        bush,
        x,
        h * 0.32,
        z,
        w * 1.8,
        h * 1.7,
        d * 1.8,
        0x827668,
        plain,
        rng(),
        rng(),
      );
      continue;
    }
    if (type === "fence") {
      for (let i = -w; i <= w; i += 3)
        add(box, x + i, h / 2, z, 0.23, h, 0.21, 0x72583f);
      for (const y of [0.43, 1.12])
        add(box, x, y, z, 2 * w, 0.19, 0.12, 0x775935);
      continue;
    }
    if (type === "wall") {
      add(box, x, h / 2, z, w * 2, h, d * 2, 0xffffff, brick);
      add(box, x, h, z, w * 2 + 0.25, 0.19, d * 2 + 0.25, 0x887c70);
      continue;
    }
    const barn = type === "barn",
      church = type === "chapel";
    add(
      box,
      x,
      h / 2,
      z,
      2 * w,
      h,
      2 * d,
      barn ? 0xd4bfa5 : 0xe6dacf,
      barn ? wood : brick,
    );
    add(box, x, 0.44, z, 2 * w + 0.2, 0.88, 2 * d + 0.2, 0x746657);
    for (const s of [-1, 1]) {
      add(
        box,
        x + s * (w * 0.51),
        h + w * 0.244,
        z,
        w * 1.21,
        0.36,
        d * 2 + 1.63,
        0xffffff,
        roof,
        0,
        0,
        -s * 0.48,
      );
      add(
        gable,
        x,
        h,
        z + s * d,
        2 * w,
        0.501 * w,
        0.21,
        barn ? 0x72533f : 0x96735a,
      );
      for (const axis of [0, 1]) {
        const half = axis ? d : w;
        for (let j = -1; j <= 1; j++)
          for (let k = 0; k < (h > 6 ? 2 : 1); k++) {
            const v = j * half * 0.64,
              door = !j && !k && !axis,
              H = door ? 3.66 : 1.97,
              W = door ? (barn ? 5.22 : 2.1) : 1.43;
            const part = (
              u: number,
              y: number,
              off: number,
              r: number,
              b: number,
              t: number,
              c: number,
            ) =>
              add(
                box,
                x + (axis ? (w + off) * s : v + u),
                y,
                z + (axis ? v + u : (d + off) * s),
                axis ? t : r,
                b,
                axis ? r : t,
                c,
              );
            const cy = door ? H / 2 : 2.43 + k * 3.04;
            part(0, cy, 0.057, W + 0.38, H + 0.31, 0.24, 0xb9a584);
            part(0, cy, 0.19, W, H, 0.13, door ? 0x392a20 : 0x1a2123);
            part(0, cy, 0.29, 0.087, H, 0.115, 0x897864);
            part(0, cy - H * 0.47, 0.23, W + 0.54, 0.17, 0.43, 0x9d8c76);
            if (!door) {
              part(0, cy + 0.32, 0.29, W, 0.088, 0.1, 0xb8a88b);
              for (const j of [-1, 1])
                part(j * (W * 0.5 + 0.43), cy, 0.18, 0.55, H, 0.135, 0x4a5246);
            }
          }
      }
      add(box, x + s * w, h - 0.16, z, 0.44, 0.36, 2 * d + 0.82, 0x483c32);
    }
    add(box, x + w * 0.55, h + 2.3, z + d * 0.53, 1, 5, 1, 0x97735d);
    if (church) {
      add(box, x, 12, z + 9, 7, 24, 7, 0xffeddd, brick);
      add(spire, x, 31, z + 9, 8.1, 15, 8.1, 0x373d3d, plain, 0, 0.785);
      add(box, x, 39, z + 9, 0.24, 3, 0.24, 0x382f25);
      add(box, x, 39.5, z + 9, 1.76, 0.22, 0.23, 0x382f25);
      for (const s of [-1, 1])
        for (const i of [-1, 1])
          add(box, x + i, 20, z + 9 + s * 3.53, 1.08, 4, 0.21, 0x292927);
    }
  }
  owner = -1;
  // Timber bridge above a drainage channel beside the west field
  add(box, -167, 0.055, 0, 37, 0.09, 72, 0x344d51);
  add(box, -167, 0.122, 0, 40, 0.13, 11, 0xffffff, wood);
  for (const s of [-1, 1])
    for (let j = 0; j < 11; j++)
      add(box, -187 + j * 4, 0.22, s * 5.7, 3.82, 0.35, 0.61, 0x7a6047);
  for (let i = 0; i < 175; i++) {
    const a = i * 0.385,
      l = 345 + rng() * 88;
    add(
      bush,
      l * Math.sin(a),
      -42,
      l * Math.cos(a),
      111,
      76 + rng() * 32,
      139,
      0x5b6052,
      plain,
      0,
      a,
    );
  }
  // Clustered crops around the outer fields
  for (const s of [-1, 1])
    for (let i = 0; i < 85; i++)
      add(box, s * (174 + i * 1.1), 0.39, 83, 0.78, 0.65, 100, 0xb8994d);
  const blade = grassGeom;
  for (let i = 0; i < 26000; i++) {
    let x = (rng() - 0.5) * 530,
      z = (rng() - 0.5) * 510;
    if (i < 4500) {
      x = (rng() - 0.5) * 97;
      z = (rng() - 0.5) * 110;
    }
    if (
      Math.abs(x) < 11 ||
      Math.abs(z) < 6 ||
      Math.abs(Math.abs(z) - 96) < 6 ||
      Math.abs(Math.abs(x) - 51) < 5 ||
      Math.abs(Math.abs(x) - 102) < 5
    )
      continue;
    const h = 0.16 + 0.48 * rng();
    for (let k = -1; k <= 1; k++)
      add(
        blade,
        x + k * 0.18,
        h / 2,
        z,
        0.9,
        h,
        1,
        rng() > 0.5 ? 0x807639 : 0x544d25,
        grassMat,
        rng() * 0.36,
        rng(),
        k * 0.46,
      );
  }
  for (let j = 0; j < 1200; j++) {
    const s = j % 2 ? 1 : -1,
      x = s * (4.4 + 6 * rng()),
      z = 213 + 19 * rng();
    for (let i = 0; i < 6; i++)
      add(
        blade,
        x + rng() * 0.29,
        0.14,
        z,
        0.85,
        0.16 + 0.46 * rng(),
        1,
        i % 2 ? 0x957537 : 0x817444,
        grassMat,
        rng() - 0.5,
        rng(),
        rng() - 0.5,
      );
  }
  const owned = new Map<number, (() => void)[]>(),
    intact = new Map<number, (() => void)[]>();
  for (const { g, m, parts } of batches.values()) {
    const mesh = new T.InstancedMesh(g, m, parts.length);
    mesh.matrixAutoUpdate = false;
    mesh.castShadow = g !== blade;
    mesh.receiveShadow = true;
    parts.forEach(({ mat, color, id }, i) => {
      mesh.setMatrixAt(i, mat);
      mesh.setColorAt(i, color);
      if (id < 0) return;
      if (!owned.has(id)) {
        owned.set(id, []);
        intact.set(id, []);
      }
      const set = (matrix: T.Matrix4) => {
        mesh.setMatrixAt(i, matrix);
        mesh.instanceMatrix.needsUpdate = true;
      };
      owned.get(id)!.push(() => set(new T.Matrix4().makeScale(0, 0, 0)));
      intact.get(id)!.push(() => set(mat));
    });
    mesh.computeBoundingSphere();
    scene.add(mesh);
  }
  let gone = new Set<number>();
  function destroy(ids: number[]) {
    for (const i of gone)
      if (!ids.includes(i)) intact.get(i)?.forEach((f) => f());
    for (const i of ids) if (!gone.has(i)) owned.get(i)?.forEach((f) => f());
    gone = new Set(ids);
  }
  return { sky, sun, destroy };
}
