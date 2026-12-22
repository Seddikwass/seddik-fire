// Animated citizens: one CC0 rigged character (Quaternius) cloned and dressed differently.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { G } from './game.js';
import { rng, pick, clamp, wrapAngle } from './util.js';
import { retargetClips } from './retarget.js';

let BASE = null;
export async function loadCharacters() {
  const gltf = await new GLTFLoader().loadAsync('models/citizen.glb');
  const s = gltf.scene; s.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(s, true);
  const h = box.max.y - box.min.y || 1;
  const clips = {};
  for (const c of gltf.animations) clips[c.name.replace(/^.*\|Man_/, '')] = c;
  BASE = { scene: s, scale: 1.78 / h, minY: box.min.y, clips };
  try { Object.assign(BASE, ridePose(s, clips, true)); Object.assign(BASE, aimPose(s, clips, true) || {}); } catch (e) { console.warn('Pose moto (habitants)', e); }
  return BASE;
}

// Seddik, le héros : personnage Mixamo (Ch06) fourni par Wassim. Ses animations viennent du personnage
// de base, transférées sur son squelette au chargement (marche, course, saut, coup de poing, etc.).
export let HERO = null;
// personnages Mixamo jouables (Seddik, Yasmine) : modèle + captures de mouvement transférées sur leur squelette
export const HEROES = {};
async function buildHero(url, height) {
  const g = await new GLTFLoader().loadAsync(url);
  const s = g.scene;
  s.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) { m.metalness = 0; m.roughness = 1; m.envMapIntensity = 0.7; if (m.normalScale) m.normalScale.set(0.8, 0.8); }
  });
  s.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(s, true), h = box.max.y - box.min.y || 1;
  const clips = retargetClips(SkeletonUtils.clone(BASE.scene), BASE.clips, s, { noAlign: ['Hips', 'Spine', 'Spine1', 'Neck', 'Head', 'LeftShoulder', 'RightShoulder'] });
  Object.assign(clips, await mixamoClips(s));
  const H = { scene: s, scale: height / h, minY: box.min.y, clips };
  try { Object.assign(H, ridePose(s, clips)); Object.assign(H, aimPose(s, clips) || {}); } catch (e) { console.warn('Poses', e); }
  return H;
}
export async function loadHeroModel(key) {
  if (HEROES[key] || !BASE) return HEROES[key];
  const def = { yasmine: ['models/yasmine.glb', 1.68], swat: ['models/swat.glb', 1.82], survivor: ['models/survivor.glb', 1.78] }[key]; if (!def) return null;
  try { HEROES[key] = await buildHero(...def); } catch (e) { console.warn('Personnage', key, e); }
  return HEROES[key];
}
export async function loadHero(url = 'models/seddik.glb') {
  if (!BASE) return null;
  try {
    HERO = HEROES.seddik = await buildHero(url, 1.8);
  } catch (e) { console.warn('Héros Mixamo :', e); HERO = null; }
  // les passants aussi marchent, courent et attendent avec les captures Mixamo
  try {
    const mc = await mixamoClips(BASE.scene, { toQuat: true, only: ['Idle'], noAlign: ['Hips', 'Spine', 'Spine1', 'Neck', 'Head', 'LeftShoulder', 'RightShoulder', 'LeftUpLeg', 'LeftLeg', 'RightUpLeg', 'RightLeg'], keepRest: ['LeftFoot', 'RightFoot'] });
    if (mc.Idle) BASE.clips.Idle = mc.Idle; // (marche/course : les passants Mixamo et le héros ont déjà la capture complète)
  } catch (e) { console.warn('Mocap passants :', e); }
  return HERO;
}

