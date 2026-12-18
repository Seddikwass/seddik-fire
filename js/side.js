// Rencontres : missions secondaires de Gabès (comme les « Strangers » de GTA), données par des habitants
// marqués d'un « ? » jaune sur la carte. Disponibles après la première mission, en ville seulement.
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { Character, randomLook } from './people.js';
import { Vehicle } from './vehicles.js';
import { PLACES } from './world.js';
import { makeMarker } from './missions.js';
import { input } from './input.js';

const LOOK = {
  salah: { shirt: '#6b4f3a', shirt2: '#efe6d2', pants: '#3a3127', skin: '#b07a52', hair: '#d8d2c8', shoes: '#3d2b1f', hat: 'chechia' },
  amira: { shirt: '#9b5de5', shirt2: '#f4f1ea', pants: '#1f2a44', skin: '#c68d64', hair: '#2a1a12', shoes: '#f0f0f0' },
  sonia: { shirt: '#d63a6a', shirt2: '#f7d8e0', pants: '#f2efe7', skin: '#c68d64', hair: '#f2efe7', shoes: '#3d2b1f', hat: 'veil' },
  voleur: { shirt: '#2d2d30', shirt2: '#2d2d30', pants: '#3a3a3f', skin: '#a8714b', hair: '#141110', shoes: '#111', hat: 'cap' },
};

// un trajet sur le réseau de rues (marche aléatoire sans demi-tour), pour le voleur en fuite
function streetRoute(W, start, n, r) {
  let cur = start, prev = null; const pts = [[cur.x, cur.z]];
  for (let i = 0; i < n; i++) {
    const opts = cur.nbrs.map((k) => W.nodes.get(k)).filter((m) => m && m !== prev);
    const nx = opts[Math.floor(r() * opts.length)]; if (!nx) break;
    prev = cur; cur = nx; pts.push([cur.x, cur.z]);
  }
  return pts;
}
function follow(pts) {
  const segs = []; let total = 0;
  for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], l = Math.hypot(bx - ax, bz - az) || 1; segs.push({ ax, az, dx: (bx - ax) / l, dz: (bz - az) / l, l, s0: total }); total += l; }
  return { total, at(s) { s = Math.max(0, Math.min(total - 1e-3, s)); const g = segs.find((q) => s < q.s0 + q.l) || segs[segs.length - 1]; const t = s - g.s0; return { x: g.ax + g.dx * t, z: g.az + g.dz * t, h: Math.atan2(g.dx, g.dz), toCorner: g.l - t }; } };
}

export class Side {
  constructor(scene, W, M) {
    this.scene = scene; this.W = W; this.M = M; this.list = [];
    if (!M.zarga) return;
    // un coin de trottoir près d'un lieu connu
    const corner = (x, z, dx = 1, dz = 1) => {
      let best = null, bd = 1e18;
      for (const n of W.nodes.values()) { const d = (n.x - x) ** 2 + (n.z - z) ** 2; if (d < bd) { bd = d; best = n; } }
      return { x: best.x + dx * 8.6, z: best.z + dz * 8.6, node: best };
    };
    const defs = [
      { id: 'side-harissa', who: 'Am Salah', look: LOOK.salah, at: corner(PLACES.souk.x + 40, PLACES.souk.z, 1, -1), title: 'Le voleur de harissa', run: () => this.mHarissa() },
      { id: 'side-photos', who: 'Amira', look: LOOK.amira, at: corner(PLACES.place.x, PLACES.place.z, -1, 1), title: 'Gabès en trois photos', run: () => this.mPhotos() },
      { id: 'side-mariage', who: 'Tante Sonia', look: LOOK.sonia, at: corner(PLACES.hammam.x, PLACES.hammam.z, 1, 1), title: 'Le gâteau de mariage', run: () => this.mMariage() },
    ];
    for (const d of defs) {
      const c = new Character(d.look); c.root.position.set(d.at.x, W.heightAt(d.at.x, d.at.z), d.at.z); scene.add(c.root);
      const icon = makeMarker(0xf2c21b); icon.children[0].visible = false; icon.children[1].scale.setScalar(0.45); icon.arrow.position.y = 2.6; icon.arrow.scale.setScalar(0.7);
      icon.position.set(d.at.x, 0, d.at.z); scene.add(icon);
      this.list.push({ ...d, c, icon });
    }
  }
  avail(d) { return G.save.done.brik && !G.save.done[d.id]; }
  update(dt) {
    if (!this.list.length) return;
    const M = this.M, pl = M.player, p = pl.vehicle ? pl.vehicle.pos : pl.pos;
    for (const d of this.list) {
      const on = this.avail(d) && !M.active;
      d.c.update(dt); d.icon.visible = on; d.icon.rotation.y += dt; d.icon.arrow.position.y = 2.6 + Math.sin(G.time * 3 + d.at.x) * 0.15;
      d.c.root.visible = this.avail(d) || M.active === d.m;
      if (!on) continue;
      if (!M.active && !G.hud.dlg && !M.taxi && !(G.jobs && G.jobs.active)) G.hud.blips.push({ x: d.at.x, z: d.at.z, color: '#f2c21b', r: 4 });
      const d2 = (p.x - d.at.x) ** 2 + (p.z - d.at.z) ** 2;
      if (d2 < 9 && !pl.vehicle && !G.hud.dlg && !G.missionPrompt) {
        d.c.root.rotation.y = Math.atan2(p.x - d.at.x, p.z - d.at.z);
        G.missionPrompt = true; G.hud.prompt(`<kbd>E</kbd> Parler à ${d.who} <span style="color:#f2c21b">· Rencontre</span>`);
        if (input.hit('KeyE')) { d.m = { id: d.id, title: d.title, run: async () => { M.cast = { [d.who]: d.c.root }; await d.run(); } }; M.start(d.m); }
      }
    }
  }
  near(d, r = 6) { const p = this.M.player.vehicle ? this.M.player.vehicle.pos : this.M.player.pos; return (p.x - d.x) ** 2 + (p.z - d.z) ** 2 < r * r; }

