// Every texture is painted by code (Canvas 2D): no external image.
import * as THREE from 'three';
import { G } from './game.js';

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function grain(x, w, h, amt) {
  const im = x.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(im, 0, 0);
}
function blotch(x, w, h, n, rgb, rmin, rmax, alpha) {
  for (let i = 0; i < n; i++) {
    const r = rmin + Math.random() * (rmax - rmin), px = Math.random() * w, py = Math.random() * h;
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
      const cx = px + ox, cy = py + oy;
      if (cx + r < 0 || cx - r > w || cy + r < 0 || cy - r > h) continue;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, `rgba(${rgb},${alpha})`); g.addColorStop(1, `rgba(${rgb},0)`);
      x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    }
  }
}
function toTex(c, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = Math.min(8, G.maxAniso || 4);
  return t;
}

const PAL = {
  wb: { wall: '#f2efe7', trim: '#1d5fb0', glass: '#1f2c3a' },
  wg: { wall: '#efebe1', trim: '#2c7a4b', glass: '#1f2c3a' },
  oc: { wall: '#dcbd88', trim: '#2a6b8c', glass: '#2a2520' },
  mo: { wall: '#ebdfc4', trim: '#2c69a2', glass: '#24323f' },
  gl: { wall: '#2f4a5c', trim: '#c9d2d8', glass: '#2f5f78' },
};
export const WALL_COLORS = { wb: '#eeeae1', wg: '#ece7dc', oc: '#d6b781', mo: '#e6d9bd', gl: '#d9dee2' };

// One bay = 4 m wide x 3.5 m high
// Modern glass tower (Les Berges de Zarga): curtain wall, one panel per bay and floor
function glassFacade() {
  const W = 256, H = 224, c = cv(W, H), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, W * 0.4, H);
  g.addColorStop(0, '#4f8199'); g.addColorStop(0.55, '#24485c'); g.addColorStop(1, '#173343');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // sky streak, slightly different on each panel half
  x.fillStyle = 'rgba(190,225,240,.10)'; x.beginPath(); x.moveTo(40, 0); x.lineTo(110, 0); x.lineTo(30, H); x.lineTo(-40, H); x.fill();
  x.fillStyle = '#c9d2d8'; // mullions and spandrel
  x.fillRect(0, 0, W, 10); x.fillRect(0, 0, 8, H); x.fillRect(W / 2 - 3, 10, 6, H - 10);
  x.fillStyle = '#1b2b35'; x.fillRect(0, 10, W, 26);
  x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(0, 36, W, 2);
  // blinds in some panels
  x.fillStyle = 'rgba(230,226,214,.20)'; for (let k = 44; k < 120; k += 6) x.fillRect(W / 2 + 6, k, W / 2 - 10, 2);
  grain(x, W, H, 6);
  return toTex(c);
}
export function facade(kind) {
  if (kind === 'gl') return glassFacade();
  const W = 256, H = 224, c = cv(W, H), x = c.getContext('2d'), P = PAL[kind];
  x.fillStyle = P.wall; x.fillRect(0, 0, W, H);
  blotch(x, W, H, 16, kind === 'oc' ? '120,90,50' : '140,130,110', 12, 46, 0.12);
  x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(0, 0, W, 7);
  x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(0, 7, W, 2);
  const ww = 80, wh = 112, wx = (W - ww) / 2, wy = 56;
  if (kind === 'mo') {
    // shutters open + iron balcony
    x.fillStyle = P.trim;
    for (const sx of [wx - 34, wx + ww + 4]) {
      x.fillRect(sx, wy, 30, wh);
      x.fillStyle = 'rgba(0,0,0,.25)';
      for (let k = 6; k < wh; k += 7) x.fillRect(sx + 3, wy + k, 24, 2);
      x.fillStyle = P.trim;
    }
    x.fillStyle = '#f7f2e8'; x.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
    const g = x.createLinearGradient(0, wy, 0, wy + wh);
    g.addColorStop(0, '#5d7890'); g.addColorStop(0.5, P.glass); g.addColorStop(1, '#14202b');
    x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
    x.fillStyle = '#f7f2e8'; x.fillRect(wx + ww / 2 - 2, wy, 4, wh); x.fillRect(wx, wy + 40, ww, 4);
    x.fillStyle = '#d9ccb0'; x.fillRect(wx - 16, wy + wh, ww + 32, 8);
    x.strokeStyle = '#1b1b1b'; x.lineWidth = 2;
    x.strokeRect(wx - 14, wy + wh - 30, ww + 28, 30);
    for (let k = wx - 10; k < wx + ww + 14; k += 7) { x.beginPath(); x.moveTo(k, wy + wh - 30); x.lineTo(k, wy + wh); x.stroke(); }
  } else {
    const arch = () => {
      x.beginPath(); x.moveTo(wx, wy + wh); x.lineTo(wx, wy + ww / 2);
      x.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); x.lineTo(wx + ww, wy + wh); x.closePath();
    };
    x.save(); x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 6;
    x.lineWidth = 12; x.strokeStyle = kind === 'oc' ? '#e8d2a4' : '#ffffff'; arch(); x.stroke(); x.restore();
    const g = x.createLinearGradient(0, wy, 0, wy + wh);
    g.addColorStop(0, '#6f8aa3'); g.addColorStop(0.45, P.glass); g.addColorStop(1, '#101820');
    x.fillStyle = g; arch(); x.fill();
    // moucharabieh grille
    x.save(); arch(); x.clip();
    x.strokeStyle = P.trim; x.lineWidth = 3.2;
    for (let k = wx + 8; k < wx + ww; k += 13) { x.beginPath(); x.moveTo(k, wy); x.lineTo(k, wy + wh); x.stroke(); }
    for (let k = wy + 46; k < wy + wh; k += 17) {
      x.beginPath(); x.moveTo(wx, k); x.lineTo(wx + ww, k); x.stroke();
      for (let j = wx + 8; j < wx + ww - 6; j += 13) { x.beginPath(); x.arc(j + 6.5, k - 6, 5, 0, Math.PI); x.stroke(); }
    }
    x.restore();
    x.lineWidth = 5; x.strokeStyle = P.trim; arch(); x.stroke();
    x.fillStyle = kind === 'oc' ? '#c9a66c' : '#dfd9cc'; x.fillRect(wx - 10, wy + wh, ww + 20, 7);
    const s = x.createLinearGradient(0, wy + wh + 7, 0, wy + wh + 50);
    s.addColorStop(0, 'rgba(90,80,60,.18)'); s.addColorStop(1, 'rgba(90,80,60,0)');
    x.fillStyle = s; x.fillRect(wx, wy + wh + 7, ww, 43);
  }
  grain(x, W, H, 12);
  return toTex(c);
}

