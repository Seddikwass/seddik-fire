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
function pane(a, b, width, inset = 0.06, out = 0.018, th = 0.025, hex = GLASS, x = 0) {
  const dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy), tz = dz / l, ty = dy / l;
  let nz = ty, ny = -tz; // normal (pointing outward for a front→rear, bottom→top windshield)
  const ctr = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if ((nz * (ctr[0] - 0) + ny * 0) < 0 && Math.abs(nz) > Math.abs(ny)) { /* keep */ }
  const p0 = [a[0] + tz * inset, a[1] + ty * inset], p1 = [b[0] - tz * inset, b[1] - ty * inset];
  const off = (p, k) => [p[0] + nz * k, p[1] + ny * k];
  const g = ext([off(p0, out), off(p1, out), off(p1, out + th), off(p0, out + th)], width, hex, 0.01);
  return x ? g.translate(x, 0, 0) : g;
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
  const wb = s.belt + 0.04, wt = Math.min(B[1], C[1]) - 0.07;
  const fz0 = lerpZ(A, B, wb) - 0.07, fz1 = lerpZ(A, B, wt) - 0.07, rz0 = lerpZ(C, D, wb) + 0.07, rz1 = lerpZ(C, D, wt) + 0.07;
  const glass = (p.glass = []);
  p.seat = { y: s.belt, z: s.cowl[0] - 0.85, x: cw * 0.24 };
  if (G.quality === 'bas') {
    // économie : habitacle plein, vitres opaques
    p.push(ext([A, B, [B[0] - 0.08, B[1] + 0.02], [C[0] + 0.1, C[1] + 0.01], C, D], cw, col, 0.05));
    const sideW = cw + 0.03;
    if (s.bp != null) {
      p.push(ext([[fz0, wb], [fz1, wt], [s.bp + 0.05, wt], [s.bp + 0.05, wb]], sideW, GLASS, 0.008), ext([[s.bp - 0.05, wb], [s.bp - 0.05, wt], [rz1, wt], [rz0, wb]], sideW, GLASS, 0.008));
    } else p.push(ext([[fz0, wb], [fz1, wt], [rz1, wt], [rz0, wb]], sideW, GLASS, 0.008));
    p.push(pane(A, B, cw - 0.1, 0.05));
    if (s.rearGlass !== false) p.push(pane(C, D, cw - 0.12, 0.05));
  } else {
    // habitacle creux : toit, montants, vraies vitres teintées (on voit l'intérieur et le conducteur)
    const hx = cw / 2 - 0.045, IN = '#1c1d20', SEAT = '#2b2624';
    p.push(pane([B[0] - 0.04, B[1]], [C[0] + 0.04, C[1]], cw, 0, 0.0, 0.07, col));           // toit
    for (const sd of [-1, 1]) {
      p.push(pane(A, B, 0.09, 0, 0, 0.06, col, sd * hx));                                    // montants A
      p.push(pane(C, D, 0.14, 0, 0, 0.06, col, sd * hx));                                    // montants C
      if (s.bp != null) p.push(box(0.09, wt - wb + 0.12, 0.13, sd * hx, (wb + wt) / 2, s.bp, col));
      if (s.cp != null) p.push(box(0.09, wt - wb + 0.12, 0.11, sd * hx, (wb + wt) / 2, s.cp, col));
      // vitres latérales : deux fines plaques
      const side = (pts) => glass.push(ext(pts, 0.03, GLASS, 0.004).translate(sd * (cw / 2 + 0.005), 0, 0));
      if (s.bp != null) { side([[fz0, wb], [fz1, wt], [s.bp + 0.05, wt], [s.bp + 0.05, wb]]); side([[s.bp - 0.05, wb], [s.bp - 0.05, wt], [rz1, wt], [rz0, wb]]); }
      else side([[fz0, wb], [fz1, wt], [rz1, wt], [rz0, wb]]);
    }
    glass.push(pane(A, B, cw - 0.12, 0.05));
    if (s.rearGlass !== false) glass.push(pane(C, D, cw - 0.16, 0.05)); else p.push(pane(C, D, cw - 0.1, 0.02, 0, 0.06, col));
    // intérieur : planche de bord, volant, sièges, banquette, ciel de toit
    p.push(box(cw - 0.08, 0.02, Math.abs(A[0] - D[0]), 0, s.belt + 0.012, (A[0] + D[0]) / 2, IN));
    p.push(box(cw - 0.1, 0.1, 0.3, 0, s.belt + 0.05, A[0] - 0.42, IN));
    p.push(cyl(0.15, 0.15, 0.035, 14, cw * 0.24, s.belt + 0.17, A[0] - 0.62, '#111', 0, Math.PI / 2 - 0.5));
    for (const sx of [-1, 1]) p.push(box(0.46, 0.1, 0.46, sx * cw * 0.24, s.belt + 0.05, s.cowl[0] - 0.85, SEAT), box(0.46, 0.3, 0.1, sx * cw * 0.24, s.belt + 0.18, s.cowl[0] - 1.1, SEAT, 0, -0.12), box(0.24, 0.09, 0.08, sx * cw * 0.24, s.belt + 0.37, s.cowl[0] - 1.13, SEAT));
    if (s.bp != null && s.bp - 0.5 > D[0] + 0.3) p.push(box(cw - 0.12, 0.3, 0.12, 0, s.belt + 0.16, Math.max(D[0] + 0.25, s.bp - 0.75), SEAT, 0, -0.12));
  }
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

