// Carrosseries réalistes : profils latéraux extrudés et biseautés, passages de roues découpés,
// habitacle en retrait (tumblehome), vitres teintées, montants, jantes à rayons, plaques tunisiennes.
import * as THREE from 'three';
import { G } from './game.js';
import { box, cyl, sph, paint } from './util.js';

const GLASS = '#0d151c', TRIM = '#141416', CHROME = '#c9ccd1', RUBBER = '#1a1a1c';

// extrude a (z, y) profile across the car width (x), centred, with rounded edges
function ext(pts, width, hex, bevel = 0.05, holes = null) {
  const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  return extShape(sh, width, hex, bevel);
}
function extShape(sh, width, hex, bevel = 0.05) {
  const segs = G.quality === 'bas' ? 1 : 3;
  const b = Math.min(bevel, width * 0.2);
  const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.01, width - 2 * b), bevelEnabled: b > 0.001, bevelThickness: b, bevelSize: b * 0.8, bevelSegments: segs, curveSegments: G.quality === 'bas' ? 6 : 12 });
  g.rotateY(-Math.PI / 2);
  g.translate((width - 2 * b) / 2, 0, 0);
  const ng = g.index ? g.toNonIndexed() : g;
  ng.deleteAttribute('uv'); ng.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(ng.attributes.position.count * 2), 2));
  return paint(ng, hex);
}
const lerpZ = (a, b, y) => a[0] + (b[0] - a[0]) * ((y - a[1]) / (b[1] - a[1]));

// thin glass panel lying on the segment a→b of the profile, pushed outward a little
function pane(a, b, width, inset = 0.06, out = 0.018, th = 0.025) {
  const dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy), tz = dz / l, ty = dy / l;
  let nz = ty, ny = -tz; // normal (pointing outward for a front→rear, bottom→top windshield)
  const ctr = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if ((nz * (ctr[0] - 0) + ny * 0) < 0 && Math.abs(nz) > Math.abs(ny)) { /* keep */ }
  const p0 = [a[0] + tz * inset, a[1] + ty * inset], p1 = [b[0] - tz * inset, b[1] - ty * inset];
  const off = (p, k) => [p[0] + nz * k, p[1] + ny * k];
  return ext([off(p0, out), off(p1, out), off(p1, out + th), off(p0, out + th)], width, GLASS, 0.01);
}

/*
 * s : spécification du profil (toutes les cotes en mètres, z vers l'avant)
 *   bot    hauteur du bas de caisse      nose  [hauteur pare-chocs avant, hauteur capot à l'avant]
 *   cowl   [z, y] base du pare-brise      belt  hauteur de ceinture (bas des vitres)
 *   wsTop  [z, y] haut du pare-brise      roofR [z, y] fin du toit
 *   cabR   [z, y] bas de la lunette       deck  hauteur du coffre     tail hauteur du pare-chocs arrière
 *   bp     z du montant B                 inset rentrée de l'habitacle (chaque côté)
 */
