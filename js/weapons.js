// Armes, santé, fusillades et explosions (à la GTA) :
//  - armes : poings, pistolet 9 mm, fusil à pompe, kalachnikov — achetées chez Am Lassaad, au marché du port
//  - visée à l'épaule (clic droit) ou visée automatique sur téléphone, tir au clic gauche / bouton Tirer
//  - santé + gilet pare-balles, la police tire à partir de 2 étoiles, voitures qui prennent feu puis explosent
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { input } from './input.js';
import { Character } from './people.js';
import { clamp, wrapAngle, lerp, pick, box, cyl, merge } from './util.js';
import { PLACES } from './world.js';

export const ARMS = {
  poings: { name: 'Poings', icon: '👊', melee: true, rate: 0.5, dmg: 40, range: 1.9 },
  pistolet: { name: 'Pistolet 9 mm', icon: '🔫', clip: 12, rate: 0.24, dmg: 34, spread: 0.012, range: 90, price: 350, ammoPrice: 40, pack: 24 },
  pompe: { name: 'Fusil à pompe', icon: '💥', clip: 6, rate: 0.8, dmg: 15, pellets: 8, spread: 0.055, range: 34, price: 800, ammoPrice: 60, pack: 12 },
  kalach: { name: 'Kalachnikov', icon: '🪖', clip: 30, rate: 0.1, dmg: 22, spread: 0.022, range: 110, auto: true, price: 1600, ammoPrice: 90, pack: 60 },
  grenade: { name: 'Grenades', icon: '💣', grenade: true, rate: 1.1, price: 500, ammoPrice: 150, pack: 3 },
};
const ORDER = ['poings', 'pistolet', 'pompe', 'kalach', 'grenade'];
const COP = { shirt: '#22304f', shirt2: '#22304f', pants: '#1a2338', skin: '#b57d55', hair: '#141110', shoes: '#111', hat: 'cap', heroKey: 'swat' }; // policiers d'intervention : modèle Mixamo « SWAT »
const $ = (id) => document.getElementById(id);
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), Q1 = new THREE.Quaternion(), E1 = new THREE.Euler(0, 0, 0, 'YXZ');

function gunMesh(kind) {
  const D = '#16171a', M = '#3a3d43', W = '#6b4a2b', p = [];
  if (kind === 'pistolet') p.push(box(0.035, 0.05, 0.2, 0, 0.02, 0.06, D), box(0.03, 0.11, 0.045, 0, -0.05, 0, M, 0, -0.25));
  else if (kind === 'pompe') p.push(box(0.04, 0.05, 0.62, 0, 0.02, 0.22, D), box(0.05, 0.05, 0.16, 0, -0.025, 0.3, W), box(0.045, 0.08, 0.26, 0, -0.03, -0.12, W, 0, 0.18), cyl(0.014, 0.014, 0.3, 6, 0, 0.05, 0.38, M, 0, Math.PI / 2));
  else p.push(box(0.04, 0.06, 0.5, 0, 0.02, 0.18, D), box(0.035, 0.035, 0.24, 0, 0.035, 0.46, M), box(0.03, 0.14, 0.05, 0, -0.07, 0.12, D, 0, 0.3), box(0.045, 0.08, 0.24, 0, -0.02, -0.13, W, 0, 0.12), box(0.035, 0.05, 0.16, 0, 0.0, 0.32, W));
  const m = new THREE.Mesh(merge(p), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.4 }));
  m.castShadow = true; m.visible = false; return m;
}

