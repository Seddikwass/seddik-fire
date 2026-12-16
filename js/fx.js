// Soft particles: tyre smoke, engine smoke and small flames when a car is wrecked.
import * as THREE from 'three';

export class Fx {
  constructor(scene, max = 600) {
    this.max = max; this.n = 0;
    const f = (k) => new Float32Array(max * k);
    this.p = f(3); this.c = f(3); this.s = f(1); this.a = f(1);
    this.v = f(3); this.life = f(1); this.age = f(1); this.grow = f(1); this.a0 = f(1); this.rise = f(1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.c, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.s, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.a, 1).setUsage(THREE.DynamicDrawUsage));
    g.setDrawRange(0, 0);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 600 }, uLight: { value: 1 } },
      vertexShader: `attribute vec3 aColor; attribute float aSize; attribute float aAlpha; uniform float uScale; varying vec3 vC; varying float vA;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aSize * uScale / max(0.5, -mv.z); vC = aColor; vA = aAlpha; }`,
      fragmentShader: `uniform float uLight; varying vec3 vC; varying float vA;
void main(){ vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard; float a = 1.0 - r; a *= a;
  float hot = step(1.5, vC.r + vC.g); vec3 col = mix(vC * uLight, vC, hot); gl_FragColor = vec4(col, vA * a); }`,
      transparent: true, depthWrite: false,
    });
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; this.pts.renderOrder = 5;
    scene.add(this.pts);
  }
  emit(x, y, z, vx, vy, vz, size, grow, life, r, g, b, alpha = 0.6, rise = 0.6) {
    let i = this.n;
    if (i >= this.max) i = Math.floor(Math.random() * this.max); else this.n++;
    this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.c.set([r, g, b], i * 3);
    this.s[i] = size; this.grow[i] = grow; this.life[i] = life; this.age[i] = 0; this.a0[i] = alpha; this.a[i] = alpha; this.rise[i] = rise;
  }
  // light grey tyre smoke behind the rear wheels while drifting
  tyres(v, k) {
    const fx = Math.sin(v.h), fz = Math.cos(v.h), rx = fz, rz = -fx, back = v.def.len * 0.32, side = v.def.bike ? 0 : v.def.wid / 2 - 0.12;
    for (const s of v.def.bike ? [0] : [-1, 1]) {
      if (Math.random() > k) continue;
      const x = v.pos.x - fx * back + rx * side * s, z = v.pos.z - fz * back + rz * side * s;
      this.emit(x, v.root.position.y + 0.3, z, (Math.random() - 0.5) * 1.2 - v.vel.x * 0.08, 0.4, (Math.random() - 0.5) * 1.2 - v.vel.z * 0.08, 0.7, 2.4, 1.6, 0.86, 0.86, 0.84, 0.32, 0.5);
    }
  }
  // smoke from under the bonnet, darker as the car gets worse; small flames when the engine is dead
  engine(v, dt) {
    const hp = v.hp ?? 100; if (hp >= 60 || v.def.bike) return;
    const fx = Math.sin(v.h), fz = Math.cos(v.h), o = v.def.len / 2 - 0.7, x = v.pos.x + fx * o, z = v.pos.z + fz * o, y = v.root.position.y + 1.0;
    const rate = hp <= 0 ? 40 : hp < 25 ? 24 : 10;
    v._smokeAcc = (v._smokeAcc || 0) + dt * rate;
    while (v._smokeAcc > 1) {
      v._smokeAcc -= 1;
      const g = hp <= 0 ? 0.1 : hp < 25 ? 0.22 : 0.6;
      this.emit(x + (Math.random() - 0.5) * 0.6, y, z + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4 - v.vel.x * 0.3, 1.2 + Math.random(), (Math.random() - 0.5) * 0.4 - v.vel.z * 0.3, 0.5, 1.6, 2.2, g, g, g * 1.02, hp < 25 ? 0.55 : 0.35, 0.9);
      if (hp <= 0 && Math.random() < 0.6) this.emit(x + (Math.random() - 0.5) * 0.5, y - 0.1, z + (Math.random() - 0.5) * 0.5, 0, 1.6, 0, 0.45, -0.2, 0.45, 1.6, 0.75, 0.2, 0.9, 1.5);
    }
  }
  update(dt, camera, light = 1) {
    if (camera) { const h = (typeof innerHeight === 'number' ? innerHeight : 720) * (globalThis.devicePixelRatio || 1); this.mat.uniforms.uScale.value = h / (2 * Math.tan((camera.fov * Math.PI) / 360)); }
    this.mat.uniforms.uLight.value = light;
    let i = 0;
    while (i < this.n) {
      this.age[i] += dt;
      if (this.age[i] >= this.life[i]) { this.copy(this.n - 1, i); this.n--; continue; }
      const k = i * 3, damp = Math.max(0, 1 - dt * 1.2);
      this.v[k] *= damp; this.v[k + 2] *= damp; this.v[k + 1] = this.v[k + 1] * damp + this.rise[i] * dt;
      this.p[k] += this.v[k] * dt; this.p[k + 1] += this.v[k + 1] * dt; this.p[k + 2] += this.v[k + 2] * dt;
      this.s[i] = Math.max(0.05, this.s[i] + this.grow[i] * dt);
      const u = this.age[i] / this.life[i]; this.a[i] = this.a0[i] * Math.min(1, u * 8) * (1 - u);
      i++;
    }
    const g = this.pts.geometry; g.setDrawRange(0, this.n);
    for (const k of ['position', 'aColor', 'aSize', 'aAlpha']) g.attributes[k].needsUpdate = true;
  }
  copy(from, to) {
    if (from === to) return;
    for (const arr of [this.p, this.v, this.c]) { arr[to * 3] = arr[from * 3]; arr[to * 3 + 1] = arr[from * 3 + 1]; arr[to * 3 + 2] = arr[from * 3 + 2]; }
    for (const arr of [this.s, this.a, this.life, this.age, this.grow, this.a0, this.rise]) arr[to] = arr[from];
  }
}