// moto 125 moderne type « roadster » : silhouette fuselée d'une seule pièce (réservoir, écope, coque arrière),
// selle étagée, moteur et radiateur, fourche inversée dorée, mono-amortisseur rouge, échappement sous moteur, phare LED
export function motoParts(col) {
  const p = [], D = '#1c1d20', M = '#3b3e44';
  // carénage principal (couleur)
  p.push(ext([[-0.9, 0.96], [-0.62, 0.88], [-0.3, 0.86], [-0.05, 0.92], [0.1, 1.04], [0.3, 1.1], [0.5, 1.04], [0.6, 0.96], [0.5, 0.82], [0.3, 0.76], [0.05, 0.74], [-0.25, 0.74], [-0.55, 0.8], [-0.85, 0.88]], 0.34, col, 0.06));
  // flancs noirs (écopes) et sabot moteur
  p.push(ext([[0.08, 0.95], [0.42, 1.0], [0.55, 0.86], [0.35, 0.74], [0.1, 0.74]], 0.4, D, 0.03));
  p.push(ext([[-0.2, 0.3], [0.3, 0.3], [0.38, 0.42], [0.2, 0.5], [-0.2, 0.48]], 0.3, '#24262a', 0.03));
  // selle étagée pilote + passager
  p.push(ext([[-0.42, 0.9], [-0.05, 0.94], [-0.02, 0.99], [-0.4, 0.97]], 0.3, '#111', 0.03));
  p.push(ext([[-0.8, 0.98], [-0.5, 0.95], [-0.48, 1.02], [-0.78, 1.04]], 0.24, '#151515', 0.03));
  // moteur, cylindre, radiateur
  p.push(box(0.3, 0.3, 0.4, 0, 0.55, 0.0, M), cyl(0.09, 0.09, 0.36, 12, 0, 0.6, 0.18, '#5b5f66', Math.PI / 2));
  p.push(box(0.36, 0.3, 0.05, 0, 0.66, 0.36, '#2a2c30', 0, -0.25));
  for (let i = 0; i < 5; i++) p.push(box(0.37, 0.012, 0.055, 0, 0.54 + i * 0.055, 0.365 - i * 0.014, '#55585e', 0, -0.25));
  // bras oscillant, mono-amortisseur rouge, chaîne
  for (const sd of [-1, 1]) p.push(box(0.04, 0.06, 0.62, sd * 0.1, 0.42, -0.33, '#2b2d31', 0, -0.12));
  p.push(cyl(0.035, 0.035, 0.34, 8, 0, 0.66, -0.2, '#c81e1e', 0, 0.9), cyl(0.012, 0.012, 0.62, 4, 0.13, 0.38, -0.32, '#777', 0, Math.PI / 2 - 0.1));
  // fourche inversée dorée + tés + guidon
  for (const sd of [-1, 1]) p.push(cyl(0.032, 0.032, 0.58, 10, sd * 0.1, 0.64, 0.6, '#d4a73c', 0, -0.42), cyl(0.026, 0.026, 0.3, 8, sd * 0.1, 0.95, 0.48, '#bfc3c8', 0, -0.42));
  p.push(box(0.28, 0.04, 0.1, 0, 1.08, 0.44, '#2a2a2a'), box(0.7, 0.03, 0.03, 0, 1.12, 0.42, '#1d1d1d'));
  for (const sd of [-1, 1]) {
    p.push(cyl(0.022, 0.022, 0.12, 8, sd * 0.38, 1.12, 0.42, '#141414', Math.PI / 2));     // poignées
    p.push(cyl(0.008, 0.008, 0.2, 4, sd * 0.3, 1.2, 0.42, '#222'), box(0.1, 0.05, 0.02, sd * 0.33, 1.3, 0.42, '#25303a')); // rétros
    p.push(box(0.06, 0.03, 0.1, sd * 0.17, 0.42, 0.08, '#555'));                             // repose-pieds
  }
  // tableau de bord TFT, garde-boues, support de plaque, échappement court sous le moteur
  p.push(box(0.16, 0.1, 0.03, 0, 1.16, 0.5, '#0a0a0a', 0, -0.6), box(0.13, 0.07, 0.032, 0, 1.16, 0.5, '#2f6f8f', 0, -0.6));
  p.push(ext([[0.48, 0.68], [0.7, 0.7], [0.88, 0.6], [0.86, 0.56], [0.68, 0.64], [0.5, 0.63]], 0.14, D, 0.02));
  p.push(box(0.03, 0.22, 0.03, 0, 0.82, -0.88, '#222', 0, -0.5), box(0.2, 0.12, 0.012, 0, 0.72, -0.94, '#f2f2f2', 0, 0.3), box(0.18, 0.1, 0.014, 0, 0.72, -0.941, '#0c0c0c', 0, 0.3));
  p.push(cyl(0.055, 0.07, 0.36, 12, 0.06, 0.3, -0.12, '#3a3c40', 0, Math.PI / 2 - 0.08), cyl(0.04, 0.04, 0.03, 10, 0.06, 0.31, -0.3, '#111', 0, Math.PI / 2));
  // phare LED (double bandeau) et feu arrière : émissifs la nuit
  p.front = [box(0.22, 0.05, 0.03, 0, 1.02, 0.63, '#fff4cf', 0, -0.4), box(0.06, 0.1, 0.03, 0, 0.95, 0.65, '#fff4cf', 0, -0.4)];
  p.back = [box(0.16, 0.04, 0.03, 0, 0.97, -0.91, '#c41e1e', 0, 0.2)];
  return p;
}
