// Gabès: a fictional Tunisian coastal city, built procedurally.
import * as THREE from 'three';
import { G } from './game.js';
import { R, rng, reseed, box, cyl, sph, cone, paint, merge, planarUV, pick, range, clamp, TAU } from './util.js';
import * as T from './textures.js';
import { ZARGA, MONUMENTS } from './governorates.js';
import { upgradeMaterials } from './nextgen.js';

export const LINES = [-280, -200, -120, -40, 40, 120, 200, 280];
export const HALF_ROAD = 6;
export const SEA_Z = 294;
export const MEDINA = { x0: -274, x1: -126, z0: -274, z1: -126 };
export const PIER = { x0: -204, x1: -196, z1: 348 };
export const BLOCKS = [-240, -160, -80, 0, 80, 160, 240];

export const PLACES = {
  cafe: { name: 'Café El Bahja', x: 0, z: 278 },
  souk: { name: 'Souk Jara', x: -117, z: -160 },
  medinaGate: { name: 'Bab El Bhar (Médina)', x: -200, z: -116 },
  medinaEast: { name: 'Bab Jedid (Médina)', x: -117, z: -200 },
  station: { name: 'Station Louage', x: 80, z: -232 },
  sidi: { name: 'Sidi Boulbaba', x: 197, z: 197 },
  port: { name: 'Port de Gabès', x: -200, z: 283 },
  place: { name: "Place de l'Horloge", x: 3, z: 43 },
  park: { name: 'Jardin El Yasmine', x: -77, z: 123 },
  garage: { name: 'Garage Lamine', x: 144, z: -80 },
  police: { name: 'Poste de police', x: 197, z: -80 },
  lycee: { name: 'Lycée Ibn Khaldoun', x: -160, z: 43 },
  hammam: { name: 'Hammam El Bey', x: 117, z: 80 },
  warehouse: { name: 'Entrepôt Mansour (Port)', x: -232, z: 262 },
};

class Colliders {
  constructor() { this.list = []; this.cell = 16; this.map = new Map(); this.tmp = []; this.seen = new Set(); }
  add(x0, x1, z0, z1, tag = 'b') {
    const b = { x0, x1, z0, z1, tag }; this.list.push(b);
    const c = this.cell;
    for (let cx = Math.floor(x0 / c); cx <= Math.floor(x1 / c); cx++)
      for (let cz = Math.floor(z0 / c); cz <= Math.floor(z1 / c); cz++) {
        const k = cx * 10007 + cz; let a = this.map.get(k); if (!a) { a = []; this.map.set(k, a); } a.push(b);
      }
    return b;
  }
  query(x, z, r) {
    const out = this.tmp, seen = this.seen, c = this.cell; out.length = 0; seen.clear();
    for (let cx = Math.floor((x - r) / c); cx <= Math.floor((x + r) / c); cx++)
      for (let cz = Math.floor((z - r) / c); cz <= Math.floor((z + r) / c); cz++) {
        const a = this.map.get(cx * 10007 + cz);
        if (a) for (const b of a) if (!seen.has(b)) { seen.add(b); out.push(b); }
      }
    return out;
  }
  resolve(p, r) {
    let hit = null;
    for (const b of this.query(p.x, p.z, r + 1)) {
      const cx = clamp(p.x, b.x0, b.x1), cz = clamp(p.z, b.z0, b.z1);
      let dx = p.x - cx, dz = p.z - cz; const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-8) { const d = Math.sqrt(d2); dx /= d; dz /= d; p.x += dx * (r - d); p.z += dz * (r - d); hit = { x: dx, z: dz }; }
      else {
        const l = p.x - b.x0, rr = b.x1 - p.x, t = p.z - b.z0, bb = b.z1 - p.z, m = Math.min(l, rr, t, bb);
        if (m === l) { p.x = b.x0 - r; hit = { x: -1, z: 0 }; } else if (m === rr) { p.x = b.x1 + r; hit = { x: 1, z: 0 }; }
        else if (m === t) { p.z = b.z0 - r; hit = { x: 0, z: -1 }; } else { p.z = b.z1 + r; hit = { x: 0, z: 1 }; }
      }
    }
    return hit;
  }
  blocked(x, z, r = 0.3) {
    for (const b of this.query(x, z, r + 1)) if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) return true;
    return false;
  }
  // Segment test used by the camera: returns the fraction [0..1] where the segment first enters a box (only tall boxes)
  rayFrac(ax, az, bx, bz, ay, by) {
    let best = 1; const steps = 24;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, x = ax + (bx - ax) * t, z = az + (bz - az) * t, y = ay + (by - ay) * t;
      for (const b of this.query(x, z, 0.5)) if (b.tag === 'b' && (b.h || 99) > y && x > b.x0 - 0.3 && x < b.x1 + 0.3 && z > b.z0 - 0.3 && z < b.z1 + 0.3) return Math.max(0, (i - 1) / steps);
    }
    return best;
  }
}

