import * as THREE from 'three';
import { G } from './game.js';
import { box, cyl, sph, paint, merge, clamp, lerp, pick } from './util.js';
import { roofSignTex } from './textures.js';
import { GOVS } from './governorates.js';

export const VEHICLES = {
  citadine: { name: 'Citadine', len: 3.9, wid: 1.75, maxSpeed: 38, accel: 9, grip: 7.5, steer: 0.62, wheelR: 0.32 },
  taxi: { name: 'Taxi jaune', len: 4.3, wid: 1.8, maxSpeed: 42, accel: 10, grip: 7.5, steer: 0.6, wheelR: 0.33 },
  louage: { name: 'Louage', len: 5.2, wid: 2.0, maxSpeed: 34, accel: 7, grip: 6.5, steer: 0.52, wheelR: 0.36 },
  camionnette: { name: 'Camionnette', len: 4.6, wid: 1.85, maxSpeed: 33, accel: 7.5, grip: 6.5, steer: 0.55, wheelR: 0.36 },
  mobylette: { name: 'Mobylette', len: 1.8, wid: 0.7, maxSpeed: 21, accel: 6.5, grip: 9, steer: 0.75, wheelR: 0.3, bike: true },
  police: { name: 'Police', len: 4.4, wid: 1.85, maxSpeed: 44, accel: 12, grip: 8, steer: 0.62, wheelR: 0.34 },
  rouge: { name: 'La Rouge', len: 4.4, wid: 1.85, maxSpeed: 52, accel: 13.5, grip: 8.5, steer: 0.62, wheelR: 0.34 },
  gazelle: { name: 'La Gazelle', len: 4.3, wid: 1.9, maxSpeed: 58, accel: 15.5, grip: 9, steer: 0.6, wheelR: 0.35 },
  sahara: { name: 'Le Sahara', len: 4.6, wid: 1.95, maxSpeed: 42, accel: 10.5, grip: 7.8, steer: 0.55, wheelR: 0.43 },
};
// colours a car can be repainted in at the garage
export const PAINTS = [['Blanc jasmin', '#f2f2ee'], ['Bleu Sidi Bou', '#1f6fb5'], ['Rouge harissa', '#a90f1a'], ['Vert olive', '#5a6b3a'], ['Sable du Sahara', '#c9a66c'], ['Noir nuit', '#1b1c20'], ['Ocre de Tozeur', '#c0662b'], ['Gris argent', '#a9adb3']];
const PAINTABLE = new Set(['citadine', 'camionnette', 'mobylette', 'gazelle', 'sahara']);
const CIVIL = ['#f2f2ee', '#c7c9cc', '#9aa0a6', '#2b2d31', '#8b1e2a', '#1d4f91', '#5a6b4a', '#b9a37c', '#e8e3d6'];

