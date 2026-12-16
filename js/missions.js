// Story missions, taxi side job and jasmine collectibles
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { Character, LOOKS, randomLook } from './people.js';
import { Vehicle } from './vehicles.js';
import { PLACES } from './world.js';
import { input } from './input.js';
import { pick, rng } from './util.js';

class Abort extends Error {}

// Glowing checkpoint marker
function makeMarker(color = 0xf2c21b) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 3.2, 32, 1, true), mat); cyl.position.y = 1.6;
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.3, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.25;
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 4), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.6 }));
  arrow.rotation.x = Math.PI; arrow.position.y = 4.2;
  g.add(cyl, ring, arrow); g.visible = false; g.arrow = arrow;
  return g;
}

export class Missions {
  constructor(scene, W, player) {
    this.scene = scene; this.W = W; this.player = player; this.r = rng(31);
    this.marker = makeMarker(); scene.add(this.marker);
    this.waits = []; this.active = null; this.timeLeft = null; this.extra = [];
    this.givers = {};
    for (const [k, look] of [['zohra', LOOKS.zohra], ['lamine', LOOKS.lamine], ['moncef', LOOKS.moncef], ['hedi', LOOKS.hedi]]) {
      const gv = W.givers[k]; const c = new Character(look); c.root.position.set(gv.x, W.heightAt(gv.x, gv.z), gv.z); c.root.rotation.y = gv.h; scene.add(c.root);
      const icon = makeMarker(0x3fa9f5); icon.children[0].visible = false; icon.children[1].scale.setScalar(0.45); icon.arrow.position.y = 2.6; icon.arrow.scale.setScalar(0.7);
      icon.position.set(gv.x, 0, gv.z); scene.add(icon);
      this.givers[k] = { c, gv, icon };
    }
    this.V = G.ville || { id: 'zarga', fr: 'Zarga', name: 'Zarga' };
    this.zarga = this.V.id === 'zarga';
    this.NAMES = this.zarga ? { zohra: 'à Zohra', lamine: 'à Lamine', moncef: 'à Moncef', hedi: 'à Hédi' } : { zohra: 'à la marchande du souk', lamine: 'au mécanicien', moncef: 'au chauffeur de louage', hedi: 'au cafetier' };
    this.STORY = this.zarga ? [
      { id: 'brik', giver: 'zohra', title: 'Brik chaud', run: () => this.mBrik() },
      { id: 'louage', giver: 'moncef', title: 'Le louage de Moncef', run: () => this.mLouage() },
      { id: 'cavale', giver: 'lamine', title: 'La cavale de La Rouge', run: () => this.mCavale() },
    ] : [{ id: 'local-' + this.V.id, giver: 'zohra', title: `Spécialité de ${this.V.fr}`, run: () => this.mLocal() }];
    // La Rouge waits, locked, in Mansour's yard (in Zarga); after chapter 1 she follows Seddik
    if (this.zarga || G.save.done.cavale) this.rouge = new Vehicle(scene, 'rouge', -226, 255, 0, { locked: true });
    if (this.rouge && G.save.done.cavale) { this.rouge.locked = false; this.rouge.pos.set(140, 0, -86); this.rouge.h = Math.PI / 2; this.rouge.root.position.copy(this.rouge.pos); this.rouge.root.rotation.y = this.rouge.h; }
    this.buildJasmins();
    G.events.on('busted', () => this.busted());
    G.events.on('pedHit', () => { if (G.police.level < 1) G.police.raise(1, 'Un piéton a été renversé'); });
    G.events.on('crash', (e) => { if (e.other && e.other.type === 'police') G.police.raise(Math.max(1, G.police.level), 'Tu as percuté la police'); });
  }
  // ---------- helpers ----------
  until(fn) { return new Promise((res, rej) => this.waits.push({ fn, res, rej })); }
  wait(sec) { const t = G.time + sec; return this.until(() => G.time >= t); }
  goTo(x, z, text, rad = 6, onFoot = false) {
    this.marker.position.set(x, this.W.heightAt(x, z), z); this.marker.visible = true; this.marker.scale.setScalar(rad / 6 + 0.4);
    G.hud.setTarget({ x, z }); if (text) G.hud.objective(text);
    return this.until(() => {
      const p = this.player.vehicle ? this.player.vehicle.pos : this.player.pos;
      const ok = (p.x - x) ** 2 + (p.z - z) ** 2 < rad * rad && (!onFoot || !this.player.vehicle);
      if (ok) { this.marker.visible = false; G.hud.setTarget(null); }
      return ok;
    });
  }
  say(lines) { return G.hud.dialog(lines); }
  fail(msg) {
    if (!this.active) return;
    const w = this.waits; this.waits = [];
    for (const x of w) x.rej(new Abort(msg));
  }
  cleanup() {
    this.marker.visible = false; G.hud.setTarget(null); G.hud.objective(null); G.hud.timer(null); G.hud.meter(null); this.timeLeft = null;
    for (const o of this.extra) { if (o.remove) o.remove(this.scene); else this.scene.remove(o.root || o); }
    this.extra = []; G.missionPrompt = false;
  }
  async start(m) {
    this.active = m; G.hud.blips = [];
    G.hud.banner(m.title, 'Mission');
    try {
      await m.run();
      G.save.done[m.id] = true; writeSave();
      G.sfx.ok();
    } catch (e) {
      if (!(e instanceof Abort)) console.error(e);
      G.sfx.bad(); G.hud.banner('Mission ratée', e.message || '', '#d6402c');
    }
    this.cleanup(); this.active = null;
  }
  next() { return this.STORY.find((m) => !G.save.done[m.id]); }
  // ---------- per-frame ----------
  update(dt) {
    const pl = this.player, p = pl.vehicle ? pl.vehicle.pos : pl.pos;
    this.marker.rotation.y += dt; if (this.marker.arrow) this.marker.arrow.position.y = 4.2 + Math.sin(G.time * 3) * 0.3;
    if (this.timeLeft != null && !G.paused && !G.hud.dlg) { this.timeLeft -= dt; G.hud.timer(this.timeLeft); if (this.timeLeft <= 0) { this.timeLeft = null; this.fail('Le temps est écoulé.'); } }
    if (!G.hud.dlg) for (const w of this.waits.slice()) { let ok = false; try { ok = w.fn(dt); } catch (e) { console.error(e); } if (ok) { this.waits.splice(this.waits.indexOf(w), 1); w.res(); } }
    // givers
    const nx = this.next();
    G.missionPrompt = false;
    for (const [k, g] of Object.entries(this.givers)) {
      g.c.update(dt);
      const avail = !this.active && nx && nx.giver === k;
      g.icon.visible = avail || (k === 'hedi' && !this.active);
      g.icon.arrow.position.y = 2.6 + Math.sin(G.time * 3 + g.gv.x) * 0.15; g.icon.rotation.y += dt;
      const d2 = (p.x - g.gv.x) ** 2 + (p.z - g.gv.z) ** 2;
      if (d2 < 9 && !pl.vehicle && !this.active && !G.hud.dlg) {
        // face the player
        g.c.root.rotation.y = Math.atan2(p.x - g.gv.x, p.z - g.gv.z);
        G.missionPrompt = true;
        const travel = k === 'moncef' && (!this.zarga || G.save.done.cavale);
        G.hud.prompt(`<kbd>E</kbd> Parler ${this.NAMES[k]}` + (travel ? ' · <kbd>V</kbd> Voyager en louage' : ''));
        if (input.hit('KeyE')) { if (avail) this.start(nx); else this.chat(k); } else if (travel && input.hit('KeyV')) G.hud.toggleTunisia(true, true);
      }
    }
    if (!this.active && !G.hud.dlg && !this.taxi) {
      G.hud.blips = Object.entries(this.givers).filter(([k]) => nx && nx.giver === k).map(([, g]) => ({ x: g.gv.x, z: g.gv.z, color: '#3fa9f5', r: 5 }));
      if (nx && !this._hint) { this._hint = nx.id; }
      const where = this.zarga ? { zohra: 'Zohra au Souk El Blat', moncef: 'Moncef à la Station Louage', lamine: 'Lamine au Garage' } : { zohra: 'la marchande du souk' };
      if (!nx) G.hud.blips.push({ x: this.givers.moncef.gv.x, z: this.givers.moncef.gv.z, color: '#3fa9f5', r: 5 });
      G.hud.objective(nx ? `Va voir <b>${where[nx.giver]}</b> (point bleu)`
        : this.zarga ? 'Chapitre 2 : va à pied à la <b>Station Louage</b> et appuie sur <kbd>V</kbd> pour visiter les 24 gouvernorats.'
          : `Spécialité livrée ! Ramasse les jasmins, ou reprends un louage à la <b>station</b> (<kbd>V</kbd>).`);
    }
    this.updateTaxi(dt);
    this.updateJasmins(dt, p);
  }
  chat(k) {
    if (!this.zarga) {
      const V = this.V;
      const L = {
        hedi: [['Le cafetier', `Marhba bik fi ${V.fr} !`, `Bienvenue à ${V.fr} ! ${V.fait || ''}`]],
        zohra: [['La marchande', 'Ahla bik ya Seddik !', 'Reviens quand tu veux, la spécialité est toujours fraîche.']],
        moncef: [['Le chauffeur', 'El louage yestanna. Appuie sur V.', 'Le louage attend. Appuie sur V pour choisir ta destination.']],
        lamine: [['Le mécanicien', 'Ya 3ammi, el karhba labes ?', 'Alors cousin, la voiture tient le coup ?']],
      };
      this.say(L[k]); return;
    }
    const L = {
      hedi: [['Hédi', 'Ya Seddik, ahla bik fi Zarga !', 'Seddik, bienvenue à Zarga !'], ['Hédi', 'El mobylette mte3i 9odem el 9ahwa, 5outhha.', 'Ma mobylette est devant le café, prends-la.'], ['Hédi', 'Appuie sur N pour voir la carte des 24 gouvernorats.', '']],
      zohra: [['Zohra', 'El brik mte3i a7la brik fi Zarga !', 'Mes briks sont les meilleurs de Zarga !']],
      moncef: [['Moncef', 'Tunis, Sfax, Gafsa... el louage yemchi l kol blasa.', 'Tunis, Sfax, Gafsa… le louage va partout.']],
      lamine: [['Lamine', 'El garage dima mafthou7 lik ya weld 3ammi.', 'Le garage t’est toujours ouvert, cousin.']],
    };
    this.say(L[k]);
  }
  busted() {
    G.hud.banner('Arrêté !', 'Amende de 20 DT au poste de police', '#4d7cff');
    addMoney(-20); G.police.clear();
    if (this.player.vehicle) { const v = this.player.vehicle; this.player.vehicle.vel.set(0, 0, 0); this.player.exit(); v.vel.set(0, 0, 0); }
    this.player.pos.set(163.5, 0, -74); this.player.heading = -Math.PI / 2;
    if (this.active) this.fail('La police t’a arrêté.');
    G.camSnap = true;
  }
  // ---------- MISSION 1: Brik chaud ----------
  async mBrik() {
    await this.say([
      ['Zohra', 'Seddik ! Wallit ya wlidi ! El 7amdoulillah !', 'Seddik ! Tu es revenu, mon fils ! Dieu merci !'],
      ['Zohra', 'Hédi fi Café El Bahja yestanna fil brik mte3ou. Lazmou yousslou s5oun !', 'Hédi, au Café El Bahja, attend ses briks. Ils doivent arriver chauds !'],
      ['Zohra', '5outh el mobylette mte3 weldi, w ma t5arrebch el brik !', 'Prends la mobylette de mon fils, et ne casse pas les briks !'],
    ]);
    const bike = new Vehicle(this.scene, 'mobylette', -122.5, -152, Math.PI, { color: '#c8102e' }); this.extra.push(bike);
    let heat = 1; this.timeLeft = 95;
    G.hud.meter('Briks chauds', heat);
    const onCrash = (e) => { if (this.active && this.active.id === 'brik' && e.impact > 5) { heat -= 0.2; G.hud.toast('Attention aux briks !', 'Un choc de plus et ils sont fichus.', 'alert'); } };
    G.events.on('crash', onCrash);
    const cool = this.until((dt) => { heat -= dt * 0.004; G.hud.meter('Briks chauds', Math.max(0, heat)); if (heat <= 0) this.fail('Les briks sont tombés.'); return false; });
    cool.catch(() => {});
    try {
      await this.goTo(4, 276, 'Livre les briks chauds à <b>Hédi, Café El Bahja</b> (sur la Corniche)', 7);
    } finally { G.events.off('crash', onCrash); }
    this.waits = this.waits.filter((w) => w !== cool);
    this.timeLeft = null; G.hud.timer(null); G.hud.meter(null);
    const bonus = Math.round(heat * 20);
    await this.say([
      ['Hédi', 'Ya sidi ! S5oun w mgarmech ! Brik ma5douma bil 7obb.', 'Waouh ! Chauds et croustillants ! Des briks faits avec amour.'],
      ['Hédi', 'Ya Seddik, Moncef fil station y7eb y7allik 5edma.', 'Seddik, Moncef à la station louage a du travail pour toi.'],
    ]);
    addMoney(30 + bonus); G.sfx.coin();
    G.hud.banner('Mission réussie', `+${30 + bonus} DT`);
  }
  // ---------- MISSION 2: Le louage ----------
  async mLouage() {
    await this.say([
      ['Moncef', 'Seddik el gladiateur ! Sma3t elli rja3t.', 'Seddik le gladiateur ! J’ai appris ton retour.'],
      ['Moncef', 'Chauffeur mte3i mridh. 5outh el louage w jib 3 passagers.', 'Mon chauffeur est malade. Prends le louage et ramène 3 passagers.'],
      ['Moncef', 'Sou9 bechwaya : el ness ma t7ebch tet9allab !', 'Conduis doucement : les gens n’aiment pas être secoués !'],
    ]);
    const van = new Vehicle(this.scene, 'louage', 94, -250, 0, {}); this.extra.push(van);
    G.hud.toast('Destination du louage', van.dest.fr + ' · ' + van.dest.ar);
    await this.goTo(94, -250, 'Monte dans le <b>louage</b> de Moncef', 3.5);
    await this.until(() => this.player.vehicle === van);
    let comfort = 1;
    const onCrash = (e) => { if (this.player.vehicle === van && e.impact > 3) { comfort -= Math.min(0.3, e.impact * 0.025); G.hud.toast('Les passagers râlent !', '« Ya m3allem, bechwaya ! »', 'alert'); } };
    G.events.on('crash', onCrash);
    const watch = this.until((dt) => {
      if (this.player.vehicle === van) { if (van.drift > 4.5) comfort -= dt * 0.08; if (van.speed > 19) comfort -= dt * 0.03; }
      comfort = Math.max(0, comfort); G.hud.meter('Confort', comfort);
      if (comfort <= 0) this.fail('Les passagers sont descendus, furieux.');
      return false;
    });
    watch.catch(() => {});
    const stops = [
      { name: 'Bab El Bhar (Médina)', x: -194, z: -118, px: -191, pz: -112.5 },
      { name: 'Sidi Bahri', x: 194, z: 186, px: 188.5, pz: 184 },
      { name: 'Port de Zarga', x: -194, z: 270, px: -188.5, pz: 268 },
    ];
    let got = 0;
    try {
      for (const s of stops) {
        const c = new Character(randomLook(this.r)); c.root.position.set(s.px, 0.15, s.pz); this.scene.add(c.root); this.extra.push(c);
        G.hud.blips = [{ x: s.x, z: s.z, color: '#f2c21b' }];
        await this.goTo(s.x, s.z, `Passager ${got + 1}/3 : arrête le louage à <b>${s.name}</b>`, 7);
        await this.until(() => van.speed < 1.5 && this.player.vehicle === van);
        c.play('Walk'); c.root.rotation.y = Math.atan2(van.pos.x - s.px, van.pos.z - s.pz);
        G.hud.bubble(c.root, pick([['Aslema, louage l ' + van.dest.fr + ' ?', 'Bonjour, louage pour ' + van.dest.fr + ' ?'], ['Barcha 9a3ed testanna ?', 'Il reste de la place ?'], ['Rabbi y3aychek ya weldi', 'Que Dieu te garde, mon fils']], this.r), 2.5);
        await this.until((dt) => { const dx = van.pos.x - c.root.position.x, dz = van.pos.z - c.root.position.z, d = Math.hypot(dx, dz); c.root.position.x += dx / d * 1.6 * dt; c.root.position.z += dz / d * 1.6 * dt; c.update(dt); return d < 2.4; });
        c.root.visible = false; got++; G.sfx.door(); G.hud.toast(`Passager ${got}/3 à bord`);
      }
      G.hud.blips = [];
      await this.goTo(80, -236, 'Ramène les passagers à la <b>Station Louage</b>', 8);
      await this.until(() => van.speed < 1.5);
    } finally { G.events.off('crash', onCrash); }
    this.waits = this.waits.filter((w) => w !== watch); G.hud.meter(null);
    const bonus = Math.round(comfort * 40);
    await this.say([
      ['Moncef', 'Bravo ! El ness kollhom far7anin.', 'Bravo ! Tous les passagers sont contents.'],
      ['Moncef', 'Ama rod belek : El Hadj Mansour 5tha karhbet bouk, La Rouge.', 'Mais fais attention : El Hadj Mansour a pris la voiture de ton père, La Rouge.'],
      ['Moncef', 'Lamine fil garage ya3ref el 9issa lkol.', 'Lamine, au garage, connaît toute l’histoire.'],
    ]);
    addMoney(60 + bonus); G.sfx.coin();
    G.hud.banner('Mission réussie', `+${60 + bonus} DT · confort ${Math.round(comfort * 100)} %`);
    if (this.player.vehicle === van) this.player.exit();
  }
  // ---------- MISSION 3: La cavale ----------
  async mCavale() {
    await this.say([
      ['Lamine', 'Weld 3ammi ! Mansour 9al elli bouk kan metsallef menou flous.', 'Cousin ! Mansour dit que ton père lui devait de l’argent.'],
      ['Lamine', 'W 5tha La Rouge… 7attha fil entrepôt mte3ou fil port.', 'Et il a pris La Rouge… elle est dans son entrepôt au port.'],
      ['Lamine', 'Ama bouk 5allas kol chay. 3andi el wasl ! Jibha.', 'Mais ton père avait tout remboursé. J’ai le reçu ! Va la chercher.'],
      ['Lamine', 'Rod belek, Mansour 3andou s7abou fil police. Ken y9ollek wa9ef, 9allathom w ija lenna.', 'Attention, Mansour a des amis dans la police. S’ils te poursuivent, sème-les et reviens ici.'],
    ]);
    await this.goTo(-226, 262, 'Va à l’<b>Entrepôt Mansour</b>, au port', 9);
    this.rouge.locked = false;
    G.hud.objective('Monte dans <b>La Rouge</b>'); G.hud.setTarget({ x: this.rouge.pos.x, z: this.rouge.pos.z });
    const guard = new Character({ ...LOOKS.moncef, shirt: '#2b2b2b', shirt2: '#2b2b2b', hat: null }); guard.root.position.set(-215, 0.15, 258); guard.root.rotation.y = -Math.PI / 2; this.scene.add(guard.root); this.extra.push(guard);
    await this.until(() => this.player.vehicle === this.rouge);
    G.hud.setTarget(null);
    G.hud.bubble(guard.root, 'Ya Mansour ! Seddik 5tha La Rouge !', 'Mansour ! Seddik a pris La Rouge !', 3);
    G.police.raise(2, 'Mansour a signalé La Rouge comme volée');
    G.hud.objective('<b>Sème la police</b> (éloigne-toi des voitures de police)');
    await this.until(() => G.police.level === 0);
    G.hud.toast('La police a perdu ta trace');
    await this.goTo(144, -80, 'Ramène La Rouge au <b>Garage Lamine</b>', 8);
    await this.until(() => this.rouge.speed < 1.5 || !this.player.vehicle);
    if (this.player.vehicle) this.player.exit();
    await this.say([
      ['Lamine', 'La Rouge ! Rja3et ! Kima kanet fi wa9t bouk.', 'La Rouge ! Elle est revenue ! Comme au temps de ton père.'],
      ['Lamine', 'Taw nwarri el wasl lel police, w Mansour yetsakket.', 'Je vais montrer le reçu à la police, et Mansour va se taire.'],
      ['Lamine', 'Ama Mansour 3andou ness fi Sfax, Gabès w Tunis… el 7ikaya mazalet.', 'Mais Mansour a des gens à Sfax, Gabès et Tunis… l’histoire ne fait que commencer.'],
    ]);
    addMoney(150); G.sfx.coin();
    G.hud.banner('La Rouge est de retour', '+150 DT · Chapitre 1 terminé. À suivre : la route des 24 gouvernorats', '#f2c21b');
  }
  // ---------- Taxi side job ----------
  updateTaxi(dt) {
    const pl = this.player, v = pl.vehicle;
    if (!v || v.type !== 'taxi' || this.active) { if (this.taxi) this.endTaxi('Course annulée'); return; }
    if (!this.taxi) { if (input.hit('KeyT')) this.startTaxi(); else if (!this._taxiTip) { this._taxiTip = true; G.hud.toast('Tu conduis un taxi', 'Appuie sur T pour chercher des clients.'); } return; }
    if (input.hit('KeyT')) return this.endTaxi('Service terminé');
    const t = this.taxi;
    t.left -= dt; G.hud.timer(t.left);
    if (t.left <= 0) return this.endTaxi('Le client est parti, trop long !');
    const goal = t.stage === 0 ? t.from : t.to;
    G.hud.setTarget(goal);
    if ((v.pos.x - goal.x) ** 2 + (v.pos.z - goal.z) ** 2 < 64 && v.speed < 2) {
      if (t.stage === 0) { t.stage = 1; t.left = 25 + Math.hypot(t.to.x - goal.x, t.to.z - goal.z) / 8; this.scene.remove(t.c.root); G.sfx.door(); G.hud.objective(`Client à bord : direction <b>${t.to.name}</b>`); G.hud.bubble(v.root, ...pick([['L ' + t.to.name + ' 3afak', 'À ' + t.to.name + ', s’il te plaît'], ['Fisa3 ya m3allem !', 'Vite, chef !']], this.r), 3); }
      else { const pay = 8 + Math.round(t.dist / 25); addMoney(pay); G.sfx.coin(); G.hud.toast('Course terminée', `+${pay} DT`); this.taxi = null; this.startTaxi(); }
    }
  }
  startTaxi() {
    const v = this.player.vehicle;
    let from;
    for (let k = 0; k < 30; k++) { const q = this.W.randomRoadPoint(this.r); const d = Math.hypot(q.x - v.pos.x, q.z - v.pos.z); if (d > 60 && d < 220) { from = q; break; } }
    if (!from) return;
    const places = Object.values(PLACES).filter((q) => Math.hypot(q.x - from.x, q.z - from.z) > 150);
    const to = pick(places, this.r);
    const c = new Character(randomLook(this.r)); c.root.position.set(from.x, 0.15, from.z); this.scene.add(c.root);
    this.taxi = { from: { x: from.x, z: from.z }, to, c, stage: 0, left: 30 + Math.hypot(from.x - v.pos.x, from.z - v.pos.z) / 7, dist: Math.hypot(to.x - from.x, to.z - from.z) };
    G.hud.objective('Taxi : un client t’attend (point jaune)');
  }
  endTaxi(msg) {
    if (this.taxi) { this.scene.remove(this.taxi.c.root); this.taxi = null; }
    G.hud.toast(msg); G.hud.timer(null); G.hud.setTarget(null); G.hud.objective(null);
  }
  // ---------- CHAPITRE 2: la spécialité de chaque gouvernorat ----------
  async mLocal() {
    const V = this.V, plat = (V.plat || 'la spécialité').split(/[,(·;]/)[0].trim();
    await this.say([
      ['La marchande', `Marhba ya Seddik ! Ahla bik fi ${V.fr}.`, `Bienvenue à ${V.fr}, Seddik !`],
      ['La marchande', 'Hez hedhi l el 9ahwa, fisa3 !', `Porte vite « ${plat} » au café, au bout de la promenade. Ça doit arriver frais !`],
      ['La marchande', 'El mobylette 9oddem el 7anout.', 'La mobylette est devant la boutique.'],
    ]);
    const bike = new Vehicle(this.scene, 'mobylette', -122.5, -152, Math.PI, { color: '#1d5fb0' }); this.extra.push(bike);
    let fresh = 1; this.timeLeft = 100;
    G.hud.meter('Fraîcheur', fresh);
    const onCrash = (e) => { if (this.active && e.impact > 5) { fresh -= 0.2; G.hud.toast('Doucement !', 'Encore un choc et tout est gâché.', 'alert'); } };
    G.events.on('crash', onCrash);
    const cool = this.until((dt) => { fresh -= dt * 0.004; G.hud.meter('Fraîcheur', Math.max(0, fresh)); if (fresh <= 0) this.fail('La spécialité est gâchée.'); return false; });
    cool.catch(() => {});
    try {
      await this.goTo(4, 276, `Livre « ${plat} » au <b>café</b> (point jaune)`, 7);
    } finally { G.events.off('crash', onCrash); }
    this.waits = this.waits.filter((w) => w !== cool);
    this.timeLeft = null; G.hud.timer(null); G.hud.meter(null);
    await this.say([
      ['Le cafetier', 'Bnin barcha ! Ya 3aychek.', 'Délicieux ! Merci beaucoup.'],
      ['Le cafetier', '', `À ${V.fr}, on dit : ${V.fait || 'reviens nous voir !'}`],
    ]);
    const gain = 30 + Math.round(fresh * 15);
    addMoney(gain); G.sfx.coin();
    G.save.local = G.save.local || {}; G.save.local[V.id] = true;
    const n = Object.keys(G.save.local).length;
    G.hud.banner(`${V.fr} : spécialité livrée`, `+${gain} DT · ${n} gouvernorat${n > 1 ? 's' : ''} sur 24`, '#f2c21b');
  }
  // ---------- jasmine (machmoum) collectibles ----------
  buildJasmins() {
    const geo = new THREE.Group();
    const petal = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6e0, emissiveIntensity: 0.4, roughness: 0.6 });
    const stem = new THREE.MeshStandardMaterial({ color: 0x3c7a3a });
    this.jkey = (i) => (this.zarga ? i : `${this.V.id}:${i}`);
    this.jas = this.W.jasmins.map(([x, z], i) => {
      if (G.save.jasmins.includes(this.jkey(i))) return null;
      const g = new THREE.Group();
      const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), petal); head.position.y = 0.32;
      for (let k = 0; k < 6; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 4), petal); s.position.set(Math.sin(k) * 0.3, 0.32 + Math.cos(k * 2) * 0.2, Math.cos(k) * 0.3); g.add(s); }
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 5), stem); st.position.y = -0.05;
      g.add(head, st); g.position.set(x, 1.1, z); this.scene.add(g);
      const light = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.65, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
      light.rotation.x = -Math.PI / 2; light.position.y = -0.9; g.add(light);
      return { g, i };
    });
    void geo;
  }
  updateJasmins(dt, p) {
    for (const j of this.jas) {
      if (!j) continue;
      j.g.rotation.y += dt * 1.5; j.g.position.y = 1.1 + Math.sin(G.time * 2 + j.i) * 0.12;
      if ((p.x - j.g.position.x) ** 2 + (p.z - j.g.position.z) ** 2 < 4) {
        this.scene.remove(j.g); G.save.jasmins.push(this.jkey(j.i)); writeSave(); this.jas[this.jas.indexOf(j)] = null;
        const got = this.W.jasmins.filter((_, i) => G.save.jasmins.includes(this.jkey(i))).length;
        addMoney(5); G.sfx.coin(); G.hud.toast(`Machmoum de jasmin ${got}/${this.W.jasmins.length} à ${this.V.fr}`, '+5 DT · Un parfum de Tunisie');
      }
    }
  }
}
