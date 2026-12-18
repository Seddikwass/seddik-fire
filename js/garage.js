// The garage: repair, repaint and buy cars with the money earned in missions.
// Cars Seddik owns wait in the garage of every city, and the phone can have one brought to him.
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { Vehicle, VEHICLES, PAINTS } from './vehicles.js';
import { input } from './input.js';

const $ = (id) => document.getElementById(id);
export const SHOP = [
  { type: 'mobylette', price: 120, pitch: 'Légère et partout à l’aise dans la médina.' },
  { type: 'citadine', price: 350, pitch: 'La petite voiture du quotidien, simple et fiable.' },
  { type: 'camionnette', price: 550, pitch: 'Pour livrer les oranges de Nabeul et tout le reste.' },
  { type: 'sahara', price: 950, pitch: 'Un 4x4 haut, solide, fait pour les routes du sud.' },
  { type: 'gazelle', price: 1800, pitch: 'La sportive la plus rapide de Gabès : V8, cabriolet, finition carbone.' },
];
const SPOT = { x: 139, z: -72, r: 4.2 };
const SLOTS = [[150, -94], [150, -86], [150, -78], [150, -68]];
const DELIVERY = 10, PAINT = 25;

export class Garage {
  constructor(scene, W) {
    this.scene = scene; this.W = W; this.open = false; this.cars = [];
    if (!Array.isArray(G.save.garage)) G.save.garage = [];
    this.name = G.ville && G.ville.id === 'zarga' ? 'Garage Lamine' : 'Garage partenaire de Lamine';
    // blue service ring on the floor of the workshop
    const ring = new THREE.Mesh(new THREE.RingGeometry(SPOT.r - 0.5, SPOT.r, 48), new THREE.MeshBasicMaterial({ color: 0x3aa0ff, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(SPOT.x, W.heightAt(SPOT.x, SPOT.z) + 0.2, SPOT.z); scene.add(ring); this.ring = ring;
    const icon = new THREE.Mesh(new THREE.OctahedronGeometry(0.45), new THREE.MeshStandardMaterial({ color: 0x3aa0ff, emissive: 0x2a80ff, emissiveIntensity: 0.8 }));
    icon.position.set(SPOT.x, 3.4, SPOT.z); scene.add(icon); this.icon = icon;
    G.save.garage.forEach((c, i) => this.park(i));
    this.el = $('garage');
    if (this.el) this.el.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b && !b.disabled) { e.stopPropagation(); this.act(b.dataset.g, b.dataset.v); } });
  }
  // put an owned car in its slot in this city's garage
  park(i) {
    const c = G.save.garage[i]; if (!c || !VEHICLES[c.type]) return null;
    const [x, z] = SLOTS[i % SLOTS.length];
    const v = new Vehicle(this.scene, c.type, x, z, -Math.PI / 2, { color: c.color, owned: i });
    this.cars[i] = v; return v;
  }
  near() {
    const pl = G.player, p = pl.vehicle ? pl.vehicle.pos : pl.pos;
    return (p.x - SPOT.x) ** 2 + (p.z - SPOT.z) ** 2 < SPOT.r * SPOT.r && (!pl.vehicle || pl.vehicle.speed < 2.5);
  }
  update(dt) {
    this.icon.rotation.y += dt * 1.5; this.icon.position.y = 3.4 + Math.sin(G.time * 2.4) * 0.2;
    if (this.open || G.hud.dlg || G.missionPrompt || (G.missions && G.missions.active)) return;
    if (this.near()) {
      G.hud.prompt(`${input.touch ? '<b>E</b>' : '<kbd>E</kbd>'} ${this.name} : réparer, repeindre, acheter`);
      if (input.hit('KeyE')) this.show(true);
    }
  }
  show(on) {
    if (!this.el) return;
    this.open = on; this.el.hidden = !on; G.paused = on;
    document.body.classList.toggle('phone-on', on);
    if (on) { this.tab = 'atelier'; this.render(); if (document.exitPointerLock) document.exitPointerLock(); G.hud.prompt(null); }
  }
  render() {
    const v = G.player.vehicle, m = G.save.money, owned = new Set(G.save.garage.map((c) => c.type));
    const tabs = `<nav class="gtabs"><button data-g="tab" data-v="atelier" class="${this.tab === 'atelier' ? 'on' : ''}">Atelier</button><button data-g="tab" data-v="vente" class="${this.tab === 'vente' ? 'on' : ''}">Voitures à vendre</button></nav>`;
    let body = '';
    if (this.tab === 'atelier') {
      if (!v) body = '<p class="gnote">Entre dans le cercle bleu avec une voiture pour la réparer ou la repeindre.</p>';
      else {
        const hp = Math.round(v.hp), cost = this.repairCost(v);
        body = `<div class="gcar"><b>${v.def.name}</b><span>État : ${hp} %</span><i class="hp"><u style="width:${hp}%"></u></i></div>
          <button class="gbig" data-g="repair" ${cost && m >= cost ? '' : 'disabled'}>${cost ? `Réparer · ${cost} DT` : 'Rien à réparer'}</button>
          ${v.paintable ? `<h4>Peinture · ${PAINT} DT</h4><div class="paints">${PAINTS.map(([n, hex]) => `<button data-g="paint" data-v="${hex}" title="${n}" ${m >= PAINT && hex !== v.color ? '' : 'disabled'}><i style="background:${hex}"></i>${n}</button>`).join('')}</div>`
          : '<p class="gnote">Cette voiture garde sa peinture d’origine.</p>'}`;
      }
    } else {
      body = `<ul class="shop">${SHOP.map((it) => {
        const d = VEHICLES[it.type], has = owned.has(it.type);
        return `<li><div><b>${d.name}</b><span>${it.pitch}</span><small>Vitesse ${Math.round(d.maxSpeed * 3.6)} km/h</small></div>
          <button data-g="buy" data-v="${it.type}" ${has || m < it.price || G.save.garage.length >= SLOTS.length ? 'disabled' : ''}>${has ? 'Déjà à toi' : `${it.price} DT`}</button></li>`;
      }).join('')}</ul><p class="gnote">Tes voitures t’attendent dans le garage de chaque ville. Depuis le téléphone (Tab), l’app Garage peut t’en amener une (${DELIVERY} DT).</p>`;
    }
    this.el.innerHTML = `<div class="gpanel"><header><h3>${this.name}</h3><span>Porte-monnaie : <b>${m} DT</b></span></header>${tabs}${body}<button class="gclose" data-g="close">Fermer (Échap)</button></div>`;
  }
  repairCost(v) { return v.hp >= 99.5 ? 0 : Math.max(10, Math.ceil((100 - v.hp) * 0.8)); }
  act(what, val) {
    const v = G.player.vehicle;
    if (what === 'close') return this.show(false);
    if (what === 'tab') { this.tab = val; return this.render(); }
    if (what === 'repair' && v) {
      const c = this.repairCost(v); if (!c || G.save.money < c) return;
      addMoney(-c); v.hp = 100; G.sfx.ok(); G.hud.toast('Voiture réparée', `${v.def.name} comme neuve · −${c} DT`);
    } else if (what === 'paint' && v && v.paintable) {
      if (G.save.money < PAINT) return;
      v.repaint(val); addMoney(-PAINT); G.sfx.coin();
      if (v.owned != null && G.save.garage[v.owned]) { G.save.garage[v.owned].color = val; writeSave(); }
      G.hud.toast('Nouvelle peinture', (PAINTS.find((p) => p[1] === val) || ['', ''])[0]);
    } else if (what === 'buy') {
      const it = SHOP.find((s) => s.type === val); if (!it || G.save.money < it.price || G.save.garage.length >= SLOTS.length) return;
      if (G.save.garage.some((c) => c.type === val)) return;
      addMoney(-it.price);
      G.save.garage.push({ type: val, color: null }); const i = G.save.garage.length - 1;
      const car = this.park(i); G.save.garage[i].color = car ? car.color : null; writeSave();
      G.sfx.ok(); G.hud.banner(`${VEHICLES[val].name} est à toi`, 'Elle t’attend au fond du garage.', '#1f6fb5');
    }
    this.render();
  }
  // phone: bring an owned car to the nearest street
  deliver(i) {
    const c = G.save.garage[i]; if (!c) return 'none';
    if (G.save.money < DELIVERY) return 'money';
    const pl = G.player; if (pl.vehicle && pl.vehicle.owned === i) return 'driving';
    const spot = this.roadNear(pl.pos); if (!spot) return 'nowhere';
    let v = this.cars[i];
    if (!v || !G.vehicles.includes(v)) v = this.park(i);
    if (!v) return 'none';
    v.pos.set(spot.x, 0, spot.z); v.h = spot.h; v.vel.set(0, 0, 0); v.hp = Math.max(v.hp, 100); v.root.position.copy(v.pos); v.root.rotation.y = v.h; v.root.visible = true;
    addMoney(-DELIVERY); G.hud.toast(`${v.def.name} arrive`, 'Elle est garée dans la rue la plus proche.');
    this.called = v;
    return 'ok';
  }
  // map dots: the garage itself, and the car just delivered until Seddik gets in
  blips() {
    const out = [{ x: SPOT.x, z: SPOT.z, color: '#3aa0ff', r: 4 }];
    const v = this.called; if (v && G.vehicles.includes(v) && G.player.vehicle !== v) out.push({ x: v.pos.x, z: v.pos.z, color: '#7fd0ff', r: 4.5 }); else this.called = null;
    return out;
  }
  roadNear(p) {
    const W = this.W; let best = null, bd = Infinity;
    for (const [a, b] of W.edges) {
      const dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz; if (!L2) continue;
      const t = Math.max(0.1, Math.min(0.9, ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2));
      const L = Math.sqrt(L2), ux = dx / L, uz = dz / L;
      for (const s of [1, -1]) {
        const x = a.x + dx * t - uz * 3 * s, z = a.z + dz * t + ux * 3 * s;
        const d = (x - p.x) ** 2 + (z - p.z) ** 2;
        if (d < bd && d > 25 && !W.colliders.blocked(x, z, 1.2) && !G.vehicles.some((o) => (o.pos.x - x) ** 2 + (o.pos.z - z) ** 2 < 36)) { bd = d; best = { x, z, h: Math.atan2(ux * s, uz * s) }; }
      }
    }
    return best;
  }
}
