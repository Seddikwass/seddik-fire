import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export function wrapAngle(a) {
  while (a > Math.PI) a -= TAU;
  while (a < -Math.PI) a += TAU;
  return a;
}
export function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Deterministic world generation
export let R = rng(216216);
export function reseed(seed) { R = rng(seed); }
export const pick = (arr, r = R) => arr[Math.floor(r() * arr.length)];
export const range = (a, b, r = R) => a + (b - a) * r();

const _c = new THREE.Color();
export function paint(geo, hex) {
  _c.set(hex);
  const n = geo.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return geo;
}
export function box(w, h, d, x, y, z, hex, ry = 0, rx = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rz) g.rotateZ(rz);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  return paint(g, hex);
}
export function cyl(rt, rb, h, seg, x, y, z, hex, rz = 0, rx = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  if (rz) g.rotateZ(rz);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  return paint(g, hex);
}
export function sph(r, x, y, z, hex, ws = 12, hs = 8, sy = 1) {
  const g = new THREE.SphereGeometry(r, ws, hs);
  if (sy !== 1) g.scale(1, sy, 1);
  g.translate(x, y, z);
  return paint(g, hex);
}
export function cone(r, h, seg, x, y, z, hex) {
  const g = new THREE.ConeGeometry(r, h, seg);
  g.translate(x, y, z);
  return paint(g, hex);
}
// Merge geometries that share the same attribute set (position/normal/uv[/color])
export function merge(list) {
  const arr = list.map((g) => (g.index ? g.toNonIndexed() : g));
  const m = mergeGeometries(arr, false);
  arr.forEach((g) => g.dispose());
  return m;
}
// Planar world UVs on the XZ plane
export function planarUV(geo, scale = 0.125) {
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * scale, -p.getZ(i) * scale);
  uv.needsUpdate = true;
  return geo;
}
export function dist2(ax, az, bx, bz) { const dx = ax - bx, dz = az - bz; return dx * dx + dz * dz; }