let bodyMat, lightMat, wheelGeo = {};
function mats() {
  if (bodyMat) return;
  // haut : peinture vernie (clearcoat) qui reflète le ciel et les néons
  bodyMat = G.quality === 'haut'
    ? new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.25 })
    : new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.38 });
  lightMat = { red: new THREE.MeshStandardMaterial({ color: 0xff2020, emissive: 0xff0000, emissiveIntensity: 0 }), blue: new THREE.MeshStandardMaterial({ color: 0x2050ff, emissive: 0x0030ff, emissiveIntensity: 0 }) };
}
function wheel(r, w = 0.24) {
  const k = r + ':' + w; if (wheelGeo[k]) return wheelGeo[k];
  const g = merge([cyl(r, r, w, 18, 0, 0, 0, '#18181a', Math.PI / 2), cyl(r * 0.58, r * 0.58, w + 0.02, 12, 0, 0, 0, '#b8bcc2', Math.PI / 2), cyl(r * 0.2, r * 0.2, w + 0.04, 8, 0, 0, 0, '#6b6f75', Math.PI / 2)]);
  return (wheelGeo[k] = g);
}
function lamps(p, L, Wd, y, front = '#fff4cf', back = '#c41e1e') {
  const hw = Wd / 2; p.front = p.front || []; p.back = p.back || [];
  for (const s of [-1, 1]) { p.front.push(box(0.36, 0.13, 0.05, s * (hw - 0.3), y, L / 2 + 0.01, front)); p.back.push(box(0.36, 0.13, 0.05, s * (hw - 0.3), y, -L / 2 - 0.01, back)); }
}
// Headlights / tail lights glow at night (driven by the day-night cycle)
let lampMats = null;
function lampMat() {
  if (!lampMats) lampMats = { front: new THREE.MeshStandardMaterial({ color: 0xfff4cf, emissive: 0xfff0c8, emissiveIntensity: 0.05, roughness: 0.2 }), back: new THREE.MeshStandardMaterial({ color: 0xc41e1e, emissive: 0xff2a14, emissiveIntensity: 0.1, roughness: 0.3 }) };
  return lampMats;
}
export function setCarLights(night) { const m = lampMat(); m.front.emissiveIntensity = 0.05 + night * 3.2; m.back.emissiveIntensity = 0.1 + night * 1.8; }
function sedan(L, Wd, col, opt = {}) {
  const p = [], hw = Wd / 2;
  p.push(box(Wd, 0.52, L, 0, 0.62, 0, col));
  p.push(box(Wd - 0.06, 0.14, L * 0.3, 0, 0.94, L * 0.33, col));
  p.push(box(Wd - 0.06, 0.12, L * 0.18, 0, 0.93, -L * 0.4, col));
  p.push(box(Wd - 0.14, 0.44, L * 0.45, 0, 1.1, -L * 0.05, '#18222c'));
  p.push(box(Wd - 0.24, 0.07, L * 0.38, 0, 1.35, -L * 0.06, col));
  p.push(box(0.08, 0.44, 0.1, hw - 0.1, 1.1, L * 0.17, col), box(0.08, 0.44, 0.1, -hw + 0.1, 1.1, L * 0.17, col));
  p.push(box(Wd + 0.04, 0.22, 0.2, 0, 0.44, L / 2, '#262628'), box(Wd + 0.04, 0.22, 0.2, 0, 0.44, -L / 2, '#262628'));
  p.push(box(Wd * 0.45, 0.16, 0.05, 0, 0.66, L / 2 + 0.01, '#121212'), box(Wd + 0.02, 0.1, L * 0.62, 0, 0.4, 0, '#2a2a2a'));
  p.push(box(0.1, 0.1, 0.2, hw + 0.06, 1.0, L * 0.15, col), box(0.1, 0.1, 0.2, -hw - 0.06, 1.0, L * 0.15, col));
  p.push(box(0.5, 0.11, 0.03, 0, 0.5, L / 2 + 0.11, '#f4f4f4'), box(0.5, 0.11, 0.03, 0, 0.5, -L / 2 - 0.11, '#f4f4f4'));
  lamps(p, L, Wd, 0.74);
  if (opt.stripe) p.push(box(Wd + 0.03, 0.14, L * 0.94, 0, 0.66, 0, opt.stripe));
  if (opt.hoodStripe) p.push(box(0.36, 0.02, L * 0.3, 0, 1.02, L * 0.33, opt.hoodStripe), box(0.36, 0.02, L * 0.38, 0, 1.39, -L * 0.06, opt.hoodStripe));
  return p;
}
function van(L, Wd, col, stripe) {
  const p = [], hw = Wd / 2;
  p.push(box(Wd, 0.62, L, 0, 0.7, 0, col));
  p.push(box(Wd, 1.0, L * 0.76, 0, 1.5, -L * 0.12, col));
  p.push(box(Wd - 0.02, 0.34, L * 0.22, 0, 1.15, L * 0.38, col));
  p.push(box(Wd - 0.12, 0.85, 0.12, 0, 1.55, L * 0.26, '#18222c', 0, -0.45));
  p.push(box(Wd + 0.02, 0.44, L * 0.68, 0, 1.68, -L * 0.13, '#18222c'));
  p.push(box(Wd + 0.03, 0.16, L * 0.98, 0, 1.08, 0, stripe), box(0.4, 0.02, L * 0.21, 0, 1.33, L * 0.38, stripe));
  p.push(box(Wd + 0.04, 0.24, 0.2, 0, 0.48, L / 2, '#262628'), box(Wd + 0.04, 0.24, 0.2, 0, 0.48, -L / 2, '#262628'));
  for (const s of [-1, 1]) p.push(box(0.05, 0.06, L * 0.62, s * (hw - 0.2), 2.08, -L * 0.12, '#3a3a3a'));
  p.push(box(0.9, 0.42, 0.7, 0.3, 2.3, -L * 0.25, '#2f5d8a'), box(0.7, 0.34, 0.6, -0.4, 2.26, -L * 0.05, '#7a2f1f'), box(0.8, 0.3, 0.6, 0.1, 2.24, -L * 0.42, '#c9a66c'));
  p.push(box(0.1, 0.1, 0.2, hw + 0.06, 1.3, L * 0.22, col), box(0.1, 0.1, 0.2, -hw - 0.06, 1.3, L * 0.22, col));
  lamps(p, L, Wd, 0.85);
  return p;
}
function pickup(L, Wd, col) {
  const p = [], hw = Wd / 2;
  p.push(box(Wd, 0.55, L, 0, 0.68, 0, col));
  p.push(box(Wd - 0.04, 0.82, L * 0.32, 0, 1.36, L * 0.12, col));
  p.push(box(Wd - 0.12, 0.42, L * 0.33, 0, 1.42, L * 0.12, '#18222c'));
  p.push(box(Wd - 0.02, 0.18, L * 0.22, 0, 1.03, L * 0.4, col));
  for (const s of [-1, 1]) p.push(box(0.08, 0.45, L * 0.46, s * (hw - 0.04), 1.17, -L * 0.24, col));
  p.push(box(Wd, 0.45, 0.08, 0, 1.17, -L / 2 + 0.04, col));
  for (let i = 0; i < 4; i++) { p.push(box(0.6, 0.4, 0.5, -0.4 + (i % 2) * 0.8, 1.15, -L * 0.15 - Math.floor(i / 2) * 0.65, '#8a643f')); for (let k = 0; k < 4; k++) p.push(sph(0.1, -0.52 + (i % 2) * 0.8 + (k % 2) * 0.22, 1.4, -L * 0.15 - Math.floor(i / 2) * 0.65 + (k > 1 ? 0.12 : -0.12), '#f28c1a', 6, 4)); }
  p.push(box(Wd + 0.04, 0.22, 0.2, 0, 0.46, L / 2, '#262628'), box(Wd + 0.04, 0.22, 0.2, 0, 0.46, -L / 2, '#262628'));
  lamps(p, L, Wd, 0.8);
  return p;
}
function moby(col) {
  const p = [];
  p.push(box(0.12, 0.12, 1.1, 0, 0.55, 0, col, 0, 0.25));
  p.push(box(0.3, 0.22, 0.5, 0, 0.72, 0.05, col), box(0.28, 0.1, 0.55, 0, 0.88, -0.35, '#1d1d1d'));
  p.push(box(0.05, 0.6, 0.05, 0, 0.62, 0.68, '#9a9a9a', 0, -0.35), box(0.62, 0.04, 0.04, 0, 1.0, 0.6, '#222'));
  p.push(box(0.36, 0.06, 0.4, 0, 0.62, -0.62, '#555'), sph(0.09, 0, 0.92, 0.78, '#fff4cf', 8, 6));
  p.push(cyl(0.11, 0.11, 0.3, 10, 0.12, 0.4, -0.15, '#777', 0, Math.PI / 2));
  return p;
}
// La Gazelle: a low two-door sports coupe (original design)
function coupe(L, Wd, col) {
  const p = [], hw = Wd / 2;
  p.push(box(Wd, 0.46, L, 0, 0.55, 0, col));
  p.push(box(Wd - 0.04, 0.12, L * 0.34, 0, 0.84, L * 0.3, col, 0, 0.06));
  p.push(box(Wd - 0.2, 0.36, L * 0.36, 0, 0.98, -L * 0.08, '#141c24'));
  p.push(box(Wd - 0.3, 0.06, L * 0.28, 0, 1.18, -L * 0.1, col));
  p.push(box(Wd - 0.1, 0.14, L * 0.2, 0, 0.84, -L * 0.36, col));
  p.push(box(Wd - 0.1, 0.05, 0.32, 0, 1.1, -L / 2 + 0.2, '#16161a'), box(0.06, 0.24, 0.06, hw - 0.3, 0.97, -L / 2 + 0.22, '#16161a'), box(0.06, 0.24, 0.06, -hw + 0.3, 0.97, -L / 2 + 0.22, '#16161a'));
  p.push(box(Wd + 0.06, 0.16, 0.22, 0, 0.36, L / 2 - 0.02, '#1c1c1e'), box(Wd + 0.04, 0.2, 0.2, 0, 0.38, -L / 2, '#1c1c1e'));
  p.push(box(Wd * 0.5, 0.12, 0.05, 0, 0.5, L / 2 + 0.1, '#0e0e0e'), box(Wd + 0.02, 0.08, L * 0.6, 0, 0.32, 0, '#1a1a1a'));
  p.push(box(0.3, 0.02, L * 0.98, 0.25, 0.79, 0, '#f4f1ea'), box(0.3, 0.02, L * 0.98, -0.25, 0.79, 0, '#f4f1ea'));
  p.push(box(0.09, 0.08, 0.18, hw + 0.05, 0.9, L * 0.12, col), box(0.09, 0.08, 0.18, -hw - 0.05, 0.9, L * 0.12, col));
  p.push(box(0.46, 0.1, 0.03, 0, 0.44, -L / 2 - 0.11, '#f4f4f4'));
  lamps(p, L, Wd, 0.62);
  return p;
}
// Le Sahara: a tall 4x4 with a roof rack and a spare wheel (original design)
function suv(L, Wd, col) {
  const p = [], hw = Wd / 2;
  p.push(box(Wd, 0.72, L, 0, 0.92, 0, col));
  p.push(box(Wd - 0.04, 0.78, L * 0.62, 0, 1.66, -L * 0.1, col));
  p.push(box(Wd + 0.02, 0.46, L * 0.56, 0, 1.7, -L * 0.1, '#18222c'));
  p.push(box(Wd - 0.14, 0.5, 0.1, 0, 1.68, L * 0.22, '#18222c', 0, -0.28));
  p.push(box(Wd - 0.02, 0.1, L * 0.2, 0, 1.32, L * 0.38, col));
  for (const s2 of [-1, 1]) p.push(box(0.06, 0.08, L * 0.56, s2 * (hw - 0.15), 2.11, -L * 0.1, '#2a2a2a'));
  for (let k = 0; k < 4; k++) p.push(box(Wd - 0.3, 0.04, 0.06, 0, 2.12, -L * 0.34 + k * L * 0.16, '#2a2a2a'));
  p.push(box(1.0, 0.36, 0.6, 0, 2.32, -L * 0.2, '#6b5a3c'));
  p.push(box(Wd + 0.1, 0.18, L * 0.86, 0, 0.62, 0, '#2b2b2d'));
  p.push(box(Wd + 0.08, 0.28, 0.24, 0, 0.62, L / 2 + 0.02, '#262628'), box(Wd + 0.08, 0.28, 0.24, 0, 0.62, -L / 2 - 0.02, '#262628'));
  p.push(box(Wd * 0.55, 0.3, 0.06, 0, 1.0, L / 2 + 0.02, '#1a1a1a'));
  p.push(cyl(0.4, 0.4, 0.26, 16, 0, 1.2, -L / 2 - 0.2, '#18181a', 0, Math.PI / 2), cyl(0.2, 0.2, 0.28, 10, 0, 1.2, -L / 2 - 0.2, col, 0, Math.PI / 2));
  p.push(box(0.1, 0.1, 0.2, hw + 0.06, 1.5, L * 0.2, col), box(0.1, 0.1, 0.2, -hw - 0.06, 1.5, L * 0.2, col));
  p.push(box(0.5, 0.11, 0.03, 0, 0.7, L / 2 + 0.15, '#f4f4f4'));
  lamps(p, L, Wd, 1.05);
  return p;
}

