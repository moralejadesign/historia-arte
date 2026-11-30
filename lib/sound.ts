// Sonidos de interfaz sintetizados con Web Audio (sin archivos de audio).
// Un "tic" es una ráfaga muy corta de ruido filtrado más un pulso senoidal: suena como la muesca de un dial.

type Layer =
  | { kind: "noise"; freq: number; q: number; decay: number; peak: number; offset?: number }
  | { kind: "tone"; freq: number; decay: number; peak: number; offset?: number };

const PRESETS: Record<string, { gain: number; layers: Layer[] }> = {
  tick: {
    gain: 0.4,
    layers: [
      { kind: "noise", freq: 5400, q: 1.8, decay: 0.018, peak: 0.14 },
      { kind: "tone", freq: 2600, decay: 0.012, peak: 0.018 },
    ],
  },
  tickMajor: {
    gain: 0.46,
    layers: [
      { kind: "noise", freq: 3900, q: 1.6, decay: 0.022, peak: 0.15 },
      { kind: "tone", freq: 1900, decay: 0.016, peak: 0.024 },
    ],
  },
  era: {
    gain: 0.42,
    layers: [
      { kind: "noise", freq: 2200, q: 1.6, decay: 0.016, peak: 0.12 },
      { kind: "noise", freq: 3800, q: 1.6, decay: 0.02, peak: 0.1, offset: 0.024 },
      { kind: "tone", freq: 1320, decay: 0.06, peak: 0.02, offset: 0.024 },
    ],
  },
};

const STORAGE_KEY = "historia-arte:sound";

class Sfx {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private last = 0;
  enabled = true;

  constructor() {
    try {
      this.enabled = localStorage.getItem(STORAGE_KEY) !== "off";
    } catch {}
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    try {
      localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
    } catch {}
    if (on) this.unlock();
  }

  /** El navegador solo permite audio tras un gesto del usuario: se llama en el primer clic o tecla. */
  unlock() {
    if (!this.enabled) return;
    try {
      if (!this.ctx) {
        const ctx = new AudioContext();
        const boost = ctx.createGain();
        boost.gain.value = 4;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -8;
        comp.knee.value = 6;
        comp.ratio.value = 12;
        comp.attack.value = 0.002;
        comp.release.value = 0.08;
        boost.connect(comp).connect(ctx.destination);
        // Un único buffer de ruido blanco reutilizado por todos los sonidos
        const len = Math.floor(ctx.sampleRate * 0.08);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        Object.assign(this, { ctx, out: boost, noise: buf });
      }
      if (this.ctx!.state === "suspended") this.ctx!.resume().catch(() => {});
    } catch {}
  }

  play(name: keyof typeof PRESETS, { volume = 1, pitch = 1, minGap = 0.028 } = {}) {
    const ctx = this.ctx;
    if (!this.enabled || !ctx || !this.out || ctx.state !== "running") return;
    const now = ctx.currentTime;
    if (now - this.last < minGap) return; // evita una ráfaga continua al moverse muy rápido
    this.last = now;
    const p = PRESETS[name];
    const bus = ctx.createGain();
    bus.gain.value = p.gain * volume;
    bus.connect(this.out);
    let end = 0;
    for (const l of p.layers) {
      const t = now + 0.005 + (l.offset ?? 0);
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, t);
      env.gain.exponentialRampToValueAtTime(l.peak, t + 0.001);
      env.gain.exponentialRampToValueAtTime(1e-4, t + 0.001 + l.decay);
      env.connect(bus);
      const stop = t + l.decay + 0.03;
      if (l.kind === "noise") {
        const src = ctx.createBufferSource();
        src.buffer = this.noise;
        src.playbackRate.value = pitch;
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = l.freq * pitch;
        f.Q.value = l.q;
        src.connect(f).connect(env);
        src.start(t, Math.random() * 0.04);
        src.stop(stop);
      } else {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.value = l.freq * pitch;
        o.connect(env);
        o.start(t);
        o.stop(stop);
      }
      end = Math.max(end, stop);
    }
    setTimeout(() => bus.disconnect(), (end - now) * 1000 + 100);
  }
}

let instance: Sfx | null = null;
export const sfx = () => (instance ??= new Sfx());
