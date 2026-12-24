const MUTE_KEY = "wyr-muted";

class Sfx {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.unlocked = false;
    this.muted = localStorage.getItem(MUTE_KEY) === "1";
    this.caption = "";
    this.listeners = new Set();
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) fn();
  }

  setMuted(next) {
    this.muted = !!next;
    localStorage.setItem(MUTE_KEY, this.muted ? "1" : "0");
    this.emit();
  }

  install() {
    if (this._installed) return;
    this._installed = true;
    const unlock = () => this.unlock();
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock);
    window.addEventListener("touchstart", unlock, { passive: true });
  }

  unlock() {
    const ctx = this.ensure();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    this.unlocked = true;
    this.emit();
  }

  ensure() {
    if (this.ctx) return this.ctx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    this.ctx = ctx;
    this.master = master;
    return ctx;
  }

  env(t, attack, peak, release) {
    const g = this.ensure().createGain();
    g.connect(this.master);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
    return g;
  }

  tone(t, freq, type, peak, dur) {
    const osc = this.ensure().createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.connect(this.env(t, 0.012, peak, dur));
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  noise(t, dur, freq, peak, type) {
    const ctx = this.ensure();
    const n = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < n; i += 1) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, t);
    src.connect(filter);
    filter.connect(this.env(t, 0.01, peak, dur));
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  play(name) {
    if (this.muted) return;
    try {
      this.unlock();
      const t = this.ensure().currentTime + 0.01;
      if (name === "lock") {
        this.noise(t, 0.06, 1800, 0.22, "highpass");
        this.tone(t + 0.02, 880, "sine", 0.28, 0.08);
      } else if (name === "tick") {
        this.tone(t, 1180, "square", 0.16, 0.045);
      } else if (name === "reveal") {
        this.tone(t, 740, "sine", 0.4, 0.12);
        this.tone(t + 0.1, 494, "triangle", 0.35, 0.16);
        this.noise(t + 0.08, 0.12, 2200, 0.22, "highpass");
      } else if (name === "wolf") {
        [392, 523.25, 659.25, 783.99].forEach((f, i) => this.tone(t + i * 0.09, f, "triangle", 0.32, 0.18));
        this.noise(t + 0.36, 0.18, 3000, 0.18, "highpass");
      } else if (name === "win") {
        [261.63, 329.63, 392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(t + i * 0.11, f, "triangle", 0.34, 0.24);
          this.tone(t + i * 0.11, f * 2, "sine", 0.12, 0.24);
        });
      } else if (name === "join") {
        this.tone(t, 523.25, "sine", 0.28, 0.09);
        this.tone(t + 0.09, 783.99, "sine", 0.28, 0.12);
      } else if (name === "pop") {
        this.tone(t, 620, "sine", 0.3, 0.08);
      }
    } catch {
      /* audio unavailable */
    }
  }
}

export const sfx = new Sfx();
