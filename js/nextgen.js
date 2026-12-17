// Rendu nouvelle génération : relief (normal map) et brillance (roughness map) calculés
// à partir des textures peintes par le jeu. Les vitres deviennent lisses et reflètent le ciel,
// les joints de pavés et les fenêtres prennent du relief sous le soleil rasant.
import * as THREE from 'three';

const lum = (d, i) => (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;

// opt.strength : relief · opt.rough(r,g,b,l) -> rugosité 0..1 · opt.blur : adoucit la hauteur
export function deriveMaps(tex, opt = {}) {
  const img = tex.image; if (!img || !img.width) return null;
  const w = img.width, h = img.height;
  const src = document.createElement('canvas'); src.width = w; src.height = h;
  const sx = src.getContext('2d', { willReadFrequently: true }); sx.drawImage(img, 0, 0);
  const d = sx.getImageData(0, 0, w, h).data;
  // height field (wraps around: the textures tile)
  let H = new Float32Array(w * h);
  for (let i = 0, p = 0; p < w * h; i += 4, p++) H[p] = opt.height ? opt.height(d[i], d[i + 1], d[i + 2], lum(d, i)) : lum(d, i);
  for (let pass = 0; pass < (opt.blur ?? 1); pass++) {
    const o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += H[((y + dy + h) % h) * w + ((x + dx + w) % w)];
      o[y * w + x] = s / 9;
    }
    H = o;
  }
  const k = opt.strength ?? 2.5;
  const nc = document.createElement('canvas'); nc.width = w; nc.height = h;
  const nx = nc.getContext('2d'), nd = nx.createImageData(w, h), N = nd.data;
  const rc = document.createElement('canvas'); rc.width = w; rc.height = h;
  const rx = rc.getContext('2d'), rd = rx.createImageData(w, h), RR = rd.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = y * w + x, i = p * 4;
    const gx = (H[y * w + ((x + 1) % w)] - H[y * w + ((x - 1 + w) % w)]) * k;
    const gy = (H[((y + 1) % h) * w + x] - H[((y - 1 + h) % h) * w + x]) * k;
    const l = 1 / Math.hypot(gx, gy, 1);
    N[i] = (-gx * l * 0.5 + 0.5) * 255; N[i + 1] = (gy * l * 0.5 + 0.5) * 255; N[i + 2] = (l * 0.5 + 0.5) * 255; N[i + 3] = 255;
    const r = opt.rough ? opt.rough(d[i], d[i + 1], d[i + 2], lum(d, i)) : 0.9;
    RR[i] = RR[i + 1] = RR[i + 2] = Math.max(0, Math.min(1, r)) * 255; RR[i + 3] = 255;
  }
  nx.putImageData(nd, 0, 0); rx.putImageData(rd, 0, 0);
  const mk = (c, srgb) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = tex.wrapS; t.wrapT = tex.wrapT; t.anisotropy = tex.anisotropy; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };
  return { normalMap: mk(nc), roughnessMap: mk(rc) };
}

const sat = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx ? (mx - mn) / mx : 0; };
// dark, greyish-blue pixels are window glass
const isGlass = (r, g, b, l) => l < 0.32 && b >= r && sat(r, g, b) < 0.55;

export function upgradeMaterials(M, hi) {
  const apply = (m, o, ns = 1) => {
    if (!m || !m.map) return;
    const r = deriveMaps(m.map, o); if (!r) return;
    m.normalMap = r.normalMap; m.normalScale.set(ns, ns);
    m.roughnessMap = r.roughnessMap; m.roughness = 1;
    m.needsUpdate = true;
  };
  for (const k of ['wb', 'wg', 'oc', 'mo']) apply(M[k], {
    strength: hi ? 3.2 : 2.2,
    height: (r, g, b, l) => (isGlass(r, g, b, l) ? 0 : 0.35 + l * 0.65),
    rough: (r, g, b, l) => (isGlass(r, g, b, l) ? 0.08 : sat(r, g, b) > 0.45 ? 0.42 : 0.88 + (1 - l) * 0.1),
  });
  if (M.gl) {
    apply(M.gl, { strength: 1.4, blur: 0, height: (r, g, b, l) => (l > 0.62 ? 1 : 0.2), rough: (r, g, b, l) => (l > 0.62 ? 0.5 : 0.04) });
    M.gl.metalness = 0.35; M.gl.envMapIntensity = 1.6;
  }
  apply(M.road, { strength: 4, blur: 1, rough: (r, g, b, l) => 0.84 + l * 0.25 }, 0.6);
  if (M.road) M.road.envMapIntensity = 0.6;
  apply(M.side, { strength: 6, blur: 1, rough: (r, g, b, l) => 0.62 + l * 0.3 }, 0.8);
  apply(M.cobble, { strength: 8, blur: 1, rough: (r, g, b, l) => 0.55 + l * 0.35 }, 1);
  apply(M.stone, { strength: 7, blur: 1, rough: () => 0.9 }, 1);
  apply(M.doors, { strength: 4, blur: 0, rough: (r, g, b, l) => (sat(r, g, b) > 0.4 ? 0.35 : 0.8) }, 0.8);
  apply(M.roof, { strength: 3, rough: () => 0.95 }, 0.5);
  apply(M.sand, { strength: 5, rough: () => 1 }, 0.6);
}