// Night: only the windows glow. The map covers 4 x 4 bays so that only some flats are lit
// (warm lamps, cool neon, the blue of a TV); it is used with repeat 0.25.
export function facadeGlow(kind) {
  const W = 256, H = 224, N = 4, c = cv(W * N, H * N), x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, W * N, H * N);
  const ww = 80, wh = 112;
  const tints = [['#ffd99a', '#c9782e'], ['#ffe6b8', '#d99a50'], ['#fff4dc', '#e8c08a'], ['#bcd6ff', '#5d7fc9'], ['#ffc27a', '#b0561f']];
  for (let by = 0; by < N; by++) for (let bx = 0; bx < N; bx++) {
    const ox = bx * W, oy = by * H, wx = ox + (W - ww) / 2, wy = oy + 56;
    if (kind === 'gl') { // offices: some floors fully lit, others dark
      if (Math.random() < 0.55) { x.fillStyle = Math.random() < 0.7 ? '#d8ecff' : '#ffe1b0'; x.globalAlpha = 0.55 + Math.random() * 0.45; x.fillRect(ox + 8, oy + 38, W - 8, H - 38); x.globalAlpha = 1; }
      continue;
    }
    if (Math.random() > 0.48) continue;
    const t = tints[Math.floor(Math.random() * tints.length)];
    const g = x.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, t[0]); g.addColorStop(1, t[1]);
    x.fillStyle = g; x.globalAlpha = 0.6 + Math.random() * 0.4;
    if (kind === 'mo') {
      x.fillRect(wx, wy, ww, wh); x.globalAlpha = 1; x.fillStyle = '#000'; x.fillRect(wx + ww / 2 - 2, wy, 4, wh); x.fillRect(wx, wy + 40, ww, 4);
    } else {
      x.beginPath(); x.moveTo(wx, wy + wh); x.lineTo(wx, wy + ww / 2); x.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); x.lineTo(wx + ww, wy + wh); x.closePath(); x.fill();
      x.globalAlpha = 1; x.strokeStyle = '#000'; x.lineWidth = 3.2;
      for (let k = wx + 8; k < wx + ww; k += 13) { x.beginPath(); x.moveTo(k, wy); x.lineTo(k, wy + wh); x.stroke(); }
      for (let k = wy + 46; k < wy + wh; k += 17) { x.beginPath(); x.moveTo(wx, k); x.lineTo(wx + ww, k); x.stroke(); }
    }
    x.globalAlpha = 1;
  }
  const t = toTex(c); t.repeat.set(1 / N, 1 / N);
  return t;
}

