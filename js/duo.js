// Le duo (comme Lucia et Jason dans GTA 6) : après « En direct de la médina », on peut passer de Seddik à
// Yasmine, la journaliste de Tounsigram, et inversement (touche X, ou app Duo du téléphone).
// Le personnage qu'on quitte reste là où il était, et vit sa vie en attendant.
import { G, writeSave } from './game.js';
import { Character, HEROES, loadHeroModel } from './people.js';
import { PLACES } from './world.js';

export const YASMINE = { shirt: '#ff3d6e', shirt2: '#f4f1ea', pants: '#223049', skin: '#c68d64', hair: '#1a1210', shoes: '#f0f0f0', heroKey: 'yasmine' };
export const NAMES = { seddik: 'Seddik', yasmine: 'Yasmine' };

export class Duo {
  constructor(scene, W, player) {
    this.scene = scene; this.W = W; this.player = player; this.cur = 'seddik';
    this.chars = { seddik: player.c };
    const s = PLACES.souk, x = s.x + 14, z = s.z + 9.5;
    this.spot = { yasmine: { x, z, h: Math.PI } };
    this.enabled = !!(G.ville && G.ville.id === 'zarga');
    if (this.enabled) this.place('yasmine');
    // Yasmine : vrai personnage Mixamo (chargé en arrière-plan, remplace la silhouette dès qu'il est prêt)
    if (this.enabled) loadHeroModel('yasmine').then((H) => { if (H) this.upgrade = true; });
  }
  unlocked() { return this.enabled && !!G.save.done.live; }
  place(k) {
    if (!this.chars[k]) { this.chars[k] = new Character(k === 'yasmine' ? YASMINE : null); this.scene.add(this.chars[k].root); }
    const c = this.chars[k], p = this.spot[k];
    c.root.position.set(p.x, this.W.heightAt(p.x, p.z), p.z); c.root.rotation.set(0, p.h, 0); c.play('Idle', 0.2);
  }
  // raison pour laquelle on ne peut pas changer maintenant (ou null)
  blocked() {
    if (this.allow) return null; // une mission demande de changer maintenant
    if (!this.unlocked()) return 'Yasmine rejoint l’histoire au chapitre 4 (« En direct de la médina »).';
    if (G.missions && G.missions.active) return 'Termine d’abord la mission en cours.';
    if (this.player.vehicle) return 'Descends d’abord du véhicule.';
    if (G.police && G.police.level) return 'Sème d’abord la police.';
    if (G.jobs && G.jobs.active) return 'Arrête d’abord ton boulot en cours.';
    return null;
  }
  swap() {
    const why = this.blocked(); if (why) { G.hud.toast('Changement impossible', why, 'alert'); return false; }
    const pl = this.player, from = this.cur, to = from === 'seddik' ? 'yasmine' : 'seddik';
    // celui qu'on quitte reste sur place
    this.spot[from] = { x: pl.pos.x, z: pl.pos.z, h: pl.heading };
    const old = pl.c; old.play('Idle', 0.2); old.root.rotation.set(0, pl.heading, 0);
    if (!this.chars[to]) this.place(to);
    const nc = this.chars[to], sp = this.spot[to];
    pl.c = nc; pl.pos.set(sp.x, this.W.heightAt(sp.x, sp.z), sp.z); pl.heading = sp.h; pl.moveSpeed = 0; pl._clap = false; nc.root.visible = true;
    if (this.allow && this.onSwap) { const f = this.onSwap; this.onSwap = null; f(to); }
    this.allow = false;
    this.cur = to; G.camSnap = true;
    let fx = document.getElementById('duofx'); if (!fx) { fx = document.createElement('div'); fx.id = 'duofx'; document.body.appendChild(fx); }
    fx.innerHTML = `<b>${NAMES[to]}</b><small>${to === 'yasmine' ? 'La journaliste · @yasmine.gabes' : 'Le Gladiateur · @seddik.gladiator'}</small>`;
    fx.classList.remove('on'); void fx.offsetWidth; fx.classList.add('on');
    G.sfx && G.sfx.ok && G.sfx.ok();
    if (to === 'yasmine' && !G.save.duoTip) { G.save.duoTip = 1; writeSave(); setTimeout(() => G.hud.toast('Tu joues Yasmine', 'Elle a ses propres Rencontres (« ? » jaune). Les missions de l’histoire se font avec Seddik.'), 1200); }
    return true;
  }
  update(dt) {
    if (!this.enabled) return;
    if (this.upgrade && this.chars.yasmine && !this.chars.yasmine.mocap && this.cur !== 'yasmine') {
      this.upgrade = false; const old = this.chars.yasmine; this.scene.remove(old.root);
      const c = (this.chars.yasmine = new Character(YASMINE)); this.scene.add(c.root);
      c.root.position.copy(old.root.position); c.root.rotation.copy(old.root.rotation); c.play('Idle', 0);
    }
    const other = this.cur === 'seddik' ? 'yasmine' : 'seddik', c = this.chars[other];
    if (!c) return;
    c.root.visible = !this.hidden && (other === 'seddik' || this.unlocked());
    c.update(dt);
    if (!this._tip && this.unlocked()) { this._tip = 1; if (!G.save.duoUnlock && this.cur === 'seddik') { G.save.duoUnlock = 1; writeSave(); setTimeout(() => G.hud.toast('Nouveau : le duo', 'Appuie sur X (ou app Duo du téléphone) pour jouer Yasmine.'), 6000); } }
  }
}