// Pose du pilote de moto : buste penché, bras tendus vers le guidon, cuisses vers l'avant, pieds sur les repose-pieds.
// On part du T-pose et on oriente chaque os vers une direction cible (dans le repère du personnage, +z = avant).
// squelette Quaternius des habitants (et de Yasmine) : mêmes os logiques, autres noms
const QN = { Hips: 'Hips', Spine: 'Abdomen', Spine1: 'Torso', Neck: 'Neck', Head: 'Head' };
for (const [L, q] of [['Left', 'L'], ['Right', 'R']]) Object.assign(QN, { [L + 'Arm']: 'UpperArm' + q, [L + 'ForeArm']: 'LowerArm' + q, [L + 'Hand']: 'Palm' + q, [L + 'UpLeg']: 'UpperLeg' + q, [L + 'Leg']: 'LowerLeg' + q, [L + 'Foot']: 'Foot' + q, [L + 'ToeBase']: 'Foot' + q + '_end', [L + 'FootQ']: 'LowerLeg' + q + '_end' });
function ridePose(s, clips, quat = false) {
  let pre = ''; if (!quat) s.traverse((o) => { if (!pre && /Hips$/.test(o.name) && o.children.length) pre = o.name.slice(0, -4); });
  const B = (n) => s.getObjectByName(quat ? (QN[n] || n) : pre + n);
  const bones = []; s.traverse((o) => { if (o.isBone) bones.push(o); });
  const rest = bones.map((b) => b.quaternion.clone());
  s.updateMatrixWorld(true);
  const wp = (o) => o.getWorldPosition(new THREE.Vector3()), wq = (o) => o.getWorldQuaternion(new THREE.Quaternion());
  const setWorld = (b, q) => { const pq = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert(); b.quaternion.copy(pq.multiply(q)); b.updateMatrixWorld(true); };
  const aim = (n, c, dir) => { const b = B(n), ch = B(c); if (!b || !ch) return; const cur = wp(ch).sub(wp(b)).normalize(); setWorld(b, new THREE.Quaternion().setFromUnitVectors(cur, dir.clone().normalize()).multiply(wq(b))); };
  const tilt = (n, ang) => { const b = B(n); if (!b) return; setWorld(b, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), ang).multiply(wq(b))); };
  const hipsY = wp(B('Hips')).y;
  tilt('Spine', 0.32); tilt('Spine1', 0.08); tilt('Neck', -0.25); tilt('Head', -0.15);
  for (const [sd, L] of [[1, 'Left'], [-1, 'Right']]) {
    aim(L + 'Arm', L + 'ForeArm', new THREE.Vector3(sd * 0.32, -0.5, 0.8));
    aim(L + 'ForeArm', L + 'Hand', new THREE.Vector3(sd * 0.08, -0.2, 1));
    aim(L + 'UpLeg', L + 'Leg', new THREE.Vector3(sd * 0.22, -0.3, 0.93));
    aim(L + 'Leg', quat ? L + 'FootQ' : L + 'Foot', new THREE.Vector3(sd * 0.04, -1, -0.12));
    aim(L + 'Foot', L + 'ToeBase', new THREE.Vector3(sd * 0.1, -0.25, 1));
  }
  const tracks = bones.map((b) => new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', [0, 1], [...b.quaternion.toArray(), ...b.quaternion.toArray()]));
  clips.Ride = new THREE.AnimationClip('Ride', 1, tracks);
  bones.forEach((b, i) => b.quaternion.copy(rest[i])); s.updateMatrixWorld(true);
  return { hipsY };
}

