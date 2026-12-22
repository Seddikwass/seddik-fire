// City traffic on the road graph + police pursuit
import * as THREE from 'three';
import { G } from './game.js';
import { Vehicle } from './vehicles.js';
import { rng, pick, clamp, wrapAngle } from './util.js';

const LANE = 3;
const HONK = [['Zid ya m3allem !', 'Avance, chef !'], ['Ech nestanna fik ?', "On t'attend ou quoi ?"], ['Ya sidi, a5la triq !', 'Monsieur, libère la route !']];

export class Traffic {
  constructor(scene, W, count) {
    this.scene = scene; this.W = W; this.r = rng(4242); this.list = [];
    const types = ['citadine', 'citadine', 'citadine', 'taxi', 'taxi', 'louage', 'camionnette', 'citadine'];
    for (let i = 0; i < count; i++) {
      const [a, b] = this.r() < 0.5 ? pick(W.edges, this.r) : pick(W.edges, this.r).slice().reverse();
      const v = new Vehicle(scene, pick(types, this.r), 0, 0, 0);
      v.ai = { from: a, to: b, next: null, speed: 0, cruise: 9 + this.r() * 5, honk: 0, bump: 0 }; v.addDriver(this.r);
      this.place(v, a, b, 0.2 + this.r() * 0.6);
      this.list.push(v);
    }
  }
  place(v, a, b, t) {
    const dx = Math.sign(b.x - a.x), dz = Math.sign(b.z - a.z);
    v.pos.set(a.x + (b.x - a.x) * t - dz * LANE, 0, a.z + (b.z - a.z) * t + dx * LANE);
    v.h = Math.atan2(dx, dz); v.vel.set(0, 0, 0); v.ai.from = a; v.ai.to = b; v.ai.next = null; v.ai.speed = 0;
    v.root.position.copy(v.pos);
  }
  nextNode(cur, prev) {
    const opts = cur.nbrs.filter((k) => k !== prev.key);
    return this.W.nodes.get(pick(opts.length ? opts : cur.nbrs, this.r));
  }
  respawnNear(v, focus) {
    for (let k = 0; k < 10; k++) {
      const [a, b] = pick(this.W.edges, this.r);
      const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, d = Math.hypot(mx - focus.x, mz - focus.z);
      if (d > 90 && d < 200) { if (this.r() < 0.5) this.place(v, a, b, 0.3 + this.r() * 0.4); else this.place(v, b, a, 0.3 + this.r() * 0.4); return; }
    }
  }
  update(dt, focus) {
    const W = this.W, player = G.player;
    for (const v of this.list) {
      const ai = v.ai;
      if ((v.pos.x - focus.x) ** 2 + (v.pos.z - focus.z) ** 2 > 230 * 230) { this.respawnNear(v, focus); continue; }
      v.root.visible = true;
      if (ai.bump > 0) { ai.bump -= dt; v.idle(dt); v.physics(dt, W); v.sync(dt, W); continue; }
      const a = ai.from, b = ai.to;
      const dx = Math.sign(b.x - a.x), dz = Math.sign(b.z - a.z), rx = -dz, rz = dx;
      const s = (v.pos.x - a.x) * dx + (v.pos.z - a.z) * dz;
      if (!ai.next && s > 50) ai.next = this.nextNode(b, a);
      if (ai.next && s > 77) { ai.from = b; ai.to = ai.next; ai.next = null; continue; }
      const look = 9 + ai.speed * 0.3;
      let tx, tz;
      if (s + look < 74 || !ai.next) { tx = a.x + dx * (s + look) + rx * LANE; tz = a.z + dz * (s + look) + rz * LANE; }
      else {
        const n = ai.next, ndx = Math.sign(n.x - b.x), ndz = Math.sign(n.z - b.z), over = s + look - 74;
        tx = b.x + ndx * (over - 2) - ndz * LANE; tz = b.z + ndz * (over - 2) + ndx * LANE;
      }
      let desired = ai.cruise;
      const turning = ai.next && s > 55 && (Math.sign(ai.next.x - b.x) !== dx || Math.sign(ai.next.z - b.z) !== dz);
      if (turning) desired = Math.min(desired, 6);
      // obstacles in front
      const fx = Math.sin(v.h), fz = Math.cos(v.h);
      let block = null, bestAlong = 99;
      const consider = (ox, oz, who) => {
        const qx = ox - v.pos.x, qz = oz - v.pos.z, along = qx * fx + qz * fz, lat = Math.abs(qx * fz - qz * fx);
        if (along > 0 && along < 16 && lat < 1.9 && along < bestAlong) { bestAlong = along; block = who; }
      };
      for (const o of G.vehicles) if (o !== v) consider(o.pos.x, o.pos.z, o);
      if (player && !player.vehicle) consider(player.pos.x, player.pos.z, 'walker');
      if (block) desired = Math.min(desired, Math.max(0, (bestAlong - 5.5) * 1.3));
      ai.speed += clamp(desired - ai.speed, -11 * dt, 5 * dt);
      const want = Math.atan2(tx - v.pos.x, tz - v.pos.z);
      v.h += clamp(wrapAngle(want - v.h), -1.9 * dt, 1.9 * dt) * Math.min(1, 0.3 + ai.speed / 6);
      v.steer = clamp(wrapAngle(want - v.h) * 2, -0.5, 0.5);
      v.vel.set(Math.sin(v.h) * ai.speed, 0, Math.cos(v.h) * ai.speed);
      v.physics(dt, W);
      v.sync(dt, W);
      // honk at a player blocking the way
      if (block && (block === 'walker' || block.driver === 'player') && ai.speed < 0.5) {
        ai.honk += dt;
        if (ai.honk > 2.5) { ai.honk = -4; if (G.sfx) G.sfx.horn(v.pos, v.type === 'louage'); if (G.hud) G.hud.bubble(v.root, ...pick(HONK, this.r), 2.2); }
      } else ai.honk = Math.min(ai.honk, 0) + dt * 0.5;
    }
  }
}