export function carShell(L, Wd, r, col, s) {
  const p = [], hz = L / 2, wz = L * 0.32, R = r + 0.075, y0 = s.bot;
  // ---- caisse basse avec passages de roues
  const sh = new THREE.Shape();
  sh.moveTo(-hz + 0.04, y0);
  for (const cz of [-wz, wz]) { sh.lineTo(cz - R, y0); sh.lineTo(cz - R, r); sh.absarc(cz, r, R, Math.PI, 0, true); sh.lineTo(cz + R, y0); }
  sh.lineTo(hz - 0.04, y0);
  sh.quadraticCurveTo(hz + 0.03, y0 + 0.05, hz + 0.02, s.nose[0]);
  sh.quadraticCurveTo(hz + 0.01, s.nose[1], hz - 0.14, s.nose[1] + 0.02);
  sh.quadraticCurveTo((hz + s.cowl[0]) / 2, s.cowl[1] + 0.02, s.cowl[0] + 0.05, s.cowl[1]);
  sh.lineTo(s.cabR[0] - 0.05, s.belt + 0.01);
  sh.quadraticCurveTo(-hz + 0.1, s.deck + 0.03, -hz + 0.03, s.deck - 0.04);
  sh.quadraticCurveTo(-hz - 0.02, s.tail, -hz + 0.04, y0);
  p.push(extShape(sh, Wd, col, 0.07));
  // doublure noire des passages de roues (on ne voit pas à travers)
  for (const cz of [-wz, wz]) p.push(box(Wd - 0.62, R * 0.9, R * 2, 0, r + R * 0.45, cz, '#0b0b0c'));
  // ---- habitacle en retrait
  const cw = Wd - 2 * s.inset;
  const A = [s.cowl[0], s.cowl[1] - 0.04], B = s.wsTop, C = s.roofR, D = [s.cabR[0], s.cabR[1] - 0.04];
  p.push(ext([A, B, [B[0] - 0.08, B[1] + 0.02], [C[0] + 0.1, C[1] + 0.01], C, D], cw, col, 0.05));
  // vitres latérales (légèrement plus larges que l'habitacle) découpées par les montants
  const wb = s.belt + 0.04, wt = Math.min(B[1], C[1]) - 0.07;
  const fz0 = lerpZ(A, B, wb) - 0.07, fz1 = lerpZ(A, B, wt) - 0.07, rz0 = lerpZ(C, D, wb) + 0.07, rz1 = lerpZ(C, D, wt) + 0.07;
  const sideW = cw + 0.03;
  if (s.bp != null) {
    p.push(ext([[fz0, wb], [fz1, wt], [s.bp + 0.05, wt], [s.bp + 0.05, wb]], sideW, GLASS, 0.008));
    p.push(ext([[s.bp - 0.05, wb], [s.bp - 0.05, wt], [rz1, wt], [rz0, wb]], sideW, GLASS, 0.008));
    if (s.cp != null) p.push(ext([[s.cp - 0.05, wb], [s.cp - 0.05, wt], [rz1 - 0.02, wt], [rz0 - 0.02, wb]], sideW + 0.002, GLASS, 0.008));
  } else p.push(ext([[fz0, wb], [fz1, wt], [rz1, wt], [rz0, wb]], sideW, GLASS, 0.008));
  // pare-brise et lunette arrière
  p.push(pane(A, B, cw - 0.1, 0.05));
  if (s.rearGlass !== false) p.push(pane(C, D, cw - 0.12, 0.05));
  // ---- détails : calandre, phares étirés, feux, rétros, poignées, plaques, bas de caisse, antenne
  const hw = Wd / 2;
  p.push(box(Wd * 0.46, 0.13, 0.05, 0, s.nose[0] - 0.08, hz + 0.02, TRIM));               // calandre
  p.push(box(Wd * 0.46, 0.015, 0.06, 0, s.nose[0] - 0.01, hz + 0.02, CHROME));              // jonc chromé
  p.push(box(Wd * 0.7, 0.1, 0.06, 0, y0 + 0.1, hz + 0.0, TRIM));                            // bouclier bas
  p.push(box(Wd * 0.8, 0.08, 0.06, 0, y0 + 0.12, -hz + 0.03, TRIM));
  for (const sd of [-1, 1]) {
    p.push(box(0.05, 0.1, 0.2, sd * (hw + 0.05), s.belt + 0.07, s.cowl[0] - 0.12, col), box(0.04, 0.08, 0.16, sd * (hw + 0.075), s.belt + 0.07, s.cowl[0] - 0.12, '#2a3540')); // rétroviseurs
    for (const z of s.handles || [s.cowl[0] - 0.55, (s.bp ?? 0) - 0.4]) p.push(box(0.03, 0.03, 0.14, sd * (hw + 0.005), s.belt - 0.08, z, CHROME));
    p.push(box(0.04, 0.06, L * 0.5, sd * (hw - 0.01), y0 + 0.04, 0, TRIM));                   // bas de caisse
  }
  plate(p, hz + 0.05, s.nose[0] - 0.24, 1); plate(p, -hz - 0.02, s.tail - 0.08, -1);
  return p;
}
// plaque tunisienne : fond noir, bord blanc, cartouche « تونس » au centre
function plate(p, z, y, dir) {
  p.push(box(0.52, 0.12, 0.02, 0, y, z, '#f2f2f2'), box(0.49, 0.095, 0.022, 0, y, z + dir * 0.002, '#0c0c0c'));
  p.push(box(0.09, 0.05, 0.024, 0, y, z + dir * 0.003, '#e8e8e8'));
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) p.push(box(0.022, 0.05, 0.024, k * (0.09 + i * 0.035), y, z + dir * 0.003, '#e8e8e8'));
}