export function buildWorld(scene, V = ZARGA) {
  reseed(V.id === 'zarga' ? 216216 : [...V.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7));
  const zarga = V.id === 'zarga', coast = V.water === 'mer';
  const hi = G.quality === 'haut', rich = hi || G.quality === 'moyen';
  const DR = rng(V.id.length * 7919 + 17); // details only: keeps the layout (R) identical
  PLACES.port.name = coast ? `Port de ${V.name}` : V.water === 'chott' ? 'Bord du chott' : 'Bord du lac';
  PLACES.place.name = zarga ? "Place de l'Horloge" : MONUMENTS[V.lm];
  const W = { ville: V, colliders: new Colliders(), nodes: new Map(), edges: [], blocks: [], parked: [], givers: {}, jasmins: [], flags: [], boats: [], mapRects: [], pedBlocks: [] };
  const C = W.colliders;
  const aniso = Math.min(8, G.maxAniso);
  const std = (o) => new THREE.MeshStandardMaterial(o);

  // ---------- materials ----------
  const M = {
    wb: std({ map: T.facade('wb'), roughness: 0.92 }), wg: std({ map: T.facade('wg'), roughness: 0.92 }),
    oc: std({ map: T.facade('oc'), roughness: 0.94 }), mo: std({ map: T.facade('mo'), roughness: 0.9 }),
    gl: std({ map: T.facade('gl'), roughness: 0.2 }),
    roof: std({ map: T.roof(), roughness: 0.95 }),
    trim: std({ vertexColors: true, roughness: 0.85 }),
    doors: std({ map: T.doors(), roughness: 0.8 }),
    signs: std({ map: T.shopSigns(), roughness: 0.7, emissive: 0x222222 }),
    road: std({ map: T.asphalt(), roughness: 0.96 }),
    side: std({ map: T.sidewalk(), roughness: 0.9 }),
    cobble: std({ map: T.cobble(), roughness: 0.92 }),
    sand: std({ map: T.sand(), roughness: 1 }),
    grass: std({ map: T.grass(), roughness: 1 }),
    stone: std({ map: T.stone(), roughness: 0.95 }),
    wood: std({ map: T.wood(), roughness: 0.9 }),
    marks: std({ color: 0xf1efe6, vertexColors: true, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };
  W.M = M;
  for (const m of Object.values(M)) if (m.map) m.map.anisotropy = aniso;
  for (const k of ['wb', 'wg', 'oc', 'mo', 'gl']) { M[k].emissiveMap = T.facadeGlow(k); M[k].emissive.set(0xffffff); M[k].emissiveIntensity = 0; }
  // day-night: windows, shop signs and street lamps light up after sunset
  W.setNight = (n) => {
    for (const k of ['wb', 'wg', 'oc', 'mo']) M[k].emissiveIntensity = n * 0.85;
    M.gl.emissiveIntensity = n * 0.28;
    M.signs.emissive.setScalar(0.13 + n * 0.5);
    if (W.lampHeads) W.lampHeads.material.emissiveIntensity = 0.25 + n * 4;
    if (W.lampCones) { W.lampCones.visible = n > 0.2; W.lampCones.material.opacity = n * 0.17; }
  };
  const A = { wb: [], wg: [], oc: [], mo: [], gl: [], roof: [], trim: [], doors: [], signs: [], road: [], side: [], cobble: [], grass: [], stone: [], wood: [], marks: [], sand: [] };
  const palms = [], trees = [], lamps = [], bougain = [];
  const awnings = [[], [], []];
  const AWN = [T.stripes('#c8281f', '#f4efe3'), T.stripes('#1f6e46', '#f4efe3'), T.stripes('#1d58a8', '#f4efe3')].map((t) => std({ map: t, roughness: 0.8, side: THREE.DoubleSide }));
  const mapBld = [], kilims = [];

  // ---------- helpers ----------
  function facadePlane(len, h, bays, floors) {
    const g = new THREE.PlaneGeometry(len, h); const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * bays, uv.getY(i) * floors);
    return g;
  }
  function stoneBox(w, h, d, x, y, z) {
    const g = new THREE.BoxGeometry(w, h, d); const uv = g.attributes.uv; const s = Math.max(w, d) / 4;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * s, uv.getY(i) * h / 3);
    g.translate(x, y, z); A.stone.push(g); return g;
  }
  function addBuilding(x, z, w, d, floors, kind, opt = {}) {
    const h = floors * 3.5;
    const bx = Math.max(1, Math.round(w / 4)), bz = Math.max(1, Math.round(d / 4));
    let g = facadePlane(w, h, bx, floors); g.translate(x, h / 2, z + d / 2); A[kind].push(g);
    g = facadePlane(w, h, bx, floors); g.rotateY(Math.PI); g.translate(x, h / 2, z - d / 2); A[kind].push(g);
    g = facadePlane(d, h, bz, floors); g.rotateY(Math.PI / 2); g.translate(x + w / 2, h / 2, z); A[kind].push(g);
    g = facadePlane(d, h, bz, floors); g.rotateY(-Math.PI / 2); g.translate(x - w / 2, h / 2, z); A[kind].push(g);
    g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); g.translate(x, h, z); A.roof.push(planarUV(g, 1 / 6));
    const pc = T.WALL_COLORS[kind], t = 0.25, ph = 0.55;
    A.trim.push(box(w, ph, t, x, h + ph / 2, z + d / 2 - t / 2, pc), box(w, ph, t, x, h + ph / 2, z - d / 2 + t / 2, pc),
      box(t, ph, d, x + w / 2 - t / 2, h + ph / 2, z, pc), box(t, ph, d, x - w / 2 + t / 2, h + ph / 2, z, pc));
    const b = C.add(x - w / 2, x + w / 2, z - d / 2, z + d / 2, 'b'); b.h = h;
    mapBld.push([x - w / 2, z - d / 2, w, d, opt.mapColor || (kind === 'oc' ? '#b99a68' : kind === 'gl' ? '#9fb3c2' : '#cfc3a8')]);
    // roof clutter: water tanks + satellite dishes, very Tunisian
    if (!opt.noClutter && w > 5 && d > 5) {
      if (R() < 0.6) A.trim.push(cyl(0.5, 0.5, 1.2, 10, x + range(-w / 3, w / 3), h + 0.6, z + range(-d / 3, d / 3), R() < 0.5 ? '#f4f4f2' : '#2d2d30'));
      if (R() < 0.55) { const gx = x + range(-w / 3, w / 3), gz = z + range(-d / 3, d / 3); const gd = new THREE.CylinderGeometry(0.55, 0.06, 0.2, 12); gd.rotateX(-1.0); gd.rotateY(range(0, TAU)); gd.translate(gx, h + 1.0, gz); A.trim.push(paint(gd, '#ededea'), cyl(0.04, 0.04, 0.9, 5, gx, h + 0.45, gz, '#888')); }
      if (opt.dome) { const dg = new THREE.SphereGeometry(Math.min(w, d) * 0.22, 14, 7, 0, TAU, 0, Math.PI / 2); dg.translate(x + range(-1, 1), h, z + range(-1, 1)); A.trim.push(paint(dg, '#f7f6f2')); }
    }
    if (rich && !opt.flat) facadeDetails(x, z, w, d, floors, kind, bx, bz);
    return h;
  }
  // Relief on the façades (high quality): window sills, iron balconies, air conditioners,
  // and on the glass towers a crown, a roof plant and red aviation lights.
  function facadeDetails(x, z, w, d, floors, kind, bx, bz) {
    const h = floors * 3.5;
    if (kind === 'gl') {
      const cw = '#c9d2d8';
      A.trim.push(box(w + 0.3, 0.6, d + 0.3, x, h + 0.3, z, cw), box(w * 0.5, 2.6, d * 0.45, x, h + 1.3, z, '#9aa3aa'), cyl(0.08, 0.08, 5, 6, x + w * 0.2, h + 3, z, '#9aa3aa'));
      for (let f = 3; f < floors; f += 3) A.trim.push(box(w + 0.12, 0.25, d + 0.12, x, f * 3.5, z, cw));
      W.aviation = W.aviation || []; W.aviation.push([x + w * 0.2, h + 5.6, z]);
      return;
    }
    const sillCol = kind === 'oc' ? '#e2cfa6' : '#f6f3ec', trimCol = T.WALL_COLORS[kind];
    const faces = [[w, bx, 0, d / 2, 1, 0, 0, 1], [w, bx, 0, -d / 2, -1, 0, 0, -1], [d, bz, w / 2, 0, 0, -1, 1, 0], [d, bz, -w / 2, 0, 0, 1, -1, 0]];
    for (const [len, nb, ox, oz, tx, tz, nx, nz] of faces) {
      const ry = Math.atan2(nx, nz), bw = len / nb;
      for (let i = 0; i < nb; i++) {
        const t = (i + 0.5) * bw - len / 2, px = x + ox + tx * t, pz = z + oz + tz * t;
        for (let f = 1; f < floors; f++) {
          const y = f * 3.5;
          if (kind === 'mo' && DR() < 0.55) { // balcon en fer forgé
            A.trim.push(box(1.9, 0.14, 0.75, px + nx * 0.37, y + 0.82, pz + nz * 0.37, trimCol, ry));
            A.trim.push(box(1.9, 0.06, 0.05, px + nx * 0.72, y + 1.85, pz + nz * 0.72, '#1d1d1f', ry));
            for (let b = -0.9; b <= 0.91; b += 0.18) A.trim.push(box(0.035, 0.95, 0.035, px + nx * 0.72 + tx * b, y + 1.35, pz + nz * 0.72 + tz * b, '#1d1d1f'));
          } else A.trim.push(box(1.5, 0.12, 0.22, px + nx * 0.11, y + 0.82, pz + nz * 0.11, sillCol, ry));
          if (DR() < 0.11) { // climatiseur sous la fenêtre
            const s = DR() < 0.5 ? -1 : 1;
            A.trim.push(box(0.82, 0.55, 0.32, px + nx * 0.17 + tx * s * 0.25, y + 0.42, pz + nz * 0.17 + tz * s * 0.25, '#e9e9e6', ry));
            A.trim.push(box(0.5, 0.5, 0.02, px + nx * 0.34 + tx * s * 0.25, y + 0.42, pz + nz * 0.34 + tz * s * 0.25, '#7b7f84', ry));
          }
        }
      }
      // cornice under the parapet and plinth
      A.trim.push(box(len + 0.2, 0.22, 0.16, x + ox + nx * 0.08, h - 0.15, z + oz + nz * 0.08, trimCol, ry));
      A.trim.push(box(len + 0.06, 0.55, 0.08, x + ox + nx * 0.04, 0.42, z + oz + nz * 0.04, kind === 'oc' ? '#b89766' : '#d9d2c2', ry));
    }
  }
  function addDoor(x, z, nx, nz, variant = Math.floor(R() * 3), base = 0.15) {
    const g = new THREE.PlaneGeometry(1.5, 2.6); const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (variant + uv.getX(i)) / 3);
    g.rotateY(Math.atan2(nx, nz)); g.translate(x + nx * 0.05, base + 1.3, z + nz * 0.05); A.doors.push(g);
  }
  function addSign(x, z, nx, nz, idx, y = 3.2) {
    const g = new THREE.PlaneGeometry(3.6, 0.9); const uv = g.attributes.uv;
    const col = idx % 2, row = Math.floor(idx / 2);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, col * 0.5 + uv.getX(i) * 0.5, 1 - (row + 1) * 0.25 + uv.getY(i) * 0.25);
    g.rotateY(Math.atan2(nx, nz)); g.translate(x + nx * 0.12, y, z + nz * 0.12); A.signs.push(g);
    A.trim.push(box(3.8, 1.0, 0.12, x + nx * 0.06 - (nz ? 0 : 0), y, z + nz * 0.06, '#2a2a2a', Math.atan2(nx, nz)));
  }
  function bigSignMesh(fr, ar, bg, fg, w, h, x, y, z, ry) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std({ map: T.bigSign(fr, ar, bg, fg), roughness: 0.6, emissive: 0x333333, emissiveMap: null }));
    m.position.set(x, y, z); m.rotation.y = ry; scene.add(m);
    A.trim.push(box(w + 0.3, h + 0.3, 0.15, x - Math.sin(ry) * 0.09, y, z - Math.cos(ry) * 0.09, '#8a8f96', ry));
    return m;
  }
  function flag(x, z, hgt = 9) {
    A.trim.push(cyl(0.07, 0.09, hgt, 8, x, hgt / 2, z, '#d8d8d8'), sph(0.14, x, hgt + 0.1, z, '#e4c45a'));
    const geo = new THREE.PlaneGeometry(2.4, 1.6, 14, 2);
    const m = new THREE.Mesh(geo, std({ map: T.flagTN(), side: THREE.DoubleSide, roughness: 0.8 }));
    m.position.set(x + 1.2, hgt - 0.9, z); scene.add(m);
    W.flags.push({ mesh: m, base: geo.attributes.position.array.slice() });
    C.add(x - 0.2, x + 0.2, z - 0.2, z + 0.2, 'p');
  }
  function palm(x, z, s = 1) { palms.push([x, z, s * range(0.85, 1.2), range(-0.08, 0.08), range(0, TAU)]); C.add(x - 0.35, x + 0.35, z - 0.35, z + 0.35, 'p'); }
  function tree(x, z, kind = 0) { trees.push([x, z, range(0.8, 1.2), kind, range(0, TAU)]); C.add(x - 0.4, x + 0.4, z - 0.4, z + 0.4, 'p'); }

  // ---------- ground, sea, mountains ----------
  {
    const g = new THREE.PlaneGeometry(8000, 5000, 64, 40); g.rotateX(-Math.PI / 2); g.translate(0, 0, SEA_Z - 2500); planarUV(g, 1 / 10);
    const sandFar = M.sand.clone(); // the plain keeps its colour in the distance (no white band on the horizon)
    sandFar.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', '#ifdef USE_FOG\n gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * 0.9, smoothstep(200.0, 2400.0, vFogDepth) * 0.45);\n#endif'); };
    const m = new THREE.Mesh(g, sandFar); m.receiveShadow = true; scene.add(m);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000).rotateX(-Math.PI / 2).translate(0, -0.7, SEA_Z + 1490), makeWater());
    scene.add(sea); W.water = sea;
    const WC = { lac: ['#24525a', '#3f8a86', '#c9dbd6'], chott: ['#cbbba6', '#efe6d7', '#fbf6ee'] }[V.water];
    if (WC) { const u = sea.material.uniforms; u.uDeep.value.set(WC[0]); u.uShallow.value.set(WC[1]); u.uSky.value.set(WC[2]); }
    // quay + promenade
    stoneBox(620, 1.6, 1.2, 0, -0.65, SEA_Z + 0.4);
    A.side.push(planarUV(box(620, 0.15, 8.6, 0, 0.075, 290.2, '#fff'), 1 / 8).deleteAttribute('color'));
    for (let x = -296; x <= 296; x += 2.5) {
      if (x > PIER.x0 - 1 && x < PIER.x1 + 1) continue;
      A.trim.push(box(0.12, 1.0, 0.12, x, 0.65, SEA_Z - 0.4, '#f3f3f3'));
    }
    for (const [a, b] of [[-296, PIER.x0 - 1], [PIER.x1 + 1, 296]]) A.trim.push(box(b - a, 0.1, 0.16, (a + b) / 2, 1.15, SEA_Z - 0.4, '#1d5fb0'));
    // pier + lighthouse
    stoneBox(8, 1.2, PIER.z1 - SEA_Z + 2, -200, -0.45, (PIER.z1 + SEA_Z) / 2);
    { const g2 = new THREE.BoxGeometry(8, 0.1, PIER.z1 - SEA_Z + 2); g2.translate(-200, 0.2, (PIER.z1 + SEA_Z) / 2); A.wood.push(planarUV(g2, 1 / 3)); }
    const lx = -200, lz = PIER.z1 - 4;
    if (coast) A.trim.push(cyl(1.6, 2.0, 12, 16, lx, 6, lz, '#f4f2ec'), cyl(1.62, 1.82, 1.6, 16, lx, 4, lz, '#c9302c'), cyl(1.52, 1.62, 1.6, 16, lx, 9, lz, '#c9302c'),
      cyl(2.3, 2.3, 0.3, 16, lx, 12.2, lz, '#2a2a2a'), cyl(1.0, 1.0, 1.8, 12, lx, 13.2, lz, '#ffeeaa'), cone(1.3, 1.4, 12, lx, 14.8, lz, '#c9302c'));
    if (coast) C.add(lx - 2, lx + 2, lz - 2, lz + 2, 'b').h = 14;
    W.lighthouse = new THREE.PointLight(0xffe2a0, 0, 60); W.lighthouse.position.set(lx, 13.2, lz); scene.add(W.lighthouse);
    flag(-196.8, PIER.z1 - 9, 7);
    // boats
    const hull = (() => {
      const s = new THREE.Shape(); s.moveTo(-1.1, -3); s.lineTo(1.1, -3); s.lineTo(1.2, 1.5); s.quadraticCurveTo(0, 3.6, -1.2, 1.5); s.closePath();
      const e = new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: false }); e.rotateX(Math.PI / 2); e.translate(0, 0.6, 0);
      return e;
    })();
    const boatCols = ['#1d5fb0', '#e0e0dc', '#2c7a4b', '#c9302c', '#e2b21c'];
    for (let i = 0; i < (coast ? 8 : 0); i++) {
      const side = i % 2 ? 1 : -1, bz = SEA_Z + 9 + Math.floor(i / 2) * 9;
      const hg = paint(hull.clone(), boatCols[i % 5]);
      const parts = [hg, box(2.2, 0.15, 5.2, 0, 0.62, 0, '#f4efe2'), box(1.2, 1.0, 1.4, 0, 1.2, -0.8, '#ffffff'), cyl(0.05, 0.05, 4, 6, 0, 2.6, 0.8, '#6b5a43')];
      const m = new THREE.Mesh(merge(parts), M.trim); m.castShadow = true;
      m.position.set(-200 + side * 7.5, -0.5, bz); m.rotation.y = range(-0.2, 0.2) + (side < 0 ? 0 : Math.PI);
      scene.add(m); W.boats.push({ m, ph: R() * 6, y: -0.5 });
    }
    // mountains (Djebel Gabès) and an island offshore
    const mg = [];
    const mtn = (x, z, r, h, c) => { const g3 = new THREE.ConeGeometry(r, h, 9, 3); const p = g3.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < h / 2 - 0.1) { p.setX(i, p.getX(i) * range(0.85, 1.15)); p.setZ(i, p.getZ(i) * range(0.85, 1.15)); p.setY(i, p.getY(i) + range(-h * 0.06, h * 0.06)); } g3.translate(x, h / 2 - 4, z); mg.push(paint(g3, c)); };
    const MP = { sud: ['#d9a35f', '#c98f4e', '#e2b46f', '#cf9a58'], nordouest: ['#5f7a45', '#6b8550', '#587240', '#74895a'], centre: ['#a58a5e', '#9b8257', '#b09566', '#8f7b55'] }[V.zone] || ['#8d8a62', '#7b7a55', '#9a8f68', '#6f7350'];
    for (let i = 0; i < 26; i++) { const a = -Math.PI + (i / 25) * Math.PI; const r = range(620, 900); mtn(Math.cos(a) * r * 1.2, Math.sin(a) * r * 0.9 - 120, range(120, 220), V.zone === 'sud' ? range(35, 80) : range(60, 150), pick(MP)); }
    mtn(-420, -760, 200, V.zone === 'sud' ? 90 : 230, MP[0]); mtn(-300, -790, 170, V.zone === 'sud' ? 70 : 200, MP[1]);
    if (coast) { mtn(520, 1300, 160, 110, '#7d7b58'); mtn(620, 1350, 90, 70, '#86835e'); }
    // (the old cone mountains are still generated so the town layout stays identical, but not shown)
    merge(mg).dispose();
    scene.add(buildRidges(V, coast));
    scene.add(buildGroves(V, coast, hi));
  }

  // ---------- road graph ----------
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    if (i === 1 && j === 1) continue; // heart of the médina
    W.nodes.set(i + ',' + j, { x: LINES[i], z: LINES[j], i, j, key: i + ',' + j, nbrs: [] });
  }
  for (const n of W.nodes.values()) {
    for (const [di, dj] of [[1, 0], [0, 1]]) {
      const m = W.nodes.get(n.i + di + ',' + (n.j + dj)); if (!m) continue;
      n.nbrs.push(m.key); m.nbrs.push(n.key); W.edges.push([n, m]);
    }
  }
  for (const [a, b] of W.edges) {
    const horiz = a.z === b.z, len = 80 - 12, mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
    const g = horiz ? new THREE.PlaneGeometry(len, 12) : new THREE.PlaneGeometry(12, len);
    g.rotateX(-Math.PI / 2); g.translate(mx, 0.02, mz); A.road.push(planarUV(g, 1 / 8));
    W.mapRects.push([horiz ? mx - 40 : mx - 6, horiz ? mz - 6 : mz - 40, horiz ? 80 : 12, horiz ? 12 : 80, '#5a5b61']);
    // dashed centre line + zebra crossings
    for (let s = -len / 2 + 4; s < len / 2 - 4; s += 7) {
      A.marks.push(horiz ? box(3.2, 0.02, 0.16, mx + s + 1.6, 0.035, mz, '#fff') : box(0.16, 0.02, 3.2, mx, 0.035, mz + s + 1.6, '#fff'));
    }
    for (const end of [-1, 1]) {
      const c = len / 2 - 2.2;
      for (let k = -5; k <= 5; k += 1.25) A.marks.push(horiz ? box(2.6, 0.02, 0.62, mx + end * c, 0.035, mz + k, '#fff') : box(0.62, 0.02, 2.6, mx + k, 0.035, mz + end * c, '#fff'));
    }
    // détails réalistes : lignes de rive, plaques d'égout, rustines d'asphalte, traces de pneus, potelets
    for (const sd of [-1, 1]) A.marks.push(horiz ? box(len - 9, 0.02, 0.14, mx, 0.034, mz + sd * 5.3, '#e9e6da') : box(0.14, 0.02, len - 9, mx + sd * 5.3, 0.034, mz, '#e9e6da'));
    for (let k = 0; k < 2; k++) {
      const s2 = (DR() - 0.5) * (len - 16), o = (DR() < 0.5 ? -1 : 1) * (1.5 + DR() * 2);
      const px = horiz ? mx + s2 : mx + o, pz = horiz ? mz + o : mz + s2;
      A.marks.push(cyl(0.36, 0.36, 0.02, 14, px, 0.036, pz, '#55545a'), cyl(0.3, 0.3, 0.024, 14, px, 0.037, pz, '#47464b'));
      const pw = 1.5 + DR() * 3, pl = 2 + DR() * 5, ps = (DR() - 0.5) * (len - 14), po = (DR() - 0.5) * 8;
      A.marks.push(horiz ? box(pl, 0.012, pw, mx + ps, 0.031, mz + po, '#4d4c51') : box(pw, 0.012, pl, mx + po, 0.031, mz + ps, '#4d4c51'));
    }
    for (const end of [-1, 1]) for (const sd of [-1, 1]) {
      const c = len / 2 - 0.6, bx = horiz ? mx + end * c : mx + sd * 6.3, bz = horiz ? mz + sd * 6.3 : mz + end * c;
      A.trim.push(cyl(0.09, 0.11, 0.9, 8, bx, 0.45, bz, '#2c2f33'), cyl(0.1, 0.1, 0.1, 8, bx, 0.78, bz, '#e9e9e6'));
    }
    // street lamps
    for (let s = -len / 2 + 8, side = 1; s < len / 2 - 6; s += 22, side = -side) {
      const lx = horiz ? mx + s : mx + side * 6.8, lz = horiz ? mz + side * 6.8 : mz + s;
      lamps.push([lx, lz, horiz ? (side > 0 ? Math.PI : 0) : (side > 0 ? -Math.PI / 2 : Math.PI / 2)]);
      C.add(lx - 0.15, lx + 0.15, lz - 0.15, lz + 0.15, 'p');
    }
  }
  for (const n of W.nodes.values()) {
    const g = new THREE.PlaneGeometry(12, 12); g.rotateX(-Math.PI / 2); g.translate(n.x, 0.021, n.z); A.road.push(planarUV(g, 1 / 8));
    W.mapRects.push([n.x - 6, n.z - 6, 12, 12, '#5a5b61']);
    // feux tricolores aux carrefours (3 branches et plus) + lignes d'arrêt
    if (n.nbrs.length >= 3) for (const [cx, cz, ry] of [[6.6, 6.6, Math.PI], [-6.6, -6.6, 0], [6.6, -6.6, -Math.PI / 2], [-6.6, 6.6, Math.PI / 2]]) {
      const x = n.x + cx, z = n.z + cz, fx = Math.sin(ry), fz = Math.cos(ry);
      A.trim.push(cyl(0.07, 0.09, 3.6, 7, x, 1.8, z, '#2a2d31')); C.add(x - 0.15, x + 0.15, z - 0.15, z + 0.15, 'p');
      A.trim.push(box(0.36, 1.05, 0.3, x + fx * 0.2, 3.25, z + fz * 0.2, '#1b1c1f', ry), box(0.42, 1.12, 0.04, x + fx * 0.06, 3.25, z + fz * 0.06, '#f2c21b', ry));
      const lit = (DR() * 3) | 0;
      [['#ff3b2f', '#4a1512'], ['#ffb12a', '#4a3612'], ['#2fe36f', '#123a1f']].forEach(([on, off], i) => A.trim.push(box(0.2, 0.2, 0.05, x + fx * 0.37, 3.58 - i * 0.32, z + fz * 0.37, i === lit ? on : off, ry)));
      A.trim.push(box(0.4, 0.3, 0.05, x - fx * 0.05, 2.35, z - fz * 0.05, '#2a2a2a', ry)); // boîtier piéton
    }
  }
  // parked vehicles along the kerb
  const edgePool = W.edges.slice();
  for (let k = 0; k < 30; k++) {
    const [a, b] = edgePool.splice(Math.floor(R() * edgePool.length), 1)[0];
    const dx = Math.sign(b.x - a.x), dz = Math.sign(b.z - a.z), s = range(18, 62);
    const flip = R() < 0.5; const fx = flip ? -dx : dx, fz = flip ? -dz : dz;
    const bx = a.x + dx * s, bz = a.z + dz * s, rx = -fz, rz = fx;
    const type = pick(['citadine', 'citadine', 'citadine', 'taxi', 'taxi', 'mobylette', 'camionnette', 'louage']);
    W.parked.push({ x: bx + rx * 5.1, z: bz + rz * 5.1, h: Math.atan2(fx, fz), type });
  }

  // ---------- blocks ----------
  const style = (cx, cz) => {
    if (cx === 0 && cz === 0) return 'place';
    if (cx === -80 && cz === 80) return 'park';
    if (cx === -80 && cz === -160) return 'souk';
    if (cx === 160 && cz === -80) return 'garage';
    if (cx === 80 && cz === -240) return 'station';
    if (cx === 0 && cz === 240) return 'cafe';
    if (cx === 240 && cz === -80) return 'police';
    if (cx === -240 && cz === 240) return 'warehouse';
    if (cx === -160 && cz === 240) return 'port';
    if (cx >= 160 && cz >= 160) return 'sidi';
    if (Math.abs(cx) <= 80 && Math.abs(cz) <= 80) return 'downtown';
    return 'res';
  };
  const KINDS = {
    downtown: [['mo', 0.65], ['wb', 0.35]], sidi: [['wb', 0.85], ['wg', 0.15]], res: [['wb', 0.45], ['wg', 0.25], ['oc', 0.3]],
    port: [['oc', 0.7], ['wb', 0.3]], medina: [['oc', 0.45], ['wg', 0.33], ['wb', 0.22]],
  };
  const ZK = {
    nord: { res: [['wb', 0.55], ['wg', 0.3], ['oc', 0.15]], sidi: [['wb', 0.7], ['wg', 0.3]] },
    nordouest: { res: [['oc', 0.4], ['wb', 0.35], ['mo', 0.25]], downtown: [['mo', 0.5], ['oc', 0.3], ['wb', 0.2]] },
    sahel: { res: [['wb', 0.75], ['oc', 0.25]], downtown: [['wb', 0.55], ['mo', 0.45]] },
    centre: { res: [['oc', 0.55], ['wb', 0.3], ['mo', 0.15]], medina: [['oc', 0.6], ['wb', 0.4]] },
    sud: { res: [['oc', 0.65], ['mo', 0.35]], downtown: [['mo', 0.6], ['oc', 0.4]], sidi: [['oc', 0.6], ['wb', 0.4]], port: [['oc', 0.8], ['mo', 0.2]], medina: [['oc', 0.8], ['mo', 0.2]] },
  };
  ZK.oasis = { res: [['oc', 0.75], ['wb', 0.25]], downtown: [['oc', 0.6], ['wb', 0.4]], sidi: [['wb', 0.6], ['oc', 0.4]], port: [['oc', 0.8], ['wb', 0.2]], medina: [['oc', 0.85], ['wb', 0.15]] };
  ZK.troglo = { res: [['oc', 1]], downtown: [['oc', 0.8], ['mo', 0.2]], sidi: [['oc', 1]], port: [['oc', 1]], medina: [['oc', 1]] };
  ZK.desert = { res: [['oc', 0.8], ['wb', 0.2]], downtown: [['oc', 0.7], ['wb', 0.3]], sidi: [['wb', 0.6], ['oc', 0.4]], port: [['oc', 1]], medina: [['oc', 1]] };
  ZK.zarga = { res: [['wb', 0.5], ['oc', 0.35], ['wg', 0.15]] }; // Gabès : blanc et ocre, volets bleus
  Object.assign(KINDS, ZK[V.zone] || {});
  const REGION = ['oasis', 'troglo', 'desert'].includes(V.zone) ? V.zone : null;
  const kindFor = (st) => { const l = KINDS[st] || KINDS.res; let r = R(); for (const [k, p] of l) { if ((r -= p) <= 0) return k; } return l[0][0]; };
  const TOWERS = zarga || V.zone === 'nord' || V.zone === 'sahel';
  const FLOORS = REGION ? { downtown: [1, 3], sidi: [1, 2], res: [1, 2], port: [1, 2] } : { downtown: [3, 7], sidi: [1, 2], res: [2, 4], port: [2, 3] };

  function fillLot(cx, cz, st, x0 = -30, x1 = 30, z0 = -30, z1 = 30, skip = null) {
    const cuts = (a, b) => { const n = R() < 0.5 ? 2 : 3; const out = [a]; if (n === 2) out.push((a + b) / 2 + range(-5, 5)); else { out.push(a + (b - a) * range(0.3, 0.38)); out.push(a + (b - a) * range(0.62, 0.7)); } out.push(b); return out; };
    const xs = cuts(x0, x1), zs = cuts(z0, z1);
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) {
      const ex0 = i === 0 && x0 === -30, ex1 = i === xs.length - 2 && x1 === 30, ez0 = j === 0 && z0 === -30, ez1 = j === zs.length - 2 && z1 === 30;
      const edge = ex0 || ex1 || ez0 || ez1;
      if (!edge && R() < 0.65) continue; // inner courtyard
      const g = 0.9;
      const bx0 = xs[i] + (i === 0 ? 0 : g / 2), bx1 = xs[i + 1] - (i === xs.length - 2 ? 0 : g / 2);
      const bz0 = zs[j] + (j === 0 ? 0 : g / 2), bz1 = zs[j + 1] - (j === zs.length - 2 ? 0 : g / 2);
      const w = bx1 - bx0, d = bz1 - bz0; if (w < 4 || d < 4) continue;
      const mx = cx + (bx0 + bx1) / 2, mz = cz + (bz0 + bz1) / 2;
      if (skip && skip(mx, mz, w, d)) continue;
      const [fa, fb] = FLOORS[st] || FLOORS.res;
      let floors = fa + Math.floor(R() * (fb - fa + 1));
      let kind = kindFor(st);
      // Les Berges : modern glass towers in the business district
      if (st === 'downtown' && TOWERS && w >= 9 && d >= 9 && DR() < 0.34) { kind = 'gl'; floors = 9 + Math.floor(DR() * 8); }
      addBuilding(mx, mz, w, d, floors, kind, { dome: st === 'sidi' && R() < 0.4, mapColor: st === 'sidi' ? '#e7ebf0' : null });
      const sides = [];
      if (ex0) sides.push([-1, 0]); if (ex1) sides.push([1, 0]); if (ez0) sides.push([0, -1]); if (ez1) sides.push([0, 1]);
      for (const [nx, nz] of sides) {
        const len = nx ? d : w, ox = nx ? cx + (nx > 0 ? bx1 : bx0) : mx, oz = nz ? cz + (nz > 0 ? bz1 : bz0) : mz;
        const nd = Math.max(1, Math.floor(len / 11));
        for (let k = 0; k < nd; k++) {
          const off = (k + 0.5) / nd * len - len / 2 + range(-1, 1);
          const px = nx ? ox : ox + off, pz = nz ? oz : oz + off;
          addDoor(px, pz, nx, nz, kind === 'wb' ? (R() < 0.7 ? 0 : 1) : kind === 'wg' ? 2 : Math.floor(R() * 3));
          if ((st === 'downtown' || st === 'res') && R() < 0.3) addSign(px + nz * 2.8, pz - nx * 2.8, nx, nz, Math.floor(R() * 8));
          if (st === 'sidi' && R() < 0.6) bougain.push([px + nz * range(1.6, 2.4) + nx * 0.5, range(2.2, floors * 3.5 - 0.5), pz - nx * range(1.6, 2.4) + nz * 0.5, range(0.6, 1.1)]);
        }
      }
    }
  }
  for (const cx of BLOCKS) for (const cz of BLOCKS) {
    if (cx <= -160 && cz <= -160) continue; // médina
    const st = style(cx, cz);
    W.blocks.push({ cx, cz, st });
    A.side.push(planarUV(box(68, 0.15, 68, cx, 0.075, cz, '#fff'), 1 / 8).deleteAttribute('color'));
    W.mapRects.push([cx - 34, cz - 34, 68, 68, st === 'sidi' ? '#e8e2d2' : '#ddd1b8']);
    if (st !== 'park' && st !== 'station') W.pedBlocks.push({ cx, cz });
    switch (st) {
      case 'place': buildPlace(cx, cz); break;
      case 'park': buildPark(cx, cz); break;
      case 'souk': buildSouk(cx, cz); break;
      case 'garage': buildGarage(cx, cz); break;
      case 'station': buildStation(cx, cz); break;
      case 'cafe': buildCafe(cx, cz); break;
      case 'police': buildPolice(cx, cz); break;
      case 'warehouse': buildWarehouse(cx, cz); break;
      default: if (zarga && cx === 160 && cz === 160) { buildBoulbaba(cx, cz); break; } else {
        const theme = REGION && (st === 'res' || st === 'sidi' || st === 'port') ? DR() : 1;
        if (REGION === 'oasis' && theme < 0.75) buildPalmeraie(cx, cz);
        else if (REGION === 'troglo' && theme < 0.6) buildTroglo(cx, cz);
        else if (REGION === 'desert' && theme < 0.85) buildDunes(cx, cz);
        else fillLot(cx, cz, st === 'port' ? 'port' : st);
      }
    }
    if (st === 'sidi') for (const [px, pz] of [[-32.4, -32.4], [32.4, -32.4], [-32.4, 32.4], [32.4, 32.4]]) palm(cx + px, cz + pz, 0.9);
  }
  // avenue palms (x = 40) and ficus (z = 40)
  for (let z = -272; z <= 272; z += 16) { if (Math.abs(((z + 280) % 80) - 40) > 31) continue; palm(33.4, z); palm(46.6, z); }
  for (let x = -272; x <= 272; x += 15) { if (Math.abs(((x + 280) % 80) - 40) > 31) continue; tree(x, 33.4, 1); tree(x, 46.6, 1); }
  // corniche palms
  for (let x = -284; x <= 284; x += 12) { if ((x > -214 && x < -186) || (x > -16 && x < 16)) continue; palm(x, 288.6, 1.05); }

  function buildPlace(cx, cz) {
    if (!zarga) return buildLandmark(V.lm, cx, cz);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const g = new THREE.BoxGeometry(18, 0.12, 18); g.translate(cx + sx * 17, 0.2, cz + sz * 17); A.grass.push(planarUV(g, 1 / 6));
      palm(cx + sx * 17, cz + sz * 17, 1.1); tree(cx + sx * 22, cz + sz * 12, 1);
    }
    stoneBox(4.4, 16, 4.4, cx, 8, cz);
    A.trim.push(box(5.2, 0.6, 5.2, cx, 16.2, cz, '#e8dcc0'), box(5.2, 1.2, 5.2, cx, 0.6, cz, '#c9b38a'));
    const roofG = new THREE.ConeGeometry(3.6, 3.4, 4); roofG.rotateY(Math.PI / 4); roofG.translate(cx, 18.2, cz); A.trim.push(paint(roofG, '#2f6e4f'), sph(0.35, cx, 20.1, cz, '#e4c45a'));
    const clock = std({ map: T.clockFace(), roughness: 0.6 });
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; const m = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), clock); m.position.set(cx + Math.sin(a) * 2.22, 13.2, cz + Math.cos(a) * 2.22); m.rotation.y = a; scene.add(m); }
    C.add(cx - 2.6, cx + 2.6, cz - 2.6, cz + 2.6, 'b').h = 20;
    flag(cx + 9, cz - 9, 11);
    for (const [bx, bz, r] of [[-9, 0, 0], [9, 0, 0], [0, -9, Math.PI / 2], [0, 9, Math.PI / 2]]) A.trim.push(box(2.4, 0.45, 0.7, cx + bx, 0.4, cz + bz, '#8b6b45', r));
  }
  function fountain(x, z) {
    A.trim.push(cyl(3.6, 3.8, 0.8, 20, x, 0.55, z, '#d8cdb5'), cyl(0.5, 0.7, 2.2, 10, x, 1.2, z, '#d8cdb5'), cyl(1.2, 0.6, 0.4, 14, x, 2.3, z, '#d8cdb5'));
    const w = new THREE.Mesh(new THREE.CircleGeometry(3.3, 20).rotateX(-Math.PI / 2), std({ color: 0x2f8fb0, roughness: 0.15, metalness: 0.1 })); w.position.set(x, 0.85, z); scene.add(w);
    C.add(x - 3.4, x + 3.4, z - 3.4, z + 3.4, 'p');
  }
  // ---------- Chapitre 2 : le monument de chaque gouvernorat ----------
  function merlons(x, y, z, w, d, col, step = 1.4) {
    for (let t = -w / 2 + 0.4; t <= w / 2 - 0.3; t += step) { A.trim.push(box(0.6, 0.7, 0.6, x + t, y + 0.35, z - d / 2 + 0.3, col), box(0.6, 0.7, 0.6, x + t, y + 0.35, z + d / 2 - 0.3, col)); }
    for (let t = -d / 2 + 0.4 + step; t <= d / 2 - 0.4 - step; t += step) { A.trim.push(box(0.6, 0.7, 0.6, x - w / 2 + 0.3, y + 0.35, z + t, col), box(0.6, 0.7, 0.6, x + w / 2 - 0.3, y + 0.35, z + t, col)); }
  }
  function solid(x0, x1, z0, z1, h, tag = 'b') { const b = C.add(x0, x1, z0, z1, tag); b.h = h; return b; }
  function grassCorners(cx, cz, palms = true) {
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const g = new THREE.BoxGeometry(14, 0.12, 14); g.translate(cx + sx * 25, 0.2, cz + sz * 25); A.grass.push(planarUV(g, 1 / 6));
      if (palms) palm(cx + sx * 25, cz + sz * 25, 1.05);
    }
  }
  function buildLandmark(lm, cx, cz) {
    flag(cx + 30, cz + 30, 11);
    for (const [bx, bz, r] of [[-30, 10, Math.PI / 2], [30, -10, Math.PI / 2], [10, -30, 0], [-10, 30, 0]]) A.trim.push(box(2.4, 0.45, 0.7, cx + bx, 0.4, cz + bz, '#8b6b45', r));
    const LM = {
      minaret() { // minaret carré à trois étages, façon Grande Mosquée de Kairouan / Zitouna
        const col = '#d7bf93';
        stoneBox(7, 14, 7, cx, 7, cz); A.trim.push(box(7.6, 0.6, 7.6, cx, 14.3, cz, col)); merlons(cx, 14.6, cz, 7.6, 7.6, col);
        stoneBox(5.2, 6, 5.2, cx, 17.6, cz); A.trim.push(box(5.6, 0.5, 5.6, cx, 20.8, cz, col)); merlons(cx, 21, cz, 5.6, 5.6, col, 1.3);
        stoneBox(3.6, 3.6, 3.6, cx, 22.8, cz);
        const dg = new THREE.SphereGeometry(1.9, 16, 8, 0, TAU, 0, Math.PI / 2); dg.translate(cx, 24.6, cz); A.trim.push(paint(dg, '#ece3cd'), sph(0.3, cx, 26.7, cz, '#e4c45a'));
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, s = Math.sin(a), c = Math.cos(a); for (const y of [5, 10]) A.trim.push(box(1.1, 2.2, 0.12, cx + s * 3.52, y, cz + c * 3.52, '#3a2c1e', a)); A.trim.push(box(0.9, 1.8, 0.12, cx + s * 2.62, 18, cz + c * 2.62, '#3a2c1e', a)); }
        solid(cx - 3.6, cx + 3.6, cz - 3.6, cz + 3.6, 27);
        // cour à arcades
        for (const s of [-1, 1]) for (let t = -12; t <= 12; t += 3) {
          if (Math.abs(t) < 4) continue;
          for (const [x, z] of [[cx + t, cz + s * 13], [cx + s * 13, cz + t]]) { A.trim.push(cyl(0.3, 0.32, 4, 8, x, 2, z, '#efe7d6'), box(0.8, 0.3, 0.8, x, 4.1, z, '#d9c49a')); C.add(x - 0.35, x + 0.35, z - 0.35, z + 0.35, 'p'); }
          A.trim.push(box(3.1, 0.7, 0.9, cx + t, 4.6, cz + s * 13, '#efe7d6'), box(0.9, 0.7, 3.1, cx + s * 13, 4.6, cz + t, '#efe7d6'));
        }
        mapBld.push([cx - 3.5, cz - 3.5, 7, 7, '#e9dcc0']);
        grassCorners(cx, cz);
      },
      ribat() { // forteresse carrée et sa tour de guet (Ribat de Sousse / Monastir, forts du Nord)
        const col = '#cdb282', h = 8, th = 1.6, L = 26, x0 = cx - L / 2, x1 = cx + L / 2, z0 = cz - L / 2, z1 = cz + L / 2;
        const wall = (ax, bx, az, bz) => { stoneBox(bx - ax, h, bz - az, (ax + bx) / 2, h / 2, (az + bz) / 2); solid(ax, bx, az, bz, h); };
        wall(x0, x1, z0, z0 + th); wall(x0, x0 + th, z0, z1); wall(x1 - th, x1, z0, z1); wall(x0, cx - 2.6, z1 - th, z1); wall(cx + 2.6, x1, z1 - th, z1);
        stoneBox(5.2, 2.4, th, cx, h - 1.2, z1 - th / 2); A.trim.push(box(4.4, 0.4, th + 0.2, cx, h - 2.6, z1 - th / 2, '#8a6a42'));
        merlons(cx, h, cz, L, L, col);
        for (const [tx, tz] of [[x0, z1], [x1, z0], [x1, z1]]) { A.trim.push(cyl(2.4, 2.6, h + 2, 14, tx, (h + 2) / 2, tz, '#c9ac7c'), cyl(2.7, 2.7, 0.6, 14, tx, h + 2.3, tz, col)); solid(tx - 2.5, tx + 2.5, tz - 2.5, tz + 2.5, h + 2); }
        A.trim.push(cyl(3.2, 3.5, 20, 16, x0, 10, z0, '#c9ac7c'), cyl(3.6, 3.6, 0.6, 16, x0, 20.3, z0, col), cyl(1.4, 1.4, 2.2, 10, x0, 21.7, z0, '#efe7d6'));
        const dg = new THREE.SphereGeometry(1.45, 12, 6, 0, TAU, 0, Math.PI / 2); dg.translate(x0, 22.8, z0); A.trim.push(paint(dg, '#efe7d6'));
        solid(x0 - 3.4, x0 + 3.4, z0 - 3.4, z0 + 3.4, 23);
        A.sand.push(planarUV(box(L - 2 * th, 0.1, L - 2 * th, cx, 0.2, cz, '#fff'), 1 / 8).deleteAttribute('color'));
        mapBld.push([x0, z0, L, L, '#bfa36f']);
        W.jasmins.push([cx + 6, cz + 4]);
        grassCorners(cx, cz);
      },
      amphi() { // amphithéâtre romain, comme celui d'El Jem : arcades sur trois étages
        const col = '#c7a574', N = 44;
        const rings = [[26, 21, 16, 3], [23, 18, 11, 3], [20, 15, 7, 3], [17, 12, 3, 2.6]];
        for (let i = 0; i < N; i++) {
          const a = (i + 0.5) / N * TAU, ca = Math.cos(a), sa = Math.sin(a);
          if (Math.abs(ca) > 0.94) continue; // les deux portes, le long de l'axe x
          for (const [rx, rz, h, t] of rings) {
            const mx = cx + ca * (rx - t / 2), mz = cz + sa * (rz - t / 2);
            const seg = TAU / N * Math.hypot(rx * sa, rz * ca) + 0.25;
            A.trim.push(box(seg, h, t, mx, h / 2, mz, col, Math.atan2(-sa * rx, ca * rz) + Math.PI / 2));
            C.add(mx - 1.8, mx + 1.8, mz - 1.8, mz + 1.8, 'b').h = h;
            if (h === 16) for (const y of [3, 8, 13]) A.trim.push(box(seg * 0.55, 3, 0.3, cx + ca * (rx + 0.05), y, cz + sa * (rz + 0.05), '#4a3a28', Math.atan2(-sa * rx, ca * rz) + Math.PI / 2));
          }
        }
        A.sand.push(planarUV(box(26, 0.1, 18, cx, 0.2, cz, '#fff'), 1 / 8).deleteAttribute('color'));
        mapBld.push([cx - 26, cz - 21, 52, 42, '#b89463']);
        W.jasmins.push([cx, cz]);
      },
      temple() { // temple romain sur son podium (Dougga, Temple des Eaux, Sbeïtla, Makthar)
        const col = '#e3d7bd', ph = 2.4;
        stoneBox(15, ph, 21, cx, ph / 2, cz - 1);
        for (let k = 0; k < 4; k++) stoneBox(9, ph - k * 0.6, 1, cx, (ph - k * 0.6) / 2, cz + 10 + k);
        const top = ph + 9;
        for (let x = -6; x <= 6; x += 2.4) A.trim.push(cyl(0.5, 0.58, 9, 12, cx + x, ph + 4.5, cz + 8.4, col), box(1.3, 0.5, 1.3, cx + x, top - 0.25, cz + 8.4, '#d6c7a6'));
        for (const s of [-1, 1]) for (let z = 4.8; z >= -10; z -= 3.6) A.trim.push(cyl(0.5, 0.58, 9, 12, cx + s * 6.6, ph + 4.5, cz + z, col));
        A.trim.push(box(9, 8, 11, cx, ph + 4, cz - 4.6, '#d9c8a5'));
        A.trim.push(box(15, 1.4, 21, cx, top + 0.7, cz - 1, '#d6c7a6'));
        const pd = new THREE.CylinderGeometry(1, 1, 21, 3); pd.rotateX(-Math.PI / 2); pd.scale(15 / 1.732, 3 / 1.5, 1); pd.translate(cx, top + 1.4 + 1.0, cz - 1); A.trim.push(paint(pd, '#cdbb96'));
        solid(cx - 7.5, cx + 7.5, cz - 11.5, cz + 9.5, top + 4);
        mapBld.push([cx - 7.5, cz - 11.5, 15, 21, '#e3d7bd']);
        for (let k = 0; k < 6; k++) A.trim.push(cyl(0.5, 0.58, range(1.2, 4), 10, cx + range(-24, -12) * (k % 2 ? 1 : -1), 1.2, cz + range(14, 26), col));
        grassCorners(cx, cz, false); tree(cx - 24, cz - 24, 0); tree(cx + 24, cz - 24, 0);
      },
      oasis() { // oasis : source, palmeraie et marabout blanc
        A.sand.push(planarUV(box(60, 0.1, 60, cx, 0.17, cz, '#fff'), 1 / 8).deleteAttribute('color'));
        A.trim.push(cyl(8.6, 8.8, 0.7, 28, cx, 0.45, cz, '#cbb089'));
        const w = new THREE.Mesh(new THREE.CircleGeometry(8, 28).rotateX(-Math.PI / 2), std({ color: 0x2c8c9a, roughness: 0.12, metalness: 0.1 })); w.position.set(cx, 0.75, cz); scene.add(w);
        C.add(cx - 8, cx + 8, cz - 8, cz + 8, 'p');
        for (let k = 0; k < 26; k++) { const a = R() * TAU, r = range(11, 27); const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; if (x > cx + 9 && z < cz - 9) continue; palm(x, z, range(1, 1.35)); }
        addBuilding(cx + 17, cz - 17, 6, 6, 1, 'wb', { noClutter: true, mapColor: '#f4f2ec' });
        const dg = new THREE.SphereGeometry(2.6, 16, 8, 0, TAU, 0, Math.PI / 2); dg.translate(cx + 17, 3.5, cz - 17); A.trim.push(paint(dg, '#f7f6f2'), sph(0.22, cx + 17, 6.2, cz - 17, '#e4c45a'));
        addDoor(cx + 14, cz - 17, -1, 0, 1);
        W.mapRects.push([cx - 30, cz - 30, 60, 60, '#9fb36a']);
        W.jasmins.push([cx - 18, cz + 16]);
      },
      ksar() { // ksar de greniers voûtés (ghorfas) sur trois niveaux, autour d'une cour
        const col = '#d4a76a', h = 2.7, F = 3;
        const wing = (x0, x1, z0, z1, nx, nz) => {
          const w = x1 - x0, d = z1 - z0, along = w > d, n = Math.round((along ? w : d) / 3);
          A.trim.push(box(w, h * F, d, (x0 + x1) / 2, h * F / 2, (z0 + z1) / 2, col)); solid(x0, x1, z0, z1, h * F + 1.4);
          for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n, x = along ? x0 + t * w : (nx > 0 ? x1 : x0), z = along ? (nz > 0 ? z1 : z0) : z0 + t * d;
            const vg = new THREE.CylinderGeometry(1.45, 1.45, along ? d : w, 10, 1, false, Math.PI / 2, Math.PI); vg.rotateX(Math.PI / 2); if (!along) vg.rotateY(Math.PI / 2); vg.translate(along ? x : (x0 + x1) / 2, h * F, along ? (z0 + z1) / 2 : z); A.trim.push(paint(vg, '#caa065'));
            for (let f = 0; f < F; f++) A.trim.push(box(1.0, 1.5, 0.15, x + nx * 0.06, f * h + 1.0, z + nz * 0.06, '#3b2a1c', Math.atan2(nx, nz)));
            if (i % 3 === 1) for (let f = 1; f < F; f++) A.trim.push(box(1.2, 0.18, 0.5, x + nx * 0.3 + (along ? 0.9 : 0), f * h - 0.1, z + nz * 0.3 + (along ? 0 : 0.9), '#8a6a42', Math.atan2(nx, nz)));
          }
          mapBld.push([x0, z0, w, d, '#c79a5c']);
        };
        wing(cx - 15, cx + 15, cz - 17, cz - 12, 0, 1);
        wing(cx - 15, cx - 10, cz - 12, cz + 12, 1, 0);
        wing(cx + 10, cx + 15, cz - 12, cz + 12, -1, 0);
        A.sand.push(planarUV(box(20, 0.1, 24, cx, 0.2, cz, '#fff'), 1 / 8).deleteAttribute('color'));
        A.trim.push(cyl(0.9, 1.0, 0.9, 12, cx, 0.6, cz - 4, '#a88452'));
        W.jasmins.push([cx + 4, cz - 8]);
        palm(cx - 24, cz + 24); palm(cx + 24, cz + 24);
      },
      jarre() { // la grande jarre de Nabeul et son oranger
        const g = new THREE.CylinderGeometry(9, 9.2, 0.45, 32); g.translate(cx, 0.3, cz); A.grass.push(planarUV(g, 1 / 6));
        const prof = [[0.01, 0], [1.6, 0.2], [2.8, 1.6], [3.4, 3.6], [3.1, 5.6], [2.0, 7.2], [1.4, 7.9], [1.7, 8.4], [1.8, 8.8]].map(([r, y]) => new THREE.Vector2(r, y));
        const jg = new THREE.LatheGeometry(prof, 28); jg.translate(cx, 0.5, cz); A.trim.push(paint(jg, '#c46a3c'));
        A.trim.push(cyl(3.45, 3.45, 0.35, 28, cx, 4.1, cz, '#f2e3c2'), cyl(3.3, 3.3, 0.25, 28, cx, 5.0, cz, '#2a6fb0'), cyl(2.9, 2.9, 0.25, 28, cx, 2.3, cz, '#2f7a4d'));
        A.trim.push(sph(2.2, cx, 11.2, cz, '#3e7a35', 12, 8), cyl(0.25, 0.3, 2.2, 6, cx, 9.6, cz, '#6e5a44'));
        for (let k = 0; k < 14; k++) { const a = k * 2.4, y = 10.5 + (k % 4) * 0.5; A.trim.push(sph(0.24, cx + Math.cos(a) * 2.0, y, cz + Math.sin(a) * 2.0, '#f28c1a', 6, 5)); }
        solid(cx - 3.4, cx + 3.4, cz - 3.4, cz + 3.4, 12);
        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { tree(cx + sx * 16, cz + sz * 16, 1); A.trim.push(cyl(0.8, 0.6, 1.2, 12, cx + sx * 12, 0.75, cz + sz * 12, '#c46a3c'), cyl(0.82, 0.82, 0.2, 12, cx + sx * 12, 1.0, cz + sz * 12, '#2a6fb0')); C.add(cx + sx * 12 - 0.8, cx + sx * 12 + 0.8, cz + sz * 12 - 0.8, cz + sz * 12 + 0.8, 'p'); }
        mapBld.push([cx - 3.4, cz - 3.4, 6.8, 6.8, '#c46a3c']);
        grassCorners(cx, cz);
      },
      roses() { // jardin des roses de l'Ariana
        fountain(cx, cz);
        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          const g = new THREE.BoxGeometry(18, 0.12, 18); g.translate(cx + sx * 17, 0.2, cz + sz * 17); A.grass.push(planarUV(g, 1 / 6));
          for (let k = 0; k < 18; k++) { const x = cx + sx * 17 + range(-7.5, 7.5), z = cz + sz * 17 + range(-7.5, 7.5); A.trim.push(sph(0.45, x, 0.55, z, '#3d6b2f', 8, 6)); for (let f = 0; f < 3; f++) A.trim.push(sph(0.16, x + range(-0.3, 0.3), 0.85 + range(0, 0.2), z + range(-0.3, 0.3), pick(['#e0245e', '#f06292', '#c2185b', '#fbe3ea', '#d81b60']), 6, 5)); }
          A.trim.push(box(0.2, 2.6, 0.2, cx + sx * 9, 1.3, cz + sz * 9, '#f4f2ec'), box(0.2, 2.6, 0.2, cx + sx * 9, 1.3, cz + sz * 25, '#f4f2ec'), box(0.3, 0.2, 16, cx + sx * 9, 2.6, cz + sz * 17, '#f4f2ec'));
        }
        W.jasmins.push([cx + 12, cz + 4]);
      },
      charrette() { // place du 17-Décembre : la charrette, symbole de la révolution
        grassCorners(cx, cz);
        stoneBox(6, 1.4, 4, cx, 0.7, cz); solid(cx - 3, cx + 3, cz - 2, cz + 2, 3);
        A.trim.push(box(3.0, 0.25, 1.6, cx, 2.0, cz, '#6b4f33'), box(3.0, 0.5, 0.1, cx, 2.35, cz - 0.8, '#6b4f33'), box(3.0, 0.5, 0.1, cx, 2.35, cz + 0.8, '#6b4f33'));
        for (const s of [-1, 1]) { const wg = new THREE.TorusGeometry(0.55, 0.08, 6, 16); wg.translate(cx - 0.2, 1.95, cz + s * 0.95); A.trim.push(paint(wg, '#3b2a1c')); A.trim.push(box(1.8, 0.08, 0.08, cx + 2.3, 1.9, cz + s * 0.6, '#6b4f33', 0, 0, -0.25)); }
        for (let k = 0; k < 8; k++) A.trim.push(sph(0.22, cx + range(-1.2, 1.2), 2.35, cz + range(-0.6, 0.6), pick(['#f28c1a', '#e43b2c', '#7fa83a']), 6, 5));
        flag(cx - 9, cz - 9, 11); flag(cx + 9, cz - 9, 11);
      },
    };
    (LM[lm] || LM.minaret)();
  }
  // Mosquée et mausolée de Sidi Boulbaba, le saint patron de Gabès : cour à arcades blanches, coupoles, minaret carré
  function buildBoulbaba(cx, cz) {
    const wcol = '#f6f4ee', gcol = '#2f7a4f';
    const g = new THREE.BoxGeometry(62, 0.1, 62); g.translate(cx, 0.2, cz); A.cobble.push(planarUV(g, 1 / 4));
    // enceinte avec arcades et créneaux, ouverte au nord et à l'ouest
    for (const [x0, z0, x1, z1] of [[-28, -28, 28, -28], [28, -28, 28, 28], [-28, 28, 28, 28], [-28, -28, -28, 28]]) {
      const horiz = z0 === z1, len = horiz ? x1 - x0 : z1 - z0, mx = cx + (x0 + x1) / 2, mz = cz + (z0 + z1) / 2;
      const segs = [[-len / 2, -5], [5, len / 2]];
      for (const [a, b] of segs) {
        const L = b - a, c = (a + b) / 2, px = horiz ? mx + c : mx, pz = horiz ? mz : mz + c;
        A.trim.push(horiz ? box(L, 4.2, 0.8, px, 2.1, pz, wcol) : box(0.8, 4.2, L, px, 2.1, pz, wcol));
        for (let t = -L / 2 + 0.6; t < L / 2; t += 1.3) A.trim.push(horiz ? box(0.6, 0.6, 0.9, px + t, 4.5, pz, wcol) : box(0.9, 0.6, 0.6, px, 4.5, pz + t, wcol));
        for (let t = -L / 2 + 2; t < L / 2 - 1; t += 3.2) A.trim.push(horiz ? box(1.6, 2.4, 0.86, px + t, 1.4, pz, '#3b6e8f') : box(0.86, 2.4, 1.6, px, 1.4, pz + t, '#3b6e8f'));
        if (horiz) C.add(px - L / 2, px + L / 2, pz - 0.5, pz + 0.5, 'b').h = 4.8; else C.add(px - 0.5, px + 0.5, pz - L / 2, pz + L / 2, 'b').h = 4.8;
      }
    }
    // salle de prière et mausolée à coupoles
    addBuilding(cx + 6, cz + 8, 26, 16, 2, 'wb', { noClutter: true, mapColor: '#f4f2ec' });
    for (const [dx, dz, r] of [[6, 8, 4.2], [-2, 8, 2.6], [14, 8, 2.6]]) { const dg = new THREE.SphereGeometry(r, 18, 9, 0, TAU, 0, Math.PI / 2); dg.translate(cx + dx, 7, cz + dz); A.trim.push(paint(dg, dx === 6 ? gcol : wcol), cyl(r * 1.02, r * 1.02, 0.6, 18, cx + dx, 7.1, cz + dz, wcol)); }
    A.trim.push(sph(0.35, cx + 6, 11.4, cz + 8, '#e4c45a'));
    // minaret carré (style ifriqiyen) avec lanterne verte
    const mx = cx - 16, mz = cz - 14;
    A.trim.push(box(4.4, 20, 4.4, mx, 10, mz, wcol), box(5, 0.5, 5, mx, 20.2, mz, wcol), box(3, 4, 3, mx, 22.4, mz, wcol), box(3.4, 0.4, 3.4, mx, 24.6, mz, gcol));
    const tg = new THREE.ConeGeometry(2.1, 2.6, 4); tg.rotateY(Math.PI / 4); tg.translate(mx, 26.1, mz); A.trim.push(paint(tg, gcol), sph(0.3, mx, 27.6, mz, '#e4c45a'));
    for (const y of [6, 11, 16]) for (const [ox, oz, ry] of [[0, 2.22, 0], [0, -2.22, 0], [2.22, 0, Math.PI / 2], [-2.22, 0, Math.PI / 2]]) A.trim.push(box(0.9, 1.8, 0.1, mx + ox, y, mz + oz, '#26445a', ry));
    C.add(mx - 2.2, mx + 2.2, mz - 2.2, mz + 2.2, 'b').h = 27;
    mapBld.push([mx - 2.2, mz - 2.2, 4.4, 4.4, '#e9e4d6']);
    palm(cx - 16, cz + 14, 1.1); palm(cx + 20, cz - 18, 1.1); palm(cx - 4, cz - 18, 1); fountain(cx - 4, cz - 6);
    W.mapRects.push([cx - 28, cz - 28, 56, 56, '#ebe6da']);
    PLACES.boulbaba = { name: 'Mosquée Sidi Boulbaba', x: cx - 34, z: cz - 2 };
    W.jasmins.push([cx - 10, cz + 2]);
  }
  // ---------- Régions de Gabès ----------
  // Oasis de Chenini : palmeraie à trois étages, canal d'irrigation, murets en toub, petite maison de jardinier
  function buildPalmeraie(cx, cz) {
    const g = new THREE.BoxGeometry(64, 0.1, 64); g.translate(cx, 0.2, cz); A.sand.push(planarUV(g, 1 / 10));
    const ax = DR() < 0.5; // canal along x or z
    { const c = ax ? box(64, 0.06, 2.2, cx, 0.24, cz, '#fff') : box(2.2, 0.06, 64, cx, 0.24, cz, '#fff'); W.canals = W.canals || []; W.canals.push(c.deleteAttribute('color')); }
    A.trim.push(ax ? box(64, 0.35, 0.3, cx, 0.3, cz - 1.25, '#9c7a52') : box(0.3, 0.35, 64, cx - 1.25, 0.3, cz, '#9c7a52'), ax ? box(64, 0.35, 0.3, cx, 0.3, cz + 1.25, '#9c7a52') : box(0.3, 0.35, 64, cx + 1.25, 0.3, cz, '#9c7a52'));
    for (let x = -28; x <= 28; x += 7) for (let z = -28; z <= 28; z += 7) {
      if ((ax ? Math.abs(z) : Math.abs(x)) < 4) continue;
      const px = cx + x + range(-1.2, 1.2, DR), pz = cz + z + range(-1.2, 1.2, DR);
      if (DR() < 0.82) palm(px, pz, range(0.9, 1.35, DR)); else tree(px, pz, 0);
      if (DR() < 0.3) trees.push([px + 3, pz + 3, range(0.35, 0.55, DR), 1, DR() * TAU]); // grenadiers sous les palmiers
    }
    // murets en toub avec une ouverture par côté
    for (const s of [-1, 1]) {
      A.trim.push(box(26, 1.1, 0.5, cx - 18.5, 0.7, cz + s * 32, '#b48a5a'), box(26, 1.1, 0.5, cx + 18.5, 0.7, cz + s * 32, '#b48a5a'));
      A.trim.push(box(0.5, 1.1, 26, cx + s * 32, 0.7, cz - 18.5, '#b48a5a'), box(0.5, 1.1, 26, cx + s * 32, 0.7, cz + 18.5, '#b48a5a'));
      C.add(cx - 31.5, cx - 5.5, cz + s * 32 - 0.25, cz + s * 32 + 0.25, 'p'); C.add(cx + 5.5, cx + 31.5, cz + s * 32 - 0.25, cz + s * 32 + 0.25, 'p');
      C.add(cx + s * 32 - 0.25, cx + s * 32 + 0.25, cz - 31.5, cz - 5.5, 'p'); C.add(cx + s * 32 - 0.25, cx + s * 32 + 0.25, cz + 5.5, cz + 31.5, 'p');
    }
    if (DR() < 0.6) addBuilding(cx + (DR() < 0.5 ? -22 : 22), cz + (DR() < 0.5 ? -22 : 22), 7, 7, 1, 'oc', { dome: true, mapColor: '#b99a68' });
    W.mapRects.push([cx - 32, cz - 32, 64, 64, '#7d9a55']);
  }
  // Matmata : cours rondes creusées dans la terre (maisons troglodytes) et ghorfas à coupole
  function buildTroglo(cx, cz) {
    const g = new THREE.BoxGeometry(64, 0.1, 64); g.translate(cx, 0.2, cz); A.sand.push(planarUV(g, 1 / 10));
    const spots = [[-15, -15], [15, 15], [15, -15], [-15, 15]].filter(() => DR() < 0.75).slice(0, 3);
    if (!spots.length) spots.push([0, 0]);
    for (const [ox, oz] of spots) {
      const x = cx + ox, z = cz + oz, r = range(6.5, 8.5, DR), n = 18, open = Math.floor(DR() * n);
      // the mound around the pit
      const mg = new THREE.CylinderGeometry(r + 0.8, r + 4.5, 3.2, 28, 1, true); mg.translate(x, 1.6, z); A.trim.push(paint(mg, '#c9955a'));
      const top = new THREE.RingGeometry(r, r + 0.8, 28); top.rotateX(-Math.PI / 2); top.translate(x, 3.2, z); A.trim.push(paint(top, '#d8a96a'));
      for (let k = 0; k < n; k++) {
        const a = (k / n) * TAU, a2 = ((k + 0.5) / n) * TAU, seg = 2 * r * Math.sin(Math.PI / n) + 0.1;
        const wx = x + Math.sin(a2) * r, wz = z + Math.cos(a2) * r;
        if (k === open) { A.trim.push(box(seg, 0.6, 0.8, wx, 2.9, wz, '#b98550', a2)); continue; } // entrance tunnel
        A.trim.push(box(seg, 3.2, 0.7, wx, 1.6, wz, '#d4a46a', a2));
        if (k % 4 === 1) A.trim.push(box(1.1, 2.0, 0.08, x + Math.sin(a2) * (r - 0.38), 1.15, z + Math.cos(a2) * (r - 0.38), k % 8 === 1 ? '#1f5fb5' : '#3b2a1a', a2)); // portes
        const bx = x + Math.sin(a2) * (r + 0.35), bz = z + Math.cos(a2) * (r + 0.35); C.add(bx - 0.6, bx + 0.6, bz - 0.6, bz + 0.6, 'p');
        void a;
      }
      const fl = new THREE.CircleGeometry(r - 0.3, 24); fl.rotateX(-Math.PI / 2); fl.translate(x, 0.26, z); A.trim.push(paint(fl, '#a8794a'));
      mapBld.push([x - r - 3, z - r - 3, 2 * r + 6, 2 * r + 6, '#c9955a']); (W.troglos ||= []).push({ x, z, r });
    }
    if (DR() < 0.7) addBuilding(cx + range(-4, 4, DR), cz + (DR() < 0.5 ? -26 : 26), 9, 5, 1, 'oc', { dome: true, noClutter: true, mapColor: '#b99a68' });
    for (let k = 0; k < 4; k++) A.trim.push(box(range(0.8, 2, DR), range(0.5, 1.4, DR), range(0.8, 2, DR), cx + range(-30, 30, DR), 0.4, cz + range(-30, 30, DR), '#a5814f', DR() * 3));
  }
  // Chott el Fejej : croûte de sel, touffes sèches, quelques palmiers et un relais
  function buildDunes(cx, cz) {
    const g = new THREE.BoxGeometry(66, 0.1, 66); g.translate(cx, 0.2, cz); A.salt = A.salt || []; A.salt.push(planarUV(g, 1 / 12));
    for (let k = 0; k < 14; k++) trees.push([cx + range(-30, 30, DR), cz + range(-30, 30, DR), range(0.18, 0.32, DR), 0, DR() * TAU]);
    if (DR() < 0.35) palm(cx + range(-20, 20, DR), cz + range(-20, 20, DR), range(0.8, 1.1, DR));
    if (DR() < 0.25) addBuilding(cx + range(-12, 12, DR), cz + range(-12, 12, DR), 10, 7, 1, 'oc', { mapColor: '#b99a68' });
    for (let k = 0; k < 3; k++) A.trim.push(box(range(1, 3, DR), range(0.3, 0.9, DR), range(1, 3, DR), cx + range(-30, 30, DR), 0.3, cz + range(-30, 30, DR), '#e9e2d2', DR() * 3));
    W.mapRects.push([cx - 33, cz - 33, 66, 66, '#efe9dc']);
  }
  function buildPark(cx, cz) {
    for (const [px, pz, w, d] of [[-17, -17, 26, 26], [17, -17, 26, 26], [-17, 17, 26, 26], [17, 17, 26, 26]]) {
      const g = new THREE.BoxGeometry(w, 0.1, d); g.translate(cx + px, 0.2, cz + pz); A.grass.push(planarUV(g, 1 / 6));
      for (let k = 0; k < 5; k++) { const tx = cx + px + range(-10, 10), tz = cz + pz + range(-10, 10); if (R() < 0.45) palm(tx, tz); else tree(tx, tz, 0); }
    }
    W.mapRects.push([cx - 30, cz - 30, 60, 60, '#86ad5f']);
    fountain(cx, cz);
    for (const [bx, bz, r] of [[-7, 0, Math.PI / 2], [7, 0, Math.PI / 2], [0, -7, 0], [0, 7, 0]]) A.trim.push(box(2.4, 0.45, 0.7, cx + bx, 0.4, cz + bz, '#8b6b45', r));
    W.jasmins.push([cx + 12, cz + 4]);
  }
  function stall(x, z, ry, aw) {
    const parts = [];
    const loc = (lx, lz) => [x + Math.cos(ry) * lx + Math.sin(ry) * lz, z - Math.sin(ry) * lx + Math.cos(ry) * lz];
    for (const [px, pz] of [[-1.5, -1.1], [1.5, -1.1], [-1.5, 1.1], [1.5, 1.1]]) { const [a, b] = loc(px, pz); parts.push(cyl(0.05, 0.05, 2.5, 5, a, 1.25, b, '#6b4f33')); }
    { const [a, b] = loc(0, 0.3); parts.push(box(3.0, 0.9, 1.2, a, 0.6, b, '#8a643f', ry)); }
    for (let k = 0; k < 6; k++) { const [a, b] = loc(-1.2 + k * 0.48, 0.3); const c = pick(['#f28c1a', '#e43b2c', '#f2c94c', '#7fa83a', '#8b4b2a', '#d6a35c']); parts.push(cone(0.2, 0.32, 8, a, 1.2, b, c), sph(0.2, a, 1.05, b, c, 8, 6)); }
    { const [a, b] = loc(-1.75, -0.4); parts.push(cyl(0.22, 0.28, 0.8, 10, a, 0.55, b, '#b8613a'), sph(0.27, a, 0.75, b, '#b8613a', 10, 6)); }
    A.trim.push(...parts);
    const g = new THREE.BoxGeometry(3.4, 0.06, 2.8); g.rotateX(0.22); g.rotateY(ry); const [ax, az] = loc(0, 0); g.translate(ax, 2.55, az); awnings[aw].push(g);
    const k = new THREE.PlaneGeometry(1.6, 2.2); k.rotateY(ry + Math.PI); const [kx, kz] = loc(0.6, -1.12); k.translate(kx, 1.4, kz); kilims.push(k);
    C.add(x - 1.7, x + 1.7, z - 1.4, z + 1.4, 'p');
  }
  function buildSouk(cx, cz) {
    fillLot(cx, cz, 'res', -30, 30, -30, -18);
    fillLot(cx, cz, 'res', -30, 30, 18, 30);
    fillLot(cx, cz, 'res', 12, 30, -18, 18);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) stall(cx - 16 + i * 9, cz - 9 + j * 9, 0, (i + j) % 3);
    W.jasmins.push([cx - 11.5, cz + 4.5]);
    W.givers.zohra = { x: cx - 27, z: cz - 2, h: -Math.PI / 2 };
    A.trim.push(box(1.6, 1.0, 1.1, cx - 28.6, 0.65, cz + 1.5, '#8a643f'), cyl(0.45, 0.45, 0.12, 14, cx - 28.6, 1.2, cz + 1.5, '#2b2b2b'));
    C.add(cx - 29.4, cx - 27.8, cz + 0.9, cz + 2.1, 'p');
    bigSignMesh('SOUK EL BLAT', 'سوق البلاط', '#7a2f1f', '#ffe7b8', 7, 1.75, cx - 33.2, 4.2, cz, -Math.PI / 2);
    A.trim.push(cyl(0.12, 0.12, 4.2, 6, cx - 33.2, 2.1, cz - 3.2, '#3a3a3a'), cyl(0.12, 0.12, 4.2, 6, cx - 33.2, 2.1, cz + 3.2, '#3a3a3a'));
  }
  function buildGarage(cx, cz) {
    addBuilding(cx + 14, cz, 30, 60, 2, 'oc', { noClutter: false });
    const bx0 = cx - 28, bx1 = cx - 1, bz0 = cz - 18, bz1 = cz + 18;
    A.trim.push(box(bx1 - bx0, 0.4, bz1 - bz0, (bx0 + bx1) / 2, 5.4, cz, '#7c7c80'));
    for (const zz of [bz0, bz1]) { A.trim.push(box(bx1 - bx0, 5.2, 0.5, (bx0 + bx1) / 2, 2.6, zz, '#d6b781')); C.add(bx0, bx1, zz - 0.25, zz + 0.25, 'b').h = 5.6; }
    for (const zz of [bz0 + 0.4, bz1 - 0.4]) A.trim.push(box(0.4, 5.2, 0.4, bx0 + 0.2, 2.6, zz, '#555'));
    bigSignMesh('GARAGE LAMINE', 'ميكانيك لمين', '#1d3d6b', '#ffd34d', 10, 1.6, bx0 - 0.2, 6.6, cz, -Math.PI / 2);
    const tg = new THREE.TorusGeometry(0.38, 0.16, 6, 12); tg.rotateX(Math.PI / 2);
    for (let k = 0; k < 4; k++) { const t2 = tg.clone(); t2.translate(bx1 - 2, 0.3 + k * 0.32, bz0 + 2); A.trim.push(paint(t2, '#1d1d1f')); }
    C.add(bx1 - 2.6, bx1 - 1.4, bz0 + 1.4, bz0 + 2.6, 'p');
    A.trim.push(box(1.2, 1.0, 0.6, bx1 - 1.2, 0.6, cz + 6, '#c9302c'));
    W.givers.lamine = { x: cx - 31.5, z: cz + 6, h: -Math.PI / 2 };
    W.jasmins.push([bx1 - 3, cz - 12]);
  }
  function buildStation(cx, cz) {
    const g = new THREE.PlaneGeometry(60, 60); g.rotateX(-Math.PI / 2); g.translate(cx, 0.16, cz); A.road.push(planarUV(g, 1 / 8));
    for (let k = -4; k <= 4; k++) A.marks.push(box(0.15, 0.02, 6, cx + k * 5.5 + 2.75, 0.17, cz - 21, '#fff'));
    A.trim.push(box(46, 0.3, 7, cx, 3.6, cz - 27, '#2d5f8f'));
    for (let k = -3; k <= 3; k++) { A.trim.push(cyl(0.12, 0.12, 3.5, 6, cx + k * 7, 1.8, cz - 24.2, '#cfcfcf')); C.add(cx + k * 7 - 0.2, cx + k * 7 + 0.2, cz - 24.4, cz - 24, 'p'); }
    A.trim.push(box(46, 0.5, 0.6, cx, 0.4, cz - 29, '#8b6b45'));
    bigSignMesh('STATION LOUAGE', 'محطة اللواج', '#ffffff', '#b3121c', 9, 2, cx, 4.8, cz + 29, 0);
    A.trim.push(cyl(0.14, 0.14, 4.4, 6, cx - 4, 2.2, cz + 28.9, '#555'), cyl(0.14, 0.14, 4.4, 6, cx + 4, 2.2, cz + 28.9, '#555'));
    flag(cx + 24, cz + 24, 10);
    for (let k = -3; k <= 2; k++) W.parked.push({ x: cx + k * 5.5 + 2.75, z: cz - 18, h: Math.PI, type: 'louage' });
    W.givers.moncef = { x: cx + 18, z: cz - 22, h: Math.PI };
    W.jasmins.push([cx + 26, cz - 26]);
    W.mapRects.push([cx - 30, cz - 30, 60, 60, '#6b6c71']);
  }
  function buildCafe(cx, cz) {
    fillLot(cx, cz, 'res', -30, 30, -30, 8);
    fillLot(cx, cz, 'res', -30, -12, 8, 30);
    fillLot(cx, cz, 'res', 12, 30, 8, 30);
    addBuilding(cx, cz + 21, 22, 18, 2, 'wb', { dome: true });
    addDoor(cx - 4, cz + 30, 0, 1, 0); addDoor(cx + 4, cz + 30, 0, 1, 0);
    bigSignMesh('CAFÉ EL BAHJA', 'مقهى البهجة', '#1d5fb0', '#ffffff', 10, 2, cx, 5.2, cz + 30.15, 0);
    const table = (x, z, para) => {
      A.trim.push(cyl(0.45, 0.45, 0.05, 12, x, 0.92, z, '#f2f2f2'), cyl(0.04, 0.04, 0.8, 5, x, 0.55, z, '#555'));
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; A.trim.push(box(0.42, 0.06, 0.42, x + Math.sin(a) * 0.85, 0.6, z + Math.cos(a) * 0.85, '#1d5fb0'), box(0.42, 0.5, 0.06, x + Math.sin(a) * 1.05, 0.88, z + Math.cos(a) * 1.05, '#1d5fb0', a)); }
      if (para) { const pg = new THREE.ConeGeometry(1.6, 0.6, 8, 1, true); pg.translate(x, 2.6, z); awnings[2].push(pg); A.trim.push(cyl(0.04, 0.04, 2.4, 5, x, 1.4, z, '#ddd')); }
      C.add(x - 0.9, x + 0.9, z - 0.9, z + 0.9, 'p');
    };
    for (let k = -2; k <= 2; k++) table(cx + k * 3.6, cz + 32, false);
    for (let k = -2; k <= 2; k++) table(cx + k * 4.2, 290.8, true);
    W.givers.hedi = { x: cx + 9, z: cz + 31.6, h: Math.PI / 2 };
    W.jasmins.push([cx + 13, 291.4]);
  }
  function buildPolice(cx, cz) {
    fillLot(cx, cz, 'res', -30, 30, -30, -14);
    fillLot(cx, cz, 'res', -30, 30, 14, 30);
    fillLot(cx, cz, 'res', 6, 30, -14, 14);
    addBuilding(cx - 18, cz, 24, 26, 2, 'wb', { mapColor: '#9fb7d8' });
    addDoor(cx - 30, cz, -1, 0, 0);
    bigSignMesh('POLICE', 'شرطة', '#1d3d8f', '#ffffff', 6, 1.5, cx - 30.2, 5, cz, -Math.PI / 2);
    flag(cx - 32, cz + 9, 9);
  }
  function buildWarehouse(cx, cz) {
    fillLot(cx, cz, 'port', -30, 30, -30, 0);
    addBuilding(cx - 16, cz + 15, 26, 28, 2, 'oc', { mapColor: '#a98a5c' });
    for (const [x0, x1, z0, z1] of [[cx - 3, cx + 30, cz + 2, cz + 2.4], [cx + 29.6, cx + 30, cz + 2, cz + 22]]) {
      A.trim.push(box(x1 - x0, 2.2, z1 - z0, (x0 + x1) / 2, 1.1, (z0 + z1) / 2, '#6f6a60')); C.add(x0, x1, z0, z1, 'b').h = 2.2;
    }
    for (let k = 0; k < 5; k++) A.trim.push(box(1.2, 1.2, 1.2, cx + 4 + k * 1.4, 0.75, cz + 4.4, pick(['#8a643f', '#6b4f33'])));
    C.add(cx + 3.3, cx + 10.6, cz + 3.7, cz + 5.1, 'p');
    bigSignMesh('ENTREPÔT MANSOUR', 'مخزن منصور', '#2b2b2b', '#e2b21c', 9, 1.6, cx - 16, 8.6, cz + 29.2, 0);
  }

  // ---------- médina ----------
  {
    const { x0, x1, z0, z1 } = MEDINA, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, L = x1 - x0;
    A.cobble.push(planarUV(box(L, 0.15, L, mx, 0.075, mz, '#fff'), 1 / 4).deleteAttribute('color'));
    W.mapRects.push([x0, z0, L, L, '#c7a46d']);
    const wallH = 7, th = 2;
    const wall = (ax, bx, az, bz) => { const w = bx - ax, d = bz - az; stoneBox(w, wallH, d, (ax + bx) / 2, wallH / 2, (az + bz) / 2); C.add(ax, bx, az, bz, 'b').h = wallH;
      const n = Math.floor(Math.max(w, d) / 2.2); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; A.trim.push(box(w > d ? 1.1 : th, 0.9, w > d ? th : 1.1, ax + (w > d ? t * w : w / 2), wallH + 0.45, az + (w > d ? d / 2 : t * d), '#c4a576')); } };
    wall(x0, x1, z0, z0 + th);
    wall(x0, x0 + th, z0, z1);
    wall(x1 - th, x1, z0, -203.5); wall(x1 - th, x1, -196.5, z1);
    wall(x0, -203.5, z1 - th, z1); wall(-196.5, x1, z1 - th, z1);
    const gate = (gx, gz, alongX) => {
      for (const s of [-1, 1]) { const tx = alongX ? gx + s * 5.5 : gx, tz = alongX ? gz : gz + s * 5.5; stoneBox(4, 10, 4, tx, 5, tz); C.add(tx - 2, tx + 2, tz - 2, tz + 2, 'b').h = 10; A.trim.push(box(4.4, 0.6, 4.4, tx, 10.3, tz, '#c4a576')); }
      stoneBox(alongX ? 7 : th + 0.6, 2.6, alongX ? th + 0.6 : 7, gx, 7.7, gz);
      A.trim.push(box(alongX ? 6.4 : th + 0.7, 0.9, alongX ? th + 0.7 : 6.4, gx, 6.4, gz, '#8a6a42'));
    };
    gate(x1 - 1, -200, false); gate(-200, z1 - 1, true);
    bigSignMesh('BAB EL BHAR', 'باب البحر', '#e8d7ad', '#5a3a1a', 5, 1.1, -200, 8.2, z1 + 0.35, 0);
    bigSignMesh('BAB JEDID', 'باب جديد', '#e8d7ad', '#5a3a1a', 5, 1.1, x1 + 0.35, 8.2, -200, Math.PI / 2);
    // houses
    const cell = 11;
    for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
      if (i === 6 || j === 6) continue;
      const hx = x0 + th + 0.5 + cell / 2 + i * cell, hz = z0 + th + 0.5 + cell / 2 + j * cell;
      if (i >= 7 && i <= 9 && j >= 3 && j <= 4) continue; // mosque
      if (R() < 0.1) { if (R() < 0.6) tree(hx, hz, 0); else W.jasmins.push([hx, hz]); continue; }
      const alley = range(2.6, 4.0), s = cell - alley;
      const w = s - range(0, 1.2), d = s - range(0, 1.2), ox = range(-0.4, 0.4), oz = range(-0.4, 0.4);
      const floors = R() < 0.55 ? 1 : 2, kind = kindFor('medina');
      addBuilding(hx + ox, hz + oz, w, d, floors, kind, { noClutter: R() < 0.5, mapColor: '#a98352' });
      const side = Math.floor(R() * 4), nx = [1, -1, 0, 0][side], nz = [0, 0, 1, -1][side];
      addDoor(hx + ox + nx * w / 2, hz + oz + nz * d / 2, nx, nz, kind === 'wg' ? 2 : kind === 'wb' ? 0 : Math.floor(R() * 3));
      if (i < 12 && i !== 5 && R() < 0.12) A.trim.push(box(alley + 1.4, 1.6, 2.6, hx + cell / 2, 4.6, hz, '#d2b27c'));
    }
    // mosque with its square minaret
    const qx = x0 + th + 0.5 + cell * 8.5, qz = z0 + th + 0.5 + cell * 4;
    addBuilding(qx, qz + 3, 28, 14, 2, 'wb', { noClutter: true, mapColor: '#f0eee6' });
    for (let k = -1; k <= 1; k++) { const dg = new THREE.SphereGeometry(2.6, 16, 8, 0, TAU, 0, Math.PI / 2); dg.translate(qx + k * 8, 7, qz + 3); A.trim.push(paint(dg, '#f7f6f2'), sph(0.25, qx + k * 8, 9.8, qz + 3, '#e4c45a')); }
    const mnx = qx + 11, mnz = qz - 7.5;
    stoneBox(4.4, 22, 4.4, mnx, 11, mnz);
    A.trim.push(box(5, 0.5, 5, mnx, 22.2, mnz, '#d9c49a'), box(3, 3.4, 3, mnx, 24.1, mnz, '#e8d7ad'));
    const pr = new THREE.ConeGeometry(2.3, 2.6, 4); pr.rotateY(Math.PI / 4); pr.translate(mnx, 27.1, mnz); A.trim.push(paint(pr, '#2f7a4d'));
    for (let k = 0; k < 3; k++) A.trim.push(sph(0.28 - k * 0.05, mnx, 28.6 + k * 0.5, mnz, '#e4c45a'));
    C.add(mnx - 2.2, mnx + 2.2, mnz - 2.2, mnz + 2.2, 'b').h = 28;
    W.jasmins.push([x0 + 12, z0 + 12], [-200, -200]);
  }

  // ---------- jasmine extras ----------
  W.jasmins.push([-200, PIER.z1 - 12], [270, 290], [0, -292], [-292, 0], [200, 200 + 0], [292, -150], [44, -150]);

  // ---------- instanced vegetation & lamps ----------
  const dummy = new THREE.Object3D();
  {
    const trunkG = paint(new THREE.CylinderGeometry(0.17, 0.28, 7, 7, 5).translate(0, 3.5, 0), '#8a6d4c');
    const p = trunkG.attributes.position, col = trunkG.attributes.color;
    for (let i = 0; i < p.count; i++) { const k = (Math.sin(p.getY(i) * 9) * 0.5 + 0.5) * 0.25; col.setXYZ(i, col.getX(i) * (0.8 + k), col.getY(i) * (0.8 + k), col.getZ(i) * (0.8 + k)); }
    const leaves = [];
    for (let i = 0; i < 11; i++) {
      const g = new THREE.PlaneGeometry(1, 1, 1, 7); const q = g.attributes.position;
      const tilt = range(0.7, 1.15);
      for (let k = 0; k < q.count; k++) { const u = q.getX(k), v = q.getY(k) + 0.5, s = v * 3.9; q.setXYZ(k, u * 0.95 * (1 - v * 0.75), s * 0.62 * tilt - s * s * 0.17, s * 0.9); }
      g.computeVertexNormals(); g.rotateY((i / 11) * TAU + range(-0.15, 0.15)); leaves.push(paint(g, pick(['#3f7a33', '#4d8a3a', '#5b8f3c'])));
    }
    leaves.push(sph(0.45, 0, 0, 0, '#6f5435', 8, 6), sph(0.3, 0.3, -0.4, 0.1, '#d98a1f', 6, 5), sph(0.28, -0.25, -0.45, -0.2, '#c7771a', 6, 5));
    const crownG = merge(leaves);
    const tm = new THREE.InstancedMesh(trunkG, M.trim, palms.length), cm = new THREE.InstancedMesh(crownG, std({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), palms.length);
    palms.forEach(([x, z, s, lean, ry], i) => {
      dummy.position.set(x, 0, z); dummy.rotation.set(0, ry, lean); dummy.scale.set(1, s, 1); dummy.updateMatrix(); tm.setMatrixAt(i, dummy.matrix);
      const top = new THREE.Vector3(0, 7 * s, 0).applyEuler(new THREE.Euler(0, ry, lean));
      dummy.position.set(x + top.x, top.y, z + top.z); dummy.rotation.set(0, ry, 0); dummy.scale.setScalar(0.95 + s * 0.1); dummy.updateMatrix(); cm.setMatrixAt(i, dummy.matrix);
    });
    for (const m of [tm, cm]) { m.castShadow = true; m.receiveShadow = true; scene.add(m); }
  }
  {
    const trunk = paint(new THREE.CylinderGeometry(0.22, 0.34, 3, 7).translate(0, 1.5, 0), '#6e5a44');
    const fol = merge([new THREE.IcosahedronGeometry(2.3, 1).translate(0, 4.2, 0), new THREE.IcosahedronGeometry(1.8, 1).translate(1.3, 3.6, 0.4), new THREE.IcosahedronGeometry(1.7, 1).translate(-1.1, 3.7, -0.6)]);
    const tm = new THREE.InstancedMesh(trunk, M.trim, trees.length);
    const fm = new THREE.InstancedMesh(fol, std({ color: 0xffffff, flatShading: true, roughness: 0.9 }), trees.length);
    const cc = new THREE.Color();
    trees.forEach(([x, z, s, kind, ry], i) => {
      dummy.position.set(x, 0, z); dummy.rotation.set(0, ry, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); tm.setMatrixAt(i, dummy.matrix); fm.setMatrixAt(i, dummy.matrix);
      fm.setColorAt(i, cc.set(kind ? pick(['#3c6b32', '#46793a', '#335f2c']) : pick(['#7b8a5a', '#6f8152', '#88946a'])));
    });
    for (const m of [tm, fm]) { m.castShadow = true; m.receiveShadow = true; scene.add(m); }
  }
  {
    const pole = paint(merge([new THREE.CylinderGeometry(0.08, 0.13, 6.6, 7).translate(0, 3.3, 0), new THREE.BoxGeometry(0.08, 0.08, 1.7).translate(0, 6.5, 0.8)]), '#3c4046');
    const head = new THREE.BoxGeometry(0.5, 0.16, 0.34).translate(0, 6.38, 1.55);
    const pm = new THREE.InstancedMesh(pole, M.trim, lamps.length), hm = new THREE.InstancedMesh(head, std({ color: 0xfff1cf, emissive: 0xffd590, emissiveIntensity: 0.25 }), lamps.length);
    lamps.forEach(([x, z, ry], i) => { dummy.position.set(x, 0, z); dummy.rotation.set(0, ry, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); pm.setMatrixAt(i, dummy.matrix); hm.setMatrixAt(i, dummy.matrix); });
    pm.castShadow = true; scene.add(pm, hm); W.lampHeads = hm;
    // halos de lumière sous les lampadaires (cônes additifs, visibles la nuit)
    const cg = new THREE.ConeGeometry(2.2, 6.2, 18, 1, true); cg.translate(0, 3.1, 0);
    const ca = cg.attributes.position, cc = new Float32Array(ca.count * 3);
    for (let i = 0; i < ca.count; i++) { const k = (ca.getY(i) / 6.2) ** 2; cc.set([k, k * 0.82, k * 0.55], i * 3); } cg.setAttribute('color', new THREE.BufferAttribute(cc, 3));
    // halo doux : la lumière s'estompe vers les bords du cône (pas d'arête nette), et vers le haut
    const cm = new THREE.ShaderMaterial({
      uniforms: { opacity: { value: 0 } }, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `varying vec3 vC; varying vec3 vN; varying vec3 vV;
        void main() { vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
          vV = normalize(cameraPosition - wp.xyz); vC = color; gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform float opacity; varying vec3 vC; varying vec3 vN; varying vec3 vV;
        void main() { float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); gl_FragColor = vec4(vC * f * opacity * 1.6, 1.0); }`,
    });
    Object.defineProperty(cm, 'opacity', { get() { return this.uniforms ? this.uniforms.opacity.value : 0; }, set(v) { if (this.uniforms) this.uniforms.opacity.value = v; } });
    const cones = new THREE.InstancedMesh(cg, cm, lamps.length);
    lamps.forEach(([x, z, ry], i) => { dummy.position.set(x + Math.sin(ry) * 1.55, 0, z + Math.cos(ry) * 1.55); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); cones.setMatrixAt(i, dummy.matrix); });
    cones.renderOrder = 2; cones.visible = false; cones.userData.noAO = true; scene.add(cones); W.lampCones = cones;
    W.lampPos = lamps.map(([x, z, ry]) => [x + Math.sin(ry) * 1.55, 6.2, z + Math.cos(ry) * 1.55]);
  }
  if (bougain.length) {
    const bm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std({ color: 0xffffff, flatShading: true, roughness: 0.9 }), bougain.length);
    const cc = new THREE.Color();
    bougain.forEach(([x, y, z, s], i) => { dummy.position.set(x, y, z); dummy.rotation.set(R(), R(), R()); dummy.scale.set(s * 1.4, s, s * 0.6); dummy.updateMatrix(); bm.setMatrixAt(i, dummy.matrix); bm.setColorAt(i, cc.set(pick(['#c2185b', '#d81b60', '#ad1457', '#e04a8a']))); });
    bm.castShadow = true; scene.add(bm);
  }

  if (A.salt) { const sm = std({ map: T.sand(), color: 0xf6f1e6, roughness: 0.75 }); sm.map.anisotropy = aniso; const m = new THREE.Mesh(merge(A.salt), sm); m.receiveShadow = true; scene.add(m); delete A.salt; }
  if (W.canals) { const m = new THREE.Mesh(merge(W.canals), std({ color: 0x2f7f8f, roughness: 0.06, metalness: 0.1, envMapIntensity: 1.4 })); scene.add(m); }
  // ---------- merge everything ----------
  for (const key of Object.keys(A)) {
    if (!A[key].length) continue;
    const m = new THREE.Mesh(merge(A[key]), M[key]);
    m.receiveShadow = true;
    m.castShadow = !['road', 'side', 'cobble', 'grass', 'marks', 'sand', 'signs', 'doors'].includes(key);
    scene.add(m);
  }
  awnings.forEach((list, i) => { if (list.length) { const m = new THREE.Mesh(merge(list), AWN[i]); m.castShadow = true; scene.add(m); } });
  if (kilims.length) scene.add(new THREE.Mesh(merge(kilims), std({ map: T.kilim(), roughness: 0.9, side: THREE.DoubleSide })));

  // ---------- world queries ----------
  W.heightAt = (x, z) => {
    if (x > MEDINA.x0 && x < MEDINA.x1 && z > MEDINA.z0 && z < MEDINA.z1) return 0.15;
    const i = Math.round((x + 240) / 80), j = Math.round((z + 240) / 80);
    if (i >= 0 && i <= 6 && j >= 0 && j <= 6 && Math.abs(x + 240 - 80 * i) < 34 && Math.abs(z + 240 - 80 * j) < 34) return 0.15;
    if (z > 286) return 0.15;
    return 0;
  };
  W.clampBounds = (p, r) => {
    let hit = null;
    if (p.x < -298 + r) { p.x = -298 + r; hit = { x: 1, z: 0 }; }
    if (p.x > 298 - r) { p.x = 298 - r; hit = { x: -1, z: 0 }; }
    if (p.z < -298 + r) { p.z = -298 + r; hit = { x: 0, z: 1 }; }
    const onPierX = p.x > PIER.x0 && p.x < PIER.x1;
    if (p.z > SEA_Z - 1 - r) {
      if (onPierX) {
        if (p.z > PIER.z1 - r) { p.z = PIER.z1 - r; hit = { x: 0, z: -1 }; }
        if (p.z > SEA_Z - 1) {
          if (p.x < PIER.x0 + r) { p.x = PIER.x0 + r; hit = { x: 1, z: 0 }; }
          if (p.x > PIER.x1 - r) { p.x = PIER.x1 - r; hit = { x: -1, z: 0 }; }
        }
      } else { p.z = SEA_Z - 1 - r; hit = { x: 0, z: -1 }; }
    }
    return hit;
  };
  const HAYS = ['Hay Ennasr', 'Cité El Amal', 'Hay Ennour', 'Cité Ennozha', 'Hay El Wafa', 'Cité El Khadra', 'Hay Errimel', 'Hay El Bassatine', 'Cité Ezzouhour', 'Hay Essalem', 'Cité Ennakhil', 'Hay El Manar'];
  let hh = 0; for (const ch of V.id) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0;
  const RZ = { oasis: ['Palmeraie de Chenini', 'Jardins de l’oasis', 'Village de Chenini'], troglo: ['Cours troglodytes', 'Djebel Matmata', 'Village de Matmata'], desert: ['Croûte de sel', 'Piste de Kébili', 'Relais du Chott'] }[V.zone];
  const ZN = RZ ? { a: RZ[0], b: RZ[1], souk: `Souk de ${V.name}`, garage: 'Garage du relais', sidi: RZ[2] } : zarga ? { a: 'Hay Ezzitoun', b: 'Hay El Fell', souk: 'Souk Jara', garage: 'Garage Lamine', sidi: 'Sidi Boulbaba' }
    : { a: HAYS[hh % 12], b: HAYS[(hh >>> 4) % 12 === hh % 12 ? (hh + 5) % 12 : (hh >>> 4) % 12], souk: `Souk de ${V.name}`, garage: 'Garage du quartier', sidi: HAYS[(hh + 7) % 12] === HAYS[hh % 12] ? 'Hay El Marsa' : HAYS[(hh + 7) % 12] };
  W.zoneName = (x, z) => {
    if (x > MEDINA.x0 && x < MEDINA.x1 && z > MEDINA.z0 && z < MEDINA.z1) return 'La Jara (vieille ville)';
    if (z > 286) return x < -120 ? PLACES.port.name : coast ? 'La Corniche' : 'La Promenade';
    const near = (b, r = 40) => Math.abs(x - b[0]) < r && Math.abs(z - b[1]) < r;
    if (near([-80, -160])) return ZN.souk;
    if (near([80, -240])) return 'Station Louage';
    if (near([160, -80])) return ZN.garage;
    if (near([0, 0])) return PLACES.place.name;
    if (near([-80, 80])) return 'Jardin El Yasmine';
    if (zarga && near([160, 160], 34)) return 'Sidi Boulbaba';
    if (x > 120 && z > 120) return ZN.sidi;
    if (z > 200) return x < -120 ? PLACES.port.name : coast ? 'La Corniche' : 'La Promenade';
    if (Math.abs(x) <= 120 && Math.abs(z) <= 120) return 'Centre-ville';
    return x < 0 ? ZN.a : ZN.b;
  };
  // nearest point on a road lane (used for spawning)
  W.randomRoadPoint = (r = R) => { const [a, b] = W.edges[Math.floor(r() * W.edges.length)]; const t = 0.2 + r() * 0.6; return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, a, b }; };
  W.update = (dt, t) => {
    W.water.material.uniforms.uTime.value = t;
    if (W.aviationMesh) W.aviationMesh.visible = (t % 1.6) < 0.8;
    for (const b of W.boats) { b.m.position.y = b.y + Math.sin(t * 1.3 + b.ph) * 0.12; b.m.rotation.z = Math.sin(t * 0.9 + b.ph) * 0.04; }
    for (const f of W.flags) {
      const p = f.mesh.geometry.attributes.position, base = f.base;
      for (let i = 0; i < p.count; i++) { const x = base[i * 3] + 1.2; p.setZ(i, Math.sin(x * 2.3 - t * 5) * 0.14 * x / 2.4); }
      p.needsUpdate = true;
    }
  };

  // ---------- carte (vue satellite stylisée : ombres des immeubles, trottoirs, marquages, mer en dégradé) ----------
  const s = 1.6, MW = Math.round(640 * s), MH = Math.round(700 * s), mc = document.createElement('canvas'); mc.width = MW; mc.height = MH;
  W.map = { canvas: mc, s, ox: 320, oz: 320, X: (x) => (x + 320) * s, Y: (z) => (z + 320) * s };
  const x = mc.getContext('2d'), MX = W.map.X, MY = W.map.Y, mr = rng(5150);
  const land = { lac: '#c9b48a', chott: '#d9c9a2' }[V.water] || (['sud', 'desert', 'troglo'].includes(V.zone) ? '#d2b98a' : '#cdb68c');
  x.fillStyle = land; x.fillRect(0, 0, MW, MH);
  for (let i = 0; i < 9000; i++) { x.fillStyle = mr() < 0.5 ? 'rgba(90,70,40,.07)' : 'rgba(255,255,255,.06)'; x.fillRect(mr() * MW, mr() * MH, 1 + mr() * 2.5, 1 + mr() * 2.5); }
  // mer : dégradé, reflets, écume sur le rivage
  const seaY = MY(SEA_Z), sea = { lac: ['#3f8a86', '#2b6c6a'], chott: ['#efe7d6', '#e2d6bd'] }[V.water] || ['#3aa0c8', '#145e8c'];
  const sg = x.createLinearGradient(0, seaY, 0, MH); sg.addColorStop(0, sea[0]); sg.addColorStop(1, sea[1]); x.fillStyle = sg; x.fillRect(0, seaY, MW, MH - seaY);
  if (!V.water) { x.strokeStyle = 'rgba(255,255,255,.08)'; x.lineWidth = 1; for (let yy = seaY + 10; yy < MH; yy += 9) { x.beginPath(); for (let xx = 0; xx <= MW; xx += 24) x.lineTo(xx, yy + Math.sin(xx * 0.05 + yy) * 2); x.stroke(); }
    x.fillStyle = '#e9dcbc'; x.fillRect(0, seaY - 7 * s, MW, 7 * s); x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(0, seaY, MW, 2); }
  for (const [a, b, w, d, c] of W.mapRects.filter((r) => r[4] !== '#5a5b61')) {
    x.fillStyle = c; x.fillRect(MX(a), MY(b), w * s, d * s);
    x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = 2; x.strokeRect(MX(a) + 1, MY(b) + 1, w * s - 2, d * s - 2);
    if (/^#[6-9a][0-9a-f][a-f9]/i.test(c) && c !== '#ebe6da') for (let k = 0; k < w * d / 40; k++) { x.fillStyle = 'rgba(40,80,30,.35)'; x.beginPath(); x.arc(MX(a + mr() * w), MY(b + mr() * d), 1.5 + mr() * 2.5, 0, 7); x.fill(); }
  }
  x.fillStyle = '#e3d8c2'; x.fillRect(MX(-300), MY(286), 600 * s, 8 * s);
  // routes : trottoir, chaussée, lignes
  const roads = W.mapRects.filter((r) => r[4] === '#5a5b61');
  x.fillStyle = '#e2d9c6'; for (const [a, b, w, d] of roads) x.fillRect(MX(a - 2.6), MY(b - 2.6), (w + 5.2) * s, (d + 5.2) * s);
  x.fillStyle = '#4d4e54'; for (const [a, b, w, d] of roads) x.fillRect(MX(a), MY(b), w * s, d * s);
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = Math.max(1, 0.25 * s); x.setLineDash([3 * s, 3 * s]);
  for (const [a, b, w, d] of roads) { if (w === d) continue; x.beginPath(); if (w > d) { x.moveTo(MX(a + 7), MY(b + d / 2)); x.lineTo(MX(a + w - 7), MY(b + d / 2)); } else { x.moveTo(MX(a + w / 2), MY(b + 7)); x.lineTo(MX(a + w / 2), MY(b + d - 7)); } x.stroke(); }
  x.setLineDash([]);
  // immeubles : ombre portée vers le sud-est, toit, arête éclairée
  for (const [a, b, w, d] of mapBld) { x.fillStyle = 'rgba(30,20,10,.28)'; x.fillRect(MX(a) + 2.2 * s, MY(b) + 2.2 * s, w * s, d * s); }
  for (const [a, b, w, d, c] of mapBld) {
    const X0 = MX(a), Y0 = MY(b), ww = w * s, dd = d * s;
    if (c === '#9fb3c2') { const g = x.createLinearGradient(X0, Y0, X0 + ww, Y0 + dd); g.addColorStop(0, '#c9dbe6'); g.addColorStop(1, '#6f8ea4'); x.fillStyle = g; } else x.fillStyle = c;
    x.fillRect(X0, Y0, ww, dd);
    x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(X0, Y0, ww, Math.max(1, s * 0.6)); x.fillRect(X0, Y0, Math.max(1, s * 0.6), dd);
    x.fillStyle = 'rgba(0,0,0,.14)'; x.fillRect(X0, Y0 + dd - s * 0.6, ww, s * 0.6);
    if (ww > 10 && dd > 10 && mr() < 0.5) { x.fillStyle = 'rgba(70,90,110,.35)'; x.fillRect(X0 + ww * 0.6, Y0 + dd * 0.2, 2.2 * s, 1.6 * s); } // citerne / parabole
  }
  x.fillStyle = '#9a8f7c'; x.fillRect(MX(PIER.x0), MY(SEA_Z), 8 * s, (PIER.z1 - SEA_Z) * s);
  x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(MX(PIER.x0) + 2, MY(SEA_Z) + 2, 8 * s, (PIER.z1 - SEA_Z) * s);
  upgradeMaterials(M, hi);
  if (W.aviation && W.aviation.length) {
    const am = new THREE.MeshBasicMaterial({ color: 0xff2a1a, fog: false });
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 8, 6), am, W.aviation.length);
    W.aviation.forEach(([ax, ay, az], i) => { dummy.position.set(ax, ay, az); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    scene.add(im); W.aviationMesh = im;
  }
  return W;
}

