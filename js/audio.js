// All sounds are synthesised with WebAudio (no audio files).
import { G } from './game.js';

export class Sfx {
  constructor() { this.ctx = null; this.on = true; this.radioOn = false; }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ctx = (this.ctx = new C());
    this.master = ctx.createGain(); this.master.gain.value = 0.7; this.master.connect(ctx.destination);
    // engine: two detuned saws through a lowpass
    this.eng = ctx.createGain(); this.eng.gain.value = 0;
    this.engF = ctx.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 600;
    this.o1 = ctx.createOscillator(); this.o1.type = 'sawtooth'; this.o2 = ctx.createOscillator(); this.o2.type = 'square';
    this.o1.connect(this.engF); this.o2.connect(this.engF); this.engF.connect(this.eng); this.eng.connect(this.master);
    this.o1.start(); this.o2.start();
    // noise buffer
    const n = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noise = n;
    // tyre screech
    this.skid = ctx.createGain(); this.skid.gain.value = 0; const sk = ctx.createBufferSource(); sk.buffer = n; sk.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 6; sk.connect(bp); bp.connect(this.skid); this.skid.connect(this.master); sk.start();
    // siren
    this.sir = ctx.createGain(); this.sir.gain.value = 0; this.so = ctx.createOscillator(); this.so.type = 'triangle'; this.so.connect(this.sir); this.sir.connect(this.master); this.so.start();
    // sea ambience
    this.sea = ctx.createGain(); this.sea.gain.value = 0; const ss = ctx.createBufferSource(); ss.buffer = n; ss.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500; ss.connect(lp); lp.connect(this.sea); this.sea.connect(this.master); ss.start();
    // weather: rain hiss and sand wind
    this.wet = ctx.createGain(); this.wet.gain.value = 0; const rs = ctx.createBufferSource(); rs.buffer = n; rs.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800; rs.connect(hp); hp.connect(this.wet); this.wet.connect(this.master); rs.start();
    this.gust = ctx.createGain(); this.gust.gain.value = 0; const ws = ctx.createBufferSource(); ws.buffer = n; ws.loop = true; ws.playbackRate.value = 0.6;
    this.gustF = ctx.createBiquadFilter(); this.gustF.type = 'bandpass'; this.gustF.frequency.value = 420; this.gustF.Q.value = 1.4; ws.connect(this.gustF); this.gustF.connect(this.gust); this.gust.connect(this.master); ws.start();
  }
  weather(rain, sand) {
    if (!this.ctx || !this.wet) return;
    this.wet.gain.setTargetAtTime(rain * 0.06, this.t(), 0.6);
    this.gust.gain.setTargetAtTime(sand * (0.07 + 0.04 * Math.sin(G.time * 0.9)), this.t(), 0.4);
    this.gustF.frequency.setTargetAtTime(380 + 160 * Math.sin(G.time * 0.37), this.t(), 0.5);
  }
  thunder() { if (!this.ctx) return; this.noiseHit(1.4, 0.35, 120); this.noiseHit(0.6, 0.18, 400, 0.05); }
  t() { return this.ctx.currentTime; }
  engine(on, rpm, bike) {
    if (!this.ctx) return; const t = this.t();
    this.eng.gain.setTargetAtTime(on ? 0.06 + rpm * 0.05 : 0, t, 0.08);
    const f = (bike ? 70 : 38) + rpm * (bike ? 160 : 95);
    this.o1.frequency.setTargetAtTime(f, t, 0.05); this.o2.frequency.setTargetAtTime(f * 0.501, t, 0.05);
    this.engF.frequency.setTargetAtTime(400 + rpm * 1400, t, 0.05);
  }
  screech(a) { if (this.ctx) this.skid.gain.setTargetAtTime(Math.min(0.12, a), this.t(), 0.05); }
  siren(level, dist) {
    if (!this.ctx) return; const t = this.t();
    const g = level > 0 ? Math.max(0, 0.09 - dist / 1800) : 0; this.sir.gain.setTargetAtTime(g, t, 0.2);
    this.so.frequency.setTargetAtTime(Math.floor(G.time * 1.6) % 2 ? 960 : 720, t, 0.03);
  }
  ambience(sea) { if (this.ctx) this.sea.gain.setTargetAtTime(sea * 0.05 * (0.7 + 0.3 * Math.sin(G.time * 0.4)), this.t(), 0.5); }
  tone(f, dur, type = 'square', vol = 0.12, at = 0, slide = 0) {
    if (!this.ctx) return; const t = this.t() + at, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.radioOut || this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  noiseHit(dur, vol, freq = 800, at = 0, out) {
    if (!this.ctx) return; const t = this.t() + at, s = this.ctx.createBufferSource(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(out || this.master); s.start(t); s.stop(t + dur + 0.05);
  }
  horn(pos, louage) {
    if (!this.ctx) return;
    let vol = 0.1; if (pos && G.player) { const p = G.player.vehicle ? G.player.vehicle.pos : G.player.pos; vol *= Math.max(0, 1 - Math.hypot(pos.x - p.x, pos.z - p.z) / 70); }
    if (vol < 0.005) return;
    const out = this.master; const r = this.radioOut; this.radioOut = null;
    if (louage) [523, 659, 784, 659].forEach((f, i) => this.tone(f, 0.16, 'square', vol, i * 0.14));
    else { this.tone(392, 0.35, 'square', vol); this.tone(494, 0.35, 'square', vol * 0.7); }
    this.radioOut = r; void out;
  }
  crash(imp) { this.noiseHit(0.35, Math.min(0.5, imp * 0.03), 300); this.noiseHit(0.15, Math.min(0.3, imp * 0.02), 2500, 0.02); }
  coin() { this.tone(988, 0.08, 'square', 0.08); this.tone(1319, 0.18, 'square', 0.08, 0.08); }
  ok() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.12, i * 0.1)); }
  bad() { this.tone(220, 0.4, 'sawtooth', 0.1, 0, -80); }
  door() { this.noiseHit(0.08, 0.2, 500); this.noiseHit(0.06, 0.15, 1500, 0.07); }
  // ---- Radio Zarga FM: a little generated malouf-style loop (hijaz scale, darbouka) ----
  radio(on) {
    if (!this.ctx) return; this.radioOn = on;
    if (!this.radioBus) { this.radioBus = this.ctx.createGain(); this.radioBus.gain.value = 0.55; const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; this.radioBus.connect(lp); lp.connect(this.master); }
    if (on && !this.radioTimer) { this.beat = 0; this.radioTimer = setInterval(() => this.radioStep(), 150); }
    if (!on && this.radioTimer) { clearInterval(this.radioTimer); this.radioTimer = null; }
  }
  radioStep() {
    if (!this.ctx || G.paused) return;
    const b = this.beat++ % 32, out = this.radioBus;
    // darbouka pattern (maqsum): D-T-T-D-T
    const dum = [0, 6, 8], tek = [3, 5, 11, 13, 14];
    const bb = b % 16;
    if (dum.includes(bb)) this.noiseHit(0.18, 0.25, 140, 0, out);
    if (tek.includes(bb)) this.noiseHit(0.05, 0.12, 3200, 0, out);
    // melody in D hijaz: D Eb F# G A Bb C D
    const scale = [293.7, 311.1, 370, 392, 440, 466.2, 523.3, 587.3];
    const mel = [0, -1, 2, 3, 4, 3, 2, 1, 2, -1, 4, 5, 4, 3, 2, -1, 3, 4, 5, 6, 5, 4, 3, 2, 1, 2, 3, 2, 1, 0, -1, 0];
    const m = mel[b];
    if (m >= 0 && b % 2 === 0) {
      this.radioOut = out; this.tone(scale[m], 0.28, 'triangle', 0.07); this.tone(scale[m] * 2, 0.2, 'sine', 0.025); this.radioOut = null;
    }
    if (b % 8 === 0) { this.radioOut = out; this.tone(scale[[0, 3, 4, 0][(b / 8) | 0]] / 2, 1.1, 'sawtooth', 0.025); this.radioOut = null; }
  }
}
