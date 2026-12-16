// Stunt ramps: 6 per city on the centre line of straight roads. Hit one fast, fly, land: slow motion and a reward the first time.
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { rng } from './util.js';

export const RAMP = { L: 8, H: 1.4 };
const L = 8, H = 1.4, WID = 3.2, GRAV = 16, COUNT = 6;

export class Stunts {
  constructor(scene, W) {
    this.W = W; this.list = [];
    const id = G.ville ? G.ville.id : 'zarga'; this.id = id;
    if (!G.save.sauts) G.save.sauts = {};
    const done = new Set(G.save.sauts[id] || []);
    let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const r = rng(h), edges = W.edges.filter(([a, b]) => Math.max(Math.abs(a.z), Math.abs(b.z)) < 200 && Math.hypot(b.x - a.x, b.z - a.z) > 60);
    const used = new Set();
    const mat = new THREE.MeshStandardMaterial({ color: 0xe8a317, roughness: 0.6, metalness: 0.1 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2b2b2d, roughness: 0.8 });
    for (let tries = 0; this.list.length < COUNT && tries < 200; tries++) {
      const k = Math.floor(r() * edges.length); if (used.has(k)) continue;
      const [a, b] = edges[k], mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
      if (this.list.some((q) => Math.hypot(q.cx - mx, q.cz - mz) < 140)) continue;
      used.add(k);
      const len = Math.hypot(b.x - a.x, b.z - a.z), s = r() < 0.5 ? 1 : -1, ux = (b.x - a.x) / len * s, uz = (b.z - a.z) / len * s;
      const x0 = mx - ux * L / 2, z0 = mz - uz * L / 2, i = this.list.length;
      const shape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(L, 0), new THREE.Vector2(L, H)]);
      const g = new THREE.ExtrudeGeometry(shape, { depth: WID, bevelEnabled: false }); g.translate(0, 0, -WID / 2);
      const m = new THREE.Mesh(g, [mat, dark]); m.position.set(x0, 0.03, z0); m.rotation.y = Math.atan2(-uz, ux); m.castShadow = true; m.receiveShadow = true;
      // two orange bars painted on the road before the ramp
      for (const d of [6, 11]) { const pg = new THREE.PlaneGeometry(0.5, WID); pg.rotateX(-Math.PI / 2); const c = new THREE.Mesh(pg, mat); c.rotation.y = m.rotation.y; c.position.set(x0 - ux * d, 0.04, z0 - uz * d); scene.add(c); }
      scene.add(m);
      this.list.push({ i, x0, z0, ux, uz, cx: mx, cz: mz, done: done.has(i), mesh: m });
    }
  }
  get found() { return this.list.filter((q) => q.done).length; }
  // height of the ramp under (x, z), and which ramp
  under(x, z) {
    for (const q of this.list) {
      const dx = x - q.x0, dz = z - q.z0, along = dx * q.ux + dz * q.uz, side = -dx * q.uz + dz * q.ux;
      if (along >= 0 && along <= L && Math.abs(side) <= WID / 2) return { q, y: H * along / L };
    }
    return null;
  }
  // called for the player's car between physics and drawing
  step(v, dt) {
    const W = this.W, gy = W.heightAt(v.pos.x, v.pos.z);
    if (v.air) {
      const a = v.air; a.vy -= GRAV * dt; a.y += a.vy * dt; a.t += dt; a.pitch = Math.min(0.18, a.pitch + dt * 0.35);
      if (a.y <= gy) this.land(v, a, gy);
      return;
    }
    const u = this.under(v.pos.x, v.pos.z);
    const prev = v.ramp; v.ramp = u;
    if (!u && prev && prev.y > H * 0.75) {
      const sp = v.speed, along = (v.vel.x * prev.q.ux + v.vel.z * prev.q.uz) / Math.max(sp, 0.01);
      if (sp > 11 && along > 0.8) {
        v.air = { y: gy + prev.y, vy: sp * 0.28 + 2.5, t: 0, pitch: -Math.atan(H / L), q: prev.q, x: v.pos.x, z: v.pos.z };
        G.slow = 1.1;
      }
    }
  }
  land(v, a, gy) {
    v.air = null; v.ramp = null; v.pos.y = gy;
    const dist = Math.hypot(v.pos.x - a.x, v.pos.z - a.z);
    if (-a.vy > 13) v.onHit(2.5 + (-a.vy - 12) * 2.5, null); else if (G.sfx) G.sfx.crash(3);
    G.shake = Math.max(G.shake || 0, 0.25);
    if (a.t < 0.9) return;
    if (!a.q.done) {
      a.q.done = true; const list = G.save.sauts[this.id] = G.save.sauts[this.id] || []; if (!list.includes(a.q.i)) list.push(a.q.i);
      addMoney(30); writeSave(); G.sfx.ok();
      G.hud.banner(`Saut réussi ${this.found}/${COUNT}`, `${Math.round(dist)} m en ${a.t.toFixed(1)} s · +30 DT`, '#e8a317');
      if (this.found === COUNT) setTimeout(() => { addMoney(150); G.hud.banner(`Tous les sauts de ${G.ville ? G.ville.fr : 'Zarga'} !`, '+150 DT · Cascadeur de la ville', '#e8a317'); }, 2600);
    } else G.hud.toast('Beau saut', `${Math.round(dist)} m en ${a.t.toFixed(1)} s`);
  }
  // ramp height and nose-up angle under any car (used when drawing)
  lift(x, z) { const u = this.under(x, z); return u ? u.y : 0; }
  blips() { return this.list.filter((q) => !q.done).map((q) => ({ x: q.cx, z: q.cz, color: '#e8a317', r: 3 })); }
}