// Atlas of 3 Tunisian studded doors (blue, yellow, green)
export function doors() {
  const W = 384, H = 256, c = cv(W, H), x = c.getContext('2d');
  const cols = [['#1f5fb5', '#e7cf93'], ['#e2b21c', '#efe6d0'], ['#2e7b4c', '#e5d3a5']];
  cols.forEach(([door, frame], i) => {
    const ox = i * 128;
    x.fillStyle = '#efebe2'; x.fillRect(ox, 0, 128, H);
    const arch = (pad) => {
      const l = ox + 14 + pad, r = ox + 114 - pad, top = 22 + pad, w = r - l;
      x.beginPath(); x.moveTo(l, H); x.lineTo(l, top + w / 2); x.arc(l + w / 2, top + w / 2, w / 2, Math.PI, 0); x.lineTo(r, H); x.closePath();
    };
    x.fillStyle = frame; arch(0); x.fill();
    x.fillStyle = 'rgba(0,0,0,.12)'; for (let k = 30; k < H; k += 22) x.fillRect(ox + 14, k, 100, 2);
    x.fillStyle = door; arch(10); x.fill();
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; arch(10); x.stroke();
    // nails
    x.fillStyle = '#141414';
    const nail = (px, py) => { x.beginPath(); x.arc(px, py, 2.2, 0, 6.3); x.fill(); };
    for (let k = 80; k < H - 8; k += 10) { nail(ox + 30, k); nail(ox + 98, k); }
    for (let a = 0; a <= 12; a++) { const t = Math.PI + (a / 12) * Math.PI; nail(ox + 64 + Math.cos(t) * 34, 70 + Math.sin(t) * 34); }
    const cx = ox + 64, cy = 150;
    for (let a = 0; a < 16; a++) { const t = (a / 16) * 6.283; nail(cx + Math.cos(t) * 22, cy + Math.sin(t) * 22); }
    for (let k = -2; k <= 2; k++) { nail(cx + k * 8, cy); nail(cx, cy + k * 8); }
    // khoukha (small door)
    x.strokeStyle = 'rgba(0,0,0,.4)'; x.strokeRect(ox + 44, 190, 40, 60);
    x.fillStyle = '#d9c27a'; x.beginPath(); x.arc(ox + 80, 210, 4, 0, 6.3); x.fill();
  });
  grain(x, W, H, 10);
  return toTex(c, false);
}