  // ---------- 1. Le voleur de harissa : poursuite d'une mobylette dans les rues ----------
  async mHarissa() {
    const M = this.M, W = this.W, d = this.list[0];
    await M.say([
      ['Am Salah', 'Ya Seddik ! Wa7ed sra9li 9wawer el harissa mte3i w hrab 3al mobylette !', 'Seddik ! Un voyou m’a volé mes bocaux de harissa et il s’enfuit en mobylette !'],
      ['Am Salah', 'Harissa dyari, mte3 Gabès, ma tetsamma7ch ! Jibhomli !', 'De la harissa maison de Gabès, ça ne se pardonne pas ! Ramène-les-moi !'],
      ['Seddik', 'Ma t5afech ya 3ammi, ma yemchich b3id.', 'T’inquiète, mon oncle, il n’ira pas loin.'],
    ]);
    if (!M.player.vehicle) { const b = new Vehicle(this.scene, 'mobylette', d.at.x + 2.5, d.at.z, 0, { color: '#c8102e' }); M.extra.push(b); }
    const R = follow(streetRoute(W, d.at.node, 14, M.r));
    const thief = new Vehicle(this.scene, 'mobylette', R.at(6).x, R.at(6).z, R.at(6).h, { color: '#2a2d31' }); M.extra.push(thief);
    const rider = M.spawn(LOOK.voleur, thief.pos.x, thief.pos.z); rider.play('Sitting');
    const st = { s: 6, v: 0 }; let caught = 0, stun = 0;
    G.hud.objective('Rattrape le <b>voleur en mobylette</b> (point rouge) et colle-le pour l’arrêter'); G.hud.meter('Voleur rattrapé', 0);
    await M.until((dt) => {
      const pos = M.player.vehicle ? M.player.vehicle.pos : M.player.pos;
      const dist = Math.hypot(pos.x - thief.pos.x, pos.z - thief.pos.z);
      // le voleur accélère si on se rapproche, et ralentit au coin des rues
      const q = R.at(st.s), vmax = dist < 25 ? 19 : 15, want = Math.min(vmax, Math.sqrt(11 * 11 + 2 * 8 * Math.max(0, q.toCorner - 5)));
      if (stun > 0) stun -= dt; st.v += Math.max(-14 * dt, Math.min(8 * dt, (stun > 0 ? 5 : want) - st.v)); st.s += st.v * dt;
      const n = R.at(st.s); let dh = n.h - thief.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      thief.h += dh * Math.min(1, dt * 6); thief.steer = Math.max(-0.5, Math.min(0.5, dh)); thief.yawRate = dh * 3;
      thief.pos.set(n.x, 0, n.z); thief.vel.set(Math.sin(thief.h) * st.v, 0, Math.cos(thief.h) * st.v); thief.ai = thief.ai || { scripted: true }; thief.sync(dt, W);
      thief.body.updateWorldMatrix(true, false); rider.root.position.set(0, 0.2, -0.3).applyMatrix4(thief.body.matrixWorld); thief.body.getWorldQuaternion(rider.root.quaternion);
      G.hud.blips = [{ x: thief.pos.x, z: thief.pos.z, color: '#d6402c', r: 5 }]; G.hud.setTarget({ x: thief.pos.x, z: thief.pos.z });
      if (dist < 6 && M.player.vehicle) { caught += dt; if (stun <= 0 && caught > 0.3) stun = 0.6; } else caught = Math.max(0, caught - dt * 0.3);
      G.hud.meter('Voleur rattrapé', Math.min(1, caught / 2.2));
      if (st.s >= R.total - 2) M.fail('Le voleur s’est échappé dans la médina.');
      if (dist > 170) M.fail('Tu as perdu le voleur de vue.');
      return caught >= 2.2;
    });
    G.hud.meter(null); G.hud.setTarget(null); thief.vel.set(0, 0, 0); thief.ai = null; thief.locked = true;
    rider.play('Death', 0.1, true); G.sfx.crash(4);
    G.hud.toast('Voleur arrêté !', 'Il lâche les bocaux et file à pied. Rapporte la harissa à Am Salah.');
    await M.goTo(d.at.x, d.at.z, 'Rapporte les bocaux de harissa à <b>Am Salah</b>', 5);
    await M.say([
      ['Am Salah', 'Ya wlidi, rabbi yahfdhek ! Hak, 5outh 9ar3a harissa w chwaya flous.', 'Que Dieu te protège, mon fils ! Tiens, un bocal de harissa et un petit quelque chose.'],
      ['Seddik', 'Ya 3ammi, el harissa yekfi… ama na9bel !', 'Mon oncle, la harissa suffisait… mais j’accepte !'],
    ]);
    addMoney(120); G.sfx.coin();
    G.social && G.social.post('zohra', 'Am Salah raconte à tout le souk que Seddik a rattrapé le voleur de harissa en pleine rue 😂🌶️', 860, '#SoukJara #Harissa', 200, true);
  }

