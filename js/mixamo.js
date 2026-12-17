// Habitants de Gabès : les personnages Mixamo de Wassim (Remy, Ch02, Ch08, Ch22, Ch26, Ch42),
// déjà convertis pour SUPER SEDDIK & JOUD (4 poses : debout, applaudit, salue, bras levés).
// Ici chaque pose devient une « morph target » : on passe de l'une à l'autre en douceur.
import * as THREE from 'three';
import { G } from './game.js';
import { PLACES } from './world.js';
import { wrapAngle } from './util.js';

const MORPHS = ['clap', 'wave', 'cheer'];
const b64 = (s) => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };

function buildGeo(c) {
  const I = new Uint16Array(b64(c.idx)), C = new Uint8Array(b64(c.col)), n = c.n;
  const pose = (k) => { const P = new Int16Array(b64(c.poses[k])), F = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) F[i] = P[i] / 1000; return new THREE.BufferAttribute(F, 3); };
  const normals = (pos) => { const t = new THREE.BufferGeometry(); t.setIndex(new THREE.BufferAttribute(I, 1)); t.setAttribute('position', pos); t.computeVertexNormals(); return t.getAttribute('normal'); };
  const g = new THREE.BufferGeometry();
  g.setIndex(new THREE.BufferAttribute(I, 1));
  const col = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) col[i] = Math.pow(C[i] / 255, 2.2); // couleurs des textures (sRGB) -> linéaire
  const base = pose('stand');
  g.setAttribute('position', base); g.setAttribute('normal', normals(base)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mp = MORPHS.map(pose);
  g.morphAttributes.position = mp; g.morphAttributes.normal = mp.map(normals);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 1.3);
  return g;
}

export async function loadMixamo(url = 'models/mixamo-habitants.json') {
  try {
    const r = await fetch(url); if (!r.ok) return null;
    const d = await r.json(); if (!d || !d.chars) return null;
    return d.chars.map(buildGeo);
  } catch (e) { console.warn('Mixamo :', e); return null; }
}

export class Habitants {
  constructor(scene, W, geos, count, rng = Math.random) {
    this.list = []; this.r = rng;
    if (!geos || !geos.length) return;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0 });
    const spots = this.spots(W, count);
    spots.forEach((s, k) => {
      const m = new THREE.Mesh(geos[k % geos.length], mat);
      m.castShadow = true; m.receiveShadow = true;
      m.morphTargetInfluences = [0, 0, 0];
      const sc = 0.95 + this.r() * 0.1; m.scale.setScalar(sc);
      m.position.set(s.x, W.heightAt(s.x, s.z) + 0.15, s.z); m.rotation.y = s.h;
      scene.add(m);
      this.list.push({ m, y0: m.position.y, home: { x: s.x, z: s.z }, h0: s.h, ph: this.r() * 6.28, gest: 4 + this.r() * 8, mood: null, moodT: 0, w: [0, 0, 0] });
    });
  }
  // Sur les trottoirs, près des lieux connus de Gabès, tournés vers la rue
  spots(W, count) {
    const out = [], half = 32.8, places = Object.values(PLACES);
    const blocks = W.pedBlocks.filter((b) => places.some((p) => Math.hypot(p.x - b.cx, p.z - b.cz) < 75));
    const pool = blocks.length ? blocks : W.pedBlocks;
    let guard = 0;
    while (out.length < count && guard++ < count * 40 && pool.length) {
      const b = pool[Math.floor(this.r() * pool.length)];
      const side = Math.floor(this.r() * 4), u = (this.r() * 2 - 1) * (half - 4);
      const [x, z, h] = side === 0 ? [b.cx + u, b.cz - half, Math.PI] : side === 1 ? [b.cx + half, b.cz + u, Math.PI / 2] : side === 2 ? [b.cx + u, b.cz + half, 0] : [b.cx - half, b.cz + u, -Math.PI / 2];
      if (W.colliders.blocked(x, z, 0.6)) continue;
      if (out.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < 9)) continue;
      out.push({ x, z, h: h + (this.r() - 0.5) * 0.8 });
      // parfois un ami juste à côté, pour une petite discussion
      if (this.r() < 0.4 && out.length < count) {
        const ox = side % 2 ? 0 : 1.1, oz = side % 2 ? 1.1 : 0;
        if (!W.colliders.blocked(x + ox, z + oz, 0.6)) out.push({ x: x + ox, z: z + oz, h: h + (this.r() - 0.5) * 0.6 });
      }
    }
    return out;
  }
  update(dt, t) {
    if (!this.list.length) return;
    const pl = G.player, pp = pl ? pl.pos : null, cam = G.camera ? G.camera.position : pp;
    for (const q of this.list) {
      const m = q.m, dx = m.position.x - (cam ? cam.x : 0), dz = m.position.z - (cam ? cam.z : 0);
      m.visible = dx * dx + dz * dz < 95 * 95; if (!m.visible) continue;
      let face = q.h0, target = [0, 0, 0];
      // les voitures rapides : on lève les bras / on applaudit
      for (const v of G.vehicles || []) {
        const sp = Math.hypot(v.vel.x, v.vel.z); if (sp < 7) continue;
        const rx = m.position.x - v.pos.x, rz = m.position.z - v.pos.z, d2 = rx * rx + rz * rz;
        if (d2 < 12 * 12) { q.mood = d2 < 16 ? 'peur' : 'fete'; q.moodT = 2.2; if (d2 < 16) { const d = Math.sqrt(d2) || 1; m.position.x += (rx / d) * dt * 3; m.position.z += (rz / d) * dt * 3; } }
      }
      // le joueur à pied qui s'approche : on se tourne vers lui et on salue
      if (pp && !pl.vehicle) {
        const px = pp.x - m.position.x, pz = pp.z - m.position.z, d2 = px * px + pz * pz;
        if (d2 < 7 * 7) { face = Math.atan2(px, pz); if (!q.mood && d2 < 5 * 5) { q.mood = 'salut'; q.moodT = 2.5; } }
      }
      q.moodT -= dt; if (q.moodT <= 0) q.mood = null;
      q.gest -= dt;
      if (!q.mood && q.gest <= 0) { q.mood = this.r() < 0.5 ? 'parle' : 'salut'; q.moodT = 1.6 + this.r() * 1.5; q.gest = 6 + this.r() * 10; }
      const k = Math.sin(t * 7 + q.ph);
      if (q.mood === 'salut') target = [0, 0.55 + 0.45 * Math.max(0, k), 0];
      else if (q.mood === 'parle') target = [0.35 + 0.3 * Math.max(0, Math.sin(t * 3 + q.ph)), 0, 0];
      else if (q.mood === 'fete') target = k > 0 ? [0, 0, 1] : [1, 0, 0];
      else if (q.mood === 'peur') target = [0, 0, 1];
      const a = Math.min(1, dt * 7);
      for (let i = 0; i < 3; i++) { q.w[i] += (target[i] - q.w[i]) * a; m.morphTargetInfluences[i] = q.w[i]; }
      m.rotation.y += wrapAngle(face - m.rotation.y) * Math.min(1, dt * 4);
      // revenir doucement à sa place
      m.position.x += (q.home.x - m.position.x) * Math.min(1, dt * 0.5);
      m.position.z += (q.home.z - m.position.z) * Math.min(1, dt * 0.5);
      m.position.y = q.y0 + (q.mood === 'fete' ? Math.max(0, k) * 0.08 : 0);
    }
  }
}
