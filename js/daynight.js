// Day-night cycle: sun and moon, sky, fog, ambient light, street lamps, lit windows, headlights
import * as THREE from 'three';
import { G } from './game.js';
import { setCarLights } from './vehicles.js';

const TAU = Math.PI * 2;
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const HOUR_SECONDS = 60; // one game hour = one real minute by day (nights go twice as fast)

export class DayNight {
  constructor({ scene, sky, sun, hemi, W, hi, fogDay }) {
    Object.assign(this, { scene, sky, sun, hemi, W, hi });
    this.fogDay = new THREE.Color(fogDay); this.fogDusk = new THREE.Color(0xe7a77a); this.fogNight = new THREE.Color(0x111a2a);
    this.hemiDay = hemi.color.clone(); this.hemiNight = new THREE.Color(0x5b6d9c); this.groundDay = hemi.groundColor.clone();
    this.sunDay = new THREE.Color(0xffe4bf); this.sunLow = new THREE.Color(0xff9454); this.moon = new THREE.Color(0x8ea6ff);
    this.dir = new THREE.Vector3(); this.lightDir = new THREE.Vector3(); this.night = 0; this.day = 1;
    // stars
    const n = 900, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const u = Math.random() * TAU, v = Math.random() * 0.95 + 0.05, r = Math.sqrt(1 - v * v); pos.set([Math.cos(u) * r * 1800, v * 1800, Math.sin(u) * r * 1800], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
    this.stars.renderOrder = -1; scene.add(this.stars);
    // a few real lights follow the nearest street lamps at night; the player's car gets headlights
    this.pool = [];
    for (let i = 0; i < (hi ? 8 : 4); i++) { const l = new THREE.PointLight(0xffc477, 0, 24, 1.6); l.visible = false; scene.add(l); this.pool.push(l); }
    this.head = new THREE.SpotLight(0xfff0d0, 0, 60, 0.5, 0.45, 1.2); this.head.visible = false; scene.add(this.head, this.head.target);
    this.poolT = 0;
    this.hour = G.save.hour ?? 9.5;
  }
  label() { const h = Math.floor(this.hour), m = Math.floor((this.hour - h) * 60); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; }
  update(dt, focus, vehicle) {
    const spd = this.speed ?? HOUR_SECONDS; if (spd > 0) this.hour = (this.hour + dt / spd * (this.night > 0.5 ? 2 : 1)) % 24; G.hour = this.hour;
    const a = (this.hour - 6) / 24 * TAU, s = Math.sin(a);
    const elev = s * THREE.MathUtils.degToRad(64), az = THREE.MathUtils.degToRad(100 + ((this.hour - 6) / 12) * 160);
    this.dir.setFromSphericalCoords(1, Math.PI / 2 - elev, az);
    const day = sm(-0.08, 0.22, s), night = 1 - sm(-0.14, 0.04, s), dusk = Math.exp(-(((s - 0.04) / 0.13) ** 2));
    this.day = day; this.night = night; this.dusk = dusk;
    const su = this.sky.material.uniforms; su.sunPosition.value.copy(this.dir);
    // the shadow-casting light is the sun by day, the moon by night
    if (s > -0.02) { this.lightDir.copy(this.dir); this.lightDir.y = Math.max(this.lightDir.y, 0.16); this.lightDir.normalize(); this.sun.intensity = 2.9 * day; this.sun.color.copy(this.sunLow).lerp(this.sunDay, sm(0.02, 0.4, s)); }
    else { this.lightDir.set(-this.dir.x, Math.max(0.35, -this.dir.y), -this.dir.z).normalize(); this.sun.intensity = 0.42 * night; this.sun.color.copy(this.moon); }
    this.sun.position.set(focus.x + this.lightDir.x * 120, this.lightDir.y * 120, focus.z + this.lightDir.z * 120); this.sun.target.position.set(focus.x, 0, focus.z);
    this.hemi.intensity = 0.2 + 0.65 * day; this.hemi.color.copy(this.hemiNight).lerp(this.hemiDay, day); this.hemi.groundColor.copy(this.groundDay).multiplyScalar(0.25 + 0.75 * day);
    const f = this.scene.fog.color; f.copy(this.fogNight).lerp(this.fogDay, day).lerp(this.fogDusk, dusk * 0.55);
    this.scene.environmentIntensity = 0.55 * (0.12 + 0.88 * day);
    this.stars.material.opacity = night * 0.9; this.stars.position.set(focus.x, 0, focus.z);
    const wu = this.W.water.material.uniforms; wu.uSun.value.copy(this.lightDir); wu.uLight.value = 0.22 + 0.78 * day;
    this.W.setNight(night); setCarLights(night);
    if (G.bloom) { G.bloom.strength = 0.16 + 0.5 * night; G.bloom.threshold = 0.92 - 0.25 * night; }
    // lamp lights near the player
    this.poolT -= dt;
    if (this.poolT <= 0) {
      this.poolT = 0.4;
      const on = night > 0.3 && this.W.lampPos;
      if (on) {
        const near = this.W.lampPos.map((p) => [(p[0] - focus.x) ** 2 + (p[2] - focus.z) ** 2, p]).sort((x, y) => x[0] - y[0]);
        this.pool.forEach((l, i) => { const p = near[i] && near[i][1]; l.visible = !!p && near[i][0] < 90 * 90; if (p) l.position.set(p[0], p[1] - 0.4, p[2]); });
      } else for (const l of this.pool) l.visible = false;
    }
    for (const l of this.pool) l.intensity = 38 * night;
    const car = vehicle && !vehicle.def.bike ? vehicle : null, bike = vehicle && vehicle.def.bike;
    this.head.visible = night > 0.25 && !!vehicle;
    if (this.head.visible) {
      const sh = Math.sin(vehicle.h), ch = Math.cos(vehicle.h), fl = (car ? car.def.len / 2 : 0.8);
      this.head.position.set(vehicle.pos.x + sh * fl, vehicle.root.position.y + (bike ? 0.95 : 0.8), vehicle.pos.z + ch * fl);
      this.head.target.position.set(vehicle.pos.x + sh * 22, vehicle.root.position.y - 0.5, vehicle.pos.z + ch * 22);
      this.head.intensity = 160 * night;
    }
  }
}