  // ---------- 2. Gabès en trois photos : les plus beaux lieux pour Tounsigram ----------
  async mPhotos() {
    const M = this.M;
    await M.say([
      ['Amira', 'Aslema ! Ena Amira, na3mel blog 3la el safar fi Tounes.', 'Salut ! Moi c’est Amira, je tiens un blog de voyage sur la Tunisie.'],
      ['Amira', 'N7eb 3 tsawer mte3 Gabès lel Tounsigram : el jemaa, el port, w ma7atta el louage.', 'Il me faut 3 photos de Gabès pour Tounsigram : la mosquée, le port et la station louage.'],
      ['Amira', 'Pose-toi à chaque endroit et prends la photo (touche E). Je te paie bien !', 'Pose-toi à chaque endroit et prends la photo (touche E). Je te paie bien !'],
    ]);
    const spots = [PLACES.boulbaba || PLACES.sidi, PLACES.port, PLACES.station];
    let i = 0;
    for (const sp of spots) {
      i++;
      await M.goTo(sp.x, sp.z, `Photo ${i}/3 : va à <b>${sp.name}</b>`, 12);
      G.hud.objective(`Photo ${i}/3 : <b>${sp.name}</b> — appuie sur <kbd>E</kbd> pour photographier`);
      G.missionPrompt = true; G.hud.prompt(`<kbd>E</kbd> Prendre la photo`);
      await M.until(() => { G.missionPrompt = true; G.hud.prompt('<kbd>E</kbd> 📸 Prendre la photo'); return input.hit('KeyE'); });
      G.hud.prompt(null); flash(); G.sfx.ok && G.sfx.ok();
      G.hud.toast(`📸 Photo ${i}/3`, sp.name);
    }
    await M.goTo(this.list[1].at.x, this.list[1].at.z, 'Montre les photos à <b>Amira</b>, place de l’Horloge', 5);
    await M.say([
      ['Amira', 'Wow ! Ya3tik essa7a, tsawer behyin barcha !', 'Waouh ! Merci, elles sont magnifiques !'],
      ['Amira', 'Je publie tout de suite. Tu vas voir, Gabès va faire le buzz.', 'Je publie tout de suite. Tu vas voir, Gabès va faire le buzz.'],
    ]);
    addMoney(90); G.sfx.coin();
    G.social && G.social.post('amira', 'Gabès, la ville où la mer, l’oasis et le désert se rencontrent 😍 Photos : @seddik.gladiator 📸', 6420, '#Gabès #VisitTunisia #Tounes', 900, true);
  }

