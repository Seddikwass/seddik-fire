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
  brahim: { shirt: '#4d7a3a', shirt2: '#e9e0c8', pants: '#5b4a36', skin: '#9a6440', hair: '#d8d2c8', shoes: '#3d2b1f', hat: 'chechia' },
  mbarka: { shirt: '#b3121c', shirt2: '#f2c21b', pants: '#2a2a6b', skin: '#a8714b', hair: '#f2efe7', shoes: '#3d2b1f', hat: 'veil' },
  karim: { shirt: '#2b2f3a', shirt2: '#f4f1ea', pants: '#1f2a44', skin: '#b57d55', hair: '#141110', shoes: '#f0f0f0', hat: 'cap' },
  touriste: { shirt: '#f4d35e', shirt2: '#f4f1ea', pants: '#c9a66c', skin: '#f0c9a8', hair: '#d9b36c', shoes: '#ffffff', hat: 'cap' },
  suv: { shirt: '#111', shirt2: '#111', pants: '#111', skin: '#a8714b', hair: '#111', shoes: '#111', heroKey: 'survivor' },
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
    // un coin de trottoir près d'un lieu connu
    const corner = (x, z, dx = 1, dz = 1) => {
      let best = null, bd = 1e18;
      for (const n of W.nodes.values()) { const d = (n.x - x) ** 2 + (n.z - z) ** 2; if (d < bd) { bd = d; best = n; } }
      return { x: best.x + dx * 8.6, z: best.z + dz * 8.6, node: best };
    };
    const id = M.V.id;
    const defs = id === 'chenini' ? [
      { id: 'side-seguia', who: 'Am Brahim', look: LOOK.brahim, at: corner(PLACES.souk.x + 40, PLACES.souk.z, 1, -1), title: 'Les séguias bouchées', run: () => this.mSeguia() },
    ] : id === 'matmata' ? [
      { id: 'side-chameau', who: 'Khalti Mbarka', look: LOOK.mbarka, at: corner(PLACES.place.x, PLACES.place.z, -1, 1), title: 'Le chameau fugueur', run: () => this.mChameau() },
    ] : id === 'chott' ? [
      { id: 'side-touriste', who: 'Le gardien du relais', look: LOOK.salah, at: corner(PLACES.station.x, PLACES.station.z, -1, 1), title: 'Le touriste perdu', run: () => this.mTouriste() },
    ] : !M.zarga ? [] : [
      { id: 'side-scoop', who: 'Karim', look: LOOK.karim, only: 'yasmine', at: corner(PLACES.cafe.x + 80, PLACES.cafe.z - 40, 1, 1), title: 'Yasmine · Le scoop du port', run: () => this.mScoop() },
      { id: 'yas-archives', who: 'Karim', look: LOOK.karim, only: 'yasmine', need: 'side-scoop', at: corner(PLACES.cafe.x + 80, PLACES.cafe.z - 40, 1, 1), title: 'Yasmine · Les archives de la mairie', run: () => this.mArchives() },
      { id: 'duo-final', who: 'Karim', look: LOOK.karim, only: 'yasmine', need: 'yas-interview', at: corner(PLACES.cafe.x + 80, PLACES.cafe.z - 40, 1, 1), title: 'Seddik & Yasmine · Opération Jasmin', run: () => this.mFinal() },
      { id: 'yas-interview', who: 'Karim', look: LOOK.karim, only: 'yasmine', need: 'yas-archives', at: corner(PLACES.cafe.x + 80, PLACES.cafe.z - 40, 1, 1), title: 'Yasmine · Le témoin', run: () => this.mTemoin() },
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
  avail(d) { return G.save.done.brik && !G.save.done[d.id] && (!d.need || G.save.done[d.need]) && (d.only || 'seddik') === ((G.duo && G.duo.cur) || 'seddik'); }
  def(id) { return this.list.find((d) => d.id === id); }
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
    const M = this.M, W = this.W, d = this.def('side-harissa');
    await M.say([
      ['Am Salah', 'Ya Seddik ! Wa7ed sra9li 9wawer el harissa mte3i w hrab 3al mobylette !', 'Seddik ! Un voyou m’a volé mes bocaux de harissa et il s’enfuit en mobylette !'],
      ['Am Salah', 'Harissa dyari, mte3 Gabès, ma tetsamma7ch ! Jibhomli !', 'De la harissa maison de Gabès, ça ne se pardonne pas ! Ramène-les-moi !'],
      ['Seddik', 'Ma t5afech ya 3ammi, ma yemchich b3id.', 'T’inquiète, mon oncle, il n’ira pas loin.'],
    ]);
    if (!M.player.vehicle) { const b = new Vehicle(this.scene, 'mobylette', d.at.x + 2.5, d.at.z, 0, { color: '#c8102e' }); M.extra.push(b); }
    const R = follow(streetRoute(W, d.at.node, 14, M.r));
    const thief = new Vehicle(this.scene, 'mobylette', R.at(6).x, R.at(6).z, R.at(6).h, { color: '#2a2d31' }); M.extra.push(thief);
    const rider = M.spawn(LOOK.voleur, thief.pos.x, thief.pos.z); const ride = !!rider.actions.Ride && rider.meta && rider.meta.hipsY != null; rider.play(ride ? 'Ride' : 'Sitting');
    const ry = ride ? 1.04 - (rider.meta.hipsY - rider.meta.minY) * rider.meta.scale : 0.42;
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
      thief.body.updateWorldMatrix(true, false); rider.root.position.set(0, ry, -0.32).applyMatrix4(thief.body.matrixWorld); thief.body.getWorldQuaternion(rider.root.quaternion);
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
    const am = this.def('side-photos'); await M.goTo(am.at.x, am.at.z, 'Montre les photos à <b>Amira</b>, place de l’Horloge', 5);
    await M.say([
      ['Amira', 'Wow ! Ya3tik essa7a, tsawer behyin barcha !', 'Waouh ! Merci, elles sont magnifiques !'],
      ['Amira', 'Je publie tout de suite. Tu vas voir, Gabès va faire le buzz.', 'Je publie tout de suite. Tu vas voir, Gabès va faire le buzz.'],
    ]);
    addMoney(90); G.sfx.coin();
    G.social && G.social.post('amira', 'Gabès, la ville où la mer, l’oasis et le désert se rencontrent 😍 Photos : @seddik.gladiator 📸', 6420, '#Gabès #VisitTunisia #Tounes', 900, true);
  }

  // ---------- 3. Le gâteau de mariage : livraison fragile et chronométrée ----------
  async mMariage() {
    const M = this.M, d = this.def('side-mariage');
    await M.say([
      ['Tante Sonia', 'Ya Seddik ! El 3ers mte3 bent o5ti el lila, w el gâteau mazel houni !', 'Seddik ! Le mariage de ma nièce c’est ce soir, et le gâteau est encore ici !'],
      ['Tante Sonia', '5outh el camionnette, w ma tkassarch el gâteau, 7 tab9at !', 'Prends la camionnette, et ne casse pas le gâteau : sept étages !'],
    ]);
    const van = new Vehicle(this.scene, 'camionnette', d.at.x + 3, d.at.z - 6, 0, { color: '#f4f4f2', empty: true }); M.extra.push(van);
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
  // ---------- Chenini : les séguias bouchées (dégager 4 canaux avant le tour d'eau) ----------
  async mSeguia() {
    const M = this.M, d = this.def('side-seguia');
    await M.say([
      ['Am Brahim', 'Ya Seddik, el rih tayyah el jrid fil swe9i. El mé ma t3addech !', 'Seddik, le vent a fait tomber les palmes dans les séguias. L’eau ne passe plus !'],
      ['Am Brahim', 'Ba3d chwaya dawr el mé mte3 jnenti. Na77i el jrid mel 4 blayes !', 'Bientôt c’est le tour d’eau de mon jardin. Dégage les palmes aux 4 endroits !'],
    ]);
    const mat = new THREE.MeshStandardMaterial({ color: 0x8a7a3a, roughness: 0.9, side: THREE.DoubleSide });
    const spots = [];
    for (let i = 0; i < 4; i++) {
      let q; for (let k = 0; k < 40; k++) { q = this.W.randomRoadPoint(M.r); if (spots.every((c) => Math.hypot(c.x - q.x, c.z - q.z) > 60) && Math.hypot(q.x - d.at.x, q.z - d.at.z) < 260) break; }
      const g = new THREE.Group(); for (let k = 0; k < 6; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.2), mat); f.rotation.set(-Math.PI / 2 + 0.2, k * 0.6, 0); f.position.y = 0.15 + k * 0.05; g.add(f); }
      g.position.set(q.x + 7.8, 0, q.z); this.scene.add(g); M.extra.push(g); spots.push({ x: q.x + 7.8, z: q.z, g, ok: false });
    }
    M.timeLeft = 170;
    for (let n = 0; n < 4; n++) {
      G.hud.blips = spots.filter((s) => !s.ok).map((s) => ({ x: s.x, z: s.z, color: '#4d8a3a', r: 4 }));
      G.hud.objective(`Dégage les palmes des séguias (${n}/4) — à pied, <kbd>E</kbd>`);
      let hit = null;
      await M.until(() => {
        const p = M.player.pos; hit = spots.find((s) => !s.ok && Math.hypot(p.x - s.x, p.z - s.z) < 3.2);
        G.hud.blips = spots.filter((s) => !s.ok).map((s) => ({ x: s.x, z: s.z, color: '#4d8a3a', r: 4 }));
        if (hit && !M.player.vehicle) { G.missionPrompt = true; G.hud.prompt('<kbd>E</kbd> Dégager les palmes'); return input.hit('KeyE'); }
        return false;
      });
      hit.ok = true; hit.g.visible = false; G.sfx.ok && G.sfx.ok(); G.hud.prompt(null);
      G.hud.toast(`Séguia dégagée ${n + 1}/4`, 'L’eau recommence à couler 💧');
    }
    M.timeLeft = null; G.hud.timer(null);
    await M.goTo(d.at.x, d.at.z, 'Retourne voir <b>Am Brahim</b>', 5);
    await M.say([['Am Brahim', 'El mé ja ! Rabbi ybarek fik, el jnena t7ayyet.', 'L’eau arrive ! Que Dieu te bénisse, le jardin revit.']]);
    addMoney(80); G.sfx.coin();
    G.social && G.social.post('oasis', 'Merci à Seddik qui a dégagé les séguias après la tempête 🌴💧 L’oasis respire !', 1430, '#Chenini #Oasis', 250, true);
  }

  // ---------- Matmata : le chameau fugueur (le retrouver et le ramener à pied) ----------
  async mChameau() {
    const M = this.M, d = this.def('side-chameau');
    await M.say([
      ['Khalti Mbarka', 'Ya wlidi, Mabrouk, jmali, hrab mel 7ouch !', 'Mon fils, Mabrouk, mon chameau, s’est enfui de la cour !'],
      ['Khalti Mbarka', 'Mabrouk y7eb el tmar. Lgah w jibou bechwaya, ma tkhaw9ouch.', 'Il adore les dattes. Trouve-le et ramène-le doucement, sans l’effrayer.'],
    ]);
    const camel = makeCamel(); let q; for (let k = 0; k < 40; k++) { q = this.W.randomRoadPoint(M.r); if (Math.hypot(q.x - d.at.x, q.z - d.at.z) > 160) break; }
    camel.position.set(q.x, 0, q.z); this.scene.add(camel); M.extra.push(camel);
    let mode = 'wander', t = 0, hd = 0;
    G.hud.objective('Retrouve <b>Mabrouk le chameau</b> (zone marron sur la carte)');
    await M.until((dt) => {
      t += dt; const p = M.player.pos, dist = Math.hypot(p.x - camel.position.x, p.z - camel.position.z);
      if (mode === 'wander') {
        if (Math.sin(t * 0.7) > 0.3) { hd += (Math.sin(t * 1.3) * 0.6) * dt; camel.position.x += Math.sin(hd) * 1.1 * dt; camel.position.z += Math.cos(hd) * 1.1 * dt; camel.rotation.y = hd; }
        if (M.player.vehicle && dist < 14 && M.player.vehicle.speed > 3) { hd = Math.atan2(camel.position.x - p.x, camel.position.z - p.z); camel.position.x += Math.sin(hd) * 5 * dt; camel.position.z += Math.cos(hd) * 5 * dt; camel.rotation.y = hd; if (!this._sp) { this._sp = 1; G.hud.toast('Mabrouk a peur du moteur !', 'Approche-le à pied.', 'alert'); } }
        G.hud.blips = [{ x: camel.position.x + Math.sin(t * 0.2) * 12, z: camel.position.z + Math.cos(t * 0.2) * 12, color: '#a0703a', r: 9 }];
        if (dist < 3.5 && !M.player.vehicle) { G.missionPrompt = true; G.hud.prompt('<kbd>E</kbd> Donner des dattes à Mabrouk'); if (input.hit('KeyE')) { mode = 'follow'; G.hud.toast('Mabrouk te suit', 'Ramène-le chez Khalti Mbarka, à pied.'); G.hud.prompt(null); return true; } }
      }
      camel.children[0].position.y = 1.55 + Math.abs(Math.sin(t * 3)) * 0.04;
      return false;
    });
    const follow = M.until((dt) => {
      t += dt; const p = M.player.pos, dx = p.x - camel.position.x, dz = p.z - camel.position.z, dist = Math.hypot(dx, dz);
      if (dist > 3) { const sp = Math.min(4.5, dist - 2.5); camel.position.x += dx / dist * sp * dt; camel.position.z += dz / dist * sp * dt; camel.rotation.y = Math.atan2(dx, dz); }
      camel.children[0].position.y = 1.55 + Math.abs(Math.sin(t * 4)) * 0.05;
      if (dist > 40) M.fail('Mabrouk s’est de nouveau perdu.');
      return false;
    }); follow.catch(() => {});
    await M.goTo(d.at.x, d.at.z, 'Ramène Mabrouk chez <b>Khalti Mbarka</b> (à pied)', 6, true);
    M.waits = M.waits.filter((w) => w.p !== follow);
    await M.say([['Khalti Mbarka', 'Mabrouk ! Ya 7abibi ! Ya Seddik, rabbi yfar7ek kima far7tni.', 'Mabrouk ! Mon chéri ! Seddik, que Dieu te rende cette joie.']]);
    addMoney(100); G.sfx.coin();
    G.social && G.social.post('info', 'Matmata : Mabrouk, le chameau le plus célèbre du village, est rentré à la maison 🐪❤️', 2980, '#Matmata', 300, true);
  }

  // ---------- Chott : le touriste perdu (le chercher dans la zone, le ramener au relais) ----------
  async mTouriste() {
    const M = this.M, d = this.def('side-touriste');
    await M.say([
      ['Le gardien du relais', 'Touriste 5raj ychouf el mirage wa7dou, w ma rja3ch !', 'Un touriste est parti voir le mirage tout seul, et il n’est pas revenu !'],
      ['Le gardien du relais', 'El chams 9wiya. Hez el 4x4 w lawwej 3lih fil zone.', 'Le soleil tape fort. Prends le 4x4 et cherche-le dans la zone.'],
    ]);
    if (!M.player.vehicle) { const car = new Vehicle(this.scene, 'sahara', d.at.x + 3, d.at.z - 5, 0, { color: '#c9a66c' }); M.extra.push(car); }
    let q; for (let k = 0; k < 40; k++) { q = this.W.randomRoadPoint(M.r); if (Math.hypot(q.x - d.at.x, q.z - d.at.z) > 200) break; }
    const tx = q.x + 9, tz = q.z + 4, zx = tx + (M.r() - 0.5) * 50, zz = tz + (M.r() - 0.5) * 50;
    const tour = M.spawn(LOOK.touriste, tx, tz, 0); tour.play('Wave' in tour.actions ? 'Wave' : 'Idle');
    M.timeLeft = 160;
    G.hud.objective('Cherche le <b>touriste</b> dans la zone (cercle orange) avant qu’il ne s’épuise');
    await M.until(() => {
      const p = M.player.vehicle ? M.player.vehicle.pos : M.player.pos, dist = Math.hypot(p.x - tx, p.z - tz);
      G.hud.blips = [{ x: zx, z: zz, color: '#ff8a3d', r: 14 }, ...(dist < 45 ? [{ x: tx, z: tz, color: '#ffd166', r: 4 }] : [])];
      if (dist < 45 && !this._seen) { this._seen = 1; G.hud.toast('Tu le vois !', 'Il fait de grands signes près de la piste.'); }
      return dist < 7 && M.player.vehicle && M.player.vehicle.speed < 3;
    });
    this._seen = 0; tour.root.visible = false;
    G.hud.toast('Le touriste monte', '« Thank you so much! Water please… »');
    await M.goTo(d.at.x, d.at.z, 'Ramène le touriste au <b>relais</b>', 8);
    M.timeLeft = null; G.hud.timer(null);
    tour.root.visible = true; tour.root.position.set(d.at.x + 2, 0, d.at.z + 1);
    await M.say([['Le gardien du relais', 'Hamdoullah ! Chrob el mé, ya sa7bi. Ya Seddik, enti batal.', 'Dieu merci ! Bois de l’eau, mon ami. Seddik, tu es un héros.']]);
    addMoney(110); G.sfx.coin();
    G.social && G.social.post('info', 'Chott el Fejej : un touriste égaré retrouvé sain et sauf grâce à un pilote de Gabès 🚙☀️', 3540, '#ChottElFejej #Sahara', 300, true);
  }

  // ---------- Yasmine : le scoop du port (filature discrète d'un 4x4 noir, puis filmer) ----------
  async mScoop() {
    const M = this.M, W = this.W, d = this.def('side-scoop');
    await M.say([
      ['Karim', 'Yasmine ! El 4x4 el k7el mte3 Belkhodja 5raj tawwa mel tours.', 'Yasmine ! Le 4x4 noir des hommes de Belkhodja vient de quitter les tours.'],
      ['Karim', 'Tab3ou bel b3id, ma ychoufoukch. W ki yo9fou, sawwar !', 'Suis-le de loin, qu’ils ne te voient pas. Et quand ils s’arrêtent, filme !'],
      ['Yasmine', 'Hedha el scoop mte3 el 3am. Yalla !', 'C’est le scoop de l’année. Yalla !'],
    ]);
    if (!M.player.vehicle) { const b = new Vehicle(this.scene, 'mobylette', d.at.x + 2.5, d.at.z, 0, { color: '#ff3d6e' }); M.extra.push(b); }
    const R = follow(streetRoute(W, d.at.node, 10, M.r));
    const suv = new Vehicle(this.scene, 'sahara', R.at(30).x, R.at(30).z, R.at(30).h, { color: '#121316' }); suv.locked = true; suv.ai = { scripted: true }; M.extra.push(suv);
    const st = { s: 30, v: 0 }; let sus = 0;
    G.hud.objective('Suis le <b>4x4 noir</b> sans te faire repérer : ni trop près, ni trop loin');
    await M.until((dt) => {
      const pos = M.player.vehicle ? M.player.vehicle.pos : M.player.pos, dist = Math.hypot(pos.x - suv.pos.x, pos.z - suv.pos.z);
      const q = R.at(st.s), want = Math.min(12, Math.sqrt(9 * 9 + 2 * 7 * Math.max(0, q.toCorner - 5)));
      st.v += Math.max(-12 * dt, Math.min(6 * dt, want - st.v)); st.s += st.v * dt;
      const n = R.at(st.s); let dh = n.h - suv.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      suv.h += dh * Math.min(1, dt * 6); suv.steer = Math.max(-0.5, Math.min(0.5, dh));
      suv.pos.set(n.x, 0, n.z); suv.vel.set(Math.sin(suv.h) * st.v, 0, Math.cos(suv.h) * st.v); suv.sync(dt, W);
      G.hud.blips = [{ x: suv.pos.x, z: suv.pos.z, color: '#d6402c', r: 5 }];
      if (dist < 14) sus += dt * 0.35; else sus = Math.max(0, sus - dt * 0.1);
      G.hud.meter(dist < 14 ? 'Trop près ! Ils te regardent…' : dist > 80 ? 'Tu le perds de vue !' : 'Discrétion', Math.max(0, 1 - sus));
      if (sus >= 1) M.fail('Ils t’ont repérée.');
      if (dist > 130) M.fail('Tu as perdu le 4x4.');
      return st.s >= R.total - 2;
    });
    suv.vel.set(0, 0, 0);
    G.hud.meter(null);
    const thug = M.spawn(LOOK.suv, suv.pos.x + 2, suv.pos.z + 1, 0), buyer = M.spawn(LOOK.suv, suv.pos.x + 3.5, suv.pos.z + 1.8, Math.PI);
    thug.play('Talking'); buyer.play('Talking');
    G.hud.objective('Ils s’arrêtent ! Approche-toi (pas trop) et <b>filme</b> la rencontre');
    let rec = 0;
    await M.until((dt) => {
      const pos = M.player.vehicle ? M.player.vehicle.pos : M.player.pos, dist = Math.hypot(pos.x - suv.pos.x, pos.z - suv.pos.z);
      const ok = dist > 10 && dist < 40;
      G.missionPrompt = true; G.hud.prompt(ok ? '<kbd>E</kbd> 🎥 Maintenir pour filmer' : dist <= 10 ? 'Trop près, recule !' : 'Rapproche-toi pour filmer');
      if (ok && input.down('KeyE')) rec += dt; G.hud.meter('Enregistrement', Math.min(1, rec / 3));
      if (dist <= 6) M.fail('Ils t’ont repérée.');
      return rec >= 3;
    });
    G.hud.meter(null); G.hud.prompt(null);
    addMoney(150); G.sfx.coin();
    G.social && G.social.post('yasmine', 'EXCLUSIF 🎥 Les hommes de « Berges Invest » filmés en plein rendez-vous secret… Qui est l’acheteur ? Enquête en cours.', 15800, '#SauvonsGabès #Scoop', 1500, true);
  }
  // ---------- Yasmine 2 : les archives de la mairie (infiltration à pied, de nuit) ----------
  async mArchives() {
    const M = this.M, d = this.def('yas-archives');
    // carrefour de la place de l'Horloge : tout se passe sur les trottoirs autour
    let N = null, bd = 1e18; for (const n of this.W.nodes.values()) { const q = (n.x - PLACES.place.x) ** 2 + (n.z - PLACES.place.z) ** 2; if (q < bd) { bd = q; N = n; } }
    const P = { x: N.x - 8.6, z: N.z - 8.6 };
    await M.say([
      ['Karim', 'El 3abd elli chrè el 4x4 houwa mas2oul fil baladiya. El wra9 mte3 el aradhi lkol 3andou.', 'L’acheteur du port, c’est un responsable de la mairie. Tous les actes des terrains passent par lui.'],
      ['Yasmine', 'Ken nal9aw el wra9 el asliyin, el titres mzawrin mte3 Belkhodja yetaf9sou.', 'Si on trouve les actes originaux, les faux titres de Belkhodja ne valent plus rien.'],
      ['Karim', 'El archives wra el baladiya, place de l’Horloge. Fama 3asses. Rod belek.', 'Les archives sont derrière la mairie, place de l’Horloge. Il y a des gardiens. Fais attention.'],
    ]);
    if (G.daynight && G.daynight.hour > 6 && G.daynight.hour < 20) { G.hud.toast('La nuit tombe sur Gabès…', 'Moins de témoins pour Yasmine'); G.daynight.hour = 21.5; }
    await M.goTo(N.x - 8.6, N.z - 30, 'Va derrière la <b>mairie</b>, place de l’Horloge', 8);
    const guards = [
      { c: M.spawn(LOOK.suv, N.x + 8.6, N.z + 20), a: [N.x + 8.6, N.z + 12], b: [N.x + 8.6, N.z + 42], t: 0 },
      { c: M.spawn(LOOK.suv, N.x + 20, N.z - 8.6), a: [N.x + 12, N.z - 8.6], b: [N.x + 42, N.z - 8.6], t: 0.5 },
    ];
    for (const g of guards) { g.c.play('Walk'); }
    let sus = 0;
    const patrol = M.until((dt) => {
      const p = M.player.pos;
      for (const g of guards) {
        g.t += dt * 1.3 / Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1]);
        const k = g.t % 2, u = k < 1 ? k : 2 - k, x = g.a[0] + (g.b[0] - g.a[0]) * u, z = g.a[1] + (g.b[1] - g.a[1]) * u;
        const dx = (g.b[0] - g.a[0]) * (k < 1 ? 1 : -1), dz = (g.b[1] - g.a[1]) * (k < 1 ? 1 : -1);
        g.c.root.position.set(x, 0.15, z); g.c.root.rotation.y = Math.atan2(dx, dz);
        const ox = p.x - x, oz = p.z - z, dd = Math.hypot(ox, oz), facing = (ox * Math.sin(g.c.root.rotation.y) + oz * Math.cos(g.c.root.rotation.y)) / (dd || 1);
        if (dd < 9 && facing > 0.3) sus += dt * (1.3 - dd / 10) * (M.player.moveSpeed > 3 ? 1.6 : 1);
      }
      sus = Math.max(0, sus - dt * 0.12);
      G.hud.meter('Discrétion · marche dans leur dos (courir fait du bruit)', Math.max(0, 1 - sus));
      G.hud.blips = guards.map((g) => ({ x: g.c.root.position.x, z: g.c.root.position.z, color: '#d6402c', r: 3.5 }));
      if (sus >= 1) M.fail('Un gardien t’a repérée.');
      return false;
    });
    patrol.catch(() => {});
    const files = [[N.x - 8.6, N.z + 30, 'le registre foncier de 1962'], [N.x + 8.6, N.z + 48, 'les plans du cadastre'], [N.x + 30, N.z - 8.6, 'la signature de l’adjoint']];
    for (let i = 0; i < files.length; i++) {
      const [x, z, what] = files[i];
      await M.goTo(x, z, `Dossier ${i + 1}/3 : <b>${what}</b> (à pied)`, 2.4, true);
      G.sfx.coin(); G.hud.toast(`📁 Dossier ${i + 1}/3`, what.charAt(0).toUpperCase() + what.slice(1));
    }
    M.waits = M.waits.filter((w) => w.p !== patrol); G.hud.meter(null); G.hud.blips = [];
    await M.say([['Yasmine', 'Lgitou ! El ardh mte3 el 7ouma msajla bism el 3ayelat men 1962. Belkhodja kdheb.', 'Je l’ai ! Les terrains du quartier sont enregistrés au nom des familles depuis 1962. Belkhodja a menti.']]);
    await M.goTo(d.at.x, d.at.z, 'Rapporte les documents à <b>Karim</b>', 6);
    await M.say([['Karim', 'Hedhi el 7a9i9a, b les preuves. Ama lazemna chahed yetkallem.', 'C’est la vérité, preuves à l’appui. Mais il nous faut un témoin qui accepte de parler.']]);
    addMoney(140); G.sfx.coin();
    G.social && G.social.post('yasmine', 'Ce soir j’ai tenu entre mes mains les vrais actes de propriété du quartier. Ils datent de 1962. Ils sont au nom des familles. 📁 #LaVérité', 22400, '#SauvonsGabès', 1800, true);
  }

  // ---------- Yasmine 3 : le témoin (escorte en voiture sous la pression d'un 4x4 qui cherche à percuter) ----------
  async mTemoin() {
    const M = this.M, W = this.W, d = this.def('yas-interview'), L = PLACES.lycee, S = PLACES.station;
    await M.say([
      ['Karim', 'Néjib, el comptable el 9dim mte3 Belkhodja, y7eb yetkallem. Mestanni fil lycée.', 'Néjib, l’ancien comptable de Belkhodja, accepte de parler. Il se cache près du lycée.'],
      ['Karim', 'Jibou lel studio fi ma7atta el louage. W rod belek : homa zeda y9allbou 3lih.', 'Amène-le au studio, près de la station louage. Et attention : eux aussi le cherchent.'],
    ]);
    const car = new Vehicle(this.scene, 'citadine', d.at.x + 3, d.at.z - 6, 0, { color: '#ff3d6e' }); M.extra.push(car);
    await M.until(() => M.player.vehicle === car || (G.hud.objective('Monte dans la <b>voiture de Karim</b>'), false));
    await M.goTo(L.x + 10, L.z, 'Va chercher <b>Néjib</b> près du lycée Ibn Khaldoun', 8);
    await M.until(() => car.speed < 2 || (G.hud.objective('Arrête-toi pour que <b>Néjib</b> monte'), false));
    G.hud.toast('Néjib monte', '« Vite, ils sont derrière moi ! »');
    const hunter = new Vehicle(this.scene, 'sahara', car.pos.x - Math.sin(car.h) * 40, car.pos.z - Math.cos(car.h) * 40, car.h, { color: '#121316' });
    hunter.locked = true; hunter.ai = { scripted: true }; M.extra.push(hunter); hunter.hp = 100;
    G.hud.toast('Le 4x4 noir arrive !', 'Ne le laisse pas te pousser dans le décor.', 'alert');
    car.hp = Math.max(car.hp, 100);
    const chase = M.until((dt) => {
      const dx = car.pos.x - hunter.pos.x, dz = car.pos.z - hunter.pos.z, dist = Math.hypot(dx, dz);
      let dh = Math.atan2(dx, dz) - hunter.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      hunter.drive(dist > 8 ? 1 : 0.6, Math.max(-1, Math.min(1, dh * 2.2)), false, dt); hunter.physics(dt, W); hunter.sync(dt, W);
      G.hud.blips = [{ x: hunter.pos.x, z: hunter.pos.z, color: '#d6402c', r: 5 }];
      G.hud.meter('État de la voiture', Math.max(0, car.hp / 100));
      if (car.hp <= 0) M.fail('La voiture est hors d’usage. Néjib s’enfuit à pied.');
      return false;
    }); chase.catch(() => {});
    await M.goTo(S.x - 14, S.z + 10, 'Emmène Néjib au <b>studio</b>, près de la station louage', 9);
    M.waits = M.waits.filter((w) => w.p !== chase); G.hud.meter(null);
    hunter.ai = null; hunter.vel.set(0, 0, 0);
    await M.say([
      ['Néjib', 'Ena kont n7assab el flous mte3 Belkhodja. Kol chay mzawwer : el titres, el permis, el chra.', 'Je tenais les comptes de Belkhodja. Tout est truqué : les titres, les permis, les achats.'],
      ['Yasmine', 'Wa9t nensat ? Kamera ? Yalla, nebdew.', 'On est en direct ? Caméra ? C’est parti.'],
      ['Yasmine', 'Gabès, ce soir, un témoin parle. Et tout le pays va l’entendre.', 'Gabès, ce soir, un témoin parle. Et tout le pays va l’entendre.'],
    ]);
    addMoney(220); G.sfx.coin();
    G.social && G.social.post('yasmine', 'INTERVIEW EXCLUSIVE 🎙️ L’ancien comptable de « Berges Invest » révèle tout. Regardez avant qu’ils ne la fassent supprimer.', 96500, '#SauvonsGabès #Témoin', 6000, true);
  }

  // ---------- Finale à deux : on passe de Yasmine à Seddik en pleine action (comme les braquages de GTA) ----------
  async mFinal() {
    const M = this.M, W = this.W, D = G.duo, d = this.def('duo-final');
    const nearest = (x, z) => { let b = null, bd = 1e18; for (const n of W.nodes.values()) { const q = (n.x - x) ** 2 + (n.z - z) ** 2; if (q < bd) { bd = q; b = n; } } return b; };
    const bfs = (a, b) => { const prev = new Map([[a.key, null]]), Q = [a]; while (Q.length) { const n = Q.shift(); if (n === b) break; for (const k of n.nbrs) if (!prev.has(k)) { prev.set(k, n); Q.push(W.nodes.get(k)); } } const out = []; for (let n = b; n; n = prev.get(n.key)) out.unshift([n.x, n.z]); return out; };
    const END = nearest(PLACES.warehouse.x, PLACES.warehouse.z), START = nearest(PLACES.place.x, PLACES.place.z);
    await M.say([
      ['Karim', 'Yasmine ! Belkhodja yhreb el lila b babour mel port. M3ah el flous w el wra9 el asliyin.', 'Yasmine ! Belkhodja s’enfuit cette nuit en bateau depuis le port. Avec l’argent et les documents originaux.'],
      ['Yasmine', 'Lazemna Seddik. Howa yo9of el karhba, w ena nsawwar kol chay.', 'Il nous faut Seddik. Lui arrête les voitures, moi je filme tout.'],
      ['Karim', 'Taw n9ollou. Opération Jasmin… yalla !', 'Je le préviens. Opération Jasmin… yalla !'],
    ]);
    if (G.daynight && G.daynight.hour > 6 && G.daynight.hour < 20) G.daynight.hour = 22;
    // Seddik attend dans sa voiture, à deux rues du port
    const sn = [...W.nodes.values()].filter((n) => Math.hypot(n.x - END.x, n.z - END.z) > 120 && Math.hypot(n.x - END.x, n.z - END.z) < 200)[0] || START;
    const scar = new Vehicle(this.scene, 'rouge', sn.x + 2.5, sn.z, 0, {}); M.extra.push(scar);
    D.spot.seddik = { x: sn.x + 5, z: sn.z, h: 0 }; D.place('seddik');
    // 1. Yasmine : se poster en face de l'entrepôt
    const vx = END.x + 8.6, vz = END.z - 26;
    await M.goTo(vx, vz, 'Yasmine : poste-toi en face de l’<b>entrepôt du port</b>, discrètement', 4, true);
    const R = follow(bfs(START, END));
    const cars = [0, 1].map((i) => { const q = R.at(i ? 0 : 14); const v = new Vehicle(this.scene, 'sahara', q.x, q.z, q.h, { color: '#121316' }); v.locked = true; v.ai = { scripted: true }; M.extra.push(v); return v; });
    const st = [{ s: 14, v: 0 }, { s: 0, v: 0 }];
    G.hud.toast('Le convoi arrive', 'Deux 4x4 noirs se dirigent vers l’entrepôt.');
    const drive = (dt) => cars.forEach((v, i) => {
      const q = R.at(st[i].s), want = Math.min(13, Math.sqrt(9 * 9 + 2 * 7 * Math.max(0, q.toCorner - 5)));
      st[i].v += Math.max(-12 * dt, Math.min(6 * dt, (st[i].s >= R.total - 3 - i * 9 ? 0 : want) - st[i].v)); st[i].s = Math.min(st[i].s + st[i].v * dt, R.total - 1 - i * 9);
      const n = R.at(st[i].s); let dh = n.h - v.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      v.h += dh * Math.min(1, dt * 6); v.pos.set(n.x, 0, n.z); v.vel.set(Math.sin(v.h) * st[i].v, 0, Math.cos(v.h) * st[i].v); v.sync(dt, W);
    });
    // 2. Yasmine filme le déchargement
    let rec = 0, men = null;
    await M.until((dt) => {
      drive(dt);
      const arrived = st[0].v < 0.3 && st[0].s >= R.total - 4;
      if (arrived && !men) { men = [0, 1, 2].map((k) => M.spawn(LOOK.suv, cars[0].pos.x + 2 + k, cars[0].pos.z + 1.5, Math.PI / 2)); men.forEach((c) => c.play('Talking')); }
      const p = M.player.pos, dist = Math.hypot(p.x - cars[0].pos.x, p.z - cars[0].pos.z);
      G.hud.blips = cars.map((v) => ({ x: v.pos.x, z: v.pos.z, color: '#d6402c', r: 5 }));
      if (!arrived) { G.hud.objective('Attends le convoi… (reste cachée)'); return false; }
      G.hud.objective('Yasmine : <b>filme</b> Belkhodja et ses hommes (maintiens <kbd>E</kbd>, entre 10 et 45 m)');
      const ok = dist > 10 && dist < 45; G.missionPrompt = true;
      G.hud.prompt(ok ? '<kbd>E</kbd> 🎥 Maintenir pour filmer' : dist <= 10 ? 'Trop près !' : 'Rapproche-toi');
      if (ok && input.down('KeyE')) rec += dt; G.hud.meter('Enregistrement', Math.min(1, rec / 3.5));
      return rec >= 3.5;
    });
    G.hud.meter(null); G.hud.prompt(null);
    men.forEach((c) => { c.root.rotation.y = Math.atan2(M.player.pos.x - c.root.position.x, M.player.pos.z - c.root.position.z); c.play('Run'); });
    await M.say([['Yasmine', 'Choufouni ! Seddik, ija tawwa !', 'Ils m’ont vue ! Seddik, viens maintenant !']]);
    // 3. on passe à Seddik : il a 45 s pour venir la chercher
    D.allow = true;
    await M.until(() => { G.missionPrompt = true; G.hud.prompt('<kbd>X</kbd> Passer à Seddik'); G.hud.objective('Les hommes de Belkhodja courent vers Yasmine : <b>passe à Seddik</b> (<kbd>X</kbd>)'); return D.cur === 'seddik'; });
    G.hud.prompt(null);
    const yas = D.chars.yasmine; yas.play('Idle');
    this.M.player.enter(scar);
    M.timeLeft = 45;
    const chasers = men;
    await M.until((dt) => {
      chasers.forEach((c, k) => { const dx = yas.root.position.x - c.root.position.x, dz = yas.root.position.z - c.root.position.z, l = Math.hypot(dx, dz); if (l > 1.6) { c.root.position.x += dx / l * 2.2 * dt; c.root.position.z += dz / l * 2.2 * dt; c.root.rotation.y = Math.atan2(dx, dz); } });
      const p = scar.pos, dist = Math.hypot(p.x - yas.root.position.x, p.z - yas.root.position.z);
      G.hud.blips = [{ x: yas.root.position.x, z: yas.root.position.z, color: '#ff3d6e', r: 5 }]; G.hud.setTarget({ x: yas.root.position.x, z: yas.root.position.z });
      G.hud.objective('Seddik : fonce chercher <b>Yasmine</b> (point rose) et arrête-toi à côté d’elle');
      if (chasers.some((c) => Math.hypot(c.root.position.x - yas.root.position.x, c.root.position.z - yas.root.position.z) < 1.8)) M.fail('Les hommes de Belkhodja ont attrapé Yasmine.');
      return M.player.vehicle === scar && dist < 7 && scar.speed < 3;
    });
    M.timeLeft = null; G.hud.timer(null); G.hud.setTarget(null);
    D.hidden = true; yas.root.visible = false; chasers.forEach((c) => c.play('Idle'));
    G.hud.toast('Yasmine monte !', '« Démarre, démarre !! »');
    // 4. fuite jusqu'au poste de police, les deux 4x4 aux trousses
    for (const v of cars) { v.hp = 100; }
    scar.hp = Math.max(scar.hp, 100);
    const chase = M.until((dt) => {
      cars.forEach((h, i) => {
        const dx = scar.pos.x - h.pos.x, dz = scar.pos.z - h.pos.z, dist = Math.hypot(dx, dz);
        let dh = Math.atan2(dx, dz) - h.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
        h.drive(dist > 8 ? (i ? 0.92 : 1) : 0.6, Math.max(-1, Math.min(1, dh * 2.2)), false, dt); h.physics(dt, W); h.sync(dt, W);
      });
      G.hud.blips = cars.map((v) => ({ x: v.pos.x, z: v.pos.z, color: '#d6402c', r: 5 }));
      G.hud.meter('État de La Rouge', Math.max(0, scar.hp / 100));
      if (scar.hp <= 0) M.fail('La Rouge est détruite.');
      return false;
    }); chase.catch(() => {});
    const PO = PLACES.police;
    await M.goTo(PO.x, PO.z + 9, 'Emmène Yasmine et la vidéo au <b>poste de police</b>', 9);
    M.waits = M.waits.filter((w) => w.p !== chase); G.hud.meter(null);
    for (const v of cars) { v.ai = null; v.vel.set(0, 0, 0); }
    D.hidden = false; yas.root.visible = true; D.spot.yasmine = { x: PO.x + 2, z: PO.z + 11, h: Math.PI }; D.place('yasmine'); M.cast = { ...(M.cast || {}), Yasmine: yas.root };
    G.police.clear && G.police.clear();
    await M.say([
      ['Yasmine', 'El vidéo, el wra9, w chahadet Néjib. Kol chay houni, ya commissaire.', 'La vidéo, les documents et le témoignage de Néjib. Tout est là, commissaire.'],
      ['Seddik', 'Belkhodja fil port. El babour mazel ma 5rajch.', 'Belkhodja est au port. Le bateau n’est pas encore parti.'],
      ['Yasmine', 'Ya Seddik… 3malnaha. Zouz.', 'Seddik… on l’a fait. Tous les deux.'],
    ]);
    G.hud.banner('Belkhodja arrêté au port', 'Opération Jasmin réussie', '#ffd166');
    addMoney(500); G.sfx.coin();
    G.social && G.social.post('info', 'DERNIÈRE MINUTE : Ridha Belkhodja arrêté au port de Gabès alors qu’il tentait de fuir. Les preuves ont été apportées par la journaliste Yasmine et Seddik « le Gladiateur ».', 128000, '#Gabès #Belkhodja', 4000, true);
    G.social && G.social.post('yasmine', 'Merci Seddik. Merci Karim. Merci Néjib. Merci à vous tous. Gabès appartient à ceux qui l’aiment 🇹🇳🌼', 214000, '#SauvonsGabès #OpérationJasmin', 8000, true);
  }

}
function makeCamel() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xb58a55, roughness: 0.95 }), dk = new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 });
  const body = new THREE.Group(); body.position.y = 1.55; g.add(body);
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 10), m); torso.scale.set(0.7, 0.62, 1.25); body.add(torso);
  const hump = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8), m); hump.position.set(0, 0.48, -0.05); hump.scale.set(0.8, 0.9, 1.1); body.add(hump);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.0, 8), m); neck.position.set(0, 0.35, 0.95); neck.rotation.x = 0.7; body.add(neck);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.52), m); head.position.set(0, 0.82, 1.32); body.add(head);
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.7), new THREE.MeshStandardMaterial({ color: 0xb3121c })); saddle.position.set(0, 0.42, -0.45); body.add(saddle);
  for (const [x, z] of [[-0.25, 0.6], [0.25, 0.6], [-0.25, -0.6], [0.25, -0.6]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 1.45, 6), dk); l.position.set(x, 0.72, z); g.add(l); }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

function flash() {
  let f = document.getElementById('camflash'); if (!f) { f = document.createElement('div'); f.id = 'camflash'; document.body.appendChild(f); }
  f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
}