export class Weapons {
  constructor(scene, W, player) {
    this.scene = scene; this.W = W; this.player = player;
    const A = (G.save.arms = G.save.arms || { owned: { poings: true }, ammo: {}, clip: {}, cur: 'poings' });
    this.cur = A.owned[A.cur] ? A.cur : 'poings'; this.cool = 0; this.aimK = 0; this.lastHit = 99; this.cops = []; this.nades = [];
    player.hp = 100; G.save.armor = G.save.armor || 0;
    this.guns = {}; for (const k of ['pistolet', 'pompe', 'kalach']) { this.guns[k] = gunMesh(k); scene.add(this.guns[k]); }
    // éclair de bouche + traçantes
    this.flash = new THREE.PointLight(0xffc27a, 0, 9, 2); scene.add(this.flash);
    const fm = new THREE.SpriteMaterial({ color: 0xffd08a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    this.flashS = new THREE.Sprite(fm); this.flashS.scale.setScalar(0.5); scene.add(this.flashS);
    this.tracers = []; const tg = new THREE.BufferGeometry(); this.trPos = new Float32Array(16 * 6); tg.setAttribute('position', new THREE.BufferAttribute(this.trPos, 3));
    this.tr = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })); this.tr.frustumCulled = false; scene.add(this.tr);
    this.blast = new THREE.PointLight(0xff8a3d, 0, 40, 1.6); scene.add(this.blast);
    this.burnt = new THREE.MeshStandardMaterial({ color: 0x1c1a18, roughness: 1, metalness: 0.2 });
    // marchand d'armes (Gabès seulement)
    if (G.ville && G.ville.id === 'zarga') {
      let N = null, bd = 1e18; for (const n of W.nodes.values()) { const q = (n.x - PLACES.port.x) ** 2 + (n.z - PLACES.port.z) ** 2; if (q < bd) { bd = q; N = n; } }
      this.shop = { x: N.x - 8.6, z: N.z - 8.6 };
      this.dealer = new Character({ shirt: '#3d3d2a', shirt2: '#2a2a1f', pants: '#2a2a2a', skin: '#a8714b', hair: '#111', shoes: '#111', hat: 'cap' });
      this.dealer.root.position.set(this.shop.x, 0.15, this.shop.z); scene.add(this.dealer.root);
      const crate = new THREE.Mesh(merge([box(1.1, 0.7, 0.7, 0, 0.35, 0, '#5a4a32'), box(1.12, 0.05, 0.72, 0, 0.71, 0, '#3a2f20'), box(0.9, 0.06, 0.5, 0, 0.76, 0, '#1d1e22')]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }));
      crate.position.set(this.shop.x + 1.2, 0.15, this.shop.z); crate.castShadow = true; scene.add(crate);
    }
    this.buildUI();
  }

  // ---------- interface ----------
  buildUI() {
    const add = (id, cls, html = '') => { let e = $(id); if (!e) { e = document.createElement('div'); e.id = id; if (cls) e.className = cls; e.innerHTML = html; document.body.appendChild(e); } return e; };
    this.ui = {
      weap: add('weap'), xhair: add('xhair', '', '<i></i><i></i><i></i><i></i><b></b>'), hurt: add('hurt'),
      vit: add('vitals', '', '<span class="hp"><i></i></span><span class="ar"><i></i></span>'), ko: add('ko'), shop: add('armory'),
    };
    this.ui.ko.hidden = true; this.ui.shop.hidden = true;
    this.ui.shop.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) this.buy(b.dataset.buy); });
    this.drawWeap();
  }
  drawWeap() {
    const A = G.save.arms, w = ARMS[this.cur];
    this.ui.weap.innerHTML = `<b>${w.icon}</b><span>${w.name}</span>${w.melee ? '' : w.grenade ? `<em>× ${A.ammo.grenade || 0}</em>` : `<em>${A.clip[this.cur] || 0}<small> / ${A.ammo[this.cur] || 0}</small></em>`}`;
    document.body.classList.toggle('armed', !w.melee);
  }
  openShop(on) {
    const S = this.ui.shop; S.hidden = !on; G.paused = on;
    if (!on) return;
    if (document.exitPointerLock) document.exitPointerLock();
    const A = G.save.arms, card = (k) => { const w = ARMS[k], own = A.owned[k];
      return `<li><b>${w.icon}</b><div><h4>${w.name}</h4><p>${k === 'pompe' ? 'Dévastateur de près, 8 plombs par tir.' : k === 'kalach' ? 'Automatique, 30 coups, longue portée.' : k === 'grenade' ? 'Lot de 3. Lancer en cloche, explosion après 2 secondes.' : 'Précis et fiable, 12 coups.'}</p></div>
        ${own ? `<button data-buy="ammo-${k}">+${w.pack} balles · ${w.ammoPrice} DT</button>` : `<button data-buy="arm-${k}">Acheter · ${w.price} DT</button>`}</li>`; };
    S.innerHTML = `<div class="ar-box"><header><small>سوق الحوت · Marché du port</small><h3>Am Lassaad</h3><p>« Ma tsa2alnich mnin jebthom… » — Ne me demande pas d’où ça vient.</p></header>
      <ul>${['pistolet', 'pompe', 'kalach', 'grenade'].map(card).join('')}<li><b>🦺</b><div><h4>Gilet pare-balles</h4><p>Absorbe les balles avant la santé. ${G.save.armor >= 100 ? '(déjà au maximum)' : ''}</p></div><button data-buy="armor">250 DT</button></li></ul>
      <footer><span>${G.save.money} DT</span><button data-buy="close">Fermer ✕</button></footer></div>`;
  }
  buy(what) {
    const A = G.save.arms;
    if (what === 'close') return this.openShop(false);
    const pay = (n) => { if (G.save.money < n) { G.hud.toast('Pas assez d’argent', `Il te faut ${n} DT.`, 'alert'); return false; } addMoney(-n); G.sfx.coin(); return true; };
    if (what === 'armor') { if (G.save.armor >= 100) return; if (pay(250)) { G.save.armor = 100; G.hud.toast('Gilet pare-balles', 'Protection au maximum.'); } }
    else if (what.startsWith('arm-')) { const k = what.slice(4), w = ARMS[k]; if (pay(w.price)) { A.owned[k] = true; A.clip[k] = w.clip || 0; A.ammo[k] = (A.ammo[k] || 0) + w.pack; this.select(k); G.hud.toast(`${w.icon} ${w.name}`, 'Clic droit pour viser, clic gauche pour tirer (bouton Tirer sur téléphone).'); } }
    else if (what.startsWith('ammo-')) { const k = what.slice(5), w = ARMS[k]; if (pay(w.ammoPrice)) A.ammo[k] = (A.ammo[k] || 0) + w.pack; }
    writeSave(); this.drawWeap(); this.openShop(true);
  }
  select(k) { if (!G.save.arms.owned[k]) return; this.cur = k; G.save.arms.cur = k; this.cool = 0.3; this.drawWeap(); G.sfx.reload && this.cur !== 'poings' && G.sfx.noiseHit(0.05, 0.08, 1600); }
  cycle(d) { const own = ORDER.filter((k) => G.save.arms.owned[k]); const i = own.indexOf(this.cur); this.select(own[(i + d + own.length) % own.length]); }

  // ---------- cibles ----------
  targets() {
    const out = [];
    for (const p of G.peds ? G.peds.list : []) if (p.active && p.c.root.visible && p.state !== 'down') out.push({ kind: 'ped', p, pos: p.c.root.position });
    for (const c of this.cops) if (!c.down) out.push({ kind: 'cop', cop: c, pos: c.c.root.position });
    return out;
  }
  // rayon contre : murs (2D), sol, personnages (cylindres), véhicules (boîtes orientées)
  cast(o, d, range) {
    let best = range, hit = { type: 'air' };
    const ex = o.x + d.x * range, ez = o.z + d.z * range, ey = o.y + d.y * range;
    const f = this.W.colliders.rayFrac(o.x, o.z, ex, ez, o.y, ey); if (f < 1) { best = f * range; hit = { type: 'wall' }; }
    if (d.y < -1e-3) { const t = (0.05 - o.y) / d.y; if (t > 0 && t < best) { best = t; hit = { type: 'ground' }; } }
    for (const T of this.targets()) {
      const px = T.pos.x - o.x, pz = T.pos.z - o.z, a = d.x * d.x + d.z * d.z; if (a < 1e-6) continue;
      const t = (px * d.x + pz * d.z) / a; if (t < 0.3 || t > best) continue;
      const cx = o.x + d.x * t - T.pos.x, cz = o.z + d.z * t - T.pos.z; if (cx * cx + cz * cz > 0.4 * 0.4) continue;
      const y = o.y + d.y * t - T.pos.y; if (y < 0 || y > 1.85) continue;
      best = t; hit = { type: T.kind, T, head: y > 1.5 };
    }
    for (const v of G.vehicles) {
      if (!v.root.visible || v === this.player.vehicle) continue;
      const fx = Math.sin(v.h), fz = Math.cos(v.h), rx = o.x - v.pos.x, rz = o.z - v.pos.z;
      const lo = rx * fx + rz * fz, la = rx * fz - rz * fx, dd = d.x * fx + d.z * fz, dl = d.x * fz - d.z * fx;
      const hl = v.def.len / 2, hw = v.def.wid / 2; let t0 = 0, t1 = best;
      for (const [p0, dv, h] of [[lo, dd, hl], [la, dl, hw]]) { if (Math.abs(dv) < 1e-6) { if (Math.abs(p0) > h) { t0 = 1e9; break; } continue; } let a1 = (-h - p0) / dv, a2 = (h - p0) / dv; if (a1 > a2) [a1, a2] = [a2, a1]; t0 = Math.max(t0, a1); t1 = Math.min(t1, a2); }
      if (t0 > t1 || t0 > best) continue; const y = o.y + d.y * t0; if (y < 0.1 || y > (v.def.bike ? 1.3 : 1.7)) continue;
      best = t0; hit = { type: 'car', v };
    }
    hit.t = best; hit.p = new THREE.Vector3(o.x + d.x * best, o.y + d.y * best, o.z + d.z * best);
    return hit;
  }
  tracer(a, b) { this.tracers.push({ a: a.clone(), b: b.clone(), t: 0.05 }); }
  muzzle(p) { this.flash.position.copy(p); this.flash.intensity = 9; this.flashS.position.copy(p); this.flashS.material.opacity = 1; this.flashS.material.rotation = Math.random() * 6; this.flashT = 0.05; }

  // ---------- tirer ----------
  fire(camera) {
    const A = G.save.arms, w = ARMS[this.cur], pl = this.player;
    if (w.melee) return this.punch();
    if (w.grenade) return this.throwGrenade(camera);
    if ((A.clip[this.cur] || 0) <= 0) { if ((A.ammo[this.cur] || 0) > 0) return this.reload(); G.sfx.click(); this.cool = 0.3; G.hud.toast('Plus de munitions', 'Va voir Am Lassaad, au marché du port.', 'alert'); return; }
    A.clip[this.cur]--; this.cool = w.rate;
    const o = camera.position.clone(), fwd = camera.getWorldDirection(new THREE.Vector3());
    // visée assistée (téléphone, ou souris sans viser) : la cible la plus proche dans le cône
    let lock = null;
    if (input.touch || this.aimK < 0.5) {
      let bs = 0.94;
      for (const T of this.targets()) { V1.set(T.pos.x, T.pos.y + 1.25, T.pos.z).sub(o); const dist = V1.length(); if (dist > w.range * 0.8) continue; const c = V1.normalize().dot(fwd) - dist * 0.0005; if (c > bs && this.W.colliders.rayFrac(o.x, o.z, T.pos.x, T.pos.z, o.y, 1.2) >= 1) { bs = c; lock = T; } }
      if (lock) fwd.copy(V1.set(lock.pos.x, lock.pos.y + 1.25, lock.pos.z).sub(o).normalize());
    }
    const hand = this.handPos(V2);
    let anyHit = false;
    for (let i = 0; i < (w.pellets || 1); i++) {
      const d = fwd.clone(); d.x += (Math.random() - 0.5) * w.spread * 2; d.y += (Math.random() - 0.5) * w.spread * 2; d.z += (Math.random() - 0.5) * w.spread * 2; d.normalize();
      const h = this.cast(o, d, w.range);
      if (i < 3) this.tracer(hand, h.p);
      this.impact(h, w.dmg * (h.head ? 2 : 1), d); if (h.type === 'ped' || h.type === 'cop' || h.type === 'car') anyHit = true;
    }
    this.muzzle(V1.copy(hand).addScaledVector(fwd, 0.35));
    G.sfx.gun(this.cur); G.shake = Math.max(G.shake || 0, this.cur === 'pompe' ? 0.12 : 0.04);
    if (G.camRig) { G.camRig.pitch -= this.cur === 'pompe' ? 0.03 : 0.008; G.camRig.yaw += (Math.random() - 0.5) * 0.006; }
    if (anyHit) this.hitMark();
    this.panic(pl.pos, 35);
    if (G.police && G.police.level < 2) G.police.raise(2, 'Coups de feu en pleine ville');
    this.drawWeap();
  }
  throwGrenade(camera) {
    const A = G.save.arms, pl = this.player;
    if ((A.ammo.grenade || 0) <= 0) { this.cool = 0.4; G.hud.toast('Plus de grenades', 'Am Lassaad en vend au marché du port.', 'alert'); return; }
    A.ammo.grenade--; this.cool = ARMS.grenade.rate; pl.c.play(pl.c.actions.SwordSlash ? 'SwordSlash' : 'Punch', 0.08, true); pl._clap = false;
    const d = camera.getWorldDirection(new THREE.Vector3()); d.y = Math.max(d.y, -0.1) + 0.35; d.normalize();
    setTimeout(() => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: 0x3d4a2a, roughness: 0.6, metalness: 0.3 })); m.castShadow = true;
      this.handPos(m.position); this.scene.add(m);
      this.nades.push({ m, v: d.clone().multiplyScalar(15).add(new THREE.Vector3(0, 2, 0)), t: 2.2 });
      G.sfx.noiseHit(0.12, 0.08, 900);
    }, 280);
    this.drawWeap();
  }
  updNades(dt) {
    for (let i = this.nades.length - 1; i >= 0; i--) {
      const n = this.nades[i], p = n.m.position; n.t -= dt;
      n.v.y -= 14 * dt; p.addScaledVector(n.v, dt); n.m.rotation.x += dt * 8;
      if (p.y < 0.09) { p.y = 0.09; n.v.y = -n.v.y * 0.35; n.v.x *= 0.6; n.v.z *= 0.6; if (Math.abs(n.v.y) > 1) G.sfx.noiseHit(0.05, 0.08, 1400); }
      const hit = this.W.colliders.resolve(p, 0.1); if (hit) { const dot = n.v.x * hit.x + n.v.z * hit.z; n.v.x -= 1.6 * dot * hit.x; n.v.z -= 1.6 * dot * hit.z; }
      if (n.t <= 0) { this.scene.remove(n.m); this.nades.splice(i, 1); this.blastAt(p.clone(), 1); }
    }
  }
  // explosion en un point (grenade, voiture) : lumière, boule de feu, fumée, éclats, souffle et dégâts
  blastAt(p, power = 1, except = null) {
    const me = this.player.vehicle ? this.player.vehicle.pos : this.player.pos, dme = Math.hypot(p.x - me.x, p.z - me.z), R = 8 * power;
    G.sfx.explosion(dme); G.shake = Math.max(G.shake || 0, clamp(1.2 - dme / 40, 0.15, 1.2));
    this.blast.position.set(p.x, 2.5, p.z); this.blast.intensity = 40; this.blastT = 0.6;
    if (G.fx) {
      for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, s = 3 + Math.random() * 8; G.fx.emit(p.x, 0.6 + Math.random(), p.z, Math.cos(a) * s, 2 + Math.random() * 7, Math.sin(a) * s, 0.6, 2.2, 0.9 + Math.random() * 0.5, 2, 1.2 + Math.random() * 0.5, 0.3, 1, 1.2); }
      for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, s = 1 + Math.random() * 3; G.fx.emit(p.x, 1.2, p.z, Math.cos(a) * s, 1 + Math.random() * 3, Math.sin(a) * s, 1, 3, 3 + Math.random() * 2, 0.16, 0.15, 0.14, 0.75, 1.4); }
      for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, s = 6 + Math.random() * 10; G.fx.emit(p.x, 0.8, p.z, Math.cos(a) * s, 5 + Math.random() * 8, Math.sin(a) * s, 0.06, 0, 0.8, 2, 1.7, 0.9, 1, -9); }
    }
    if (!this.player.vehicle && dme < R) this.damage((R - dme) * 10, p);
    for (const o of G.vehicles) if (o !== except && !o.dead) { const d = Math.hypot(o.pos.x - p.x, o.pos.z - p.z); if (d < R) { o.hp -= (R - d) * 14; o.vel.x += (o.pos.x - p.x) / (d || 1) * (R - d) * 1.5; o.vel.z += (o.pos.z - p.z) / (d || 1) * (R - d) * 1.5; if (o === this.player.vehicle) this.damage((R - d) * 3, p); } }
    for (const T of this.targets()) { const d = Math.hypot(T.pos.x - p.x, T.pos.z - p.z); if (d < R * 0.8) this.impact({ type: T.kind, T, p: new THREE.Vector3(T.pos.x, 1, T.pos.z) }, 120, new THREE.Vector3((T.pos.x - p.x) / (d || 1), 0.5, (T.pos.z - p.z) / (d || 1))); }
    this.panic(p, 45);
    if (G.police && G.police.level < 3) G.police.raise(3, 'Explosion en pleine ville');
  }
  reload() {
    const A = G.save.arms, w = ARMS[this.cur], need = w.clip - (A.clip[this.cur] || 0), take = Math.min(need, A.ammo[this.cur] || 0);
    if (take <= 0) return; A.clip[this.cur] = (A.clip[this.cur] || 0) + take; A.ammo[this.cur] -= take; this.cool = 1.1; G.sfx.reload(); this.drawWeap();
  }
  punch() {
    const pl = this.player; this.cool = ARMS.poings.rate; pl.c.play('Punch', 0.08, true); pl._clap = false;
    const fx = Math.sin(pl.heading), fz = Math.cos(pl.heading);
    for (const T of this.targets()) {
      const dx = T.pos.x - pl.pos.x, dz = T.pos.z - pl.pos.z, d = Math.hypot(dx, dz);
      if (d < ARMS.poings.range && (dx * fx + dz * fz) / (d || 1) > 0.5) { this.impact({ type: T.kind, T, p: new THREE.Vector3(T.pos.x, 1.3, T.pos.z) }, 40, new THREE.Vector3(fx, 0, fz)); G.sfx.crash(6); G.shake = 0.06; break; }
    }
  }
  impact(h, dmg, d) {
    const fx = G.fx, p = h.p;
    if (h.type === 'wall' || h.type === 'ground') {
      if (fx) for (let i = 0; i < 4; i++) fx.emit(p.x, p.y, p.z, (Math.random() - 0.5) * 2 - d.x, Math.random() * 2, (Math.random() - 0.5) * 2 - d.z, 0.12, 0.6, 0.5, 0.75, 0.7, 0.62, 0.5, 0.2);
      if (fx) fx.emit(p.x, p.y, p.z, 0, 0, 0, 0.05, 0, 0.12, 2, 1.7, 1.1, 1, 0);
      if (Math.random() < 0.25) G.sfx.ricochet(); return;
    }
    if (h.type === 'car') {
      const v = h.v; v.hp -= dmg * 0.4; if (v.ai && v.ai.speed !== undefined) v.ai.cruise = 16;
      if (fx) for (let i = 0; i < 5; i++) fx.emit(p.x, p.y, p.z, (Math.random() - 0.5) * 5, Math.random() * 4, (Math.random() - 0.5) * 5, 0.05, 0, 0.18, 2, 1.6, 0.8, 1, -3);
      G.sfx.impact(true); return;
    }
    if (h.type === 'ped') {
      const ped = h.T.p; ped.state = 'down'; ped.timer = 9; ped.vel.set(d.x * 2, 1.5, d.z * 2); ped.c.play('Death', 0.08, true);
      if (G.peds && G.peds.say) G.peds.say(ped, pick([['آه !', 'Aïe !'], ['ya ommi !', 'Maman !'], ['3awnouni !', 'À l’aide !']], Math.random));
      if (G.police) G.police.raise(Math.max(G.police.level, 3), 'Un passant a été blessé');
    }
    if (h.type === 'cop') {
      const c = h.T.cop; c.hp -= dmg; if (c.hp <= 0 && !c.down) { c.down = 4.5; c.c.play('Death', 0.08, true); if (G.police) G.police.raise(Math.min(5, G.police.level + 1), 'Un policier est à terre'); }
    }
    if (fx) for (let i = 0; i < 3; i++) fx.emit(p.x, p.y, p.z, (Math.random() - 0.5) * 1.5, Math.random(), (Math.random() - 0.5) * 1.5, 0.15, 0.5, 0.35, 0.55, 0.5, 0.48, 0.35, 0.1);
  }
  hitMark() { const x = this.ui.xhair; x.classList.remove('hit'); void x.offsetWidth; x.classList.add('hit'); G.sfx.tone && G.sfx.tone(1800, 0.05, 'square', 0.03); }
  panic(at, r) {
    for (const p of G.peds ? G.peds.list : []) {
      if (!p.active || p.state === 'down') continue; const dx = p.c.root.position.x - at.x, dz = p.c.root.position.z - at.z, d = Math.hypot(dx, dz);
      if (d < r) { p.state = 'flee'; p.timer = 6 + Math.random() * 3; p.vel.set(dx / (d || 1) * 4.6, 0, dz / (d || 1) * 4.6); p.c.play('Run', 0.15); if (Math.random() < 0.15 && G.peds.say) G.peds.say(p, pick([['هربو !', 'Fuyez !'], ['ya rabbi !', 'Mon Dieu !'], ['el boulis !', 'Appelez la police !']], Math.random)); }
    }
  }
  handPos(out) {
    const c = this.player.c, mt = c.meta, h = mt && mt.handName ? c.root.getObjectByName(mt.handName) : null;
    if (h) return h.getWorldPosition(out);
    return out.set(this.player.pos.x, this.player.pos.y + 1.35, this.player.pos.z);
  }

  // ---------- santé ----------
  damage(n, from) {
    const pl = this.player; if (this.dead) return;
    if (G.save.armor > 0) { const a = Math.min(G.save.armor, n * 0.75); G.save.armor -= a; n -= a; }
    pl.hp -= n; this.lastHit = 0; G.sfx.hurt(); const h = this.ui.hurt; h.classList.remove('on'); void h.offsetWidth; h.classList.add('on');
    if (from) { const a = Math.atan2(from.x - pl.pos.x, from.z - pl.pos.z) - (G.camYaw || 0); h.style.setProperty('--a', `${(-a * 180) / Math.PI + 180}deg`); }
    if (pl.hp <= 0) this.wasted();
  }
  wasted() {
    const pl = this.player; this.dead = true; pl.hp = 0;
    if (pl.vehicle) pl.exit();
    pl.c.play('Death', 0.1, true); G.lockPlayer = true;
    const ko = this.ui.ko; ko.innerHTML = '<small>سقطت</small><h2>K.O.</h2><p>Seddik est transporté à l’hôpital régional de Gabès</p>'; ko.hidden = false; ko.classList.add('on');
    document.body.classList.add('ko-on');
    G.events.emit('wasted');
    setTimeout(() => {
      const fee = Math.min(200, Math.round(G.save.money * 0.1)); if (fee) addMoney(-fee);
      if (G.police) G.police.clear(); this.clearCops();
      pl.pos.set(163.5, 0, -74); pl.heading = -Math.PI / 2; pl.hp = 100; G.save.armor = 0; this.dead = false; G.lockPlayer = false;
      pl.c.play('Idle', 0.2); ko.hidden = true; ko.classList.remove('on'); document.body.classList.remove('ko-on'); G.camSnap = true;
      G.hud.toast('Hôpital régional', fee ? `Frais de soins : ${fee} DT` : 'Soins offerts');
    }, 4200);
  }

  // ---------- police à pied ----------
  clearCops() { for (const c of this.cops) this.scene.remove(c.c.root); this.cops = []; for (const v of G.police ? G.police.cars : []) v.copsOut = false; }
  updCops(dt) {
    const P = G.police, pl = this.player, foot = !pl.vehicle, me = pl.vehicle ? pl.vehicle.pos : pl.pos;
    if (!P || P.level === 0) { if (this.cops.length) this.clearCops(); return; }
    if (P.level >= 2 && this.cops.length < 2 + P.level) for (const v of P.cars) {
      if (v.copsOut || v.speed > 2 || Math.hypot(v.pos.x - me.x, v.pos.z - me.z) > 40) continue;
      v.copsOut = true;
      for (const sd of [-1, 1]) {
        const c = new Character(COP), x = v.pos.x + Math.cos(v.h) * sd * 1.6, z = v.pos.z - Math.sin(v.h) * sd * 1.6;
        c.root.position.set(x, 0.15, z); this.scene.add(c.root); c.play('Idle'); const gun = gunMesh('pistolet'); gun.visible = true; this.scene.add(gun);
        this.cops.push({ c, gun, hp: 70, t: 0.8 + Math.random(), down: 0 });
      }
    }
    for (let i = this.cops.length - 1; i >= 0; i--) {
      const o = this.cops[i], r = o.c.root;
      if (o.down) { o.down -= dt; o.c.update(dt); o.gun.visible = false; if (o.down <= 0) { this.scene.remove(r); this.scene.remove(o.gun); this.cops.splice(i, 1); } continue; }
      const dx = me.x - r.position.x, dz = me.z - r.position.z, dist = Math.hypot(dx, dz);
      r.rotation.y = Math.atan2(dx, dz);
      // ils avancent à couvert vers toi, puis tirent
      if (dist > 14) { r.position.x += dx / dist * 3 * dt; r.position.z += dz / dist * 3 * dt; this.W.colliders.resolve(r.position, 0.3); o.c.play('Run'); }
      else o.c.play('Idle');
      o.c.update(dt); if (dist <= 14) o.c.aimArms(r.rotation.y, 0, 1);
      const hand = o.c.meta && o.c.meta.handName ? r.getObjectByName(o.c.meta.handName) : null;
      if (hand) { hand.getWorldPosition(o.gun.position); o.gun.rotation.set(-Math.atan2(1.2 - 1.3, dist), r.rotation.y, 0, 'YXZ'); }
      o.t -= dt;
      if (o.t <= 0 && dist < 48 && !this.dead && this.W.colliders.rayFrac(r.position.x, r.position.z, me.x, me.z, 1.4, 1.2) >= 1) {
        o.t = 0.9 + Math.random() * 0.9;
        const from = o.gun.position.clone(); this.muzzle(from); G.sfx.gun('pistolet', Math.hypot(me.x - from.x, me.z - from.z));
        const chance = clamp(0.5 - dist / 100 - (foot && pl.moveSpeed > 4 ? 0.2 : 0) - (pl.vehicle ? 0.1 : 0), 0.06, 0.55);
        const tgt = V1.set(me.x + (Math.random() - 0.5) * (Math.random() < chance ? 0.2 : 3), 1.2 + (Math.random() - 0.5) * 0.8, me.z + (Math.random() - 0.5) * (Math.random() < chance ? 0.2 : 3));
        this.tracer(from, tgt);
        if (Math.random() < chance) { if (pl.vehicle) { pl.vehicle.hp -= 5; G.sfx.impact(true); if (G.fx) for (let k = 0; k < 4; k++) G.fx.emit(tgt.x, 1, tgt.z, (Math.random() - 0.5) * 4, 2, (Math.random() - 0.5) * 4, 0.05, 0, 0.18, 2, 1.6, 0.8, 1, -3); } else this.damage(7 + Math.random() * 5, r.position); }
        else if (Math.random() < 0.4) G.sfx.ricochet();
      }
    }
  }

  // ---------- voitures en feu et explosions ----------
  updCars(dt) {
    for (const v of G.vehicles) {
      if (v.dead || v.hp > 0 || !v.root.visible) continue;
      v.burn = (v.burn || 0) + dt;
      if (G.fx && Math.random() < 0.6) { const q = v.pos; G.fx.emit(q.x + Math.sin(v.h) * v.def.len * 0.35, 1.1, q.z + Math.cos(v.h) * v.def.len * 0.35, (Math.random() - 0.5), 2 + Math.random() * 2, (Math.random() - 0.5), 0.35, 0.9, 0.7, 2, 1.1 + Math.random() * 0.4, 0.3, 0.9, 1.5); }
      if (v.burn > 1 && v.burn - dt <= 1 && v === this.player.vehicle) G.hud.toast('🔥 Le moteur prend feu !', 'Sors vite de la voiture !', 'alert');
      if (v.burn > 5.5) this.explode(v);
    }
  }
  explode(v) {
    v.dead = true; v.hp = -100; v.vel.multiplyScalar(0.2); v.vel.y = 0;
    v.mesh.material = this.burnt; if (v.glass) v.glass.visible = false; if (v.model) v.model.traverse((o) => { if (o.isMesh) o.material = this.burnt; });
    if (v.driverMesh) v.driverMesh.visible = false;
    if (v.ai && G.traffic) { const i = G.traffic.list.indexOf(v); if (i >= 0) G.traffic.list.splice(i, 1); v.ai = null; }
    if (this.player.vehicle === v) { this.player.exit(); this.damage(45, v.pos); }
    this.blastAt(v.pos.clone(), 1, v);
  }

  // ---------- boucle ----------
  update(dt, camera) {
    const pl = this.player, A = G.save.arms, w = ARMS[this.cur];
    this.cool -= dt; this.lastHit += dt;
    // santé : petite régénération jusqu'à 60
    if (!this.dead && this.lastHit > 6 && pl.hp < 60) pl.hp = Math.min(60, pl.hp + dt * 4);
    this.ui.vit.querySelector('.hp i').style.width = `${clamp(pl.hp, 0, 100)}%`; this.ui.vit.querySelector('.ar i').style.width = `${clamp(G.save.armor, 0, 100)}%`;
    this.ui.vit.classList.toggle('low', pl.hp < 30);
    // marchand
    if (this.dealer) {
      this.dealer.update(dt);
      if (G.save.done.brik) G.hud.blips.push({ x: this.shop.x, z: this.shop.z, color: '#9aa0a6', r: 3.5 });
      const d2 = (pl.pos.x - this.shop.x) ** 2 + (pl.pos.z - this.shop.z) ** 2;
      if (d2 < 9 && !pl.vehicle && !G.hud.dlg && !G.missionPrompt && G.save.done.brik) {
        G.missionPrompt = true; G.hud.prompt('<kbd>E</kbd> Voir la marchandise d’Am Lassaad');
        if (input.hit('KeyE')) this.openShop(true);
      }
    }
    this.updCars(dt); this.updCops(dt); this.updNades(dt);
    // effets
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) { this.flash.intensity = 0; this.flashS.material.opacity = 0; } }
    if (this.blastT > 0) { this.blastT -= dt; this.blast.intensity = Math.max(0, this.blastT / 0.6) * 40; }
    let n = 0; for (let i = this.tracers.length - 1; i >= 0; i--) { const t = this.tracers[i]; t.t -= dt; if (t.t <= 0 || n >= 16) { this.tracers.splice(i, 1); continue; } this.trPos.set([t.a.x, t.a.y, t.a.z, t.b.x, t.b.y, t.b.z], n * 6); n++; }
    this.tr.geometry.setDrawRange(0, n * 2); this.tr.geometry.attributes.position.needsUpdate = true;
    G.sfx.tension && G.sfx.tension(Math.max(G.police ? G.police.level : 0, this.cops.length ? 3 : 0), dt);
    // armes du joueur
    const onFoot = !pl.vehicle && !G.hud.dlg && !this.dead && !G.paused && G.started;
    if (onFoot) {
      if (input.wheel) this.cycle(input.wheel > 0 ? 1 : -1);
      ORDER.forEach((k, i) => { if (input.hit('Digit' + (i + 1))) this.select(k); });
      if (input.hit('KeyG')) this.cycle(1);
      if (!w.melee && !w.grenade && input.hit('KeyR') && (A.clip[this.cur] || 0) < w.clip) this.reload();
    }
    const firing = onFoot && (w.auto ? input.down('Mouse0') : input.hit('Mouse0'));
    const aiming = onFoot && !w.melee && !w.grenade && (input.down('Mouse2') || (input.touch && (input.down('Mouse0') || this.cool > 0)));
    this.aimK = lerp(this.aimK, aiming ? 1 : 0, Math.min(1, dt * 10)); G.aimK = this.aimK;
    this.ui.xhair.classList.toggle('on', onFoot && !w.melee && (this.aimK > 0.3 || !input.touch));
    pl.aimYaw = aiming && camera ? Math.atan2(camera.getWorldDirection(V1).x, V1.z) : null;
    // bras tendus vers la cible (le personnage tient l'arme à deux mains)
    if (!pl.vehicle && camera && this.aimK > 0.01) { camera.getWorldDirection(V1); pl.c.aimArms(pl.heading, -Math.asin(clamp(V1.y, -1, 1)) * 0.9, this.aimK); }
    if (firing && this.cool <= 0) this.fire(camera);
    // arme dans la main
    for (const k in this.guns) this.guns[k].visible = false;
    const g = this.guns[this.cur];
    if (g && !pl.vehicle && pl.c.root.visible && !this.dead) {
      g.visible = true; this.handPos(g.position);
      const yaw = pl.aimYaw ?? pl.heading, pitch = this.aimK > 0.5 && camera ? -Math.asin(clamp(camera.getWorldDirection(V1).y, -1, 1)) : 1.1;
      E1.set(lerp(1.1, pitch, this.aimK), yaw, 0); g.quaternion.setFromEuler(E1);
    }
  }
}
