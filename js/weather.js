// Weather by region: sun, clouds, rain in the north-west, sand wind in the south.
// It runs after the day-night cycle each frame and dims or thickens what that set.
import * as THREE from 'three';
import { G } from './game.js';

export const KINDS = {
  soleil: { icon: '☀️', name: 'Grand soleil' },
  nuages: { icon: '⛅', name: 'Nuageux' },
  pluie: { icon: '🌧️', name: 'Pluie' },
  sable: { icon: '🌪️', name: 'Vent de sable' },
};
const ODDS = { // chance of each weather by zone
  nordouest: { soleil: 0.35, nuages: 0.3, pluie: 0.35 },
  nord: { soleil: 0.5, nuages: 0.3, pluie: 0.2 },
  sahel: { soleil: 0.65, nuages: 0.3, pluie: 0.05 },
  zarga: { soleil: 0.65, nuages: 0.3, pluie: 0.05 },
  centre: { soleil: 0.6, nuages: 0.3, sable: 0.1 },
  sud: { soleil: 0.55, nuages: 0.1, sable: 0.35 },
  oasis: { soleil: 0.75, nuages: 0.25 },
  troglo: { soleil: 0.7, nuages: 0.1, sable: 0.2 },
  desert: { soleil: 0.6, sable: 0.4 },
};
const ALIAS = { soleil: 'soleil', sun: 'soleil', nuages: 'nuages', clouds: 'nuages', pluie: 'pluie', rain: 'pluie', sable: 'sable', sand: 'sable' };

