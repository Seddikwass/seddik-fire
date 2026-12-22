// Story missions, taxi side job and jasmine collectibles
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { Character, LOOKS, randomLook } from './people.js';
import { Vehicle } from './vehicles.js';
import { PLACES } from './world.js';
import { input } from './input.js';
import { pick, rng } from './util.js';
import { installStory } from './missions2.js';
import { CHAPTERS } from './story.js';
import { GOVS } from './governorates.js';

class Abort extends Error {}

// Glowing checkpoint marker
export function makeMarker(color = 0xf2c21b) {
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
  static Abort = Abort;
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
    this.V = G.ville || { id: 'zarga', fr: 'Gabès', name: 'Gabès' };
    this.zarga = this.V.id === 'zarga';
    this.NAMES = this.zarga ? { zohra: 'à Zohra', lamine: 'à Lamine', moncef: 'à Moncef', hedi: 'à Hédi' } : { zohra: 'à la marchande du souk', lamine: 'au mécanicien', moncef: 'au chauffeur de louage', hedi: 'au cafetier' };
    this.STORY = this.zarga ? [
      { id: 'brik', giver: 'zohra', title: 'Brik chaud', run: () => this.mBrik() },
      { id: 'louage', giver: 'moncef', title: 'Le louage de Moncef', run: () => this.mLouage() },
      { id: 'cavale', giver: 'lamine', title: 'La cavale de La Rouge', run: () => this.mCavale() },
      { id: 'filature', giver: 'hedi', title: 'Dans l’ombre de Mansour', need: 3, run: () => this.mFilature() },
      { id: 'course', giver: 'lamine', title: 'La course de la Corniche', run: () => this.mCourse() },
      { id: 'verite', giver: 'zohra', title: 'Le jour de vérité', run: () => this.mVerite() },
      { id: 'chantier', giver: 'hedi', title: 'Le chantier des Berges', run: () => this.mChantier() },
      { id: 'live', giver: 'zohra', title: 'En direct de la médina', run: () => this.mLive() },
      { id: 'ouvriers', giver: 'moncef', title: 'Les ouvriers de la marina', run: () => this.mOuvriers() },
      { id: 'rallye', giver: 'lamine', title: 'Le rallye des Berges', run: () => this.mRallye() },
      { id: 'arene', giver: 'hedi', title: 'Le dernier combat', then: 'jasmin', run: () => this.mArene() },
      { id: 'jasmin', giver: 'zohra', title: 'Le jour du jasmin', run: () => this.mJasmin() },
    ] : [{ id: 'local-' + this.V.id, giver: 'zohra', title: `Spécialité de ${this.V.fr}`, run: () => this.mLocal() },
      ...(this.V.region === 'Gabès' ? [{ id: 'reg-' + this.V.id, giver: 'hedi', title: { chenini: 'La récolte des dattes', matmata: 'Le guide de Matmata', chott: 'Le mirage du Chott' }[this.V.id], run: () => this.mRegion() }] : [])];
    // La Rouge waits, locked, in Mansour's yard (in Gabès); after chapter 1 she follows Seddik
    if (this.zarga || G.save.done.cavale) this.rouge = new Vehicle(scene, 'rouge', -226, 255, 0, { locked: true });
    if (this.rouge && G.save.done.cavale) { this.rouge.locked = false; this.rouge.pos.set(140, 0, -86); this.rouge.h = Math.PI / 2; this.rouge.root.position.copy(this.rouge.pos); this.rouge.root.rotation.y = this.rouge.h; }
    this.buildJasmins();
    G.events.on('busted', () => { if (!(G.weapons && G.weapons.dead)) this.busted(); });
    G.events.on('wasted', () => { if (this.active) this.fail('Seddik est à terre.'); });
    G.events.on('pedHit', () => { if (G.police.level < 1) G.police.raise(1, 'Un piéton a été renversé'); });
    G.events.on('crash', (e) => { if (e.other && e.other.type === 'police') G.police.raise(Math.max(1, G.police.level), 'Tu as percuté la police'); });
  }
  // ---------- helpers ----------
  until(fn) { let w; const p = new Promise((res, rej) => { w = { fn, res, rej }; this.waits.push(w); }); w.p = p; return p; }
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
  say(lines) { return G.hud.dialog(lines, (who) => { G.cine = who ? { obj: this.speaker(who), seddik: who === 'Seddik' } : null; }); }
  speaker(who) {
    const K = { 'Zohra': 'zohra', 'La marchande': 'zohra', 'Hédi': 'hedi', 'Le cafetier': 'hedi', 'Moncef': 'moncef', 'Le chauffeur': 'moncef', 'Lamine': 'lamine', 'Le mécanicien': 'lamine' };
    const o = (this.cast && this.cast[who]) || (K[who] && this.givers[K[who]] && this.givers[K[who]].c.root) || (who === 'Seddik' && this.cast && this.cast.last) || null;
    if (o && who !== 'Seddik') { if (!this.cast) this.cast = {}; this.cast.last = o; }
    return o;
  }
  fail(msg) {
    if (!this.active) return;
    const w = this.waits; this.waits = [];
    for (const x of w) x.rej(new Abort(msg));
  }
  cleanup() {
    if (G.duo) { G.duo.hidden = false; G.duo.allow = false; }
    this.marker.visible = false; G.hud.setTarget(null); G.hud.objective(null); G.hud.timer(null); G.hud.meter(null); this.timeLeft = null;
    for (const o of this.extra) { if (o.remove) o.remove(this.scene); else this.scene.remove(o.root || o); }
    this.extra = []; this.cast = null; G.missionPrompt = false; this.waits = [];
  }
  async start(m) {
    if (G.jobs && G.jobs.active) G.jobs.stop(null);
    this.active = m; G.hud.blips = [];
    const st = this.stats = { t0: G.time, money0: G.save.money, crashes: 0, top: 0, wanted: 0 };
    const onCr = (e) => { if (e.impact > 5 && (!e.v || e.v.driver === 'player')) st.crashes++; }; G.events.on('crash', onCr);
    const CH = { filature: 3, chantier: 4, rallye: 5, jasmin: 6 }[m.id];
    if (CH) { const c = CHAPTERS[CH - 1]; G.hud.chapter(`Chapitre ${c.n}`, c.title, c.sub); await this.wait(5); }
    G.hud.banner(m.title, 'Mission');
    let ok = false;
    try {
      await m.run(); ok = true;
      G.save.done[m.id] = true; if (m.id === 'brik') { G.save.local = G.save.local || {}; G.save.local.gabes = true; } writeSave();
      G.sfx.ok();
      if (m.id === 'cavale') setTimeout(() => G.hud.chapter('Chapitre 2', 'Les 24 gouvernorats', 'Prends le louage, livre la spécialité de 3 gouvernorats, puis reviens à Gabès.'), 3500);
    } catch (e) {
      if (!(e instanceof Abort)) console.error(e);
      G.sfx.bad(); G.hud.missionResult(false, m.title, [], null, e.message || '');
    }
    G.events.off('crash', onCr);
    if (ok) {
      const sec = Math.round(G.time - st.t0), earned = G.save.money - st.money0;
      const medal = st.crashes <= 1 && st.wanted === 0 ? 'or' : st.crashes <= 4 && st.wanted <= 1 ? 'argent' : 'bronze';
      G.save.medals = G.save.medals || {}; const rank = { bronze: 1, argent: 2, or: 3 };
      if (!G.save.medals[m.id] || rank[medal] > rank[G.save.medals[m.id]]) G.save.medals[m.id] = medal;
      writeSave();
      G.hud.missionResult(true, m.title, [['Temps', `${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, '0')} s`], ['Gains', `${earned >= 0 ? '+' : ''}${earned} DT`], ['Vitesse max', `${Math.round(st.top)} km/h`], ['Chocs', st.crashes], ['Police', st.wanted ? '★'.repeat(st.wanted) : 'aucune']], medal);
      if (G.social) G.social.missionDone(m, { medal });
    }
    this.cleanup(); this.active = null;
    if (ok && m.then) { const nx = this.STORY.find((x) => x.id === m.then); if (nx && !G.save.done[nx.id]) setTimeout(() => { if (!this.active) this.start(nx); }, 4500); }
  }
  next() { return this.STORY.find((m) => !G.save.done[m.id]); }
  locals() { return Object.keys(G.save.local || {}).filter((k) => k !== 'gabes').length; }
  ready(m) { return !!m && (!m.need || this.locals() >= m.need); }
  // ---------- per-frame ----------
  update(dt) {
    const pl = this.player, p = pl.vehicle ? pl.vehicle.pos : pl.pos;
    this.marker.rotation.y += dt; if (this.marker.arrow) this.marker.arrow.position.y = 4.2 + Math.sin(G.time * 3) * 0.3;
    if (this.timeLeft != null && !G.paused && !G.hud.dlg) { this.timeLeft -= dt; G.hud.timer(this.timeLeft); if (this.timeLeft <= 0) { this.timeLeft = null; this.fail('Le temps est écoulé.'); } }
    if (this.active) {
      this.updExtras(dt);
      if (this.stats) { const v = pl.vehicle; if (v) this.stats.top = Math.max(this.stats.top, v.speed * 3.6); this.stats.wanted = Math.max(this.stats.wanted, G.police ? G.police.level : 0); }
    }
    if (!G.hud.dlg) for (const w of this.waits.slice()) { let ok = false; try { ok = w.fn(dt); } catch (e) { console.error(e); } if (ok) { this.waits.splice(this.waits.indexOf(w), 1); w.res(); } }
    // givers
    const nx = this.next();
    G.missionPrompt = false;
    for (const [k, g] of Object.entries(this.givers)) {
      g.c.update(dt);
      const avail = !this.active && this.ready(nx) && nx.giver === k;
      g.icon.visible = avail || (k === 'hedi' && !this.active);
      g.icon.arrow.position.y = 2.6 + Math.sin(G.time * 3 + g.gv.x) * 0.15; g.icon.rotation.y += dt;
      const d2 = (p.x - g.gv.x) ** 2 + (p.z - g.gv.z) ** 2;
      if (d2 < 9 && !pl.vehicle && !this.active && !G.hud.dlg) {
        // face the player
        g.c.root.rotation.y = Math.atan2(p.x - g.gv.x, p.z - g.gv.z);
        G.missionPrompt = true;
        if (G.duo && G.duo.cur !== 'seddik') { G.hud.prompt(`Passe à <b>Seddik</b> (<kbd>X</kbd>) pour parler ${this.NAMES[k]}`); continue; }
        const travel = k === 'moncef' && (!this.zarga || G.save.done.cavale);
        G.hud.prompt(`<kbd>E</kbd> Parler ${this.NAMES[k]}` + (travel ? ' · <kbd>V</kbd> Voyager en louage' : ''));
        if (input.hit('KeyE')) { if (avail) this.start(nx); else this.chat(k); } else if (travel && input.hit('KeyV')) G.hud.toggleTunisia(true, true);
      }
    }
    if (!this.active && !G.hud.dlg && !this.taxi && !(G.jobs && G.jobs.active)) {
      G.hud.blips = Object.entries(this.givers).filter(([k]) => this.ready(nx) && nx.giver === k).map(([, g]) => ({ x: g.gv.x, z: g.gv.z, color: '#3fa9f5', r: 5 }));
      if (nx && !this._hint) { this._hint = nx.id; }
      const where = this.zarga ? { zohra: 'Zohra au Souk Jara', moncef: 'Moncef à la Station Louage', lamine: 'Lamine au Garage', hedi: 'Hédi au Café El Bahja' } : { zohra: 'la marchande du souk', hedi: 'le cafetier, au bout de la promenade' };
      const waiting = nx && !this.ready(nx);
      if (!nx || waiting) G.hud.blips.push({ x: this.givers.moncef.gv.x, z: this.givers.moncef.gv.z, color: '#3fa9f5', r: 5 });
      const n = this.locals();
      G.hud.objective(waiting ? `Chapitre 2 : livre la spécialité de <b>${nx.need} gouvernorats</b> (${n}/${nx.need}). À la <b>Station Louage</b>, à pied, appuie sur <kbd>V</kbd>.`
        : nx ? `Va voir <b>${where[nx.giver]}</b> (point bleu)`
          : this.zarga ? `Histoire terminée ! Continue la route : ${n}/24 spécialités livrées. Station Louage, touche <kbd>V</kbd>.`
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
      hedi: [['Hédi', 'Ya Seddik, ahla bik fi Gabès !', 'Seddik, bienvenue à Gabès !'], ['Hédi', 'El mobylette mte3i 9odem el 9ahwa, 5outhha.', 'Ma mobylette est devant le café, prends-la.'], ['Hédi', 'Appuie sur N pour voir la carte des 24 gouvernorats.', '']],
      zohra: [['Zohra', 'El brik mte3i a7la brik fi Gabès !', 'Mes briks sont les meilleurs de Gabès !']],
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
    this.waits = this.waits.filter((w) => w.p !== cool);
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
      { name: 'Sidi Boulbaba', x: 194, z: 186, px: 188.5, pz: 184 },
      { name: 'Port de Gabès', x: -194, z: 270, px: -188.5, pz: 268 },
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
        await this.until((dt) => { const dx = van.pos.x - c.root.position.x, dz = van.pos.z - c.root.position.z, d = Math.hypot(dx, dz); c.root.position.x += dx / d * 1.6 * dt; c.root.position.z += dz / d * 1.6 * dt; return d < 2.4; });
        c.root.visible = false; got++; G.sfx.door(); G.hud.toast(`Passager ${got}/3 à bord`);
      }
      G.hud.blips = [];
      await this.goTo(80, -236, 'Ramène les passagers à la <b>Station Louage</b>', 8);
      await this.until(() => van.speed < 1.5);
    } finally { G.events.off('crash', onCrash); }
    this.waits = this.waits.filter((w) => w.p !== watch); G.hud.meter(null);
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
    if (!this.taxi) { if (input.hit('KeyT') && !(G.jobs && G.jobs.active)) this.startTaxi(); else if (!this._taxiTip) { this._taxiTip = true; G.hud.toast('Tu conduis un taxi', 'Appuie sur T pour chercher des clients.'); } return; }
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
  // ---------- CHAPITRE 3 : la chute d'El Hadj Mansour ----------
  async mFilature() {
    await this.say([
      ['Hédi', 'Ya Seddik, ness l blayed lkol t7ki 3lik. Tawa wa9t Mansour.', 'Seddik, on parle de toi dans tout le pays. C’est le moment de s’occuper de Mansour.'],
      ['Hédi', 'Kamel, ra9el mte3ou, yhez wra9 mzawra fil camionnette.', 'Kamel, son homme de main, transporte de faux papiers dans sa camionnette bleue.'],
      ['Hédi', 'Tab3ou men b3id. Ken y9arreb barcha, yfi9 bik !', 'Suis-le de loin. Si tu t’approches trop, il te repère !'],
    ]);
    const tr = G.traffic, W = this.W;
    let best = null, bd = 1e9;
    for (const [a, b] of W.edges) { const d = Math.hypot((a.x + b.x) / 2 - this.player.pos.x, (a.z + b.z) / 2 - this.player.pos.z); if (d > 30 && d < bd) { bd = d; best = [a, b]; } }
    const van = new Vehicle(this.scene, 'camionnette', 0, 0, 0, { color: '#2f5d8a' });
    van.ai = { from: best[0], to: best[1], next: null, speed: 0, cruise: 10.5, honk: 0, bump: 0 };
    tr.place(van, best[0], best[1], 0.15); tr.list.push(van);
    this.extra.push({ remove: (sc) => { van.remove(sc); const i = tr.list.indexOf(van); if (i >= 0) tr.list.splice(i, 1); } });
    G.hud.setTarget(van.pos); G.hud.objective('Suis la <b>camionnette bleue de Kamel</b> sans te faire repérer');
    let sus = 0, t = 0;
    await this.until((dt) => {
      const p = this.player.vehicle ? this.player.vehicle.pos : this.player.pos, d = Math.hypot(p.x - van.pos.x, p.z - van.pos.z);
      t += dt; if (d < 12) sus += dt * 0.32; else sus = Math.max(0, sus - dt * 0.08);
      G.hud.meter('Discrétion', Math.max(0, 1 - sus)); G.hud.blips = [{ x: van.pos.x, z: van.pos.z, color: '#d6402c', r: 5 }];
      if (sus >= 1) this.fail('Kamel t’a repéré.');
      if (d > 95) this.fail('Tu as perdu la camionnette.');
      return t > 70;
    });
    van.ai.cruise = 0; G.hud.meter(null); G.hud.blips = [];
    G.hud.bubble(van.root, 'Hna nest7a…', 'Bon, je m’arrête ici…', 3);
    await this.until(() => van.ai.speed < 0.3);
    await this.goTo(van.pos.x, van.pos.z, 'Kamel s’est arrêté. Approche-toi <b>à pied</b> de la camionnette', 4.5, true);
    await this.say([
      ['Seddik', 'Wra9 mte3 karhbet baba… w esm Mansour 3lihom.', 'Les papiers de la voiture de mon père… avec le nom de Mansour dessus.'],
      ['Seddik', 'Sawwartou lkol. Lamine lazmou ychouf hedha.', 'Je prends tout en photo. Lamine doit voir ça.'],
    ]);
    addMoney(120); G.sfx.coin();
  }
  async mCourse() {
    await this.say([
      ['Lamine', 'Slim, weld Mansour, y9oul elli La Rouge ma3adch tejri.', 'Slim, le fils de Mansour, dit que La Rouge ne roule plus comme avant.'],
      ['Lamine', 'Dar el Corniche fi d9i9a w 45 tsenya. Warrih chkoun Seddik !', 'Il a fait le tour de la Corniche en 1 min 45. Montre-lui qui est Seddik !'],
    ]);
    if (this.player.vehicle !== this.rouge) {
      await this.goTo(this.rouge.pos.x, this.rouge.pos.z, 'Monte dans <b>La Rouge</b>', 4);
      await this.until(() => this.player.vehicle === this.rouge);
    }
    const cps = [[120, -40], [40, -40], [40, 120], [-40, 200], [-40, 280], [120, 280], [200, 200], [200, 40], [160, -40]];
    G.hud.banner('3… 2… 1… Yalla !', 'La course de la Corniche', '#c8102e');
    await this.wait(1.5);
    this.timeLeft = 105;
    for (let i = 0; i < cps.length; i++) {
      G.hud.blips = cps.slice(i + 1, i + 3).map(([x, z]) => ({ x, z, color: '#f2c21b', r: 4 }));
      await this.goTo(cps[i][0], cps[i][1], `Course : point ${i + 1}/${cps.length}`, 10);
      G.sfx.coin();
    }
    const left = this.timeLeft; this.timeLeft = null; G.hud.timer(null); G.hud.blips = [];
    await this.say([
      ['Lamine', 'Ya3ychek ! Slim yebki tawa !', `Bravo ! Il te restait ${Math.round(left)} secondes. Slim n’en revient pas !`],
      ['Lamine', 'Zohra t7eb t7allik. 9alet "el youm youm el 7a9".', 'Zohra veut te voir. Elle a dit : « Aujourd’hui, c’est le jour de vérité. »'],
    ]);
    addMoney(150 + Math.round(left)); G.sfx.coin();
  }
  async mVerite() {
    await this.say([
      ['Zohra', 'Ya wlidi, el 7ouma lkol ma3ak. Lamine 3andou el wasl, w enti 3andek el tsawer.', 'Mon fils, tout le quartier est avec toi. Lamine a le reçu, et toi tu as les photos.'],
      ['Zohra', 'Lem el chouhoud fil louage, w ija l blasset el Magana.', 'Rassemble les témoins dans le louage et viens à la Place de l’Horloge.'],
      ['Zohra', 'El commissaire j7dhid. Ma y7ebbech Mansour.', 'Le nouveau commissaire est honnête. Il n’aime pas Mansour.'],
    ]);
    const van = new Vehicle(this.scene, 'louage', -122.5, -152, Math.PI, {}); this.extra.push(van);
    await this.goTo(-122.5, -152, 'Monte dans le <b>louage</b>', 3.5);
    await this.until(() => this.player.vehicle === van);
    const stops = [['Lamine', PLACES.garage.x, PLACES.garage.z], ['Moncef', PLACES.station.x, PLACES.station.z], ['Hédi', PLACES.cafe.x, PLACES.cafe.z - 4]];
    let n = 0;
    for (const [who, x, z] of stops) {
      await this.goTo(x, z, `Témoin ${n + 1}/3 : va chercher <b>${who}</b>`, 12);
      await this.until(() => van.speed < 1.5 || this.player.vehicle !== van);
      n++; G.sfx.door(); G.hud.toast(`${who} est monté dans le louage`, `${n}/3 témoins`);
    }
    await this.goTo(PLACES.place.x, PLACES.place.z, 'Direction la <b>Place de l’Horloge</b>', 18);
    await this.until(() => van.speed < 1.5 || this.player.vehicle !== van);
    const p = van.pos, sh = Math.sin(van.h), ch = Math.cos(van.h);
    const mansour = new Character({ shirt: '#f4f1ea', shirt2: '#3a2f25', pants: '#3a2f25', skin: '#b07a52', hair: '#d8d4cc', shoes: '#111', hat: 'chechia' });
    mansour.root.position.set(p.x + sh * 7, 0.15, p.z + ch * 7); mansour.root.rotation.y = van.h + Math.PI; this.scene.add(mansour.root); this.extra.push(mansour);
    const cops = [-1.6, 1.6].map((o) => { const c = new Character(LOOKS.police); c.root.position.set(p.x + sh * 8.5 + ch * o, 0.15, p.z + ch * 8.5 - sh * o); c.root.rotation.y = van.h + Math.PI; this.scene.add(c.root); this.extra.push(c); return c; });
    this.cast = { 'El Hadj Mansour': mansour.root, 'Le commissaire': cops[0].root };
    await this.say([
      ['El Hadj Mansour', 'Seddik ! Ched lsanek ! Kol chay fi Gabès mte3i !', 'Seddik ! Tais-toi ! Tout, à Gabès, m’appartient !'],
      ['Lamine', 'Hedha el wasl : bou Seddik 5allas kol chay.', 'Voici le reçu : le père de Seddik avait tout remboursé.'],
      ['Seddik', 'W hedhom tsawer el wra9 el mzawra.', 'Et voici les photos des faux papiers.'],
      ['Le commissaire', 'Ya Hadj Mansour, et3adda m3ana lel markaz.', 'Hadj Mansour, vous nous suivez au poste.'],
      ['Zohra', 'Gabès rja3et l wledha. Ya3ychek ya Gladiateur !', 'Gabès est rendue à ses enfants. Merci, Gladiateur !'],
    ]);
    await this.say([
      ['El Hadj Mansour', 'Tod7ek ya Seddik ? Ena ken 3abd. El ras fil Berges.', 'Tu crois avoir gagné, Seddik ? Je n’étais qu’un serviteur. La tête, elle est aux Berges.'],
      ['Zohra', 'El Berges… el tours mte3 Belkhodja ?', 'Les Berges… les tours de Belkhodja ?'],
    ]);
    addMoney(300); G.sfx.coin();
    G.hud.banner('El Hadj Mansour est arrêté', '+300 DT · Chapitre 3 terminé', '#f2c21b');
    setTimeout(() => G.hud.toast('Chapitre 4 débloqué', 'Hédi t’attend au Café El Bahja.'), 5000);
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
    this.waits = this.waits.filter((w) => w.p !== cool);
    this.timeLeft = null; G.hud.timer(null); G.hud.meter(null);
    await this.say([
      ['Le cafetier', 'Bnin barcha ! Ya 3aychek.', 'Délicieux ! Merci beaucoup.'],
      ['Le cafetier', '', `À ${V.fr}, on dit : ${V.fait || 'reviens nous voir !'}`],
    ]);
    const gain = 30 + Math.round(fresh * 15);
    addMoney(gain); G.sfx.coin();
    G.save.local = G.save.local || {}; G.save.local[V.id] = true;
    const n = GOVS.filter((g) => G.save.local[g.id]).length;
    if (V.region === 'Gabès') { G.hud.banner(`${V.fr} : spécialité livrée`, `+${gain} DT · Région de Gabès`, '#f2c21b'); return; }
    G.hud.banner(`${V.fr} : spécialité livrée`, `+${gain} DT · ${n} gouvernorat${n > 1 ? 's' : ''} sur 24`, '#f2c21b');
    if (n >= 24 && !G.save.ambassadeur) { G.save.ambassadeur = true; writeSave(); await this.wait(3.5); addMoney(500); G.hud.banner('Ambassadeur des 24 gouvernorats', '+500 DT · Tu as goûté toute la Tunisie !', '#c8102e'); }
    else if (n === 3 && !G.save.done.filature) { await this.wait(3.5); G.hud.toast('Chapitre 3 débloqué', 'Rentre à Gabès : Hédi t’attend au Café El Bahja.'); }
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

installStory(Missions);
