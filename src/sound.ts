import type { FX, Unit } from "./game";
import { dist } from "./catalog";
const files = {
  engine: "engine.mp3",
  shot: "Audio/lowFrequency_explosion_000.ogg",
  crash: "Audio/explosionCrunch_002.ogg",
  metal: "Audio/impactMetal_000.ogg",
  bang: "bang.wav",
  click: "Audio/doorClose_001.ogg",
};
export class Sound {
  ctx?: AudioContext;
  gain?: GainNode;
  engine?: AudioBufferSourceNode;
  motor?: GainNode;
  buffers = new Map<string, AudioBuffer>();
  muted = localStorage.sound === "off";
  async unlock() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") await this.ctx.resume();
      return;
    }
    const a = (this.ctx = new AudioContext());
    this.gain = a.createGain();
    this.gain.connect(a.destination);
    this.volume();
    await Promise.all(
      Object.entries(files).map(async ([id, url]) => {
        try {
          const b = await a.decodeAudioData(
            await (await fetch("./" + url)).arrayBuffer(),
          );
          this.buffers.set(id, b);
          if (id === "engine") {
            const node = (this.engine = a.createBufferSource());
            node.buffer = b;
            node.loop = true;
            this.motor = a.createGain();
            this.motor.gain.value = 0;
            node.connect(this.motor).connect(this.gain!);
            node.start();
          }
        } catch {
          console.warn("Audio", id);
        }
      }),
    );
  }
  volume() {
    localStorage.sound = this.muted ? "off" : "on";
    if (this.gain) this.gain.gain.value = this.muted ? 0 : 0.57;
  }
  move(t?: Unit) {
    if (this.motor && this.engine) {
      this.motor.gain.setTargetAtTime(
        t?.hp ? 0.29 : 0,
        this.ctx!.currentTime,
        0.09,
      );
      this.engine.playbackRate.setTargetAtTime(
        t?.hp ? 0.64 + Math.abs(t.v) * 0.049 + t.model * 0.013 : 0.65,
        this.ctx!.currentTime,
        0.12,
      );
    }
  }
  play(id: string, gain = 0.3, rate = 1, pan = 0) {
    const a = this.ctx,
      b = this.buffers.get(id);
    if (!a || !b || this.muted) return;
    const src = a.createBufferSource(),
      g = a.createGain(),
      p = a.createStereoPanner();
    p.pan.value = pan;
    src.buffer = b;
    src.playbackRate.value = rate;
    g.gain.value = gain;
    src.connect(g).connect(p).connect(this.gain!);
    src.start();
  }
  event(e: FX, t: Unit, yaw: number) {
    const d = dist(t, e),
      gain = 1 / (1 + d * 0.029),
      pan = Math.min(
        1,
        Math.max(
          -1,
          ((e.x - t.x) * Math.cos(yaw) + (e.z - t.z) * Math.sin(yaw)) / (1 + d),
        ),
      );
    if (e.kind === "shot") {
      this.play("shot", 1.3 * gain, 1.27 - e.amount * 0.007, pan);
      this.play("bang", 0.75 * gain, 0.85, pan);
    } else if (e.kind === "bounce" || e.kind === "block") {
      this.play(
        "metal",
        Math.max(gain, 0.24),
        e.kind === "bounce" ? 1.73 : 0.54,
        pan,
      );
      if (e.kind === "bounce") this.play("click", gain * 0.49, 1.31, pan);
    } else if (["kill", "rack", "collapse"].includes(e.kind))
      this.play("crash", gain, 0.72, pan);
    else if (e.kind !== "burn") this.play("metal", 0.71 * gain, 0.86, pan);
  }
}