function fitText(x, txt, maxW, size, font) {
  let s = size; x.font = `${font} ${s}px Cairo, "Segoe UI", Arial, sans-serif`;
  while (x.measureText(txt).width > maxW && s > 10) { s -= 2; x.font = `${font} ${s}px Cairo, "Segoe UI", Arial, sans-serif`; }
}
export const SHOP_SIGNS = [
  ['PÂTISSERIE ZARGA', 'حلويات زرقاء', '#8b1e3f', '#ffffff'],
  ['TAXIPHONE', 'تاكسيفون', '#1d4f91', '#ffd34d'],
  ['HAMMAM EL BEY', 'حمّام الباي', '#0f6b5c', '#ffffff'],
  ['PHARMACIE', 'صيدلية', '#118a3e', '#ffffff'],
  ['KASKROUT OMMEK HOURIA', 'كسكروت', '#d9481c', '#ffffff'],
  ['FRICASSÉ AM SALAH', 'فريكاسي عم صالح', '#e0a100', '#2b1a00'],
  ['LIBRAIRIE EL MOSTAKBEL', 'مكتبة المستقبل', '#3b3f8f', '#ffffff'],
  ['BOULANGERIE', 'مخبزة', '#7a4a1f', '#ffe9c4'],
];
function drawSign(x, ox, oy, w, h, [fr, ar, bg, fg]) {
  x.fillStyle = bg; x.fillRect(ox, oy, w, h);
  x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 4; x.strokeRect(ox + 5, oy + 5, w - 10, h - 10);
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  fitText(x, ar, w - 30, h * 0.42, '700'); x.fillText(ar, ox + w / 2, oy + h * 0.33);
  fitText(x, fr, w - 30, h * 0.3, '700'); x.fillText(fr, ox + w / 2, oy + h * 0.74);
}
export function shopSigns() {
  const c = cv(1024, 512), x = c.getContext('2d');
  SHOP_SIGNS.forEach((s, i) => drawSign(x, (i % 2) * 512, Math.floor(i / 2) * 128, 512, 128, s));
  return toTex(c, false);
}
export function bigSign(fr, ar, bg, fg, w = 1024, h = 256) {
  const c = cv(w, h), x = c.getContext('2d');
  drawSign(x, 0, 0, w, h, [fr, ar, bg, fg]);
  return toTex(c, false);
}
export function roofSignTex(fr, ar, bg, fg) {
  const c = cv(256, 96), x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 256, 96);
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  fitText(x, fr, 230, 44, '800'); x.fillText(fr, 128, 34);
  fitText(x, ar, 230, 34, '700'); x.fillText(ar, 128, 74);
  return toTex(c, false);
}

