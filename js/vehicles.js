import * as THREE from 'three';
import { G } from './game.js';
import { box, cyl, sph, paint, merge, clamp, lerp, pick } from './util.js';
import { roofSignTex } from './textures.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { carShell, wheelGeo as wheelParts, motoParts } from './carbody.js';
import { GOVS } from './governorates.js';

export const VEHICLES = {
  citadine: { name: 'Citadine', len: 3.9, wid: 1.75, maxSpeed: 38, accel: 9, grip: 7.5, steer: 0.62, wheelR: 0.32 },
  taxi: { name: 'Taxi jaune', len: 4.3, wid: 1.8, maxSpeed: 42, accel: 10, grip: 7.5, steer: 0.6, wheelR: 0.33 },
  louage: { name: 'Louage', len: 5.2, wid: 2.0, maxSpeed: 34, accel: 7, grip: 6.5, steer: 0.52, wheelR: 0.36 },
  camionnette: { name: 'Camionnette', len: 4.6, wid: 1.85, maxSpeed: 33, accel: 7.5, grip: 6.5, steer: 0.55, wheelR: 0.36 },
  mobylette: { name: 'Moto 125', len: 1.9, wid: 0.7, maxSpeed: 27, accel: 8, grip: 9, steer: 0.75, wheelR: 0.3, bike: true },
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
  bodyMat = G.quality !== 'bas'
    ? new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.25 })
    : new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.38 });
  lightMat = { red: new THREE.MeshStandardMaterial({ color: 0xff2020, emissive: 0xff0000, emissiveIntensity: 0 }), blue: new THREE.MeshStandardMaterial({ color: 0x2050ff, emissive: 0x0030ff, emissiveIntensity: 0 }) };
}
function wheel(r, w = 0.24) {
  const k = r + ':' + w; if (wheelGeo[k]) return wheelGeo[k];
  return (wheelGeo[k] = merge(wheelParts(r, w)));
}
function lamps(p, L, Wd, y, front = '#fff4cf', back = '#c41e1e') {
  const hw = Wd / 2; p.front = p.front || []; p.back = p.back || [];
  for (const s of [-1, 1]) {
    p.front.push(box(0.42, 0.11, 0.06, s * (hw - 0.3), y, L / 2 + 0.005, front), box(0.05, 0.09, 0.22, s * (hw - 0.02), y, L / 2 - 0.12, front)); // phares étirés + retour latéral
    p.back.push(box(0.46, 0.13, 0.06, s * (hw - 0.3), y, -L / 2 - 0.005, back), box(0.05, 0.11, 0.22, s * (hw - 0.02), y, -L / 2 + 0.12, back));
  }
  p.back.push(box(Wd - 1.1, 0.03, 0.05, 0, y + 0.03, -L / 2 - 0.004, back)); // bandeau LED arrière
}
// Headlights / tail lights glow at night (driven by the day-night cycle)
let lampMats = null;
function lampMat() {
  if (!lampMats) lampMats = { front: new THREE.MeshStandardMaterial({ color: 0xfff4cf, emissive: 0xfff0c8, emissiveIntensity: 0.05, roughness: 0.2 }), back: new THREE.MeshStandardMaterial({ color: 0x7a0a0e, emissive: 0xff1a0c, emissiveIntensity: 0.35, roughness: 0.25, metalness: 0.2, envMapIntensity: 0.4 }) };
  return lampMats;
}
let GLASSM = null;
// verre teinté légèrement transparent et très réfléchissant
function glassMat() { return GLASSM || (GLASSM = new THREE.MeshPhysicalMaterial({ color: 0x1a2630, metalness: 0.1, roughness: 0.04, transparent: true, opacity: 0.5, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false, side: THREE.DoubleSide })); }
export function setCarLights(night) { const m = lampMat(); m.front.emissiveIntensity = 0.05 + night * 3.2; m.back.emissiveIntensity = 0.1 + night * 1.8; }
// ---- carrosseries réalistes (profils extrudés, voir carbody.js) ----
function sedan(L, Wd, col, opt = {}, r = 0.33) {
  const hz = L / 2;
  const p = carShell(L, Wd, r, col, { bot: 0.3, nose: [0.62, 0.8], cowl: [L * 0.2, 0.93], belt: 0.97, wsTop: [-L * 0.03, 1.4], roofR: [-L * 0.27, 1.42], cabR: [-L * 0.39, 1.0], deck: 0.98, tail: 0.6, bp: -L * 0.08, inset: 0.1 });
  lamps(p, L, Wd, 0.74);
  if (opt.stripe) for (const sd of [-1, 1]) p.push(box(0.02, 0.12, L * 0.9, sd * (Wd / 2 + 0.02), 0.66, 0, opt.stripe));
  if (opt.hoodStripe) p.push(box(0.34, 0.02, L * 0.26, 0, 0.87, L * 0.34, opt.hoodStripe), box(0.34, 0.02, L * 0.24, 0, 1.44, -L * 0.15, opt.hoodStripe));
  p.push(box(0.012, 0.3, 0.012, Wd / 2 - 0.3, 1.58, -L * 0.3, '#111'));
  return p;
}
function van(L, Wd, col, stripe, r = 0.36) {
  const p = carShell(L, Wd, r, col, { bot: 0.34, nose: [0.72, 1.05], cowl: [L * 0.36, 1.12], belt: 1.15, wsTop: [L * 0.2, 2.05], roofR: [-L / 2 + 0.08, 2.08], cabR: [-L / 2 + 0.03, 1.15], deck: 1.15, tail: 0.75, bp: L * 0.1, cp: -L * 0.15, inset: 0.05, handles: [L * 0.2, -L * 0.05], rearGlass: false });
  for (const sd of [-1, 1]) p.push(box(0.02, 0.14, L * 0.98, sd * (Wd / 2 + 0.02), 1.06, 0, stripe));
  for (const sd of [-1, 1]) p.push(box(0.05, 0.06, L * 0.62, sd * (Wd / 2 - 0.2), 2.16, -L * 0.12, '#3a3a3a'));
  p.push(box(0.9, 0.42, 0.7, 0.3, 2.38, -L * 0.25, '#2f5d8a'), box(0.7, 0.34, 0.6, -0.4, 2.34, -L * 0.05, '#7a2f1f'), box(0.8, 0.3, 0.6, 0.1, 2.32, -L * 0.42, '#c9a66c'));
  lamps(p, L, Wd, 0.88);
  return p;
}
function pickup(L, Wd, col, r = 0.36, empty = false) {
  const p = carShell(L, Wd, r, col, { bot: 0.36, nose: [0.78, 1.02], cowl: [L * 0.22, 1.08], belt: 1.1, wsTop: [L * 0.06, 1.78], roofR: [-L * 0.1, 1.8], cabR: [-L * 0.13, 1.1], deck: 1.1, tail: 0.8, bp: -L * 0.02, inset: 0.06, handles: [L * 0.0], rearGlass: true });
  const hw = Wd / 2;
  for (const sd of [-1, 1]) p.push(box(0.06, 0.12, L * 0.34, sd * (hw - 0.03), 1.16, -L * 0.31, col));
  p.push(box(Wd - 0.1, 0.06, L * 0.34, 0, 1.0, -L * 0.31, '#2a2a2c'));
  if (!empty) for (let i = 0; i < 4; i++) { p.push(box(0.6, 0.4, 0.5, -0.4 + (i % 2) * 0.8, 1.23, -L * 0.2 - Math.floor(i / 2) * 0.6, '#8a643f')); for (let k = 0; k < 4; k++) p.push(sph(0.1, -0.52 + (i % 2) * 0.8 + (k % 2) * 0.22, 1.48, -L * 0.2 - Math.floor(i / 2) * 0.6 + (k > 1 ? 0.12 : -0.12), k % 2 ? '#d9822b' : '#4c8a3a', 6, 4)); }
  lamps(p, L, Wd, 0.86);
  return p;
}
function moby(col) { return motoParts(col); }
// La Gazelle : coupé sport biplace bas et large (design original)
function coupe(L, Wd, col, r = 0.35) {
  const p = carShell(L, Wd, r, col, { bot: 0.24, nose: [0.46, 0.62], cowl: [L * 0.12, 0.8], belt: 0.84, wsTop: [-L * 0.1, 1.2], roofR: [-L * 0.24, 1.21], cabR: [-L * 0.44, 0.88], deck: 0.86, tail: 0.5, inset: 0.16, handles: [-L * 0.12] });
  p.push(box(Wd - 0.2, 0.04, 0.3, 0, 0.98, -L / 2 + 0.16, TRIMC), box(0.05, 0.12, 0.05, Wd / 2 - 0.35, 0.92, -L / 2 + 0.18, TRIMC), box(0.05, 0.12, 0.05, -Wd / 2 + 0.35, 0.92, -L / 2 + 0.18, TRIMC));
  for (const sd of [-1, 1]) p.push(box(0.02, 0.16, 0.5, sd * (Wd / 2 + 0.01), 0.6, L * 0.02, '#111'), cyl(0.05, 0.05, 0.12, 10, sd * 0.25, 0.34, -L / 2 - 0.02, '#9ea2a8', 0, Math.PI / 2));
  p.push(box(0.3, 0.02, L * 0.5, 0.25, 0.75, L * 0.26, '#f4f1ea'), box(0.3, 0.02, L * 0.5, -0.25, 0.75, L * 0.26, '#f4f1ea'));
  lamps(p, L, Wd, 0.56);
  return p;
}
// Le Sahara : 4x4 haut avec galerie et roue de secours (design original)
function suv(L, Wd, col, r = 0.43) {
  const p = carShell(L, Wd, r, col, { bot: 0.5, nose: [0.95, 1.18], cowl: [L * 0.24, 1.26], belt: 1.3, wsTop: [L * 0.1, 1.98], roofR: [-L / 2 + 0.12, 2.02], cabR: [-L / 2 + 0.05, 1.3], deck: 1.3, tail: 0.95, bp: -L * 0.04, cp: -L * 0.3, inset: 0.06, rearGlass: false });
  const hw = Wd / 2;
  for (const sd of [-1, 1]) p.push(box(0.06, 0.08, L * 0.56, sd * (hw - 0.15), 2.1, -L * 0.12, '#2a2a2a'), box(0.1, 0.16, L * 0.3, sd * (hw + 0.03), 0.6, 0, '#222'));
  for (let k = 0; k < 4; k++) p.push(box(Wd - 0.3, 0.04, 0.06, 0, 2.12, -L * 0.36 + k * L * 0.16, '#2a2a2a'));
  p.push(box(1.0, 0.36, 0.6, 0, 2.32, -L * 0.2, '#6b5a3c'));
  p.push(box(Wd * 0.6, 0.12, 0.1, 0, 0.6, L / 2 + 0.06, '#2b2b2d'));
  p.push(cyl(0.4, 0.4, 0.26, 16, 0, 1.2, -L / 2 - 0.16, '#18181a', 0, Math.PI / 2), cyl(0.22, 0.22, 0.28, 10, 0, 1.2, -L / 2 - 0.16, col, 0, Math.PI / 2));
  lamps(p, L, Wd, 1.05);
  return p;
}
const TRIMC = '#141416';