// Pose de visée (bras seulement) : bras droit tendu, main gauche qui soutient l'arme.
// Le clip ne contient que les os des bras : joué avec un grand poids par-dessus la marche, les jambes continuent de marcher.
function aimPose(s, clips, quat = false) {
  let pre = ''; if (!quat) s.traverse((o) => { if (!pre && /Hips$/.test(o.name) && o.children.length) pre = o.name.slice(0, -4); });
  const N = (n) => (quat ? (QN[n] || n) : pre + n), B = (n) => s.getObjectByName(N(n));
  const names = ['RightArm', 'RightForeArm', 'LeftArm', 'LeftForeArm'], bones = names.map(B);
  if (bones.some((b) => !b)) return null;
  const rest = bones.map((b) => b.quaternion.clone());
  s.updateMatrixWorld(true);
  const wp = (o) => o.getWorldPosition(new THREE.Vector3()), wq = (o) => o.getWorldQuaternion(new THREE.Quaternion());
  const setWorld = (b, q) => { const pq = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert(); b.quaternion.copy(pq.multiply(q)); b.updateMatrixWorld(true); };
  const aim = (n, c, dir) => { const b = B(n), ch = B(c); if (!b || !ch) return; const cur = wp(ch).sub(wp(b)).normalize(); setWorld(b, new THREE.Quaternion().setFromUnitVectors(cur, dir.clone().normalize()).multiply(wq(b))); };
  aim('RightArm', 'RightForeArm', new THREE.Vector3(-0.1, 0.06, 1));
  aim('RightForeArm', 'RightHand', new THREE.Vector3(-0.02, 0.05, 1));
  aim('LeftArm', 'LeftForeArm', new THREE.Vector3(0.22, -0.12, 1));
  aim('LeftForeArm', 'LeftHand', new THREE.Vector3(-0.62, 0.12, 0.78));
  const tracks = bones.map((b) => new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', [0, 1], [...b.quaternion.toArray(), ...b.quaternion.toArray()]));
  clips.Aim = new THREE.AnimationClip('Aim', 1, tracks);
  bones.forEach((b, i) => b.quaternion.copy(rest[i])); s.updateMatrixWorld(true);
  return { handName: N('RightHand') };
}

// animations Mixamo envoyées pour Seddik (pas chassés, grenade, marche accroupie, marche en diagonale)
const RM = (n) => [`models/anims/rm-${n}.glb`, { [n]: n }];
const MOCAP = [RM('StrafeL'), RM('CrouchR'), RM('WalkFL'), RM('JumpDown'), ['models/anims/mx-soldier.glb', { Walk: 'Walk', Run: 'Run' }], ['models/anims/mx-xbot.glb', { idle: 'Idle', agree: 'Talking', headShake: 'No' }], ['models/anims/mx-michelle-anim.glb', { SambaDance: 'Dance' }]];
let mocapCache = null;
// miroir gauche/droite d'un clip Mixamo (échange des os Left/Right, symétrie par rapport au plan YZ)
function mirrorClip(clip, name) {
  const tracks = clip.tracks.map((t) => {
    const nm = t.name.replace(/Left|Right/g, (m) => (m === 'Left' ? 'Right' : 'Left')), v = t.values.slice();
    if (t.name.endsWith('.quaternion')) for (let i = 0; i < v.length; i += 4) { v[i + 1] = -v[i + 1]; v[i + 2] = -v[i + 2]; }
    else if (t.name.endsWith('.position')) for (let i = 0; i < v.length; i += 3) v[i] = -v[i];
    return new t.constructor(nm, t.times.slice(), v);
  });
  return new THREE.AnimationClip(name, clip.duration, tracks);
}
export async function mixamoClips(target, opt = { mixamo: true }) {
  const out = {};
  if (!mocapCache) mocapCache = await Promise.all(MOCAP.map(([u]) => new GLTFLoader().loadAsync(u).catch(() => null)));
  mocapCache.forEach((g, i) => {
    if (!g) return;
    const want = MOCAP[i][1], clips = {};
    for (const c of g.animations) if (want[c.name] && (!opt.only || opt.only.includes(want[c.name]))) clips[want[c.name]] = c;
    Object.assign(out, retargetClips(g.scene, clips, target, opt));
  });
  if (opt.mixamo && out.StrafeL) out.StrafeR = mirrorClip(out.StrafeL, 'StrafeR');
  // saut Mixamo : on retire la descente du bassin (le moteur de jeu gère la hauteur) → vrai saut capturé
  if (opt.mixamo && out.JumpDown) { const c = out.JumpDown; c.tracks = c.tracks.filter((t) => !/Hips\.position$/.test(t.name)); out.JumpM = c; delete out.JumpDown; }
  if (opt.mixamo && out.CrouchR) out.CrouchL = mirrorClip(out.CrouchR, 'CrouchL');
  return out;
}

// Real people from Mixamo, when their converted files are in models/mixamo/ (see tools/mixamo/LISEZMOI.md).
// Each person: one model with skin, plus animations (walk, run, idle...) that share its skeleton.
export const MIX = [];
const KEYS = { Walk: 'Walk', Run: 'Run', Idle: 'Idle', Talking: 'Talking', Sitting: 'Sitting', Clapping: 'Clapping', Wave: 'Wave', Jump: 'Jump', Death: 'Death', Standing: 'Standing' };
export async function loadMixamoPeople(base = 'models/mixamo/') {
  let man;
  try { const r = await fetch(base + 'personnages.json'); if (!r.ok) return MIX; man = await r.json(); } catch (e) { return MIX; }
  const gl = new GLTFLoader(); let fbx = null;
  const load = async (file) => {
    if (!/\.fbx$/i.test(file)) return gl.loadAsync(base + file);
    if (!fbx) { const { FBXLoader } = await import('three/addons/loaders/FBXLoader.js'); fbx = new FBXLoader(); }
    const o = await fbx.loadAsync(base + file); return { scene: o, animations: o.animations || [] };
  };
  for (const p of (man.personnages || []).slice(0, 12)) {
    try {
      const g = await load(p.modele);
      g.scene.traverse((o) => { // Mixamo FBX comes with Phong materials: switch to the game's lighting model
        if (!o.isMesh || !o.material) return;
        const one = (m) => (m.isMeshStandardMaterial ? m : new THREE.MeshStandardMaterial({ name: m.name, color: m.color, map: m.map, normalMap: m.normalMap || null, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest, roughness: 0.78, metalness: 0 }));
        o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material);
      });
      const s = g.scene; s.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(s, true), h = box.max.y - box.min.y || 1;
      const clips = {};
      for (const c of g.animations) { const n = c.name.replace(/^.*[|:]/, '').replace(/^Man_/, ''); if (KEYS[n]) clips[n] = c; }
      for (const [k, file] of Object.entries(p.animations || {})) {
        if (!KEYS[k]) continue;
        const a = await load(file); if (a.animations[0]) { const c = a.animations[0].clone(); c.name = k; inPlace(c); clips[k] = c; }
      }
      if (!clips.Idle && !clips.Walk) continue;
      MIX.push({ id: p.id, nom: p.nom || p.id, scene: s, scale: (p.taille || 1.75) / h, minY: box.min.y, clips });
    } catch (e) { console.warn('Mixamo :', p.id, e); }
  }
  return MIX;
}
// keep walk and run cycles on the spot: the game moves the character itself
function inPlace(clip) {
  for (const t of clip.tracks) {
    if (!/hips\.position$/i.test(t.name)) continue;
    const v = t.values, x0 = v[0], z0 = v[2];
    for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; }
  }
}