// Olive groves of the Sahel in rows between the town and the hills (palm groves in the south)
function buildGroves(V, coast, hi) {
  const rr = rng(4242 + V.id.length), sud = ['sud', 'zarga', 'oasis', 'desert'].includes(V.zone), desert = V.zone === 'desert';
  const pts = [];
  for (let x = -760; x <= 760; x += 11) for (let z = -720; z <= 300; z += 11) {
    if (Math.abs(x) < 318 && z > -318) continue; // the town
    if (coast && z > 260) continue;
    const field = Math.floor((x + 1000) / 88) * 31 + Math.floor((z + 1000) / 88) * 17;
    if (((field * 2654435761) >>> 0) % 7 === 0) continue; // fallow fields between the groves
    if (rr() < (hi ? 0.12 : 0.7) || (desert && rr() < 0.85)) continue;
    pts.push([x + (rr() - 0.5) * 2, z + (rr() - 0.5) * 2, 0.8 + rr() * 0.5, rr() * TAU]);
  }
  const g = new THREE.Group();
  const crown = sud ? paint(merge([new THREE.ConeGeometry(2.2, 1.2, 6).translate(0, 5.6, 0), new THREE.CylinderGeometry(0.2, 0.28, 5.2, 5).translate(0, 2.6, 0)]), '#5d6b34')
    : paint(new THREE.IcosahedronGeometry(1.7, 0).scale(1.25, 0.85, 1.25).translate(0, 2.1, 0), '#6f7d4a');
  const trunk = paint(new THREE.CylinderGeometry(0.16, 0.26, 1.6, 5).translate(0, 0.8, 0), '#5a4a38');
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true });
  const a = new THREE.InstancedMesh(crown, mat, pts.length), b = new THREE.InstancedMesh(trunk, mat, pts.length);
  const d = new THREE.Object3D(), cc = new THREE.Color();
  pts.forEach(([x, z, s, r], i) => { d.position.set(x, 0, z); d.rotation.set(0, r, 0); d.scale.setScalar(s); d.updateMatrix(); a.setMatrixAt(i, d.matrix); b.setMatrixAt(i, d.matrix); a.setColorAt(i, cc.setHSL(0.18 + (r % 0.06), 0.28, 0.34 + (s - 0.8) * 0.2)); });
  a.castShadow = false; g.add(a, b);
  return g;
}
// Djebel around the town: a ring of fractal terrain with aerial perspective (hazy, bluish with distance)
function buildRidges(V, coast) {
  const rr = rng([...V.id].reduce((h, c) => (h * 33 + c.charCodeAt(0)) | 0, 11));
  const P = new Float32Array(512);  for (let i = 0; i < 512; i++) P[i] = rr();
  const hsh = (x, y) => P[((x * 73856093) ^ (y * 19349663)) & 511];
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return (hsh(xi, yi) * (1 - u) + hsh(xi + 1, yi) * u) * (1 - v) + (hsh(xi, yi + 1) * (1 - u) + hsh(xi + 1, yi + 1) * u) * v; };
  const fbm = (x, y) => { let a = 0.5, s = 0; for (let o = 0; o < 6; o++) { s += a * vn(x, y); x = x * 2.02 + 7.1; y = y * 2.02 - 3.3; a *= 0.5; } return s; };
  const ridge = (x, y) => { let a = 0.5, s = 0; for (let o = 0; o < 5; o++) { s += a * (1 - Math.abs(vn(x, y) * 2 - 1)) ** 2; x = x * 2.1 + 1.3; y = y * 2.1 + 5.7; a *= 0.5; } return s; };
  const sud = ['sud', 'zarga', 'oasis', 'troglo', 'desert'].includes(V.zone), nw = V.zone === 'nordouest';
  const peak = { troglo: 300, desert: 50, zarga: 150, oasis: 150 }[V.zone] || (sud ? 110 : nw ? 260 : 210);
  const NA = 240, NR = 44, a0 = coast ? -Math.PI - 0.06 : -Math.PI, a1 = coast ? 0.06 : Math.PI;
  const pos = [], col = [], idx = [];
  const low = new THREE.Color(sud ? '#b9874a' : nw ? '#3f5a2c' : '#5f6a3a'), mid = new THREE.Color(sud ? '#a8733e' : nw ? '#4d6438' : '#7a6a45'),
    rock = new THREE.Color(sud ? '#c99a62' : '#8a7a62'), haze = new THREE.Color(sud ? '#d9c2a0' : '#9fb3c4'), c = new THREE.Color();
  for (let j = 0; j <= NR; j++) {
    const t = j / NR, r = 430 + t * 1100;
    for (let i = 0; i <= NA; i++) {
      const a = a0 + (a1 - a0) * (i / NA), x = Math.cos(a) * r * 1.25, z = Math.sin(a) * r - 120;
      const fade = coast ? Math.min(1, (a - a0) / 0.45, (a1 - a) / 0.45) : 1;
      const env = fade * fade * Math.max(0, Math.sin(Math.min(1, Math.max(0, t - 0.08) * 1.9) * Math.PI * 0.5)) * (1 - t * 0.3);
      const n = ridge(x * 0.0021, z * 0.0021) * 0.75 + fbm(x * 0.006, z * 0.006) * 0.35;
      let y = Math.max(0, n - 0.18) * peak * 1.6 * env + 0.3 - (env < 0.02 ? 0 : 0);
      if (coast && z > SEA_Z - 30) y = Math.min(y, (SEA_Z + 2 - z) * 0.5); // the ring dips into the sea at the shore
      pos.push(x, y, z);
      const k = Math.min(1, Math.max(0, y / (peak * 0.9)));
      c.copy(low).lerp(mid, Math.min(1, k * 1.8)).lerp(rock, Math.max(0, k - 0.45) * 1.5);
      c.multiplyScalar(0.85 + fbm(x * 0.03, z * 0.03) * 0.3);
      c.lerp(haze, 0.06 + t * 0.4); // aerial perspective
      col.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));

  m.material.onBeforeCompile = (sh) => { // own aerial perspective: hazy but still green/brown on the horizon
    sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', '#ifdef USE_FOG\n gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * 0.92, smoothstep(250.0, 2600.0, vFogDepth) * 0.5);\n#endif');
  };
  m.receiveShadow = false;
  return m;
}