// Modèle 3D détaillé de La Gazelle (sportive) : « Ferrari 458 Italia » de vicent091036, CC BY 4.0, logos retirés
const CARS = {};
export async function loadCarModels() {
  try {
    const dl = new DRACOLoader().setDecoderPath('lib/draco/');
    const g = await new GLTFLoader().setDRACOLoader(dl).loadAsync('models/gazelle.glb');
    const s = g.scene;
    // pas de logos de marque : écussons jaunes masqués, emblèmes chromés avant/arrière découpés
    s.traverse((o) => { if (/^(yellow_trim|centre|steering_centre)/.test(o.name)) o.visible = false; });
    const chrome = s.getObjectByName('chrome');
    if (chrome && chrome.geometry) {
      const g = chrome.geometry.index ? chrome.geometry.toNonIndexed() : chrome.geometry, P = g.attributes.position, keep = [];
      for (let t = 0; t < P.count; t += 3) {
        let cx = 0, cy = 0, cz = 0; for (let k = 0; k < 3; k++) { cx += P.getX(t + k) / 3; cy += P.getY(t + k) / 3; cz += P.getZ(t + k) / 3; }
        if (!(Math.abs(cy) < 0.11 && Math.abs(cx) > 1.85 && cz > -0.08)) keep.push(t);
      }
      const ng = new THREE.BufferGeometry();
      for (const [name, a] of Object.entries(g.attributes)) { const arr = new a.array.constructor(keep.length * 3 * a.itemSize); keep.forEach((t, i) => { for (let k = 0; k < 3 * a.itemSize; k++) arr[i * 3 * a.itemSize + k] = a.array[t * a.itemSize + k]; }); ng.setAttribute(name, new THREE.BufferAttribute(arr, a.itemSize, a.normalized)); }
      chrome.geometry = ng;
    }
    s.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; const m = o.material; if (m && m.name === 'Glass_Gray') { m.transparent = true; m.opacity = 0.55; } } });
    s.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(s);
    CARS.gazelle = { scene: s, box };
    dl.dispose();
  } catch (e) { console.warn('Modèle Gazelle', e); }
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
    if (type === 'taxi') parts = sedan(L, Wd, '#f2c21b', {}, r), this.sign = roofSignTex('TAXI', 'تاكسي', '#f6f1e1', '#111');
    else if (type === 'police') parts = sedan(L, Wd, '#f4f4f2', { stripe: '#1d3d8f' }, r);
    else if (type === 'rouge') parts = sedan(L, Wd, '#a90f1a', { hoodStripe: '#f4f1ea' }, r);
    else if (type === 'louage') { parts = van(L, Wd, '#f4f4f2', '#c8102e', r); const g = opt.dest || pick(GOVS, Math.random); this.dest = g; this.sign = roofSignTex(g.fr.toUpperCase(), g.ar, '#c8102e', '#ffffff'); }
    else {
      const col = opt.color || { camionnette: pick(['#2f5d8a', '#e8e3d6', '#5a6b4a'], Math.random), mobylette: '#2a6fb5', gazelle: '#c0662b', sahara: '#c9a66c' }[type] || pick(CIVIL, Math.random);
      parts = type === 'camionnette' ? pickup(L, Wd, col, r, opt.empty) : type === 'mobylette' ? moby(col) : type === 'gazelle' ? coupe(L, Wd, col, r) : type === 'sahara' ? suv(L, Wd, col, r) : sedan(L, Wd, col, {}, r);
      this.color = col;
    }
    if (type === 'taxi' || type === 'police') parts.push(box(type === 'police' ? 1.2 : 0.7, 0.16, 0.28, 0, 1.47, -L * 0.04, type === 'police' ? '#222' : '#f6f1e1'));
    const m = new THREE.Mesh(merge(parts), bodyMat); m.castShadow = true; m.receiveShadow = true; this.body.add(m); this.mesh = m;
    if (parts.glass && parts.glass.length) { const gm = new THREE.Mesh(merge(parts.glass), glassMat()); gm.renderOrder = 1; this.body.add(gm); this.glass = gm; }
    this.seat = parts.seat;
    if (parts.front) { const lm = lampMat(); this.backMat = lm.back.clone(); this.body.add(new THREE.Mesh(merge(parts.front), lm.front), new THREE.Mesh(merge(parts.back), this.backMat)); }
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
    const wg = wheel(r, d.bike ? 0.13 : 0.24);
    for (const [wx, wy, wz, front] of wpos) {
      const wm = new THREE.Mesh(wg, bodyMat); wm.position.set(wx, wy, wz); wm.rotation.order = 'YXZ'; wm.castShadow = true; wm.front = front; this.body.add(wm); this.wheels.push(wm);
    }
    if (CARS[type] && !d.bike) this.useModel(CARS[type]);
    this.root.position.copy(this.pos); this.root.rotation.y = h;
    scene.add(this.root); G.vehicles.push(this);
  }
  // conducteur visible derrière le pare-brise (silhouette légère : tête, cou, buste, bras sur le volant)
  addDriver(r = Math.random) {
    if (this.def.bike || this.driverMesh) return;
    const st = this.seat || { x: this.def.wid * 0.22, y: 0.95, z: 0 }, x = st.x, z = st.z + 0.05, y0 = st.y - 0.42;
    const skin = pick(['#c68d64', '#a8714b', '#8a5a3a', '#d9a27a'], r), shirt = pick(['#2b2f3a', '#f4f1ea', '#6b4f3a', '#2f5d8a', '#7a2f1f', '#3a5a3a'], r);
    const g = merge([box(0.42, 0.5, 0.26, x, y0 + 0.25, z, shirt), box(0.1, 0.1, 0.1, x, y0 + 0.55, z + 0.01, skin), sph(0.12, x, y0 + 0.72, z + 0.02, skin, 10, 8),
      sph(0.125, x, y0 + 0.77, z - 0.01, r() < 0.5 ? '#1a1210' : '#3a3a3a', 10, 6, 0.6),
      box(0.09, 0.09, 0.42, x - 0.17, y0 + 0.36, z + 0.24, shirt, 0, -0.35), box(0.09, 0.09, 0.42, x + 0.17, y0 + 0.36, z + 0.24, shirt, 0, -0.35)]);
    this.driverMesh = new THREE.Mesh(g, bodyMat); this.body.add(this.driverMesh);
  }
  // remplace la carrosserie procédurale par le modèle 3D (mêmes dimensions, roues animées)
  useModel(M) {
    const m = M.scene.clone(true), sz = M.box.getSize(new THREE.Vector3());
    const len = Math.max(sz.x, sz.z), k = this.def.len / len;
    if (sz.x > sz.z) m.rotation.y = Math.PI / 2;
    m.scale.setScalar(k); m.position.y = -M.box.min.y * k;
    const body = new THREE.MeshPhysicalMaterial({ color: this.color || '#c0662b', metalness: 0.6, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.3 });
    const lm = lampMat();
    m.traverse((o) => { if (!o.isMesh || !o.material) return; const n = o.material.name; if (n === 'Body_Color') o.material = body; else if (n === 'Taillight_Glass') o.material = this.backMat || (this.backMat = lm.back.clone()); else if (n === 'Projector_Glass') o.material = lm.front; });
    for (const c of this.body.children.slice()) c.visible = false;
    this.body.add(m); this.model = m; this.bodyPaint = body;
    const W = ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr'].map((n) => m.getObjectByName(n));
    if (W.every(Boolean)) { this.wheels = W; W.forEach((w, i) => { w.rotation.order = 'YXZ'; w.front = i < 2 ? 1 : 0; }); }
  }
  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  forwardSpeed() { return this.vel.x * Math.sin(this.h) + this.vel.z * Math.cos(this.h); }
  // arcade physics with inertia: the heading turns first, then velocity is re-projected so slides appear naturally
  drive(thr, st, hb, dt) {
    const d = this.def;
    if (this.air) { this.throttle = thr; return; } // flying off a ramp: no grip
    let vf = this.forwardSpeed();
    this.braking = hb || (thr < -0.05 && vf > 0.8) || (thr > 0.05 && vf < -0.8); this.reversing = vf < -0.5 && thr < 0;
    if (this.hp <= 0 && !(thr < 0 && vf > 0.5)) thr = 0;
    // moto : direction plus douce à haute vitesse (on tourne en se penchant), voiture : comme avant
    const target = st * d.steer / (1 + Math.abs(vf) * (d.bike ? 0.26 : 0.12));
    this.steer += (target - this.steer) * Math.min(1, dt * (d.bike ? 4.5 : 7));
    const wb = Math.max(1.3, d.len * 0.62), cap = (d.bike ? 1.75 : 2.1) * (hb ? 1.35 : 1);
    this.yawRate = clamp((vf / wb) * Math.tan(this.steer) * (hb ? 1.4 : 1), -cap, cap);
    this.h += this.yawRate * dt;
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
    c.needsUpdate = true; this.color = hex; if (this.bodyPaint) this.bodyPaint.color.set(hex); return true;
  }
  onHit(impact, other) {
    if (this.driver !== 'player') return;
    if (impact > 2.5 && this.hp > 0) {
      const was = this.hp; this.hp = Math.max(0, this.hp - (impact - 2.5) * (this.def.bike ? 2.4 : 1.8));
      if (G.hud) { if (was >= 30 && this.hp < 30 && this.hp > 0) G.hud.toast('Le moteur fume', 'Passe au garage pour le réparer.'); if (this.hp <= 0) G.hud.toast('Moteur en panne', 'Cette voiture ne roule plus. Trouve-en une autre ou fais livrer la tienne.'); }
    }
    if (G.sfx) G.sfx.crash(impact);
    if (G.events) G.events.emit('crash', { impact, other, v: this });
    G.shake = Math.max(G.shake || 0, Math.min(0.6, impact * 0.05));
  }
  sync(dt, W) {
    if (this.backMat) { // feux stop : plus intenses au freinage, blancs en marche arrière
      const base = lampMat().back.emissiveIntensity, b = this.braking ? 2.8 : 0;
      this.backMat.emissiveIntensity = base + b; this.backMat.emissive.setHex(this.reversing ? 0xfff2e0 : 0xff1a0c);
      if (!this.driver && !this.ai) this.braking = this.reversing = false;
    }
    const ramp = !this.air && G.stunts ? G.stunts.lift(this.pos.x, this.pos.z) : 0;
    const gy = this.air ? this.air.y : W.heightAt(this.pos.x, this.pos.z) + ramp;
    this.root.position.set(this.pos.x, this.air || ramp ? gy : lerp(this.root.position.y, gy, Math.min(1, dt * 10)), this.pos.z);
    this.root.rotation.y = this.h;
    const vf = this.forwardSpeed();
    const acc = (vf - this.prevVf) / Math.max(dt, 1e-3); this.prevVf = vf;
    this.pitch = lerp(this.pitch, clamp(-acc * 0.004, -0.05, 0.05), Math.min(1, dt * 5));
    this.body.rotation.x = this.air ? this.air.pitch : ramp ? -0.17 : this.pitch;
    if (this.def.bike) { // inclinaison physique : tan(angle) = vitesse × vitesse de lacet / g
      const want = this.driver || this.ai ? -Math.atan(clamp((this.yawRate || 0) * vf / 9.81, -1.1, 1.1)) : -0.1; // béquille
      this.lean = lerp(this.lean, clamp(want, -0.75, 0.75), Math.min(1, dt * 5)); this.body.rotation.z = this.lean;
    }
    else this.body.rotation.z = lerp(this.body.rotation.z, clamp(this.steer * vf * 0.004, -0.04, 0.04), Math.min(1, dt * 5));
    this.spin += (vf / this.def.wheelR) * dt;
    for (const w of this.wheels) { w.rotation.x = this.spin; w.rotation.y = w.front ? this.steer * (this.def.bike ? 0.5 : 1) : 0; }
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