  // ---------- 3. Le gâteau de mariage : livraison fragile et chronométrée ----------
  async mMariage() {
    const M = this.M, d = this.list[2];
    await M.say([
      ['Tante Sonia', 'Ya Seddik ! El 3ers mte3 bent o5ti el lila, w el gâteau mazel houni !', 'Seddik ! Le mariage de ma nièce c’est ce soir, et le gâteau est encore ici !'],
      ['Tante Sonia', '5outh el camionnette, w ma tkassarch el gâteau, 7 tab9at !', 'Prends la camionnette, et ne casse pas le gâteau : sept étages !'],
    ]);
    const van = new Vehicle(this.scene, 'camionnette', d.at.x + 3, d.at.z - 6, 0, { color: '#f4f4f2' }); M.extra.push(van);
    { // la benne : on remplace les cagettes par un gâteau à 7 étages
      const cakeG = new THREE.Group(), cm = new THREE.MeshStandardMaterial({ color: 0xfbf4ea, roughness: 0.6 }), pm = new THREE.MeshStandardMaterial({ color: 0xf2a6c0, roughness: 0.5 });
      for (let k = 0; k < 7; k++) { const r = 0.55 - k * 0.065; const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.16, 20), cm); t.position.y = 1.12 + k * 0.17; const b = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 6, 20), pm); b.rotation.x = Math.PI / 2; b.position.y = t.position.y + 0.08; cakeG.add(t, b); }
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), pm); top.position.y = 2.3; cakeG.add(top);
      cakeG.position.z = -van.def.len * 0.31; cakeG.traverse((o) => { o.castShadow = true; }); van.body.add(cakeG);
      van.cake = cakeG;
    }
    await M.until(() => M.player.vehicle === van || (G.hud.objective('Monte dans la <b>camionnette</b> avec le gâteau'), false));
    let cake = 1; M.timeLeft = 110; G.hud.meter('Gâteau intact', cake);
    const onCrash = (e) => { if (e.v === van && e.impact > 4) { cake -= 0.18 + (e.impact - 4) * 0.02; G.hud.meter('Gâteau intact', Math.max(0, cake)); G.hud.toast('Le gâteau penche !', 'Doucement dans les virages…', 'alert'); if (cake <= 0) M.fail('Le gâteau s’est écroulé.'); } };
    const corner = (v) => { const a = Math.abs(v.yawRate || 0) * v.speed; if (a > 11) { cake -= 0.0025 * (a - 11); G.hud.meter('Gâteau intact', Math.max(0, cake)); if (cake <= 0) M.fail('Le gâteau s’est écroulé.'); } return false; };
    G.events.on('crash', onCrash);
    const sway = M.until(() => corner(van)); sway.catch(() => {});
    const hall = PLACES.park;
    try { await M.goTo(hall.x, hall.z, `Livre le gâteau à la <b>salle des fêtes</b>, près du ${hall.name}`, 9); }
    finally { G.events.off('crash', onCrash); }
    M.waits = M.waits.filter((w) => w.p !== sway); M.timeLeft = null; G.hud.timer(null); G.hud.meter(null);
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const c = M.spawn(randomLook(M.r), hall.x + Math.sin(a) * 7, hall.z + Math.cos(a) * 7, a + Math.PI); c.play('Clapping'); }
    G.hud.toast('🎉 Youyous !', 'Les invités accueillent le gâteau avec des zgharit');
    await M.say([
      ['Tante Sonia', 'Lililililii ! Ya Seddik, enti rajel ! El gâteau kima 5raj mel 7anout !', 'Youyouuu ! Seddik, tu es un homme ! Le gâteau est comme sorti de la pâtisserie !'],
      ['Seddik', 'Mabrouk lel 3arsa ! W 5alli chwaya lel garage mte3 Lamine.', 'Félicitations à la mariée ! Et garde une part pour Lamine.'],
    ]);
    const pay = 120 + Math.round(cake * 60); addMoney(pay); G.sfx.coin();
    G.social && G.social.post('seddik', 'Livraison spéciale : un gâteau de mariage de 7 étages, zéro miette perdue 🎂💍 Mabrouk !', 2210, '#Mariage #Gabès', 400, true);
  }
}
function flash() {
  let f = document.getElementById('camflash'); if (!f) { f = document.createElement('div'); f.id = 'camflash'; document.body.appendChild(f); }
  f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
}
