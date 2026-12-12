import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { paint } from "./paint";
import { landscape } from "./land";
import { type World, type FX, type Unit } from "./game";
import { clamp, delta, map, fleet } from "./catalog";
const V = T.Vector3;
const cameraObstacles = map.filter((p) => p.h > 3.4 && p.type !== "oak");
const models = new Map<number, Promise<T.Group>>();
const loaded = new Map<number, T.Group>();
const loader = new GLTFLoader();
const tex = (name: string) => {
  const tex = new T.TextureLoader().load("./rusty_metal_02-" + name + ".jpg");
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  return tex;
};
const normal = tex("nor_gl"),
  rust = tex("Rough"),
  metal = tex("Diffuse");
const steel = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 1,
  metalness: 0.29,
  normalMap: normal,
  normalScale: new T.Vector2(0.68, 0.68),
  roughnessMap: rust,
  side: T.DoubleSide,
});
paint(steel, metal);
const farParts = new WeakMap<T.BufferGeometry, T.BufferGeometry>();
const charred = steel.clone();
charred.color.setHex(0x333333);
export function loadModel(id: number) {
  if (!models.has(id))
    models.set(
      id,
      loader
        .loadAsync("./fleet/" + id + ".glb?v=21")
        .then(({ scene: g }) => {
          const top = g.getObjectByName("Crown") as T.Mesh,
            gun = g.getObjectByName("Recoil")!;
          g.traverse((o) => {
            if (o instanceof T.Mesh) {
              o.material = steel;
              const full = o.geometry;
              if (o.userData.near > 0 && o.userData.near < full.index.count) {
                const light = new T.BufferGeometry();
                for (const name in full.attributes)
                  light.setAttribute(name, full.attributes[name]);
                light.setIndex(full.index);
                light.setDrawRange(0, o.userData.near);
                full.computeBoundingSphere();
                light.boundingSphere = full.boundingSphere;
                farParts.set(full, light);
              }
              o.castShadow = o.receiveShadow = true;
            }
          });
          top.add(gun);
          gun.userData.base = gun.position.z;
          const shade = new T.Mesh(
            new T.PlaneGeometry(5.6, 8.4),
            new T.MeshBasicMaterial({
              map: smokeTexture,
              color: 0x0c0704,
              transparent: true,
              opacity: 0.89,
              depthWrite: false,
            }),
          );
          shade.rotation.x = -Math.PI / 2;
          shade.position.y = 0.011;
          g.add(shade);
          loaded.set(id, g);
          return g;
        })
        .catch((e) => {
          models.delete(id);
          throw e;
        }),
    );
  return models.get(id)!;
}
const smokeCanvas = document.createElement("canvas");
smokeCanvas.width = smokeCanvas.height = 128;
const ctx = smokeCanvas.getContext("2d")!;
for (let i = 0; i < 120; i++) {
  const a = i * 2.4,
    r = Math.sqrt(Math.random()) * 42,
    x = 64 + r * Math.sin(a),
    y = 64 + r * Math.cos(a);
  const g = ctx.createRadialGradient(x, y, 0, x, y, 22);
  g.addColorStop(0, "rgba(255,255,255,.36)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
}
const smokeTexture = new T.CanvasTexture(smokeCanvas);
export class View {
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(44, 1, 0.086, 1100);
  renderer = new T.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
    canvas: document.querySelector("#world")!,
  });
  env = landscape(this.scene);
  quality = 2;
  shake = 0;
  strength = 0.6;
  angle = 0.41;
  radius = 14.4;
  tilt = 3.68;
  private actors = new Map<string, T.Group>();
  private mist: T.Sprite[] = [];
  private particles: T.Sprite[] = [];
  private fragments: T.Mesh[] = [];
  private effects: {
    obj: T.Sprite | T.Mesh;
    v: T.Vector3;
    life: number;
    max: number;
    size: number;
    solid: boolean;
  }[] = [];
  private sparks = new T.InstancedMesh(
    new T.BoxGeometry(1, 1, 1),
    new T.MeshBasicMaterial({ color: 0xffdd84, toneMapped: false }),
    96,
  );
  private sparkTransform = new T.Object3D();
  private streaks: {
    p: T.Vector3;
    v: T.Vector3;
    life: number;
    line: boolean;
  }[] = [];
  private glint(e: FX) {
    for (let i = 0; i < 11 && this.streaks.length < 96; i++) {
      const line = i === 0 && e.kind === "bounce";
      const a =
        (e.deflect ?? 0) +
        (line ? 0 : (Math.random() - 0.5) * (e.kind === "block" ? 6.28 : 2.5));
      const speed = line ? 69 : 5 + Math.random() * 16;
      this.streaks.push({
        p: new V(e.x, e.y, e.z),
        v: new V(
          Math.sin(a) * speed,
          line ? 12 : Math.random() * 13 - 2,
          Math.cos(a) * speed,
        ),
        life: line ? 0.31 : 0.1 + Math.random() * 0.24,
        line,
      });
    }
  }
  private ageSparks(dt: number) {
    const o = this.sparkTransform;
    let n = 0;
    for (const f of this.streaks) {
      if ((f.life -= dt) <= 0 || f.p.y < 0) continue;
      this.streaks[n] = f;
      f.v.y -= dt * 23;
      f.p.addScaledVector(f.v, dt);
      o.position.copy(f.p);
      o.lookAt(f.p.x + f.v.x, f.p.y + f.v.y, f.p.z + f.v.z);
      const size = Math.min(1, f.life * 10) * (f.line ? 0.088 : 0.048);
      o.scale.set(size, size, size * (f.line ? 44 : 10));
      o.updateMatrix();
      this.sparks.setMatrixAt(n++, o.matrix);
    }
    this.sparks.count = this.streaks.length = n;
    if (n) this.sparks.instanceMatrix.needsUpdate = true;
  }
  private tracers = new T.Group();
  private flash = new T.PointLight(0xff9c38, 0, 13);
  private kicked = new Map<string, number>();
  private rubble = new T.InstancedMesh(
    new T.BoxGeometry(1, 1, 1),
    new T.MeshStandardMaterial({ roughness: 1 }),
    4600,
  );
  private ruins = "";
  private updateRuins(ids: number[]) {
    const key = ids.join(",");
    if (key === this.ruins) return;
    this.env.destroy(ids);
    this.ruins = key;
    const temp = new T.Object3D();
    let n = 0;
    for (const id of ids) {
      const p = map[id],
        wood = p.type === "oak" || p.type === "fence";
      const pieces =
        p.type === "oak"
          ? 1
          : p.type === "fence"
            ? 6
            : p.type === "wall"
              ? 18
              : 38;
      for (let i = 0; i < pieces && n < this.rubble.instanceMatrix.count; i++) {
        const a = i * 4.315 + id,
          b = i * 5.47;
        temp.scale.set(
          wood ? 0.28 : 0.64 + 0.46 * Math.cos(a),
          wood ? 0.24 : 0.39,
          p.type === "oak" ? p.h * 0.48 : wood ? 2.4 : 1.55 + Math.sin(b),
        );
        temp.position.set(
          p.x + Math.sin(a) * p.w,
          wood ? 0.16 : 0.14,
          p.z + Math.cos(b) * p.d,
        );
        temp.rotation.set(
          wood ? 0 : 0.3 * Math.sin(b),
          a,
          wood ? 0 : 0.26 * Math.cos(a),
        );
        temp.updateMatrix();
        this.rubble.setMatrixAt(n, temp.matrix);
        this.rubble.setColorAt(
          n++,
          new T.Color(wood ? 0x513e2c : i % 3 ? 0x775246 : 0x72685a),
        );
      }
    }
    this.rubble.count = n;
    this.rubble.instanceMatrix.needsUpdate = true;
    if (this.rubble.instanceColor) this.rubble.instanceColor.needsUpdate = true;
  }
  private debris = new T.BoxGeometry(0.45, 0.36, 0.71);
  private rock = new T.MeshStandardMaterial({ color: 0x785439 });
  private elapsedShadow = 0;
  private shot = new T.MeshBasicMaterial({
    color: 0xffd491,
    toneMapped: false,
  });
  private trail = new T.SphereGeometry(0.113, 6, 4);
  constructor() {
    this.rubble.count = 0;
    this.rubble.frustumCulled = false;
    this.rubble.receiveShadow = true;
    this.sparks.frustumCulled = false;
    this.sparks.count = 0;
    this.sparks.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.scene.add(this.sparks, this.rubble, this.tracers, this.flash);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFSoftShadowMap;
    addEventListener("resize", () => this.resize());
    this.resize();
  }
  resize() {
    this.renderer.setPixelRatio(
      Math.min([0.72, 0.93, 1.18, 1.6][this.quality], devicePixelRatio),
    );
    this.renderer.setSize(innerWidth, innerHeight, false);
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    const light = this.env.sun;
    light.castShadow = this.quality > 0;
    const res = [512, 1024, 2048, 4096][this.quality];
    if (light.shadow.mapSize.x !== res) {
      light.shadow.mapSize.setScalar(res);
      light.shadow.map?.dispose();
      light.shadow.map = null;
    }
  }
  project(x: number, y: number, z: number) {
    const p = new V(x, y, z).project(this.camera);
    return {
      x: ((p.x + 1) * innerWidth) / 2,
      y: ((1 - p.y) * innerHeight) / 2,
      visible: Math.abs(p.z) < 1,
    };
  }
  clear() {
    for (const m of this.actors.values()) {
      m.userData.scorch?.material.dispose();
      m.userData.scorch?.geometry.dispose();
      this.scene.remove(m);
    }
    this.actors.clear();
    this.updateRuins([]);
    for (const f of this.effects) this.recycle(f.obj);
    for (const sprite of this.mist) sprite.visible = false;
    this.effects = [];
    this.tracers.clear();
    this.streaks.length = this.sparks.count = 0;
    this.kicked.clear();
  }
  private recycle(obj: T.Sprite | T.Mesh) {
    this.scene.remove(obj);
    if (obj instanceof T.Sprite) this.particles.push(obj);
    else this.fragments.push(obj);
  }
  // Keep a fixed, gently moving set of smoke billboards. The amount of
  // overdraw must not grow with the monitor refresh rate.
  private clouds(w: World) {
    let n = 0;
    for (const cloud of w.clouds) {
      const elapsed = 9 - cloud.life,
        fade = Math.min(1, 0.25 + elapsed * 3, cloud.life * 2);
      for (let i = 0; i < 7; i++) {
        let sprite = this.mist[n++];
        if (!sprite) {
          sprite = new T.Sprite(
            new T.SpriteMaterial({
              map: smokeTexture,
              depthWrite: false,
              transparent: true,
              color: 0xafa99a,
            }),
          );
          this.mist.push(sprite);
          this.scene.add(sprite);
        }
        sprite.visible = true;
        const angle = (i * Math.PI) / 3 + elapsed * 0.035,
          radius = i === 6 ? 0 : 6.75;
        sprite.position.set(
          cloud.x + Math.cos(angle) * radius,
          3.1 + Math.sin(i * 4 + elapsed * 0.45) * 1.2,
          cloud.z + Math.sin(angle) * radius,
        );
        sprite.scale.setScalar(
          (i === 6 ? 26 : 21) * (1 + 0.04 * Math.sin(i + elapsed)),
        );
        sprite.material.opacity = fade * 0.97;
        sprite.material.rotation = angle + elapsed * 0.031;
      }
    }
    for (; n < this.mist.length; n++) this.mist[n].visible = false;
  }
  particle(
    x: number,
    y: number,
    z: number,
    color: number,
    size: number,
    life: number,
    spread: number,
    rise: number,
    solid = false,
  ) {
    if (this.effects.length > 360) return;
    const obj = solid
      ? (this.fragments.pop() ?? new T.Mesh(this.debris, this.rock))
      : (this.particles.pop() ??
        new T.Sprite(
          new T.SpriteMaterial({
            map: smokeTexture,
            depthWrite: false,
            transparent: true,
          }),
        ));
    if (obj instanceof T.Sprite) {
      obj.material.color.setHex(color);
      obj.material.rotation = Math.random() * 6;
      obj.material.opacity = 1;
    }
    obj.position.set(x, y, z);
    obj.scale.setScalar(size);
    this.scene.add(obj);
    this.effects.push({
      obj,
      v: new V(
        (Math.random() - 0.5) * spread,
        rise,
        (Math.random() - 0.5) * spread,
      ),
      life,
      max: life,
      size,
      solid,
    });
  }
  event(e: FX, id: string) {
    const { x, y, z, kind } = e,
      shot = kind === "shot",
      big = kind === "kill" || kind === "rack" || kind === "collapse";
    if (kind === "bounce" || kind === "block") {
      this.glint(e);
      this.particle(x, y, z, 0xffde86, 2.3, 0.133, 1, 1);
      this.particle(x, y, z, 0x948976, 1.7, 0.6, 1, 1.3);
      if (e.target === id) this.shake = 0.046;
      return;
    }
    if (shot) {
      this.kicked.set(e.who, 0.43);
      if (e.who === id) this.shake = e.amount * 0.0031;
      const group = this.actors.get(e.who),
        tip = group?.getObjectByName("Recoil") as T.Mesh;
      if (tip) {
        if (!tip.geometry.boundingBox) tip.geometry.computeBoundingBox();
        let port = 0;
        if (group?.userData.model === 23) {
          group.userData.left = !group.userData.left;
          port = group.userData.left ? 0.39 : -0.39;
        }
        const p = tip.localToWorld(
          new V(port, 0, tip.geometry.boundingBox!.min.z),
        );
        this.flash.position.copy(p);
        this.flash.intensity = 190;
        this.particle(p.x, p.y, p.z, 0xffaf41, 3, 0.138, 1, 1);
        this.particle(p.x, p.y, p.z, 0xbeb3a1, 4 + e.amount / 14, 1.35, 1, 1.5);
      }
    } else {
      if (e.target === id) this.shake = 0.13;
      if (big)
        for (let i = 0; i < 26; i++)
          this.particle(
            x,
            y,
            z,
            0,
            Math.random() * 2 + 0.35,
            2.1,
            16,
            5 + Math.random() * 9,
            true,
          );
      this.particle(
        x,
        y,
        z,
        big ? 0xff7722 : 0xffd76f,
        big ? 10 : 2,
        0.26,
        1,
        1,
      );
      this.particle(x, y, z, 0x887260, big ? 15 : 4, big ? 3 : 1, 4, 2);
    }
  }
  private age(dt: number) {
    this.ageSparks(dt);
    this.effects = this.effects.filter((f) => {
      const { obj, v, solid } = f;
      if ((f.life -= dt) <= 0) {
        this.recycle(obj);
        return false;
      }
      obj.position.addScaledVector(v, dt);
      if (solid) {
        v.y -= 17 * dt;
        obj.rotation.x += dt * 6;
        obj.rotation.z += dt * 3;
        if (obj.position.y < 0.23) {
          obj.position.y = 0.23;
          v.multiplyScalar(0.54);
          v.y = Math.abs(v.y);
        }
      } else if (obj instanceof T.Sprite) {
        obj.material.opacity = Math.min(1, (1.7 * f.life) / f.max);
        obj.scale.setScalar((1.6 - f.life / f.max) * f.size);
      }
      return true;
    });
    this.flash.intensity *= Math.exp(-dt * 24);
    this.shake *= Math.exp(-dt * 6);
  }
  private actor(
    id: string,
    model: number,
    x: number,
    z: number,
    a: number,
    yaw: number,
    pitch: number,
    dt: number,
    unit?: Unit,
  ) {
    let g = this.actors.get(id);
    if (g && g.userData.model !== model) {
      this.scene.remove(g);
      this.actors.delete(id);
      g = undefined;
    }
    if (!g) {
      const base = loaded.get(model);
      if (!base) return;
      g = base.clone();
      g.userData.model = model;
      g.rotation.y = -a;
      g.getObjectByName("Crown")!.rotation.y = a - yaw;
      g.position.set(x, 0.05, z);
      this.actors.set(id, g);
      this.scene.add(g);
    }
    const top = g.getObjectByName("Crown")!,
      gun = g.getObjectByName("Recoil")!;
    if (unit) {
      const distance = this.camera.position.distanceToSquared(g.position);
      const far =
        distance >
        (g.userData.far ? 45 ** 2 : 52 ** 2) * (44 / this.camera.fov) ** 2;
      if (far !== g.userData.far) {
        g.userData.far = far;
        for (const name of ["Chassis", "Crown", "Recoil"]) {
          const full = (loaded.get(model)!.getObjectByName(name) as T.Mesh)
            .geometry;
          (g.getObjectByName(name) as T.Mesh).geometry = far
            ? (farParts.get(full) ?? full)
            : full;
        }
      }
    }
    const jump = Math.hypot(g.position.x - x, g.position.z - z) > 9;
    const k = jump ? 1 : 1 - Math.exp(-dt * 32);
    g.position.x += (x - g.position.x) * k;
    g.position.z += (z - g.position.z) * k;
    g.rotation.y += delta(-a - g.rotation.y) * k;
    top.rotation.y += delta(a - yaw - top.rotation.y) * k;
    const kick = Math.max(0, (this.kicked.get(id) || 0) - dt * 1.5);
    this.kicked.set(id, kick);
    gun.position.z = gun.userData.base + kick;
    gun.rotation.x = pitch;
    const dead = !!unit && !unit.hp;
    if (unit && unit.hp && unit.hp < fleet[model].hp) {
      const damage = 1 - unit.hp / fleet[model].hp;
      if (!g.userData.scorch) {
        const material = new T.MeshBasicMaterial({
          color: 0x0d0805,
          transparent: true,
          map: smokeTexture,
          depthWrite: false,
        });
        const mesh = new T.Mesh(new T.PlaneGeometry(2.2, 2.2), material);
        mesh.rotation.x = -Math.PI / 2;
        g.add(mesh);
        mesh.position.set(
          0.42,
          loaded.get(model)!.getObjectByName("Crown")!.position.y + 0.091,
          1.67,
        );
        g.userData.scorch = mesh;
      }
      g.userData.scorch.material.opacity = Math.min(1, damage * 2);
    } else if (g.userData.scorch) g.userData.scorch.material.opacity = 0;
    if (g.userData.dead !== dead) {
      g.userData.dead = dead;
      for (const name of ["Chassis", "Crown", "Recoil"])
        (g.getObjectByName(name) as T.Mesh).material = dead ? charred : steel;
      g.userData.age = 0;
    }
    const age = (g.userData.age += dt);
    const base = loaded.get(model)!.getObjectByName("Crown")!;
    top.position.copy(base.position);
    top.rotation.z = 0;
    if (dead && unit?.rack) {
      top.position.y += Math.max(-0.97, age * (17 - 9 * age));
      top.position.x = Math.min(5, age * 2.7);
      top.rotation.z = Math.min(2.4, age * 2);
    }
    if ((dead || unit?.burn) && Math.random() < dt * 11) {
      this.particle(x, 2, z, 0x25211f, 5, 4, 2, 3.8);
      this.particle(x, 2, z, 0xff6a19, 2.5, 0.58, 2, 3.9);
    }
    if (unit && Math.abs(unit.v) > 5 && Math.random() < dt * 9)
      this.particle(
        x - Math.sin(a) * 2,
        0.6,
        z + Math.cos(a) * 2,
        0xa28e70,
        2.5,
        1.4,
        3,
        0.9,
      );
    return g;
  }
  draw(
    dt: number,
    w: World | undefined,
    focus: Unit | undefined,
    model: number,
    yaw: number,
    pitch: number,
    zoom: number,
    garage: boolean,
  ) {
    const cam = this.camera;
    this.age(dt);
    if (w && focus) {
      this.updateRuins(w.broken);
      for (const t of w.units)
        this.actor(t.id, t.model, t.x, t.z, t.a, t.yaw, t.pitch, dt, t);
      w.shots.forEach((b, i) => {
        if (!this.tracers.children[i])
          this.tracers.add(new T.Mesh(this.trail, this.shot));
        const o = this.tracers.children[i];
        o.position.set(b.x, b.y, b.z);
        o.scale.set(1, 1, 19);
        o.lookAt(b.x + b.dx, b.y + b.dy, b.z + b.dz);
      });
      while (this.tracers.children.length > w.shots.length)
        this.tracers.remove(this.tracers.children.at(-1)!);
      this.clouds(w);
      const pos =
        this.actors.get(focus.id)?.position || new V(focus.x, 0, focus.z);
      const dir = new V(
        Math.sin(yaw) * Math.cos(pitch),
        Math.sin(pitch),
        -Math.cos(yaw) * Math.cos(pitch),
      );
      const sight = zoom >= 3;
      const anchor = new V(pos.x, 2.05, pos.z);
      cam.position.copy(anchor);
      if (sight) {
        cam.position.y += 1.28;
        cam.position.addScaledVector(dir, 0.45);
      } else {
        let length = 12 / zoom;
        for (let j = 0.5; j < length; j += 0.45) {
          if (
            cameraObstacles.some(
              (p) =>
                Math.abs(p.x - pos.x + dir.x * j) < p.w + 0.45 &&
                Math.abs(p.z - pos.z + dir.z * j) < p.d + 0.45 &&
                !w.broken.includes(p.id),
            )
          ) {
            length = j;
            break;
          }
        }
        cam.position.addScaledVector(dir, -length);
        cam.position.y = Math.max(2.91, cam.position.y + 3.15);
      }
      for (const [id, g] of this.actors) g.visible = !sight || id !== focus.id;
      cam.fov = sight ? 55 / zoom : 58;
      cam.position.y += (Math.random() - 0.5) * this.shake * this.strength;
      cam.lookAt(anchor.addScaledVector(dir, sight ? 115 : 54));
    } else {
      this.actor("preview", model, 0, 224, -2.61, -2.83, 0.045, dt);
      const t = garage
        ? this.angle
        : 0.25 + Math.sin(performance.now() * 0.000137) * 0.089;
      const long = model >= 12 || [1, 2, 5].includes(model);
      const r =
        (garage ? this.radius + (long ? 1.8 : 1) : long ? 13.55 : 12.36) *
        Math.max(1, 1.76 / cam.aspect);
      const shift =
        (garage ? (long ? 3.62 : 2.94) : long ? 2.62 : 2.11) *
        (r / (garage ? 15.4 : 12.36));
      cam.position.set(
        r * Math.sin(t),
        garage ? this.tilt : 2.13,
        224 + r * Math.cos(t),
      );
      cam.lookAt(
        -Math.cos(t) * shift,
        garage ? 1.49 : 1.56,
        224 + Math.sin(t) * shift,
      );
      cam.fov = garage ? 36 : 34;
    }
    cam.updateProjectionMatrix();
    const target = this.env.sun.target.position;
    target.set(focus?.x || 0, 0, focus?.z ?? 224);
    this.env.sun.position.copy(target).add(new V(-60, 34, -100));
    this.env.sky.position.copy(cam.position);
    this.elapsedShadow += dt;
    if (this.elapsedShadow > (this.quality === 3 ? 0 : w ? 1 / 33 : 1 / 14)) {
      this.renderer.shadowMap.needsUpdate = true;
      this.elapsedShadow = 0;
    }
    this.renderer.render(this.scene, cam);
  }
}
