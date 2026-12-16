// Weather by region: sun, clouds, rain in the north-west, sand wind in the south.
// It runs after the day-night cycle each frame and dims or thickens what that set.
import * as THREE from 'three';
import { G } from './game.js';

export const KINDS = {
  soleil: { icon: '☀️', name: 'Grand soleil' },
  nuages: { icon: '⛅', name: 'Nuageux' },
  pluie: { icon: '🌧️', name: 'Pluie' },
  sable: { icon: '🌪️', name: 'Vent de sable' },
};
const ODDS = { // chance of each weather by zone
  nordouest: { soleil: 0.35, nuages: 0.3, pluie: 0.35 },
  nord: { soleil: 0.5, nuages: 0.3, pluie: 0.2 },
  sahel: { soleil: 0.65, nuages: 0.3, pluie: 0.05 },
  zarga: { soleil: 0.65, nuages: 0.3, pluie: 0.05 },
  centre: { soleil: 0.6, nuages: 0.3, sable: 0.1 },
  sud: { soleil: 0.55, nuages: 0.1, sable: 0.35 },
};
const ALIAS = { soleil: 'soleil', sun: 'soleil', nuages: 'nuages', clouds: 'nuages', pluie: 'pluie', rain: 'pluie', sable: 'sable', sand: 'sable' };