// jante alliage 5 branches + disque + pneu (axe X)
export function wheelGeo(r, w) {
  const segs = G.quality === 'bas' ? 14 : 22, list = [];
  list.push(cyl(r, r, w, segs, 0, 0, 0, RUBBER, Math.PI / 2));
  list.push(cyl(r * 0.92, r * 0.92, w + 0.006, segs, 0, 0, 0, '#202022', Math.PI / 2)); // flanc
  list.push(cyl(r * 0.68, r * 0.68, w + 0.01, segs, 0, 0, 0, '#3a3c40', Math.PI / 2));   // creux de jante
  list.push(cyl(r * 0.44, r * 0.44, w + 0.012, 12, 0, 0, 0, '#8d4a3a', Math.PI / 2));   // disque / étrier
  for (const sd of [-1, 1]) {
    const x = sd * (w / 2 + 0.012);
    list.push(cyl(r * 0.7, r * 0.7, 0.02, segs, x, 0, 0, CHROME, Math.PI / 2));
    list.push(cyl(r * 0.6, r * 0.6, 0.024, segs, x, 0, 0, '#2c2e33', Math.PI / 2));
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const g = box(0.028, r * 0.6, r * 0.13, 0, r * 0.3, 0, '#c6c9ce'); g.rotateX(a); g.translate(x, 0, 0); list.push(g); }
    list.push(cyl(r * 0.14, r * 0.14, 0.03, 10, x, 0, 0, '#d8dadf', Math.PI / 2));
  }
  return list;
}

// moto 125 moderne : cadre, réservoir, carénage, selle biplace, fourche inversée, échappement
export function motoParts(col) {
  const p = [];
  p.push(box(0.07, 0.07, 0.95, 0, 0.6, 0.03, '#2b2d31', 0, 0.22));                     // cadre
  p.push(box(0.05, 0.05, 0.55, 0.08, 0.42, -0.25, '#3a3c40', 0, -0.35), box(0.05, 0.05, 0.55, -0.08, 0.42, -0.25, '#3a3c40', 0, -0.35)); // bras oscillant
  p.push(sph(0.2, 0, 0.86, 0.2, col, 14, 10, 0.75));                                       // réservoir
  p.push(box(0.34, 0.24, 0.42, 0, 0.62, 0.12, '#26272b'));                                // moteur
  p.push(cyl(0.07, 0.07, 0.3, 10, 0, 0.5, 0.05, '#55585e', Math.PI / 2));
  p.push(box(0.28, 0.08, 0.6, 0, 0.92, -0.28, '#141414', 0, -0.08), box(0.24, 0.1, 0.3, 0, 0.99, -0.55, '#141414', 0, -0.2)); // selle
  p.push(box(0.26, 0.16, 0.5, 0, 0.84, -0.45, col, 0, -0.25));                             // coque arrière
  p.push(box(0.03, 0.62, 0.05, 0.09, 0.66, 0.6, '#c9a14a', 0, -0.4), box(0.03, 0.62, 0.05, -0.09, 0.66, 0.6, '#c9a14a', 0, -0.4)); // fourche dorée
  p.push(box(0.36, 0.3, 0.18, 0, 1.0, 0.6, col, 0, -0.5));                                // carénage avant
  p.push(box(0.3, 0.16, 0.02, 0, 1.18, 0.56, '#3d4a56', 0, -0.7));                         // bulle
  p.push(box(0.68, 0.035, 0.035, 0, 1.08, 0.46, '#1d1d1d'));                               // guidon
  for (const sd of [-1, 1]) p.push(box(0.04, 0.05, 0.1, sd * 0.34, 1.08, 0.46, RUBBER), box(0.08, 0.02, 0.05, sd * 0.24, 1.12, 0.48, '#2c2c2c'));
  p.push(box(0.26, 0.04, 0.34, 0, 0.88, 0.64, '#202020'), box(0.24, 0.04, 0.3, 0, 0.86, -0.62, '#202020'));   // garde-boue
  p.push(cyl(0.05, 0.065, 0.55, 10, 0.17, 0.48, -0.35, '#9ea2a8', 0, Math.PI / 2 - 0.25)); // échappement
  p.push(box(0.04, 0.04, 0.12, 0.14, 0.4, 0.1, '#333'), box(0.04, 0.04, 0.12, -0.14, 0.4, 0.1, '#333'));    // repose-pieds
  p.push(box(0.16, 0.06, 0.02, 0, 0.62, -0.75, '#f2f2f2'), box(0.14, 0.045, 0.022, 0, 0.62, -0.751, '#0c0c0c'));
  return p;
}
