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
  // pas : impact sourd + frottement, le timbre change selon le sol (pavé, sable, terre)
  step(surface = 'pave', vol = 1, run = false) {
    if (!this.ctx) return;
    const v = 0.05 * vol * (run ? 1.4 : 1), j = 0.9 + Math.random() * 0.2;
    if (surface === 'sable') { this.noiseHit(0.12, v * 1.1, 900 * j); this.noiseHit(0.06, v * 0.5, 2600 * j, 0.02); }
    else if (surface === 'terre') { this.noiseHit(0.08, v, 420 * j); this.noiseHit(0.05, v * 0.4, 1600 * j, 0.015); }
    else { this.noiseHit(0.05, v * 1.2, 260 * j); this.noiseHit(0.035, v * 0.6, 3200 * j, 0.01); }
  }
  // armes : claquement sec + souffle grave, la distance atténue
  gun(kind = 'pistolet', dist = 0) {
    if (!this.ctx) return; const v = Math.max(0.05, 1 - dist / 160);
    if (kind === 'pompe') { this.noiseHit(0.32, 0.55 * v, 180); this.noiseHit(0.12, 0.4 * v, 1400, 0.005); this.noiseHit(0.5, 0.12 * v, 90, 0.02); this.noiseHit(0.06, 0.12 * v, 3000, 0.42); this.noiseHit(0.05, 0.1 * v, 2200, 0.5); }
    else if (kind === 'kalach') { this.noiseHit(0.16, 0.42 * v, 260); this.noiseHit(0.07, 0.3 * v, 2000, 0.004); this.noiseHit(0.3, 0.08 * v, 110, 0.01); }
    else { this.noiseHit(0.13, 0.36 * v, 420); this.noiseHit(0.05, 0.3 * v, 2600, 0.003); this.noiseHit(0.25, 0.07 * v, 140, 0.01); }
  }
  click() { this.noiseHit(0.03, 0.12, 3500); }
  reload() { this.noiseHit(0.05, 0.1, 1800); this.noiseHit(0.05, 0.12, 900, 0.35); this.noiseHit(0.04, 0.12, 2400, 0.55); }
  ricochet() { this.tone(2400 + Math.random() * 900, 0.18, 'sine', 0.03, 0, -1400); }
  impact(metal) { this.noiseHit(0.06, 0.1, metal ? 3200 : 900); }
  explosion(dist = 0) {
    if (!this.ctx) return; const v = Math.max(0.08, 1 - dist / 220);
    this.noiseHit(1.8, 0.7 * v, 70); this.noiseHit(0.9, 0.45 * v, 220, 0.02); this.noiseHit(0.4, 0.25 * v, 1200, 0.01); this.noiseHit(1.2, 0.12 * v, 2400, 0.3);
  }
  hurt() { this.tone(180, 0.18, 'sawtooth', 0.05, 0, -60); }
  // tension : pulsation grave + battement quand la police te recherche ou pendant une fusillade
  tension(level, dt = 1 / 60) {
    if (!this.ctx) return;
    if (!this.tens) {
      const ctx = this.ctx; this.tens = ctx.createGain(); this.tens.gain.value = 0; this.tens.connect(this.master);
      this.tO = ctx.createOscillator(); this.tO.type = 'sawtooth'; this.tO.frequency.value = 55; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 180; this.tO.connect(lp); lp.connect(this.tens); this.tO.start();
      this.tLfo = ctx.createOscillator(); this.tLfo.frequency.value = 2; const lg = ctx.createGain(); lg.gain.value = 60; this.tLfo.connect(lg); lg.connect(lp.frequency); this.tLfo.start();
      this.tBeat = 0;
    }
    const t = this.t(); this.tens.gain.setTargetAtTime(level > 0 ? 0.025 + level * 0.012 : 0, t, 0.8);
    this.tLfo.frequency.setTargetAtTime(1.5 + level * 0.6, t, 0.5);
    if (level > 0) { this.tBeat -= dt; if (this.tBeat <= 0) { this.tBeat = 60 / (96 + level * 16) ; this.noiseHit(0.12, 0.05 + level * 0.015, 70); if (level >= 3) this.noiseHit(0.04, 0.03, 5200, 0.15); } }
  }
  coin() { this.tone(988, 0.08, 'square', 0.08); this.tone(1319, 0.18, 'square', 0.08, 0.08); }
  ok() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.12, i * 0.1)); }
  bad() { this.tone(220, 0.4, 'sawtooth', 0.1, 0, -80); }
  door() { this.noiseHit(0.08, 0.2, 500); this.noiseHit(0.06, 0.15, 1500, 0.07); }
  // ---- Car radio: four made-up stations, all synthesised (scales and rhythms of Tunisian music) ----
  radio(on, idx) {
    if (!this.ctx) return;
    if (idx != null) this.station = idx; if (this.station == null) this.station = 0;
    this.radioOn = on;
    if (!this.radioBus) { this.radioBus = this.ctx.createGain(); this.radioBus.gain.value = 0.55; const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400; this.radioBus.connect(lp); lp.connect(this.master); }
    if (this.radioTimer) { clearInterval(this.radioTimer); this.radioTimer = null; }
    if (on) { this.beat = 0; this.bar = 0; this.radioTimer = setInterval(() => this.radioStep(), STATIONS[this.station].step); this.noiseHit(0.22, 0.05, 2600); }
  }
  // R in the car: off -> station 1 -> 2 -> 3 -> 4 -> off
  radioNext() {
    if (!this.radioOn) this.radio(true, this.station ?? 0);
    else if (this.station >= STATIONS.length - 1) { this.radio(false); this.station = 0; }
    else this.radio(true, this.station + 1);
    return this.radioOn ? STATIONS[this.station] : null;
  }
  track() { const st = STATIONS[this.station ?? 0]; return st.tracks[Math.floor((this.ctx ? this.ctx.currentTime : 0) / 95) % st.tracks.length]; }
  radioStep() {
    if (!this.ctx || G.paused || !G.player || !G.player.vehicle) return;
    const st = STATIONS[this.station ?? 0], b = this.beat++;
    if (b % st.len === st.len - 1) this.bar++;
    this.radioOut = this.radioBus;
    try { this['st_' + st.id](b % st.len, this.bar, this.radioBus); } finally { this.radioOut = null; }
  }
  kick(out, at = 0) {
    const t = this.t() + at, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.22);
    g.gain.setValueAtTime(0.32, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.32);
  }
  // reedy zokra / flute voice: saw with vibrato through a nasal band-pass
  reed(f, dur, vol, out, bright = 1300) {
    const t = this.t(), o = this.ctx.createOscillator(), l = this.ctx.createOscillator(), lg = this.ctx.createGain(), bp = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = f; l.frequency.value = 5.6; lg.gain.value = f * 0.012; l.connect(lg); lg.connect(o.frequency);
    bp.type = 'bandpass'; bp.frequency.value = bright; bp.Q.value = 1.6;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.03); g.gain.setValueAtTime(vol, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(bp); bp.connect(g); g.connect(out); o.start(t); l.start(t); o.stop(t + dur + 0.05); l.stop(t + dur + 0.05);
  }
  // Gabès FM: malouf, D hijaz, darbouka maqsum
  st_malouf(b, bar, out) {
    const dum = [0, 6, 8], tek = [3, 5, 11, 13, 14], bb = b % 16;
    if (dum.includes(bb)) this.noiseHit(0.18, 0.25, 140, 0, out);
    if (tek.includes(bb)) this.noiseHit(0.05, 0.12, 3200, 0, out);
    const scale = [293.7, 311.1, 370, 392, 440, 466.2, 523.3, 587.3];
    const mel = [0, -1, 2, 3, 4, 3, 2, 1, 2, -1, 4, 5, 4, 3, 2, -1, 3, 4, 5, 6, 5, 4, 3, 2, 1, 2, 3, 2, 1, 0, -1, 0];
    const m = mel[(b + (bar % 2) * 16) % 32];
    if (m >= 0 && b % 2 === 0) { this.tone(scale[m], 0.28, 'triangle', 0.07); this.tone(scale[m] * 2, 0.2, 'sine', 0.025); }
    if (b % 8 === 0) this.tone(scale[[0, 3, 4, 0][(b / 8) | 0]] / 2, 1.1, 'sawtooth', 0.025);
  }
  // Mezoued 98: zokra over a heavy tbal, 6/8, D kurd
  st_mezoued(b, bar, out) {
    if (b % 6 === 0) this.kick(out); if (b % 6 === 3) this.noiseHit(0.12, 0.2, 180, 0, out);
    if ([2, 4, 5].includes(b % 6)) this.noiseHit(0.04, 0.1, 3600, 0, out);
    const sc = [587.3, 622.3, 698.5, 784, 880, 932.3, 1046.5, 1174.7];
    const phr = [[4, 4, 3, 2, 3, 1, 2, 2, 1, 0, 1, -1], [3, 4, 5, 4, 3, 2, 3, 2, 1, 2, 0, -1], [6, 5, 4, 5, 4, 3, 4, 3, 2, 1, 0, -1], [2, 3, 4, 3, 2, 1, 2, 1, 0, 1, 0, -1]][bar % 4];
    const m = phr[b]; if (m >= 0) this.reed(sc[m], 0.26, 0.05, out, 1500);
    if (b === 0) this.tone(146.8, 1.4, 'sawtooth', 0.02);
  }
  // Rap Tounsi FM: slow boom-bap with an A hijaz hook
  st_rap(b, bar, out) {
    const k = [0, 7, 10], sn = [4, 12];
    if (k.includes(b)) this.kick(out); if (sn.includes(b)) { this.noiseHit(0.16, 0.2, 1900, 0, out); this.tone(190, 0.08, 'triangle', 0.05); }
    if (b % 2 === 0) this.noiseHit(0.03, b % 4 === 2 ? 0.07 : 0.04, 7500, 0, out);
    const roots = [110, 87.3, 98, 82.4], r = roots[bar % 4];
    if (k.includes(b)) this.tone(r, 0.45, 'sine', 0.16);
    if (b === 0) [1, 1.2, 1.5].forEach((m) => this.tone(r * 2 * m, 0.9, 'triangle', 0.022));
    const hook = [880, 932.3, 1108.7, 1174.7, 1318.5], hp = [0, -1, 1, -1, 2, -1, 1, 0, -1, -1, 3, -1, 2, 1, -1, -1];
    if (bar % 2 === 1 && hp[b] >= 0) this.reed(hook[hp[b]], 0.22, 0.035, out, 2200);
  }
  // Stambeli Nuit: gumbri bass and chkacheks (iron castanets), 12/8 trance
  st_stambeli(b, bar, out) {
    const acc = [0.12, 0.05, 0.08][b % 3]; this.noiseHit(0.05, acc, 6200, 0, out); if (b % 3 === 0) this.noiseHit(0.04, 0.06, 4800, 0.02, out);
    const pent = [55, 65.4, 73.4, 82.4, 98, 110], g = [[0, -1, 2, 0, -1, 3, 4, -1, 3, 2, -1, 1], [0, -1, 2, 0, -1, 3, 5, -1, 4, 3, -1, 2]][bar % 2];
    const m = g[b]; if (m >= 0) { this.tone(pent[m], 0.32, 'triangle', 0.16); this.tone(pent[m] * 2, 0.12, 'sawtooth', 0.02); }
    if (b === 0 || b === 6) this.noiseHit(0.1, 0.12, 1200, 0, out);
  }
}