// ---------------- Police ----------------
const COP_LINES = [['Wa9ef ! Police !', 'Arrête-toi ! Police !'], ['Ma tharebch ya Seddik !', 'Ne t’enfuis pas, Seddik !'], ['Arka7 3al jnab !', 'Range-toi sur le côté !']];
export class Police {
  constructor(scene, W) { this.scene = scene; this.W = W; this.cars = []; this.level = 0; this.calm = 0; this.bust = 0; this.r = rng(99); this.talk = 0; this.cool = 0; }
  raise(n, reason) {
    const old = this.level; if (!this.level) this.cool = 0; this.level = clamp(Math.max(this.level, n), 0, 5); this.calm = 0;
    if (this.level > old && G.hud) G.hud.toast(`Police : niveau de recherche ${this.level}`, reason || '', 'alert');
  }
  add(n) { this.raise(this.level + n); }
  clear() { this.level = 0; this.calm = 0; for (const c of this.cars) c.sirenOn = false; }
  spawnCar(focus) {
    for (let k = 0; k < 20; k++) {
      const [a, b] = pick(this.W.edges, this.r); const t = 0.3 + this.r() * 0.4;
      const x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, d = Math.hypot(x - focus.x, z - focus.z);
      if (d < 100 || d > 180) continue;
      const v = new Vehicle(this.scene, 'police', x, z, Math.atan2(focus.x - x, focus.z - z)); v.addDriver();
      v.cop = { stuck: 0, rev: 0 }; v.sirenOn = true; this.cars.push(v); return v;
    }
  }
  nearestNode(x, z) {
    let best = null, bd = 1e9;
    for (const n of this.W.nodes.values()) { const d = (n.x - x) ** 2 + (n.z - z) ** 2; if (d < bd) { bd = d; best = n; } }
    return best;
  }
  route(from, to) { // BFS next hop
    if (from === to) return to;
    const prev = new Map([[from.key, null]]), q = [from];
    while (q.length) { const n = q.shift(); if (n === to) break; for (const k of n.nbrs) if (!prev.has(k)) { prev.set(k, n.key); q.push(this.W.nodes.get(k)); } }
    let cur = to.key; if (!prev.has(cur)) return to;
    while (prev.get(cur) && prev.get(cur) !== from.key) cur = prev.get(cur);
    return this.W.nodes.get(cur);
  }
  update(dt, player) {
    const W = this.W, focus = player.vehicle ? player.vehicle.pos : player.pos;
    this.talk -= dt;
    if (this.level > 0) {
      this.cool -= dt;
      if (this.cars.length < this.level + (this.level > 2 ? 1 : 0) + (this.level > 4 ? 2 : 0) && this.cool <= 0) { this.spawnCar(focus); this.cool = this.cars.length ? 4 : 1; }
      let nearest = 1e9, seen = false;
      for (const c of this.cars) {
        const d = Math.hypot(c.pos.x - focus.x, c.pos.z - focus.z); nearest = Math.min(nearest, d);
        if (d < 90 && this.W.colliders.rayFrac(c.pos.x, c.pos.z, focus.x, focus.z, 1.5, 1.5) >= 1) seen = true;
      }
      if (nearest > 90 || (!seen && nearest > 40)) { this.calm += dt; if (this.calm > 9 + this.level * 2) { this.clear(); if (G.hud) G.hud.toast('Tu as semé la police', 'Plus personne ne te recherche.', 'ok'); if (G.events) G.events.emit('lostCops'); } }
      else this.calm = Math.max(0, this.calm - dt * 2);
      const foot = !player.vehicle, ps = foot ? player.moveSpeed : player.vehicle.speed;
      const armed = G.weapons && G.save.arms && G.save.arms.cur !== 'poings' && this.level >= 2;
      if (!armed && nearest < (foot ? 9 : 7) && ps < (foot ? 5 : 2.5)) { this.bust += dt; if (this.bust > 2.2) { this.bust = 0; if (G.events) G.events.emit('busted'); } }
      else this.bust = Math.max(0, this.bust - dt);
      if (nearest < 30 && this.talk <= 0 && G.hud) { const c = this.cars[0]; this.talk = 6; G.hud.bubble(c.root, ...pick(COP_LINES, this.r), 2.5); }
    }
    for (let i = this.cars.length - 1; i >= 0; i--) {
      const c = this.cars[i];
      const dist = Math.hypot(c.pos.x - focus.x, c.pos.z - focus.z);
      if (this.level === 0) { if (dist > 140) { c.remove(this.scene); this.cars.splice(i, 1); continue; } c.drive(0, 0, true, dt); c.physics(dt, W); c.sync(dt, W); continue; }
      let tx = focus.x, tz = focus.z;
      const los = W.colliders.rayFrac(c.pos.x, c.pos.z, focus.x, focus.z, 1, 1) >= 1;
      if (!los || dist > 60) { const n = this.route(this.nearestNode(c.pos.x, c.pos.z), this.nearestNode(focus.x, focus.z)); if (Math.hypot(n.x - c.pos.x, n.z - c.pos.z) > 8 || !los) { tx = n.x; tz = n.z; } }
      const want = Math.atan2(tx - c.pos.x, tz - c.pos.z), diff = wrapAngle(want - c.h);
      if (dist < (player.vehicle ? 7 : 9) && c.cop.rev <= 0) { c.drive(0, 0, true, dt); c.vel.multiplyScalar(Math.exp(-4 * dt)); }
      else if (c.cop.rev > 0) { c.cop.rev -= dt; c.drive(-1, -Math.sign(diff), false, dt); }
      else {
        const st = clamp(diff * 2.2, -1, 1), slow = dist < 12 ? 0.4 : Math.abs(diff) > 1.2 ? 0.5 : 1;
        c.drive(slow, st, Math.abs(diff) > 1.6 && c.speed > 12, dt);
        if (c.speed < 1.5) { c.cop.stuck += dt; if (c.cop.stuck > 1.4) { c.cop.stuck = 0; c.cop.rev = 1.1; } } else c.cop.stuck = 0;
      }
      c.physics(dt, W); c.sync(dt, W);
      if (dist > 230) { c.remove(this.scene); this.cars.splice(i, 1); }
    }
  }
}