const SKINS = ['#c68d64', '#a8714b', '#d9a57c', '#8a5a3a', '#e0b48f', '#b57d55'];
const HAIR = ['#141110', '#2a1c12', '#3b2a1a', '#6b6b6b', '#c9c4bb'];
const SHIRTS = ['#c8102e', '#f2efe7', '#1d5fb0', '#2c7a4b', '#e2b21c', '#7a2f1f', '#3a3a3f', '#8b5fbf', '#d9481c', '#5a8fbf', '#efe0c0'];
const PANTS = ['#2b3a55', '#3a3a3f', '#5b4a36', '#d6c7a8', '#1f2a2f', '#6b6f73'];
const matCache = new Map();
function mat(hex, rough = 0.75) {
  const k = hex + rough; let m = matCache.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough }); matCache.set(k, m); }
  return m;
}
export function randomLook(r = Math.random) {
  return { shirt: pick(SHIRTS, r), shirt2: pick(SHIRTS, r), pants: pick(PANTS, r), skin: pick(SKINS, r), hair: pick(HAIR, r), shoes: pick(['#1b1b1b', '#3d2b1f', '#e8e8e8'], r), hat: r() < 0.15 ? 'chechia' : r() < 0.12 ? 'cap' : null };
}
export const LOOKS = {
  seddik: { hero: true, shirt: '#c8102e', shirt2: '#f4f1ea', pants: '#223049', skin: '#b07a52', hair: '#121010', shoes: '#f0f0f0' },
  zohra: { shirt: '#f2efe7', shirt2: '#f2efe7', pants: '#f2efe7', skin: '#c68d64', hair: '#f2efe7', shoes: '#3d2b1f', hat: 'veil' },
  hedi: { shirt: '#7a5c3a', shirt2: '#efe0c0', pants: '#5b4a36', skin: '#b57d55', hair: '#c9c4bb', shoes: '#3d2b1f', hat: 'chechia' },
  lamine: { shirt: '#1d3d6b', shirt2: '#1d3d6b', pants: '#1d3d6b', skin: '#a8714b', hair: '#141110', shoes: '#1b1b1b', hat: 'cap' },
  moncef: { shirt: '#efe0c0', shirt2: '#5a8fbf', pants: '#3a3a3f', skin: '#c68d64', hair: '#6b6b6b', shoes: '#1b1b1b', hat: 'chechia' },
  police: { shirt: '#2a3f6b', shirt2: '#2a3f6b', pants: '#1f2a3f', skin: '#a8714b', hair: '#141110', shoes: '#111', hat: 'cap' },
};

