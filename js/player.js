// Seddik: on foot and at the wheel
import * as THREE from 'three';
import { G } from './game.js';
import { Character, LOOKS, HERO } from './people.js';
import { input } from './input.js';
import { clamp, wrapAngle, pick, lerp } from './util.js';

const JACK = [['Hé ! Hedhi karhbti !', "Hé ! C'est ma voiture !"], ['Ya sarra9 !', 'Au voleur !'], ['Taw nkallem el police !', "J'appelle la police !"]];

export class Player {
  constructor(scene, W, x, z, h) {
    this.scene = scene; this.W = W;
    this.c = new Character(LOOKS.seddik); scene.add(this.c.root);
    this.pos = new THREE.Vector3(x, W.heightAt(x, z), z); this.heading = h; this.vy = 0; this.grounded = true;
    this.vehicle = null; this.canEnter = true; this.near = null; this.moveSpeed = 0;
  }
  nearestVehicle() {
    let best = null, bd = 4.2 * 4.2;
    for (const v of G.vehicles) {
      if (v.type === 'police') continue;
      const d = (v.pos.x - this.pos.x) ** 2 + (v.pos.z - this.pos.z) ** 2;
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }
  enter(v) {
    if (v.locked) { G.hud.toast('Fermée à clé', 'Cette voiture est verrouillée.'); return; }
    if (v.ai) { // a traffic car: the driver gets out, angry
      G.hud.bubble(v.root, ...pick(JACK, Math.random), 3);
      const t = G.traffic.list.indexOf(v); if (t >= 0) G.traffic.list.splice(t, 1);
      v.ai = null; v.vel.set(0, 0, 0); if (v.driverMesh) v.driverMesh.visible = false;
      if (G.police) G.police.raise(1, 'Voiture prise à un conducteur');
    }
    this.vehicle = v; v.driver = 'player'; v.root.visible = true;
    if (v.def.bike) { this.c.root.visible = true; this.c.play(this.c.actions.Ride ? 'Ride' : 'Sitting', 0.2); } else this.c.root.visible = false;
    G.sfx.door(); G.events.emit('enter', v);
    if (G.sfx.radioOn) setTimeout(() => G.hud.radio(G.sfx.radioOn ? G.sfx.station : null, true), 600);
  }
  exit() {
    const v = this.vehicle; if (!v) return;
    if (v.speed > 6) { G.hud.toast('Ralentis d’abord', 'Arrête la voiture pour descendre.'); return; }
    const fx = Math.sin(v.h), fz = Math.cos(v.h), lx = fz, lz = -fx; // driver side = left
    let done = false;
    for (const s of [1, -1, 0]) {
      const ox = s ? lx * s * (v.def.wid / 2 + 0.9) : fx * (v.def.len / 2 + 1), oz = s ? lz * s * (v.def.wid / 2 + 0.9) : fz * (v.def.len / 2 + 1);
      const x = v.pos.x + ox, z = v.pos.z + oz;
      if (!this.W.colliders.blocked(x, z, 0.35)) { this.pos.set(x, this.W.heightAt(x, z), z); done = true; break; }
    }
    if (!done) this.pos.set(v.pos.x + lx * 2, 0.2, v.pos.z + lz * 2);
    this.heading = v.h; v.driver = null; this.vehicle = null; this.c.root.visible = true; this.c.play('Idle', 0.1);
    G.sfx.door(); G.events.emit('exit', v);
  }
  update(dt, camYaw) {
    const W = this.W;
    if (this.vehicle) return this.drive(dt);
    // ---- on foot ----
    const a = input.axis();
    const fx = Math.sin(camYaw), fz = Math.cos(camYaw), rx = -fz, rz = fx;
    let mx = fx * a.y + rx * a.x, mz = fz * a.y + rz * a.x; const ml = Math.hypot(mx, mz);
    const run = input.down('ShiftLeft', 'ShiftRight') || (input.touch && ml > 0.85);
    const mc = this.c.mocap;
    const target = ml > 0.1 ? (this.aimYaw != null ? 1.6 : run ? (mc ? 5.4 : 6.8) : (mc ? 1.9 : 2.6)) * Math.min(1, ml) : 0;
    // inertie réaliste : on accélère et on freine progressivement
    this.moveSpeed += clamp(target - this.moveSpeed, -(mc ? 9 : 20) * dt, (mc ? 6.5 : 14) * dt);
    let turn = 0;
    if (ml > 0.1) {
      mx /= ml; mz /= ml;
      const diff = wrapAngle(Math.atan2(mx, mz) - this.heading);
      // demi-tour sur place quand on est lent, virages plus larges en courant
      const maxRate = mc ? (this.moveSpeed > 3.5 ? 5.2 : 9) : 1e9;
      turn = clamp(diff * Math.min(1, dt * 10), -maxRate * dt, maxRate * dt);
      if (mc && Math.abs(diff) > 2.4 && this.moveSpeed > 3) this.moveSpeed *= 1 - Math.min(1, dt * 4); // on ralentit pour se retourner
      this.heading += turn;
    }
    if (this.aimYaw != null) { this.heading += wrapAngle(this.aimYaw - this.heading) * Math.min(1, dt * 18); turn = 0; } // en visée : face à la cible, on se déplace en pas chassés
    this.lean = lerp(this.lean || 0, mc ? clamp(-turn / Math.max(dt, 1e-3) * this.moveSpeed * 0.012, -0.16, 0.16) : 0, Math.min(1, dt * 6));
    const strafe = this.aimYaw != null && ml > 0.1, hx = strafe ? mx : Math.sin(this.heading), hz = strafe ? mz : Math.cos(this.heading);
    this.pos.x += hx * this.moveSpeed * dt; this.pos.z += hz * this.moveSpeed * dt;
    if (input.hit('Space') && this.grounded && !G.hud.dlg) { this.vy = 5.6; this.grounded = false; if (this.moveSpeed <= 4 && this.c.actions.JumpM) this.c.play('JumpM', 0.08, true, 1.9); else this.c.play(this.moveSpeed > 4 ? 'RunningJump' : 'Jump', 0.1, true); }
    this.vy -= 16 * dt; this.pos.y += this.vy * dt;
    W.colliders.resolve(this.pos, 0.35); W.clampBounds(this.pos, 0.35);
    // push out of vehicles
    for (const v of G.vehicles) {
      for (const [cx, cz] of v.circles()) {
        const dx = this.pos.x - cx, dz = this.pos.z - cz, d = Math.hypot(dx, dz), m = v.def.wid / 2 + 0.35;
        if (d < m && d > 1e-4) {
          this.pos.x += dx / d * (m - d); this.pos.z += dz / d * (m - d);
          if (v.speed > 6 && v.driver !== 'player') { this.vy = 3.5; this.grounded = false; this.c.play('Death', 0.1, true); this.down = 1.6; G.shake = 0.3; }
        }
      }
    }
    const gy = W.heightAt(this.pos.x, this.pos.z);
    if (this.pos.y <= gy) { this.pos.y = gy; if (!this.grounded) this.grounded = true; this.vy = 0; }
    if (this.down > 0) { this.down -= dt; if (this.down <= 0.6 && this.c.anim === 'Death') this.c.play('Standing', 0.3, true); this.moveSpeed = 0; }
    else if (this.grounded) {
      // en visée : vrais pas chassés Mixamo quand on se déplace sur le côté
      let strafed = false;
      if (this.aimYaw != null && ml > 0.1 && this.c.actions.StrafeL) {
        const lx = mx * Math.cos(this.heading) - mz * Math.sin(this.heading);
        if (Math.abs(lx) > 0.55) { this.c.play(lx > 0 ? 'StrafeL' : 'StrafeR', 0.15); this.c.speed(Math.max(0.6, this.moveSpeed / 1.5)); strafed = true; }
      }
      const cur = this.c.actions[this.c.anim], busy = ['Jump', 'JumpM', 'RunningJump', 'Standing'].includes(this.c.anim) && cur && cur.isRunning() && !(this.c.anim === 'JumpM' && (cur.time > cur.getClip().duration * 0.62 || (this.grounded && this.moveSpeed > 1 && cur.time > cur.getClip().duration * 0.45)));
      if (!this.c.onStep) this.c.onStep = (run) => {
        const id = G.ville && G.ville.id, onRoad = G.world && G.world.onRoad ? G.world.onRoad(this.pos.x, this.pos.z) : true;
        const sand = this.pos.z > 300 || (!onRoad && (id === 'chott' || id === 'matmata'));
        G.sfx.step && G.sfx.step(sand ? 'sable' : !onRoad && id === 'chenini' ? 'terre' : 'pave', 1, run);
      };
      if (!mc && this.moveSpeed > 0.5) { this.stepT = (this.stepT || 0) - dt * (this.moveSpeed > 4.2 ? 3.1 : 1.9); if (this.stepT <= 0) { this.stepT = 1; this.c.onStep(this.moveSpeed > 4.2); } }
      if (strafed) { /* pas chassés */ }
      else if (mc && !G.hud.dlg && !(this._clap && ['Clapping', 'Dance'].includes(this.c.anim)) && !busy) this.c.locomote(this.moveSpeed, dt);
      else if (this.moveSpeed > 4.2) { this.c.play('Run', 0.2); this.c.speed(mc ? Math.min(1.7, this.moveSpeed / 3.9) : this.moveSpeed / 6.5); }
      else if (this.moveSpeed > 0.4) { this.c.play('Walk', 0.2); this.c.speed(mc ? Math.min(1.5, this.moveSpeed / 1.65) : this.moveSpeed / 1.9); }
      else if (G.hud.dlg && this.c.actions.Talking) this.c.play('Talking', 0.3);
      else if (!this._clap || !['Clapping', 'Dance'].includes(this.c.anim)) { this._clap = false; this.c.play('Idle', 0.25); }
    }
    this.c.root.position.copy(this.pos); this.c.root.rotation.set(0, this.heading, this.lean || 0);
    this.c.update(dt);
    // vehicle prompt
    this.near = this.nearestVehicle();
    if (this.near && !G.missionPrompt) G.hud.prompt(`${input.touch ? '<b>🚗</b>' : '<kbd>F</kbd>'} Monter : ${this.near.def.name}`);
    else if (!G.missionPrompt) G.hud.prompt(null);
    if (this.near && input.hit('KeyF') && !G.hud.dlg) this.enter(this.near);
  }
  drive(dt) {
    const v = this.vehicle, a = input.axis();
    let thr = a.y; const st = -a.x;
    const hb = input.down('Space');
    v.drive(thr, st, hb, dt);
    if (input.hit('KeyH')) { G.sfx.horn(null, v.type === 'louage'); G.events.emit('horn', v); }
    if (input.hit('KeyF')) this.exit();
    if (input.hit('KeyR')) { const st = G.sfx.radioNext(); G.hud.radio(st); }
    this.pos.copy(v.pos); this.heading = v.h;
    if (v.def.bike) {
      // le pilote est assis sur la selle et suit exactement l'inclinaison de la moto
      const mt = this.c.meta, ride = this.c.anim === 'Ride' && mt && mt.hipsY != null, hy = ride ? (mt.hipsY - mt.minY) * mt.scale : 0;
      v.body.updateWorldMatrix(true, false);
      this.c.root.position.set(0, ride ? 1.04 - hy : 0.42, ride ? -0.32 : -0.42).applyMatrix4(v.body.matrixWorld);
      v.body.getWorldQuaternion(this.c.root.quaternion);
      this.c.update(dt);
    }
    if (!G.missionPrompt) G.hud.prompt(input.touch ? null : '<kbd>F</kbd> Descendre · <kbd>H</kbd> Klaxon · <kbd>R</kbd> Radio');
  }
}