export class Weather {
  constructor({ scene, sky, sun, hemi, zone, hi, force, W }) {
    Object.assign(this, { scene, sky, sun, hemi, hi, W });
    this.odds = ODDS[zone] || ODDS.sahel; this.force = ALIAS[force] || null;
    this.kind = this.force || (zone === 'zarga' ? 'soleil' : this.pick()); this.next = this.kind; this.k = { nuages: 0, pluie: 0, sable: 0 };
    this.k.nuages = this.kind === 'nuages' ? 1 : this.kind === 'pluie' ? 0.8 : 0; this.k.pluie = this.kind === 'pluie' ? 1 : 0; this.k.sable = this.kind === 'sable' ? 1 : 0;
    this.changeAt = ((G.hour ?? 9.5) + 2 + Math.random() * 3) % 24;
    const su = sky.material.uniforms; this.base = { near: scene.fog.near, far: scene.fog.far, turb: su.turbidity.value, ray: su.rayleigh.value, mie: su.mieCoefficient.value };
    this.grey = new THREE.Color(0x7d8791); this.ochre = new THREE.Color(0xc8945a);
    // rain: short streaks in a box around the camera
    const nr = hi ? 1800 : 800; this.rainN = nr;
    this.rainPos = new Float32Array(nr * 6); this.rainSeed = new Float32Array(nr * 3);
    for (let i = 0; i < nr; i++) this.rainSeed.set([Math.random() * 70 - 35, Math.random() * 30, Math.random() * 70 - 35], i * 3);
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    this.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xb8c6d4, transparent: true, opacity: 0, depthWrite: false }));
    this.rain.frustumCulled = false; this.rain.visible = false; scene.add(this.rain);
    // sand: drifting grains
    const ns = hi ? 2400 : 1000; this.sandN = ns;
    this.sandPos = new Float32Array(ns * 3);
    for (let i = 0; i < ns; i++) this.sandPos.set([Math.random() * 80 - 40, Math.random() * 14, Math.random() * 80 - 40], i * 3);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(this.sandPos, 3));
    this.sand = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xe0b27a, size: 0.16, transparent: true, opacity: 0, depthWrite: false }));
    this.sand.frustumCulled = false; this.sand.visible = false; scene.add(this.sand);
    this.wind = new THREE.Vector2(1, 0.35).normalize(); this.t = 0; this.flash = 0;
    // wet ground: the road, pavements and cobbles get darker and shinier in the rain, then dry slowly
    this.wet = this.k.pluie; this.wetMats = W && W.M ? ['road', 'side', 'cobble'].map((k) => W.M[k]).filter(Boolean).map((m) => ({ m, r: m.roughness, c: m.color.clone(), e: m.envMapIntensity ?? 1 })) : [];
    // cloud layer: a wide sheet of drifting noise high above the town
    this.clouds = new THREE.Mesh(new THREE.PlaneGeometry(5200, 5200, 1, 1), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
      uniforms: { uT: { value: 0 }, uCover: { value: 0.3 }, uDark: { value: 0 }, uLight: { value: new THREE.Color(1, 1, 1) }, uShade: { value: new THREE.Color(0.55, 0.6, 0.68) }, uOff: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `
        uniform float uT, uCover, uDark; uniform vec3 uLight, uShade; uniform vec2 uOff; varying vec2 vP;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * n(p); p = p * 2.03 + 17.0; a *= 0.5; } return v; }
        void main(){
          vec2 p = (vP + uOff) * 0.0016;
          float d = fbm(p + vec2(uT * 0.004, 0.0)), d2 = fbm(p * 2.2 - vec2(uT * 0.006, 0.0));
          float c = smoothstep(1.0 - uCover, 1.0 - uCover + 0.32, d * 0.7 + d2 * 0.3);
          float edge = 1.0 - smoothstep(1500.0, 2550.0, length(vP));
          vec3 col = mix(uLight, uShade, smoothstep(0.3, 1.0, c) * 0.7 + uDark * 0.5);
          gl_FragColor = vec4(col, c * edge * 0.92);
        }` }));
    this.clouds.userData.noAO = true; this.clouds.rotation.x = -Math.PI / 2; this.clouds.position.y = 420; this.clouds.renderOrder = -0.5; this.clouds.frustumCulled = false;
    scene.add(this.clouds);
  }
  pick(avoid) {
    let r = Math.random(), last = 'soleil';
    for (const [k, p] of Object.entries(this.odds)) { last = k; if ((r -= p) <= 0) return k === avoid && Object.keys(this.odds).length > 1 ? this.pick(avoid) : k; }
    return last;
  }
  label() { return KINDS[this.next].icon; }
  name() { return KINDS[this.next].name; }
  update(dt, cam) {
    this.t += dt;
    // a new weather every few game hours (not when forced by the address)
    const h = G.hour ?? 0;
    if (!this.force && Math.abs(h - this.changeAt) < 0.05) { this.next = this.pick(this.next); this.changeAt = (h + 2.5 + Math.random() * 3) % 24; }
    const goal = { nuages: this.next === 'nuages' ? 1 : this.next === 'pluie' ? 0.85 : this.next === 'sable' ? 0.4 : 0, pluie: this.next === 'pluie' ? 1 : 0, sable: this.next === 'sable' ? 1 : 0 };
    const r = Math.min(1, dt * 0.15);
    for (const k in this.k) this.k[k] += (goal[k] - this.k[k]) * r;
    const { nuages: c, pluie: p, sable: s } = this.k;
    // light and sky: daynight has just set them for a clear sky
    this.sun.intensity *= 1 - 0.5 * c - 0.25 * s;
    this.hemi.intensity *= 1 - 0.18 * c;
    const su = this.sky.material.uniforms;
    su.turbidity.value = this.base.turb + c * 8 + s * 10; su.rayleigh.value = this.base.ray * (1 - 0.55 * c) + s * 1.2; su.mieCoefficient.value = this.base.mie + c * 0.012 + s * 0.02;
    const f = this.scene.fog; f.color.lerp(this.grey, 0.55 * c * (0.35 + 0.65 * (G.daynight ? G.daynight.day : 1))).lerp(this.ochre, 0.75 * s);
    f.far = this.base.far * (1 - 0.5 * p - 0.72 * s); f.near = this.base.near * (1 - 0.6 * p - 0.85 * s);
    this.scene.environmentIntensity *= 1 - 0.3 * c;
    if (G.bloom) G.bloom.strength *= 1 - 0.3 * s;
    // cloud sheet follows the camera; its pattern stays put in the world and drifts with the wind
    const cu = this.clouds.material.uniforms, dn = G.daynight;
    this.clouds.position.x = cam.x; this.clouds.position.z = cam.z; cu.uOff.value.set(cam.x, -cam.z);
    cu.uT.value = this.t * 60; cu.uCover.value = 0.22 + 0.55 * c + 0.1 * p; cu.uDark.value = 0.6 * p + 0.25 * c;
    const day = dn ? dn.day : 1, dusk = dn ? dn.dusk || 0 : 0;
    cu.uLight.value.setRGB(0.12 + 0.88 * day, 0.13 + 0.85 * day - 0.12 * dusk, 0.18 + 0.82 * day - 0.3 * dusk).lerp(this.ochre, 0.6 * s);
    cu.uShade.value.setRGB(0.06 + 0.5 * day, 0.07 + 0.53 * day, 0.1 + 0.58 * day).lerp(this.ochre, 0.4 * s);
    this.wet += ((p > 0.3 ? 1 : 0) - this.wet) * Math.min(1, dt * (p > 0.3 ? 0.08 : 0.02));
    for (const w of this.wetMats) { w.m.roughness = w.r - (w.r - 0.28) * this.wet; w.m.color.copy(w.c).multiplyScalar(1 - 0.35 * this.wet); w.m.envMapIntensity = w.e * (1 + 1.6 * this.wet); }
    // lightning, now and then, in heavy rain
    if (p > 0.8 && Math.random() < dt * 0.04) { this.flash = 1; if (G.sfx && G.sfx.thunder) setTimeout(() => G.sfx.thunder(), 900 + Math.random() * 1500); }
    if (this.flash > 0) { this.hemi.intensity += this.flash * 2.5; this.flash = Math.max(0, this.flash - dt * 4); }
    // rain streaks
    this.rain.visible = p > 0.02;
    if (this.rain.visible) {
      this.rain.material.opacity = 0.42 * p;
      const fall = 26, P = this.rainPos, S = this.rainSeed, n = Math.round(this.rainN * Math.min(1, p * 1.2));
      for (let i = 0; i < this.rainN; i++) {
        const o = i * 6;
        if (i >= n) { P[o] = P[o + 3] = 0; P[o + 1] = P[o + 4] = -999; P[o + 2] = P[o + 5] = 0; continue; }
        const y = 30 - ((S[i * 3 + 1] + this.t * fall) % 30);
        const x = cam.x + S[i * 3] + y * 0.12, z = cam.z + S[i * 3 + 2];
        P[o] = x; P[o + 1] = cam.y - 8 + y; P[o + 2] = z; P[o + 3] = x - 0.06; P[o + 4] = cam.y - 8 + y - 0.9; P[o + 5] = z;
      }
      this.rain.geometry.attributes.position.needsUpdate = true;
    }
    // sand grains
    this.sand.visible = s > 0.02;
    if (this.sand.visible) {
      this.sand.material.opacity = 0.75 * s;
      const P = this.sandPos, w = this.wind, sp = 14 * dt;
      for (let i = 0; i < this.sandN; i++) {
        const o = i * 3; P[o] += w.x * sp; P[o + 2] += w.y * sp; P[o + 1] += Math.sin(this.t * 3 + i) * dt * 0.6;
        if (P[o] > 40) P[o] -= 80; if (P[o + 2] > 40) P[o + 2] -= 80; if (P[o + 1] < 0) P[o + 1] += 14; if (P[o + 1] > 14) P[o + 1] -= 14;
      }
      this.sand.position.set(cam.x, Math.max(0, cam.y - 6), cam.z);
      this.sand.geometry.attributes.position.needsUpdate = true;
    }
    if (G.sfx && G.sfx.weather) G.sfx.weather(p, s);
    document.body.classList.toggle('sable', s > 0.3);
    document.body.style.setProperty('--sable', (0.35 * s).toFixed(3));
  }
}