export const STATIONS = [
  { id: 'malouf', name: 'Gabès FM', genre: 'Malouf et darbouka, en direct de la médina', step: 150, len: 16, tracks: [['Nouba du soir', 'Orchestre de la Médina de Gabès'], ['Ya lella du Souk Jara', 'Ensemble El Bahja'], ['Jasmin d’hiver', 'Les Fils du Port']] },
  { id: 'mezoued', name: 'Mezoued 98', genre: 'Mezoued des fêtes de quartier', step: 125, len: 12, tracks: [['Lila fil 7ouma', 'Hamma Bendir'], ['Zokra w tbal', 'Les Cousins de Hay Ezzitoun'], ['Mariage à la Corniche', 'Orchestre Sidi Boulbaba']] },
  { id: 'rap', name: 'Rap Tounsi FM', genre: 'Rap et beats de la Corniche', step: 175, len: 16, tracks: [['Wled Gabès', 'MC Corniche'], ['Louage de nuit', 'Lil Médina'], ['Gladiateur', 'Kahena Flow']] },
  { id: 'stambeli', name: 'Stambeli Nuit', genre: 'Gumbri et chkacheks, transe de minuit', step: 140, len: 12, tracks: [['Bori de la lune', 'Gumbri Lab'], ['Sidi Saad', 'Ensemble des Chkacheks'], ['Nuit de Kerkennah', 'Maâlem Sahbi']] },
];