export class Vehicle {
  constructor(scene, type, x, z, h, opt = {}) {
    mats();
    this.type = type; this.def = VEHICLES[type];
    this.pos = new THREE.Vector3(x, 0, z); this.h = h; this.vel = new THREE.Vector3();
    this.vf = 0; this.steer = 0; this.driver = null; this.ai = null; this.spin = 0; this.lean = 0; this.pitch = 0; this.prevVf = 0; this.drift = 0;
    this.locked = !!opt.locked; this.hp = 100; this.owned = opt.owned ?? null;
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body);
    const d = this.def, L = d.len, Wd = d.wid;
    let parts, wpos;
    const r = d.wheelR;
    if (type === 'taxi') parts = sedan(L, Wd, '#f2c21b'), this.sign = roofSignTex('TAXI', 'تاكسي', '#f6f1e1', '#111');
    else if (type === 'police') parts = sedan(L, Wd, '#f4f4f2', { stripe: '#1d3d8f' });
    else if (type === 'rouge') parts = sedan(L, Wd, '#a90f1a', { hoodStripe: '#f4f1ea' });
    else if (type === 'louage') { parts = van(L, Wd, '#f4f4f2', '#c8102e'); const g = opt.dest || pick(GOVS, Math.random); this.dest = g; this.sign = roofSignTex(g.fr.toUpperCase(), g.ar, '#c8102e', '#ffffff'); }
    else {
      const col = opt.color || { camionnette: pick(['#2f5d8a', '#e8e3d6', '#5a6b4a'], Math.random), mobylette: '#2a6fb5', gazelle: '#c0662b', sahara: '#c9a66c' }[type] || pick(CIVIL, Math.random);
      parts = type === 'camionnette' ? pickup(L, Wd, col) : type === 'mobylette' ? moby(col) : type === 'gazelle' ? coupe(L, Wd, col) : type === 'sahara' ? suv(L, Wd, col) : sedan(L, Wd, col);
      this.color = col;
    }
    if (type === 'taxi' || type === 'police') parts.push(box(type === 'police' ? 1.2 : 0.7, 0.16, 0.28, 0, 1.47, -L * 0.04, type === 'police' ? '#222' : '#f6f1e1'));
    const m = new THREE.Mesh(merge(parts), bodyMat); m.castShadow = true; m.receiveShadow = true; this.body.add(m); this.mesh = m;
    if (parts.front) { const lm = lampMat(); this.body.add(new THREE.Mesh(merge(parts.front), lm.front), new THREE.Mesh(merge(parts.back), lm.back)); }
    if (this.sign) {
      const sm = new THREE.MeshBasicMaterial({ map: this.sign });
      const w = type === 'louage' ? 1.4 : 0.66, hgt = type === 'louage' ? 0.5 : 0.24, y = type === 'louage' ? 2.0 : 1.47, z = type === 'louage' ? L * 0.26 : -L * 0.04;
      for (const s of [1, -1]) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, hgt), sm); pl.position.set(0, y, z + s * (type === 'louage' ? 0.08 : 0.145)); if (s < 0) pl.rotation.y = Math.PI; this.body.add(pl); }
      if (type === 'louage') { const bk = box(w + 0.1, hgt + 0.1, 0.1, 0, y, z, '#222'); this.body.add(new THREE.Mesh(bk, bodyMat)); }
    }
    if (type === 'police') {
      this.siren = [new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.22), lightMat.red.clone()), new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.22), lightMat.blue.clone())];
      this.siren[0].position.set(-0.32, 1.6, -L * 0.04); this.siren[1].position.set(0.32, 1.6, -L * 0.04); this.body.add(...this.siren);
    }
    this.wheels = [];
    if (d.bike) wpos = [[0, r, 0.68, 1], [0, r, -0.62, 0]];
    else { const wx = Wd / 2 - 0.12, wz = L * 0.32; wpos = [[wx, r, wz, 1], [-wx, r, wz, 1], [wx, r, -wz, 0], [-wx, r, -wz, 0]]; }
    const wg = wheel(r, d.bike ? 0.09 : 0.24);
    for (const [wx, wy, wz, front] of wpos) {
      const wm = new THREE.Mesh(wg, bodyMat); wm.position.set(wx, wy, wz); wm.rotation.order = 'YXZ'; wm.castShadow = true; wm.front = front; this.body.add(wm); this.wheels.push(wm);
    }
    this.root.position.copy(this.pos); this.root.rotation.y = h;
    scene.add(this.root); G.vehicles.push(this);
  }
  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  forwardSpeed() { return this.vel.x * Math.sin(this.h) + this.vel.z * Math.cos(this.h); }
  // arcade physics with inertia: the heading turns first, then velocity is re-projected so slides appear naturally
  drive(thr, st, hb, dt) {
    const d = this.def;
    if (this.air) { this.throttle = thr; return; } // flying off a ramp: no grip
    let vf = this.forwardSpeed();
    if (this.hp <= 0 && !(thr < 0 && vf > 0.5)) thr = 0;
    const target = st * d.steer / (1 + Math.abs(vf) * 0.12);
    this.steer += (target - this.steer) * Math.min(1, dt * 7);
    const wb = Math.max(1.3, d.len * 0.62), cap = (d.bike ? 2.6 : 2.1) * (hb ? 1.35 : 1);
    this.h += clamp((vf / wb) * Math.tan(this.steer) * (hb ? 1.4 : 1), -cap, cap) * dt;
    const fx = Math.sin(this.h), fz = Math.cos(this.h), rx = -fz, rz = fx;
    vf = this.vel.x * fx + this.vel.z * fz; let vl = this.vel.x * rx + this.vel.z * rz;
    if (thr > 0) vf += vf < -0.5 ? d.accel * 2.4 * dt * thr : d.accel * thr * dt * (1 - Math.max(0, vf) / d.maxSpeed);
    else if (thr < 0) { vf += vf > 0.5 ? thr * 24 * dt : thr * d.accel * 0.7 * dt; vf = Math.max(vf, -d.maxSpeed * 0.3); }
    else vf -= Math.sign(vf) * Math.min(Math.abs(vf), (1.6 + Math.abs(vf) * 0.04) * dt);
    if (hb) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 7 * dt);
    vl *= Math.exp(-(hb ? 1.4 : d.grip) * dt);
    this.drift = Math.abs(vl);
    this.vel.set(fx * vf + rx * vl, 0, fz * vf + rz * vl);
    this.throttle = thr;
  }
  idle(dt) { this.drive(0, 0, true, dt); }
  physics(dt, W) {
    const d = this.def;
    this.pos.addScaledVector(this.vel, dt);
    const fx = Math.sin(this.h), fz = Math.cos(this.h);
    const off = d.bike ? [0] : [d.len / 2 - d.wid / 2, -(d.len / 2 - d.wid / 2), 0];
    const r = d.wid / 2 + 0.05;
    let worst = 0;
    for (const o of off) {
      const c = { x: this.pos.x + fx * o, z: this.pos.z + fz * o };
      const ox = c.x, oz = c.z;
      let n = W.colliders.resolve(c, r); const nb = W.clampBounds(c, r); if (nb) n = nb;
      if (n) {
        this.pos.x += c.x - ox; this.pos.z += c.z - oz;
        const imp = -(this.vel.x * n.x + this.vel.z * n.z);
        if (imp > 0) { this.vel.x += n.x * imp * 1.25; this.vel.z += n.z * imp * 1.25; this.vel.multiplyScalar(0.9); worst = Math.max(worst, imp); }
      }
    }
    if (worst > 2.5) this.onHit(worst, null);
  }
  get paintable() { return PAINTABLE.has(this.type); }
  // swap the old body colour for a new one in the merged vertex colours
  repaint(hex) {
    if (!this.paintable || !this.mesh || !this.color) return false;
    const from = new THREE.Color(this.color), to = new THREE.Color(hex), c = this.mesh.geometry.attributes.color;
    for (let i = 0; i < c.count; i++) if (Math.abs(c.getX(i) - from.r) < 1e-4 && Math.abs(c.getY(i) - from.g) < 1e-4 && Math.abs(c.getZ(i) - from.b) < 1e-4) c.setXYZ(i, to.r, to.g, to.b);
    c.needsUpdate = true; this.color = hex; return true;
  }
  onHit(impact, other) {
    if (this.driver !== 'player') return;
    if (impact > 2.5 && this.hp > 0) {
      const was = this.hp; this.hp = Math.max(0, this.hp - (impact - 2.5) * (this.def.bike ? 2.4 : 1.8));
      if (G.hud) { if (was >= 30 && this.hp < 30 && this.hp > 0) G.hud.toast('Le moteur fume', 'Passe au garage pour le réparer.'); if (this.hp <= 0) G.hud.toast('Moteur en panne', 'Cette voiture ne roule plus. Trouve-en une autre ou fais livrer la tienne.'); }
    }
    if (G.sfx) G.sfx.crash(impact);
    if (G.events) G.events.emit('crash', { impact, other });
    G.shake = Math.max(G.shake || 0, Math.min(0.6, impact * 0.05));
  }
  sync(dt, W) {
    const ramp = !this.air && G.stunts ? G.stunts.lift(this.pos.x, this.pos.z) : 0;
    const gy = this.air ? this.air.y : W.heightAt(this.pos.x, this.pos.z) + ramp;
    this.root.position.set(this.pos.x, this.air || ramp ? gy : lerp(this.root.position.y, gy, Math.min(1, dt * 10)), this.pos.z);
    this.root.rotation.y = this.h;
    const vf = this.forwardSpeed();
    const acc = (vf - this.prevVf) / Math.max(dt, 1e-3); this.prevVf = vf;
    this.pitch = lerp(this.pitch, clamp(-acc * 0.004, -0.05, 0.05), Math.min(1, dt * 5));
    this.body.rotation.x = this.air ? this.air.pitch : ramp ? -0.17 : this.pitch;
    if (this.def.bike) { this.lean = lerp(this.lean, -this.steer * clamp(Math.abs(vf) / 10, 0, 1) * 0.6, Math.min(1, dt * 6)); this.body.rotation.z = this.lean; }
    else this.body.rotation.z = lerp(this.body.rotation.z, clamp(this.steer * vf * 0.004, -0.04, 0.04), Math.min(1, dt * 5));
    this.spin += (vf / this.def.wheelR) * dt;
    for (const w of this.wheels) { w.rotation.x = this.spin; w.rotation.y = w.front ? this.steer : 0; }
    if (this.siren) {
      const on = this.sirenOn, ph = Math.floor(G.time * 6) % 2;
      this.siren[0].material.emissiveIntensity = on && ph ? 3 : 0;
      this.siren[1].material.emissiveIntensity = on && !ph ? 3 : 0;
    }
  }
  circles() {
    const d = this.def, fx = Math.sin(this.h), fz = Math.cos(this.h), o = d.bike ? 0 : d.len / 2 - d.wid / 2;
    return d.bike ? [[this.pos.x, this.pos.z]] : [[this.pos.x + fx * o, this.pos.z + fz * o], [this.pos.x - fx * o, this.pos.z - fz * o], [this.pos.x, this.pos.z]];
  }
  remove(scene) { scene.remove(this.root); const i = G.vehicles.indexOf(this); if (i >= 0) G.vehicles.splice(i, 1); }
}