function makeWater() {
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 1) },
      uDeep: { value: new THREE.Color('#0b4d73') }, uShallow: { value: new THREE.Color('#1f9fb4') }, uSky: { value: new THREE.Color('#b9d6e6') }, uLight: { value: 1 },
    }]),
    vertexShader: `varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float uTime; uniform vec3 uSun; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uSky; uniform float uLight; varying vec3 vW;
#include <fog_pars_fragment>
float hh(vec2 p){ return sin(p.x*0.21+uTime*1.1)*0.5 + sin(p.y*0.17-uTime*0.9)*0.5 + sin((p.x+p.y)*0.43+uTime*1.7)*0.25 + sin((p.x*0.9-p.y*1.3)*0.9-uTime*2.3)*0.12 + sin((p.x*2.1+p.y*1.7)*1.3+uTime*3.1)*0.05; }
void main(){
  vec2 p = vW.xz; float e = 0.4;
  vec3 n = normalize(vec3(hh(p-vec2(e,0.0))-hh(p+vec2(e,0.0)), 2.4, hh(p-vec2(0.0,e))-hh(p+vec2(0.0,e))));
  vec3 V = normalize(cameraPosition - vW);
  float fr = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  float shore = smoothstep(340.0, 296.0, vW.z);
  vec3 base = mix(uDeep, uShallow, shore*0.7);
  vec3 col = mix(base, uSky, 0.1 + fr*0.5) * uLight;
  vec3 Rr = reflect(-V, n);
  float sp = pow(max(dot(Rr, normalize(uSun)), 0.0), 220.0);
  col += mix(vec3(0.55,0.65,1.0), vec3(1.0,0.86,0.62), uLight)*sp*3.0*(0.25+0.75*uLight);
  float foam = smoothstep(297.5, 294.6, vW.z) * (0.6 + 0.4*sin(uTime*2.0 + vW.x*0.3));
  col = mix(col, vec3(0.92,0.95,0.96)*(0.2+0.8*uLight), foam*0.55);
  gl_FragColor = vec4(col, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`,
    fog: true,
  });
}
