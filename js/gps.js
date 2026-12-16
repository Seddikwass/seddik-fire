// GPS: shortest way along the streets to the mission target, or to a waypoint picked on the map.
import { G } from './game.js';

function nearest(W, x, z) {
  let best = null, bd = 1e18;
  for (const n of W.nodes.values()) { const d = (n.x - x) ** 2 + (n.z - z) ** 2; if (d < bd) { bd = d; best = n; } }
  return best;
}
export function route(W, from, to) {
  const a = nearest(W, from.x, from.z), b = nearest(W, to.x, to.z);
  if (!a || !b) return [];
  const dist = new Map([[a.key, 0]]), prev = new Map(), done = new Set(), open = [a.key];
  while (open.length) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (dist.get(open[i]) < dist.get(open[bi])) bi = i;
    const k = open.splice(bi, 1)[0]; if (done.has(k)) continue; done.add(k);
    if (k === b.key) break;
    const n = W.nodes.get(k);
    for (const mk of n.nbrs) {
      if (done.has(mk)) continue;
      const m = W.nodes.get(mk), d = dist.get(k) + Math.hypot(m.x - n.x, m.z - n.z);
      if (d < (dist.get(mk) ?? Infinity)) { dist.set(mk, d); prev.set(mk, k); open.push(mk); }
    }
  }
  const path = []; let k = b.key;
  while (k) { const n = W.nodes.get(k); path.unshift({ x: n.x, z: n.z }); if (k === a.key) break; k = prev.get(k); }
  if (path.length && path[0] && (path[0].x !== a.x || path[0].z !== a.z)) return [from, to];
  return [{ x: from.x, z: from.z }, ...path, { x: to.x, z: to.z }];
}

export class Gps {
  constructor(W) { this.W = W; this.path = []; this.t = 0; this.key = ''; this.waypoint = null; }
  goal() { return G.hud.target || this.waypoint; }
  update(dt, p) {
    const g = this.goal();
    if (!g) { this.path = []; return; }
    if (this.waypoint && !G.hud.target && (g.x - p.x) ** 2 + (g.z - p.z) ** 2 < 12 * 12) { this.waypoint = null; G.hud.toast('Repère atteint', ''); this.path = []; return; }
    this.t -= dt;
    const key = Math.round(g.x) + ',' + Math.round(g.z);
    if (this.t <= 0 || key !== this.key) { this.t = 0.6; this.key = key; this.path = route(this.W, p, g); }
    else if (this.path.length) this.path[0] = { x: p.x, z: p.z };
  }
  draw(c, X, Y, width, color = '#b05cff') {
    if (this.path.length < 2) return;
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    for (const [w, col] of [[width + 3, 'rgba(0,0,0,.45)'], [width, color]]) {
      c.strokeStyle = col; c.lineWidth = w; c.beginPath();
      this.path.forEach((q, i) => (i ? c.lineTo(X(q.x), Y(q.z)) : c.moveTo(X(q.x), Y(q.z))));
      c.stroke();
    }
    c.restore();
  }
}