// Pairwise vehicle collisions (cheap circle tests)
export function collideVehicles(list) {
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j];
    const dx0 = b.pos.x - a.pos.x, dz0 = b.pos.z - a.pos.z, lim = (a.def.len + b.def.len) / 2 + 0.5;
    if (dx0 * dx0 + dz0 * dz0 > lim * lim) continue;
    const ra = a.def.wid / 2, rb = b.def.wid / 2;
    let hit = null;
    for (const [ax, az] of a.circles()) for (const [bx, bz] of b.circles()) {
      const dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz), m = ra + rb;
      if (d < m && d > 1e-4) { const pen = m - d; if (!hit || pen > hit.pen) hit = { nx: dx / d, nz: dz / d, pen }; }
    }
    if (!hit) continue;
    const wa = a.driver === 'player' ? 0.5 : a.ai ? 0.3 : 0.5, wb = 1 - wa;
    a.pos.x -= hit.nx * hit.pen * wb; a.pos.z -= hit.nz * hit.pen * wb;
    b.pos.x += hit.nx * hit.pen * wa; b.pos.z += hit.nz * hit.pen * wa;
    const rv = (b.vel.x - a.vel.x) * hit.nx + (b.vel.z - a.vel.z) * hit.nz;
    if (rv < 0) {
      const imp = -rv;
      a.vel.x -= hit.nx * imp * 0.6; a.vel.z -= hit.nz * imp * 0.6;
      b.vel.x += hit.nx * imp * 0.6; b.vel.z += hit.nz * imp * 0.6;
      if (imp > 2) { a.onHit(imp, b); b.onHit(imp, a); if (b.ai) b.ai.bump = 1.5; if (a.ai) a.ai.bump = 1.5; }
    }
  }
}
