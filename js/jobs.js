// Side jobs, started from the phone: food delivery rounds and a checkpoint time trial through the city.
import { G, addMoney, writeSave } from './game.js';
import { makeMarker } from './missions.js';

const SHOPS = ['Lablabi chez Hamadi', 'Fricassé Bab El Bhar', 'Pâtisserie El Yasmine', 'Mlewi de Lalla Fatma', 'Kafteji du Marché', 'Bambalouni de la Corniche'];
const CLIENTS = ['un étudiant', 'Tante Mbarka', 'le coiffeur du coin', 'une famille', 'le gardien de l’école', 'deux footballeurs', 'le pharmacien de garde'];
const ROUND = 5;

export class Jobs {
  constructor(scene, W) {
    this.W = W; this.active = null;
    this.marker = makeMarker(0x3fbf6a); scene.add(this.marker);
    this.next = makeMarker(0x9be7b4); this.next.scale.setScalar(0.6); scene.add(this.next);
    if (!G.save.chrono) G.save.chrono = {};
  }
  where() { const pl = G.player; return pl.vehicle ? pl.vehicle.pos : pl.pos; }
  start(kind) {
    if (G.missions && (G.missions.active || G.missions.taxi)) return 'busy';
    if (this.active) this.stop(null);
    if (!G.player.vehicle) return 'car';
    this.active = { kind, t: 0, n: 0, earned: 0 };
    if (kind === 'livraison') { G.hud.banner('Livreur de quartier', `${ROUND} commandes à livrer, vite et chaud`, '#3fbf6a'); this.order(); }
    else this.circuit();
    return 'ok';
  }
  stop(msg, good = false) {
    const a = this.active; if (!a) return;
    this.active = null; this.marker.visible = false; this.next.visible = false;
    G.hud.setTarget(null); G.hud.timer(null); G.hud.objective(null); G.hud.blips = [];
    if (msg) { G.hud.banner(msg, a.earned ? `+${a.earned} DT gagnés` : '', good ? '#3fbf6a' : '#d6402c'); (good ? G.sfx.ok : G.sfx.bad).call(G.sfx); }
  }
  // ---------- delivery round ----------
  order() {
    const a = this.active, p = this.where(), W = this.W;
    let best = null;
    for (let k = 0; k < 40; k++) { const q = W.randomRoadPoint(Math.random), d = Math.hypot(q.x - p.x, q.z - p.z); if (d > 140 && d < 360) { best = q; break; } if (!best || Math.abs(d - 220) < Math.abs(Math.hypot(best.x - p.x, best.z - p.z) - 220)) best = q; }
    const d = Math.hypot(best.x - p.x, best.z - p.z);
    a.goal = { x: best.x, z: best.z }; a.left = 22 + d / 8.5; a.full = a.left; a.n++;
    a.shop = SHOPS[Math.floor(Math.random() * SHOPS.length)]; a.client = CLIENTS[Math.floor(Math.random() * CLIENTS.length)];
    this.show(a.goal, 6); G.hud.objective(`Commande ${a.n}/${ROUND} : apporte le repas de <b>${a.shop}</b> à ${a.client} (point vert)`);
    G.hud.toast(`Nouvelle commande ${a.n}/${ROUND}`, `${a.shop} · ${Math.round(d)} m`);
  }
  // ---------- time trial ----------
  circuit() {
    const a = this.active, W = this.W, p = this.where();
    let cur = null, bd = Infinity;
    for (const n of W.nodes.values()) { const d = (n.x - p.x) ** 2 + (n.z - p.z) ** 2; if (d < bd) { bd = d; cur = n; } }
    const pts = []; let prev = null, len = 0, last = { x: p.x, z: p.z };
    for (let k = 0; k < 10 && cur; k++) {
      const opts = cur.nbrs.map((key) => W.nodes.get(key)).filter((n) => n && n !== prev && !pts.includes(n));
      if (!opts.length) break;
      const nx = opts[Math.floor(Math.random() * opts.length)];
      prev = cur; cur = nx; pts.push(nx); len += Math.hypot(nx.x - last.x, nx.z - last.z); last = nx;
    }
    a.pts = pts.map((n) => ({ x: n.x, z: n.z })); a.i = 0; a.len = len;
    a.gold = Math.round(len / 21); a.silver = Math.round(len / 16); a.bronze = Math.round(len / 12);
    const key = G.ville ? G.ville.id : 'zarga', best = G.save.chrono[key];
    G.hud.banner('Contre-la-montre', `${a.pts.length} portes · or en ${a.gold} s${best ? ` · ton record : ${best.toFixed(1)} s` : ''}`, '#f2c21b');
    this.gate();
  }
  gate() {
    const a = this.active, g = a.pts[a.i];
    this.show(g, 9);
    const n2 = a.pts[a.i + 1]; this.next.visible = !!n2; if (n2) this.next.position.set(n2.x, this.W.heightAt(n2.x, n2.z), n2.z);
    G.hud.objective(`Contre-la-montre : porte <b>${a.i + 1}/${a.pts.length}</b> · or ${a.gold} s · argent ${a.silver} s · bronze ${a.bronze} s`);
    G.hud.blips = a.pts.slice(a.i, a.i + 3).map((q, k) => ({ x: q.x, z: q.z, color: k ? '#9be7b4' : '#3fbf6a', r: k ? 3 : 4.5 }));
  }
  show(g, r) { this.marker.position.set(g.x, this.W.heightAt(g.x, g.z), g.z); this.marker.scale.setScalar(r / 6 + 0.4); this.marker.visible = true; this.marker.r = r; G.hud.setTarget(g); }
  update(dt) {
    this.marker.rotation.y += dt; this.next.rotation.y -= dt;
    const a = this.active; if (!a || G.hud.dlg) return;
    if (G.missions && G.missions.active) return this.stop('Boulot interrompu');
    const v = G.player.vehicle, p = this.where();
    a.t += dt;
    if (a.kind === 'livraison') {
      if (!v) { a.off = (a.off || 0) + dt; if (a.off > 12) return this.stop('Tu as laissé le scooter… commande annulée'); } else a.off = 0;
      a.left -= dt; G.hud.timer(a.left);
      if (a.left <= 0) return this.stop('Commande arrivée froide : la tournée s’arrête', a.earned > 0);
      const g = a.goal;
      if ((p.x - g.x) ** 2 + (p.z - g.z) ** 2 < 36 && (!v || v.speed < 9)) {
        const tip = Math.round(8 * a.left / a.full), pay = 12 + tip + Math.round(a.full / 6);
        addMoney(pay); a.earned += pay; G.sfx.coin(); G.hud.toast(`Livré à ${a.client}`, `+${pay} DT${tip >= 4 ? ' · gros pourboire !' : ''}`);
        if (a.n >= ROUND) { addMoney(40); a.earned += 40; G.save.livraisons = (G.save.livraisons || 0) + 1; writeSave(); return this.stop(`Tournée terminée (${G.save.livraisons})`, true); }
        this.order();
      }
    } else {
      G.hud.timer(a.t);
      const g = a.pts[a.i];
      if ((p.x - g.x) ** 2 + (p.z - g.z) ** 2 < 81) {
        G.sfx.tone(880 + a.i * 40, 0.12, 'triangle', 0.1);
        a.i++;
        if (a.i >= a.pts.length) return this.finishTrial();
        this.gate();
      }
      if (a.t > a.bronze * 2.2) this.stop('Trop lent : le contre-la-montre s’arrête');
    }
  }
  finishTrial() {
    const a = this.active, t = a.t, key = G.ville ? G.ville.id : 'zarga';
    const medal = t <= a.gold ? ['or', 120] : t <= a.silver ? ['argent', 70] : t <= a.bronze ? ['bronze', 35] : null;
    const best = G.save.chrono[key]; const rec = !best || t < best; if (rec) G.save.chrono[key] = Math.round(t * 10) / 10;
    if (medal) { addMoney(medal[1]); a.earned += medal[1]; }
    writeSave();
    this.stop(`${t.toFixed(1)} s · ${medal ? 'médaille d’' + medal[0] : 'pas de médaille'}${rec ? ' · nouveau record !' : ''}`, !!medal);
  }
}