export class Weather {
  constructor({ scene, sky, sun, hemi, zone, hi, force }) {
    Object.assign(this, { scene, sky, sun, hemi, hi });
    this.odds = ODDS[zone] || ODDS.sahel; this.force = ALIAS[force] || null;
    this.kind = this.force || this.pick(); this.next = this.kind; this.k = { nuages: 0, pluie: 0, sable: 0 };
    this.k.nuages = this.kind === 'nuages' ? 1 : this.kind === 'pluie' ? 0.8 : 0; this.k.pluie = this.kind === 'pluie' ? 1 : 0; this.k.sable = this.kind === 'sable' ? 1 : 0;
    this.changeAt = ((G.hour ?? 9.5) + 2 + Math.random() * 3) % 24;
    const su = sky.material.uniforms; this.base = { near: scene.fog.near, far: scene.fog.far, turb: su.turbidity.value, ray: su.rayleigh.value, mie: su.mieCoefficient.value };
    this.grey = new THREE.Color(0x7d8791); this.ochre = new THREE.Color(0xc8945a);
    // rain: short streaks in a box around the camera
    const nr = hi ? 1800 : 800; this.rainN = nr;
    this.rainPos = new Float32Array(nr * 6); this.rainSeed = new Float32Array(nr * 3);
    for (let i = 0; i < nr; i++) this.rainSeed.set([Math.random() * 70 - 35, Math.random() * 30, Math.random() * 70 - 35], i * 3);
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    this.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xb8c6d4, transparent: true, opacity: 0, depthWrite: false }));
    this.rain.frustumCulled = false; this.rain.visible = false; scene.add(this.rain);
    // sand: drifting grains
    const ns = hi ? 2400 : 1000; this.sandN = ns;
    this.sandPos = new Float32Array(ns * 3);
    for (let i = 0; i < ns; i++) this.sandPos.set([Math.random() * 80 - 40, Math.random() * 14, Math.random() * 80 - 40], i * 3);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(this.sandPos, 3));
    this.sand = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xe0b27a, size: 0.16, transparent: true, opacity: 0, depthWrite: false }));
    this.sand.frustumCulled = false; this.sand.visible = false; scene.add(this.sand);
    this.wind = new THREE.Vector2(1, 0.35).normalize(); this.t = 0; this.flash = 0;
  }
  pick(avoid) {
    let r = Math.random(), last = 'soleil';
    for (const [k, p] of Object.entries(this.odds)) { last = k; if ((r -= p) <= 0) return k === avoid && Object.keys(this.odds).length > 1 ? this.pick(avoid) : k; }
    return last;
  }
  label() { return KINDS[this.next].icon; }
  name() { return KINDS[this.next].name; }
  update(dt, cam) {
    this.t += dt;
    // a new weather every few game hours (not when forced by the address)
    const h = G.hour ?? 0;
    if (!this.force && Math.abs(h - this.changeAt) < 0.05) { this.next = this.pick(this.next); this.changeAt = (h + 2.5 + Math.random() * 3) % 24; }
    const goal = { nuages: this.next === 'nuages' ? 1 : this.next === 'pluie' ? 0.85 : this.next === 'sable' ? 0.4 : 0, pluie: this.next === 'pluie' ? 1 : 0, sable: this.next === 'sable' ? 1 : 0 };
    const r = Math.min(1, dt * 0.15);
    for (const k in this.k) this.k[k] += (goal[k] - this.k[k]) * r;
    const { nuages: c, pluie: p, sable: s } = this.k;
    // light and sky: daynight has just set them for a clear sky
    this.sun.intensity *= 1 - 0.62 * c - 0.25 * s;
    this.hemi.intensity *= 1 - 0.18 * c;
    const su = this.sky.material.uniforms;
    su.turbidity.value = this.base.turb + c * 8 + s * 10; su.rayleigh.value = this.base.ray * (1 - 0.55 * c) + s * 1.2; su.mieCoefficient.value = this.base.mie + c * 0.012 + s * 0.02;
    const f = this.scene.fog; f.color.lerp(this.grey, 0.55 * c * (0.35 + 0.65 * (G.daynight ? G.daynight.day : 1))).lerp(this.ochre, 0.75 * s);
    f.far = this.base.far * (1 - 0.5 * p - 0.72 * s); f.near = this.base.near * (1 - 0.6 * p - 0.85 * s);
    this.scene.environmentIntensity *= 1 - 0.3 * c;
    if (G.bloom) G.bloom.strength *= 1 - 0.3 * s;
    // lightning, now and then, in heavy rain
    if (p > 0.8 && Math.random() < dt * 0.04) { this.flash = 1; if (G.sfx && G.sfx.thunder) setTimeout(() => G.sfx.thunder(), 900 + Math.random() * 1500); }
    if (this.flash > 0) { this.hemi.intensity += this.flash * 2.5; this.flash = Math.max(0, this.flash - dt * 4); }
    // rain streaks
    this.rain.visible = p > 0.02;
    if (this.rain.visible) {
      this.rain.material.opacity = 0.42 * p;
      const fall = 26, P = this.rainPos, S = this.rainSeed, n = Math.round(this.rainN * Math.min(1, p * 1.2));
      for (let i = 0; i < this.rainN; i++) {
        const o = i * 6;
        if (i >= n) { P[o] = P[o + 3] = 0; P[o + 1] = P[o + 4] = -999; P[o + 2] = P[o + 5] = 0; continue; }
        const y = 30 - ((S[i * 3 + 1] + this.t * fall) % 30);
        const x = cam.x + S[i * 3] + y * 0.12, z = cam.z + S[i * 3 + 2];
        P[o] = x; P[o + 1] = cam.y - 8 + y; P[o + 2] = z; P[o + 3] = x - 0.06; P[o + 4] = cam.y - 8 + y - 0.9; P[o + 5] = z;
      }
      this.rain.geometry.attributes.position.needsUpdate = true;
    }
    // sand grains
    this.sand.visible = s > 0.02;
    if (this.sand.visible) {
      this.sand.material.opacity = 0.75 * s;
      const P = this.sandPos, w = this.wind, sp = 14 * dt;
      for (let i = 0; i < this.sandN; i++) {
        const o = i * 3; P[o] += w.x * sp; P[o + 2] += w.y * sp; P[o + 1] += Math.sin(this.t * 3 + i) * dt * 0.6;
        if (P[o] > 40) P[o] -= 80; if (P[o + 2] > 40) P[o + 2] -= 80; if (P[o + 1] < 0) P[o + 1] += 14; if (P[o + 1] > 14) P[o + 1] -= 14;
      }
      this.sand.position.set(cam.x, Math.max(0, cam.y - 6), cam.z);
      this.sand.geometry.attributes.position.needsUpdate = true;
    }
    if (G.sfx && G.sfx.weather) G.sfx.weather(p, s);
    document.body.classList.toggle('sable', s > 0.3);
    document.body.style.setProperty('--sable', (0.35 * s).toFixed(3));
  }
}