export class Character {
  constructor(look = randomLook()) {
    this.root = new THREE.Group();
    this.look = look;
    this.anim = null; this.actions = {};
    const HM = look.hero ? HERO : look.heroKey ? HEROES[look.heroKey] : null;
    this.mocap = !!HM; // cadence calée sur les captures Mixamo
    const M = HM ? HM : look.mixamo != null && MIX.length ? MIX[look.mixamo % MIX.length] : null;
    this.meta = M || BASE;
    if (M) {
      const model = SkeletonUtils.clone(M.scene);
      model.scale.multiplyScalar(M.scale); model.position.y = -M.minY * M.scale;
      model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
      this.model = model; this.root.add(model); this.mixamo = M.id;
      this.mixer = new THREE.AnimationMixer(model);
      for (const [k, c] of Object.entries(M.clips)) this.actions[k] = this.mixer.clipAction(c);
      if (!this.actions.Run && this.actions.Walk) this.actions.Run = this.actions.Walk;
      this.play(this.actions.Idle ? 'Idle' : 'Walk');
      return;
    }
    if (BASE) {
      const model = SkeletonUtils.clone(BASE.scene);
      model.scale.multiplyScalar(BASE.scale); model.position.y = -BASE.minY * BASE.scale;
      const byName = { Shirt: look.shirt, Shirt2: look.shirt2, Skin: look.skin, Pants: look.pants, Shoes: look.shoes, Socks: look.pants, Hair: look.hair, Hair2: look.hair, Eyes: '#151515' };
      model.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true; o.frustumCulled = false;
          const n = o.material && o.material.name; if (byName[n]) o.material = mat(byName[n], n === 'Skin' ? 0.6 : 0.8);
        }
      });
      this.model = model; this.root.add(model);
      this.mixer = new THREE.AnimationMixer(model);
      for (const [k, c] of Object.entries(BASE.clips)) this.actions[k] = this.mixer.clipAction(c);
      this.play('Idle');
    } else {
      // fallback: simple procedural body
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 1.1, 4, 8), mat(look.shirt)); body.position.y = 0.85; body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), mat(look.skin)); head.position.y = 1.62;
      this.root.add(body, head);
    }
    if (look.hat === 'chechia') { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.12, 14), mat('#b3121c', 0.9)); c.position.set(0, 1.83, 0.0); this.root.add(c); this.hat = c; }
    if (look.hat === 'cap') { const c = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(look.shirt === '#2a3f6b' ? '#1f2a3f' : '#2b2b2b')); c.position.set(0, 1.76, 0); this.root.add(c); this.hat = c; }
    if (look.hat === 'veil') { const c = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), mat('#f4f1ea', 0.95)); c.position.set(0, 1.69, -0.02); this.root.add(c); this.hat = c; }
  }
  // Locomotion fluide (style GTA) : repos, marche et course jouent ensemble, mélangées selon la vitesse,
  // avec la même phase de pas -> plus de saut d'animation ni de pieds qui glissent.
  locomote(v, dt) {
    const I = this.actions.Idle, Wk = this.actions.Walk, Rn = this.actions.Run;
    if (!I || !Wk || !Rn || Wk === Rn) return false;
    if (this.anim !== 'loco') {
      const prev = this.actions[this.anim], own = [I, Wk, Rn].includes(prev);
      if (prev && !own && prev.isRunning()) prev.fadeOut(0.25);
      for (const a of [I, Wk, Rn]) { a.reset(); a.setLoop(THREE.LoopRepeat); a.enabled = true; a.setEffectiveTimeScale(1); a.setEffectiveWeight(0); a.play(); }
      // si l'action précédente ne s'estompe pas (déjà finie, ou c'était le repos), on démarre à plein poids : jamais de T-pose
      this.anim = 'loco'; this.lk = own || !prev || !prev.isRunning() ? 1 : 0; this.phase = this.phase || 0;
    }
    const L = this.loco || { vw: 1.7, vr: 3.6 };
    const t = Math.min(1, Math.max(0, (v - L.vw) / (L.vr - L.vw)));
    const natural = L.vw + (L.vr - L.vw) * t, freq = (1 / Wk.getClip().duration) * (1 - t) + (1 / Rn.getClip().duration) * t;
    const rate = v > 0.05 ? Math.min(1.4, Math.max(0.55, v / natural)) : 0;
    const ph0 = this.phase; this.phase = (this.phase + dt * freq * rate) % 1;
    // deux appuis par cycle : on déclenche un pas quand la phase franchit 0 ou 0,5
    if (v > 0.5 && this.onStep && (Math.floor(ph0 * 2) !== Math.floor(this.phase * 2))) this.onStep(t > 0.5);
    const move = Math.min(1, v / 0.9);
    this.lk = Math.min(1, this.lk + dt * 4);
    Wk.time = this.phase * Wk.getClip().duration; Rn.time = this.phase * Rn.getClip().duration;
    Wk.setEffectiveTimeScale(0); Rn.setEffectiveTimeScale(0); I.setEffectiveTimeScale(1);
    I.setEffectiveWeight(this.lk * (1 - move)); Wk.setEffectiveWeight(this.lk * move * (1 - t)); Rn.setEffectiveWeight(this.lk * move * t);
    return true;
  }
  play(name, fade = 0.25, once = false, speed = 1) {
    const a = this.actions[name]; if (!a) return;
    a.timeScale = speed;
    if (this.anim === name) return;
    if (this.anim === 'loco') for (const k of ['Idle', 'Walk', 'Run']) { const b = this.actions[k]; if (b && b !== a) b.fadeOut(fade); }
    const prev = this.actions[this.anim];
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = once; a.enabled = true; a.setEffectiveWeight(1);
    if (prev) a.crossFadeFrom(prev, fade, false);
    a.play(); this.anim = name;
  }
  speed(s) { const a = this.actions[this.anim]; if (a) a.timeScale = s; }
  update(dt) {
    if (this.mixer) this.mixer.update(dt);
    this.lookAtPlayer(dt);
  }
  // visée « IK » : après l'animation, on oriente les bras vers la cible (fonctionne par-dessus n'importe quelle pose)
  aimArms(yaw, pitch, k) {
    if (k < 0.01) return;
    if (!this._aimB) {
      const find = (...ends) => { let r = null; this.root.traverse((o) => { if (!r && o.isBone && ends.some((e) => o.name.endsWith(e))) r = o; }); return r; };
      const RA = find('RightArm', 'UpperArmR'), RF = find('RightForeArm', 'LowerArmR'), RH = find('RightHand', 'PalmR'), LA = find('LeftArm', 'UpperArmL'), LF = find('LeftForeArm', 'LowerArmL'), LH = find('LeftHand', 'PalmL');
      this._aimB = RA && RF && RH && LA && LF && LH ? [[RA, RF, new THREE.Vector3(-0.1, 0.06, 1)], [RF, RH, new THREE.Vector3(-0.02, 0.05, 1)], [LA, LF, new THREE.Vector3(0.1, -0.2, 1)], [LF, LH, new THREE.Vector3(-0.5, 0.1, 0.86)]] : [];
    }
    if (!this._aimB.length) return;
    _q1.setFromEuler(_e1.set(pitch, yaw, 0, 'YXZ'));
    this.root.updateMatrixWorld(true);
    for (const [b, c, loc] of this._aimB) {
      const t = _v1.copy(loc).normalize().applyQuaternion(_q1), cur = c.getWorldPosition(_v2).sub(b.getWorldPosition(_v3)).normalize();
      _q2.setFromUnitVectors(cur, t); _q3.identity().slerp(_q2, k);
      const w = b.getWorldQuaternion(_q4).premultiply(_q3), pq = b.parent.getWorldQuaternion(_q2).invert();
      b.quaternion.copy(pq.multiply(w)); b.updateMatrixWorld(true);
    }
  }
  // les passants tournent la tête vers Seddik quand il passe près d'eux (comme dans GTA)
  lookAtPlayer(dt) {
    const pl = G.player; if (!pl || pl.c === this || !this.root.visible) return;
    if (this.head === undefined) { this.head = null; this.root.traverse((o) => { if (!this.head && o.isBone && /Head$/.test(o.name)) this.head = o; }); }
    if (!this.head) return;
    const P = pl.vehicle ? pl.vehicle.pos : pl.pos, dx = P.x - this.root.position.x, dz = P.z - this.root.position.z, d2 = dx * dx + dz * dz;
    let want = 0, rel = 0;
    if (d2 < 64) { rel = wrapAngle(Math.atan2(dx, dz) - this.root.rotation.y); if (Math.abs(rel) < 1.9) want = 1 - Math.sqrt(d2) / 8; }
    this.lookW = (this.lookW || 0) + (want - (this.lookW || 0)) * Math.min(1, dt * 3);
    if (this.lookW < 0.02) return;
    this.lookRel = (this.lookRel ?? rel) + wrapAngle(rel - (this.lookRel ?? rel)) * Math.min(1, dt * 5);
    const a = clamp(this.lookRel, -1.1, 1.1) * this.lookW;
    this.root.updateMatrixWorld(true);
    const pq = this.head.parent.getWorldQuaternion(_q1).invert(), axis = _v1.set(0, 1, 0).applyQuaternion(pq);
    this.head.quaternion.premultiply(_q2.setFromAxisAngle(axis, a));
  }
}
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _q4 = new THREE.Quaternion(), _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _e1 = new THREE.Euler();