function ground(base, spots, rgb, n, amt, size = 256) {
  const c = cv(size, size), x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, size, size);
  blotch(x, size, size, n, rgb, 8, 40, spots);
  grain(x, size, size, amt);
  return c;
}
export function asphalt() {
  const c = ground('#57565a', 0.18, '28,26,26', 30, 26);
  const x = c.getContext('2d');
  x.strokeStyle = 'rgba(15,15,15,.35)'; x.lineWidth = 1;
  for (let i = 0; i < 6; i++) { x.beginPath(); let px = Math.random() * 256, py = Math.random() * 256; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (Math.random() - 0.5) * 40; py += (Math.random() - 0.5) * 40; x.lineTo(px, py); } x.stroke(); }
  blotch(x, 256, 256, 6, '90,90,95', 10, 30, 0.12);
  return toTex(c);
}
export function sidewalk() {
  const c = cv(256, 256), x = c.getContext('2d');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const v = 190 + Math.random() * 22, alt = (i + j) % 2;
    x.fillStyle = alt ? `rgb(${v},${v - 8},${v - 24})` : `rgb(${v - 18},${v - 26},${v - 40})`;
    x.fillRect(i * 32, j * 32, 32, 32);
  }
  x.strokeStyle = 'rgba(80,70,55,.45)'; x.lineWidth = 2;
  for (let k = 0; k <= 256; k += 32) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, 256); x.stroke(); x.beginPath(); x.moveTo(0, k); x.lineTo(256, k); x.stroke(); }
  grain(x, 256, 256, 14);
  return toTex(c);
}
export function cobble() {
  const c = cv(256, 256), x = c.getContext('2d');
  x.fillStyle = '#8f7a5c'; x.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 12; i++) {
    const ox = (j % 2) * 11, v = 150 + Math.random() * 40;
    x.fillStyle = `rgb(${v},${v - 14},${v - 38})`;
    x.beginPath(); x.ellipse(i * 22 + ox, j * 16 + 8, 9.5, 6.5, 0, 0, 6.3); x.fill();
  }
  grain(x, 256, 256, 16);
  return toTex(c);
}
export function sand() { return toTex(ground('#cdb487', 0.2, '150,120,80', 40, 20)); }
export function grass() {
  const c = ground('#6f8f3e', 0.25, '50,80,30', 40, 24), x = c.getContext('2d');
  for (let i = 0; i < 1400; i++) { x.fillStyle = `rgba(${60 + Math.random() * 60},${110 + Math.random() * 50},40,.5)`; x.fillRect(Math.random() * 256, Math.random() * 256, 1, 3); }
  return toTex(c);
}
export function stone() {
  const c = cv(256, 256), x = c.getContext('2d');
  x.fillStyle = '#a88c62'; x.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) {
    const v = 175 + Math.random() * 35, ox = (j % 2) * 26;
    x.fillStyle = `rgb(${v},${v - 22},${v - 58})`; x.fillRect(i * 52 + ox - 50, j * 32 + 2, 48, 28);
    x.fillStyle = `rgb(${v},${v - 22},${v - 58})`; x.fillRect(i * 52 + ox + 210, j * 32 + 2, 48, 28);
  }
  grain(x, 256, 256, 18);
  return toTex(c);
}
export function roof() {
  const c = ground('#e9e4d8', 0.18, '150,140,120', 26, 12);
  return toTex(c);
}
export function stripes(a, b) {
  const c = cv(128, 64), x = c.getContext('2d');
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? a : b; x.fillRect(i * 16, 0, 16, 64); }
  x.fillStyle = a; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(i * 16 + 8, 60, 8, 0, Math.PI); x.fill(); }
  return toTex(c);
}
export function kilim() {
  const c = cv(128, 192), x = c.getContext('2d');
  const cols = ['#a3241e', '#1d1b26', '#efe3c8', '#d9822b', '#2f5d8a'];
  x.fillStyle = cols[0]; x.fillRect(0, 0, 128, 192);
  for (let j = 0; j < 6; j++) {
    const cy = 16 + j * 32, col = cols[1 + (j % 4)];
    for (let i = 0; i < 4; i++) {
      x.fillStyle = col; x.beginPath(); x.moveTo(i * 32 + 16, cy - 13); x.lineTo(i * 32 + 30, cy); x.lineTo(i * 32 + 16, cy + 13); x.lineTo(i * 32 + 2, cy); x.fill();
      x.fillStyle = cols[2]; x.fillRect(i * 32 + 13, cy - 3, 6, 6);
    }
  }
  x.fillStyle = cols[2]; for (let i = 0; i < 128; i += 6) { x.fillRect(i, 0, 3, 6); x.fillRect(i, 186, 3, 6); }
  return toTex(c, false);
}
export function flagTN() {
  const W = 300, H = 200, c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#e70013'; x.fillRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2, r = H / 4;
  x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, cy, r, 0, 6.3); x.fill();
  x.fillStyle = '#e70013'; x.beginPath(); x.arc(cx - r * 0.1, cy, r * 0.75, 0, 6.3); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + r * 0.08, cy, r * 0.6, 0, 6.3); x.fill();
  x.fillStyle = '#e70013'; x.beginPath();
  const sx = cx + r * 0.18, sr = r * 0.36;
  for (let i = 0; i < 10; i++) {
    const a = Math.PI + (i * Math.PI) / 5, rr = i % 2 ? sr * 0.4 : sr;
    x.lineTo(sx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  x.fill();
  return toTex(c, false);
}
export function clockFace() {
  const c = cv(256, 256), x = c.getContext('2d');
  x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#fbf8ef'; x.beginPath(); x.arc(128, 128, 110, 0, 6.3); x.fill();
  x.strokeStyle = '#2a2a2a'; x.lineWidth = 6; x.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; x.lineWidth = i % 3 ? 3 : 7; x.beginPath(); x.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); x.lineTo(128 + Math.sin(a) * 104, 128 - Math.cos(a) * 104); x.stroke(); }
  x.lineWidth = 8; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.sin(4.3 / 12 * 6.283) * 55, 128 - Math.cos(4.3 / 12 * 6.283) * 55); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.sin(0.33 * 6.283) * 85, 128 - Math.cos(0.33 * 6.283) * 85); x.stroke();
  return toTex(c, false);
}
export function wood() {
  const c = cv(128, 128), x = c.getContext('2d');
  for (let i = 0; i < 8; i++) { const v = 120 + Math.random() * 40; x.fillStyle = `rgb(${v},${v * 0.75},${v * 0.5})`; x.fillRect(0, i * 16, 128, 15); }
  grain(x, 128, 128, 18);
  return toTex(c);
}