// ---------------- pedestrians ----------------
const LINES_DODGE = [
  ['Ya khouya, chouf qoddemek !', 'Regarde devant toi, frère !'],
  ['Bechwiya ya m3allem !', 'Doucement, chef !'],
  ['Ech bik mezroub ?', "Pourquoi t'es si pressé ?"],
  ['Rod belek ya wlidi !', 'Fais attention, mon fils !'],
];
const LINES_HIT = [
  ['Ya rabbi ! Enti mahboul ?', "Mon Dieu ! T'es fou ?"],
  ['Win t9ra sya9a enti ?', "Où t'as appris à conduire ?"],
  ['Taw nchekik lel police !', 'Je vais te dénoncer à la police !'],
];
const LINES_HELLO = [['Aslema !', 'Salut !'], ['Labes ?', 'Ça va ?'], ['Sa77a chribtek !', 'À ta santé !'], ['Ya Seddik, wallit ?', "Seddik, t'es revenu ?"]];

export class Peds {
  constructor(scene, world, count) {
    this.scene = scene; this.world = world; this.list = []; this.r = rng(777);
    for (let i = 0; i < count; i++) {
      const look = randomLook(this.r); if (MIX.length && i % 2 === 0) look.mixamo = i >> 1;
      const c = new Character(look);
      scene.add(c.root);
      const p = { c, block: null, t: 0, dir: 1, speed: 1.3, state: 'walk', timer: 0, vel: new THREE.Vector3(), talk: 0, active: false };
      c.root.visible = false;
      this.list.push(p);
    }
    this.half = 31.6; this.per = this.half * 8;
  }
  pointOn(b, t) { // t in [0,1) around the rectangle
    const h = this.half, s = ((t % 1) + 1) % 1 * 8; let x, z, dx, dz;
    if (s < 2) { x = -h + s * h; z = -h; dx = 1; dz = 0; }
    else if (s < 4) { x = h; z = -h + (s - 2) * h; dx = 0; dz = 1; }
    else if (s < 6) { x = h - (s - 4) * h; z = h; dx = -1; dz = 0; }
    else { x = -h; z = h - (s - 6) * h; dx = 0; dz = -1; }
    return { x: b.cx + x, z: b.cz + z, dx, dz };
  }
  spawn(p, px, pz) {
    const cand = this.world.pedBlocks.filter((b) => Math.abs(b.cx - px) < 130 && Math.abs(b.cz - pz) < 130);
    if (!cand.length) return;
    for (let k = 0; k < 6; k++) {
      const b = pick(cand, this.r), t = this.r();
      const q = this.pointOn(b, t);
      const d2 = (q.x - px) ** 2 + (q.z - pz) ** 2;
      if (d2 < 30 * 30 && p.active) continue;
      p.block = b; p.t = t; p.dir = this.r() < 0.5 ? 1 : -1; p.speed = 1.1 + this.r() * 0.6; p.state = 'walk'; p.active = true;
      p.c.root.visible = true; p.c.root.position.set(q.x, 0.15, q.z);
      p.c.play('Walk', 0); return;
    }
  }
  // dès que le modèle Mixamo « Survivor » est chargé, une partie des passants devient de vraies personnes
  // animées par capture de mouvement (en économie : 3 seulement, pour garder le téléphone fluide)
  upgrade() {
    if (this.upgraded || !HEROES.survivor) return;
    this.upgraded = true;
    const every = G.quality === 'bas' ? 6 : 3;
    this.list.forEach((p, i) => {
      if (i % every !== 1 || p.c.mocap) return;
      const old = p.c, c = new Character({ ...old.look, heroKey: 'survivor', mixamo: undefined });
      this.scene.add(c.root); c.root.position.copy(old.root.position); c.root.rotation.copy(old.root.rotation); c.root.visible = old.root.visible;
      const hue = (i * 0.137) % 1; c.root.traverse((o) => { if (o.isMesh && o.material && !Array.isArray(o.material)) { o.material = o.material.clone(); o.material.color.setHSL(hue, 0.22, 0.8); } }); // un peu de variété dans les tenues
      this.scene.remove(old.root); p.c = c; if (p.state === 'walk') c.play('Walk', 0);
    });
  }
  update(dt, focus) {
    this.upgrade();
    const vehicles = G.vehicles;
    for (const p of this.list) {
      const root = p.c.root;
      if (!p.active || (root.position.x - focus.x) ** 2 + (root.position.z - focus.z) ** 2 > 150 * 150) { this.spawn(p, focus.x, focus.z); continue; }
      p.talk -= dt;
      if (p.state === 'walk') {
        p.t += (p.dir * p.speed * dt) / this.per;
        const q = this.pointOn(p.block, p.t);
        const tx = q.x, tz = q.z;
        root.position.x += (tx - root.position.x) * Math.min(1, dt * 4);
        root.position.z += (tz - root.position.z) * Math.min(1, dt * 4);
        root.position.y = 0.15;
        const hd = Math.atan2(q.dx * p.dir, q.dz * p.dir);
        root.rotation.y += wrapAngle(hd - root.rotation.y) * Math.min(1, dt * 6);
        p.c.play('Walk'); p.c.speed(p.speed / (p.c.mocap ? 1.65 : 1.35));
        // react to vehicles
        for (const v of vehicles) {
          const sp = Math.hypot(v.vel.x, v.vel.z); if (sp < 3) continue;
          const rx = root.position.x - v.pos.x, rz = root.position.z - v.pos.z, d = Math.hypot(rx, rz);
          if (d > 9) continue;
          const fx = Math.sin(v.h), fz = Math.cos(v.h), al = rx * fx + rz * fz, la = rx * fz - rz * fx;
          if (Math.abs(al) < v.def.len / 2 + 0.3 && Math.abs(la) < v.def.wid / 2 + 0.3) {
            p.state = 'down'; p.timer = 2.6; p.vel.set(v.vel.x * 0.5 + rx / d * 3, 4, v.vel.z * 0.5 + rz / d * 3);
            p.c.play('Death', 0.1, true);
            this.say(p, pick(LINES_HIT, this.r));
            if (v.driver === 'player') { G.events && G.events.emit('pedHit', v); }
            break;
          }
          const along = (rx * v.vel.x + rz * v.vel.z) / sp;
          const lat = Math.abs((rx * v.vel.z - rz * v.vel.x) / sp);
          if (along > 0 && along < 9 && lat < 2.4) {
            p.state = 'dodge'; p.timer = 0.7;
            const side = (rx * v.vel.z - rz * v.vel.x) > 0 ? 1 : -1;
            p.vel.set(v.vel.z / sp * side * 6, 3.2, -v.vel.x / sp * side * 6);
            p.c.play('RunningJump', 0.1, true);
            if (p.talk <= 0) this.say(p, pick(LINES_DODGE, this.r));
            break;
          }
        }
        // greet the player on foot
        const pl = G.player;
        if (pl && !pl.vehicle && p.talk <= 0 && (root.position.x - pl.pos.x) ** 2 + (root.position.z - pl.pos.z) ** 2 < 4 && this.r() < 0.02) this.say(p, pick(LINES_HELLO, this.r));
      } else if (p.state === 'flee') { // panique : ils courent loin des coups de feu
        p.timer -= dt; root.position.x += p.vel.x * dt; root.position.z += p.vel.z * dt; root.position.y = 0.15;
        root.rotation.y += wrapAngle(Math.atan2(p.vel.x, p.vel.z) - root.rotation.y) * Math.min(1, dt * 8);
        if (this.world.colliders.resolve(root.position, 0.3)) { const a = Math.atan2(p.vel.x, p.vel.z) + (this.r() < 0.5 ? 1.4 : -1.4); p.vel.set(Math.sin(a) * 4.6, 0, Math.cos(a) * 4.6); }
        p.c.play('Run');
        if (p.timer <= 0) { p.state = 'walk'; p.t = this.project(p.block, root.position); }
      } else {
        p.timer -= dt;
        p.vel.y -= 14 * dt;
        root.position.addScaledVector(p.vel, dt);
        const gy = this.world.heightAt(root.position.x, root.position.z);
        if (root.position.y < gy) { root.position.y = gy; p.vel.multiplyScalar(0.85); p.vel.y = 0; }
        this.world.colliders.resolve(root.position, 0.3);
        if (p.state === 'down' && p.timer < 0.9 && p.c.anim === 'Death') p.c.play('Standing', 0.3, true);
        if (p.timer <= 0) { p.state = 'walk'; p.t = this.project(p.block, root.position); }
      }
      p.c.update(dt);
    }
  }
  project(b, pos) { // nearest t on the block rectangle
    const h = this.half, x = clamp(pos.x - b.cx, -h, h), z = clamp(pos.z - b.cz, -h, h);
    const dl = Math.abs(x + h), dr = Math.abs(h - x), dt = Math.abs(z + h), db = Math.abs(h - z), m = Math.min(dl, dr, dt, db);
    let s; if (m === dt) s = (x + h) / h; else if (m === dr) s = 2 + (z + h) / h; else if (m === db) s = 4 + (h - x) / h; else s = 6 + (h - z) / h;
    return s / 8;
  }
  say(p, [ar, fr]) { p.talk = 4; if (G.hud) G.hud.bubble(p.c.root, ar, fr); }
}
export const baseChar = () => BASE;
