// Zarga: a fictional Tunisian coastal city, built procedurally.
import * as THREE from 'three';
import { G } from './game.js';
import { R, box, cyl, sph, cone, paint, merge, planarUV, pick, range, clamp, TAU } from './util.js';
import * as T from './textures.js';

export const LINES = [-280, -200, -120, -40, 40, 120, 200, 280];
export const HALF_ROAD = 6;
export const SEA_Z = 294;
export const MEDINA = { x0: -274, x1: -126, z0: -274, z1: -126 };
export const PIER = { x0: -204, x1: -196, z1: 348 };
export const BLOCKS = [-240, -160, -80, 0, 80, 160, 240];

export const PLACES = {
  cafe: { name: 'Café El Bahja', x: 0, z: 278 },
  souk: { name: 'Souk El Blat', x: -117, z: -160 },
  medinaGate: { name: 'Bab El Bhar (Médina)', x: -200, z: -116 },
  medinaEast: { name: 'Bab Jedid (Médina)', x: -117, z: -200 },
  station: { name: 'Station Louage', x: 80, z: -232 },
  sidi: { name: 'Sidi Bahri', x: 197, z: 197 },
  port: { name: 'Port de Zarga', x: -200, z: 283 },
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

export function buildWorld(scene) {
  const W = { colliders: new Colliders(), nodes: new Map(), edges: [], blocks: [], parked: [], givers: {}, jasmins: [], flags: [], boats: [], mapRects: [], pedBlocks: [] };
  const C = W.colliders;
  const aniso = Math.min(8, G.maxAniso);
  const std = (o) => new THREE.MeshStandardMaterial(o);

  // ---------- materials ----------
  const M = {
    wb: std({ map: T.facade('wb'), roughness: 0.92 }), wg: std({ map: T.facade('wg'), roughness: 0.92 }),
    oc: std({ map: T.facade('oc'), roughness: 0.94 }), mo: std({ map: T.facade('mo'), roughness: 0.9 }),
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
    marks: std({ color: 0xf1efe6, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };
  W.M = M;
  for (const m of Object.values(M)) if (m.map) m.map.anisotropy = aniso;
  const A = { wb: [], wg: [], oc: [], mo: [], roof: [], trim: [], doors: [], signs: [], road: [], side: [], cobble: [], grass: [], stone: [], wood: [], marks: [], sand: [] };
  const palms = [], trees = [], lamps = [], bougain = [];
  const awnings = [[], [], []];
  const AWN = [T.stripes('#c8281f', '#f4efe3'), T.stripes('#1f6e46', '#f4efe3'), T.stripes('#1d58a8', '#f4efe3')].map((t) => std({ map: t, roughness: 0.8, side: THREE.DoubleSide }));
  const mapBld = [];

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
    mapBld.push([x - w / 2, z - d / 2, w, d, opt.mapColor || (kind === 'oc' ? '#b99a68' : '#cfc3a8')]);
    // roof clutter: water tanks + satellite dishes, very Tunisian
    if (!opt.noClutter && w > 5 && d > 5) {
      if (R() < 0.6) A.trim.push(cyl(0.5, 0.5, 1.2, 10, x + range(-w / 3, w / 3), h + 0.6, z + range(-d / 3, d / 3), R() < 0.5 ? '#f4f4f2' : '#2d2d30'));
      if (R() < 0.55) { const gx = x + range(-w / 3, w / 3), gz = z + range(-d / 3, d / 3); const gd = new THREE.CylinderGeometry(0.55, 0.06, 0.2, 12); gd.rotateX(-1.0); gd.rotateY(range(0, TAU)); gd.translate(gx, h + 1.0, gz); A.trim.push(paint(gd, '#ededea'), cyl(0.04, 0.04, 0.9, 5, gx, h + 0.45, gz, '#888')); }
      if (opt.dome) { const dg = new THREE.SphereGeometry(Math.min(w, d) * 0.22, 14, 7, 0, TAU, 0, Math.PI / 2); dg.translate(x + range(-1, 1), h, z + range(-1, 1)); A.trim.push(paint(dg, '#f7f6f2')); }
    }
    return h;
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
    A.trim.push(box(w + 0.3, h + 0.3, 0.15, x - Math.sin(ry) * 0.09, y, z - Math.cos(ry) * 0.09, '#3a3a3a', ry));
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
    const g = new THREE.PlaneGeometry(2600, 1300); g.rotateX(-Math.PI / 2); g.translate(0, 0, SEA_Z - 650); planarUV(g, 1 / 10);
    const m = new THREE.Mesh(g, M.sand); m.receiveShadow = true; scene.add(m);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000).rotateX(-Math.PI / 2).translate(0, -0.7, SEA_Z + 1490), makeWater());
    scene.add(sea); W.water = sea;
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
    A.trim.push(cyl(1.6, 2.0, 12, 16, lx, 6, lz, '#f4f2ec'), cyl(1.62, 1.82, 1.6, 16, lx, 4, lz, '#c9302c'), cyl(1.52, 1.62, 1.6, 16, lx, 9, lz, '#c9302c'),
      cyl(2.3, 2.3, 0.3, 16, lx, 12.2, lz, '#2a2a2a'), cyl(1.0, 1.0, 1.8, 12, lx, 13.2, lz, '#ffeeaa'), cone(1.3, 1.4, 12, lx, 14.8, lz, '#c9302c'));
    C.add(lx - 2, lx + 2, lz - 2, lz + 2, 'b').h = 14;
    W.lighthouse = new THREE.PointLight(0xffe2a0, 0, 60); W.lighthouse.position.set(lx, 13.2, lz); scene.add(W.lighthouse);
    flag(-196.8, PIER.z1 - 9, 7);
    // boats
    const hull = (() => {
      const s = new THREE.Shape(); s.moveTo(-1.1, -3); s.lineTo(1.1, -3); s.lineTo(1.2, 1.5); s.quadraticCurveTo(0, 3.6, -1.2, 1.5); s.closePath();
      const e = new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: false }); e.rotateX(Math.PI / 2); e.translate(0, 0.6, 0);
      return e;
    })();
    const boatCols = ['#1d5fb0', '#e0e0dc', '#2c7a4b', '#c9302c', '#e2b21c'];
    for (let i = 0; i < 8; i++) {
      const side = i % 2 ? 1 : -1, bz = SEA_Z + 9 + Math.floor(i / 2) * 9;
      const hg = paint(hull.clone(), boatCols[i % 5]);
      const parts = [hg, box(2.2, 0.15, 5.2, 0, 0.62, 0, '#f4efe2'), box(1.2, 1.0, 1.4, 0, 1.2, -0.8, '#ffffff'), cyl(0.05, 0.05, 4, 6, 0, 2.6, 0.8, '#6b5a43')];
      const m = new THREE.Mesh(merge(parts), M.trim); m.castShadow = true;
      m.position.set(-200 + side * 7.5, -0.5, bz); m.rotation.y = range(-0.2, 0.2) + (side < 0 ? 0 : Math.PI);
      scene.add(m); W.boats.push({ m, ph: R() * 6, y: -0.5 });
    }
    // mountains (Djebel Zarga) and an island offshore
    const mg = [];
    const mtn = (x, z, r, h, c) => { const g3 = new THREE.ConeGeometry(r, h, 9, 3); const p = g3.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < h / 2 - 0.1) { p.setX(i, p.getX(i) * range(0.85, 1.15)); p.setZ(i, p.getZ(i) * range(0.85, 1.15)); p.setY(i, p.getY(i) + range(-h * 0.06, h * 0.06)); } g3.translate(x, h / 2 - 4, z); mg.push(paint(g3, c)); };
    for (let i = 0; i < 26; i++) { const a = -Math.PI + (i / 25) * Math.PI; const r = range(620, 900); mtn(Math.cos(a) * r * 1.2, Math.sin(a) * r * 0.9 - 120, range(120, 220), range(60, 150), pick(['#8d8a62', '#7b7a55', '#9a8f68', '#6f7350'])); }
    mtn(-420, -760, 200, 230, '#7d7b58'); mtn(-300, -790, 170, 200, '#86835e');
    mtn(520, 1300, 160, 110, '#7d7b58'); mtn(620, 1350, 90, 70, '#86835e');
    const mm = new THREE.Mesh(merge(mg), std({ vertexColors: true, flatShading: true, roughness: 1 }));
    scene.add(mm);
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
  const kindFor = (st) => { const l = KINDS[st] || KINDS.res; let r = R(); for (const [k, p] of l) { if ((r -= p) <= 0) return k; } return l[0][0]; };
  const FLOORS = { downtown: [3, 7], sidi: [1, 2], res: [2, 4], port: [2, 3] };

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
      const floors = fa + Math.floor(R() * (fb - fa + 1));
      const kind = kindFor(st);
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
      default: fillLot(cx, cz, st === 'port' ? 'port' : st);
    }
    if (st === 'sidi') for (const [px, pz] of [[-32.4, -32.4], [32.4, -32.4], [-32.4, 32.4], [32.4, 32.4]]) palm(cx + px, cz + pz, 0.9);
  }
  // avenue palms (x = 40) and ficus (z = 40)
  for (let z = -272; z <= 272; z += 16) { if (Math.abs(((z + 280) % 80) - 40) > 31) continue; palm(33.4, z); palm(46.6, z); }
  for (let x = -272; x <= 272; x += 15) { if (Math.abs(((x + 280) % 80) - 40) > 31) continue; tree(x, 33.4, 1); tree(x, 46.6, 1); }
  // corniche palms
  for (let x = -284; x <= 284; x += 12) { if ((x > -214 && x < -186) || (x > -16 && x < 16)) continue; palm(x, 288.6, 1.05); }

  function buildPlace(cx, cz) {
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
  const kilims = [];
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
  }
  if (bougain.length) {
    const bm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std({ color: 0xffffff, flatShading: true, roughness: 0.9 }), bougain.length);
    const cc = new THREE.Color();
    bougain.forEach(([x, y, z, s], i) => { dummy.position.set(x, y, z); dummy.rotation.set(R(), R(), R()); dummy.scale.set(s * 1.4, s, s * 0.6); dummy.updateMatrix(); bm.setMatrixAt(i, dummy.matrix); bm.setColorAt(i, cc.set(pick(['#c2185b', '#d81b60', '#ad1457', '#e04a8a']))); });
    bm.castShadow = true; scene.add(bm);
  }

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
  W.zoneName = (x, z) => {
    if (x > MEDINA.x0 && x < MEDINA.x1 && z > MEDINA.z0 && z < MEDINA.z1) return 'La Médina';
    if (z > 286) return x < -120 ? 'Port de Zarga' : 'La Corniche';
    const near = (b, r = 40) => Math.abs(x - b[0]) < r && Math.abs(z - b[1]) < r;
    if (near([-80, -160])) return 'Souk El Blat';
    if (near([80, -240])) return 'Station Louage';
    if (near([160, -80])) return 'Garage Lamine';
    if (near([0, 0])) return "Place de l'Horloge";
    if (near([-80, 80])) return 'Jardin El Yasmine';
    if (x > 120 && z > 120) return 'Sidi Bahri';
    if (z > 200) return x < -120 ? 'Port de Zarga' : 'La Corniche';
    if (Math.abs(x) <= 120 && Math.abs(z) <= 120) return 'Centre-ville';
    return x < 0 ? 'Hay Ezzitoun' : 'Hay El Fell';
  };
  // nearest point on a road lane (used for spawning)
  W.randomRoadPoint = (r = R) => { const [a, b] = W.edges[Math.floor(r() * W.edges.length)]; const t = 0.2 + r() * 0.6; return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, a, b }; };
  W.update = (dt, t) => {
    W.water.material.uniforms.uTime.value = t;
    for (const b of W.boats) { b.m.position.y = b.y + Math.sin(t * 1.3 + b.ph) * 0.12; b.m.rotation.z = Math.sin(t * 0.9 + b.ph) * 0.04; }
    for (const f of W.flags) {
      const p = f.mesh.geometry.attributes.position, base = f.base;
      for (let i = 0; i < p.count; i++) { const x = base[i * 3] + 1.2; p.setZ(i, Math.sin(x * 2.3 - t * 5) * 0.14 * x / 2.4); }
      p.needsUpdate = true;
    }
  };

  // ---------- base map ----------
  const s = 0.8, mc = document.createElement('canvas'); mc.width = 512; mc.height = 560;
  W.map = { canvas: mc, s, ox: 320, oz: 320, X: (x) => (x + 320) * s, Y: (z) => (z + 320) * s };
  const x = mc.getContext('2d');
  x.fillStyle = '#c9b48a'; x.fillRect(0, 0, 512, 560);
  x.fillStyle = '#2f7fb0'; x.fillRect(0, W.map.Y(SEA_Z), 512, 560);
  for (const [a, b, w, d, c] of W.mapRects.filter((r) => r[4] !== '#5a5b61')) { x.fillStyle = c; x.fillRect(W.map.X(a), W.map.Y(b), w * s, d * s); }
  x.fillStyle = '#e3d8c2'; x.fillRect(W.map.X(-300), W.map.Y(286), 600 * s, 8 * s);
  for (const [a, b, w, d, c] of mapBld) { x.fillStyle = c; x.fillRect(W.map.X(a), W.map.Y(b), w * s, d * s); }
  for (const [a, b, w, d, c] of W.mapRects.filter((r) => r[4] === '#5a5b61')) { x.fillStyle = c; x.fillRect(W.map.X(a), W.map.Y(b), w * s, d * s); }
  x.fillStyle = '#9a8f7c'; x.fillRect(W.map.X(PIER.x0), W.map.Y(SEA_Z), 8 * s, (PIER.z1 - SEA_Z) * s);
  return W;
}

function makeWater() {
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 1) },
      uDeep: { value: new THREE.Color('#0b4d73') }, uShallow: { value: new THREE.Color('#1f9fb4') }, uSky: { value: new THREE.Color('#b9d6e6') },
    }]),
    vertexShader: `varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float uTime; uniform vec3 uSun; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uSky; varying vec3 vW;
#include <fog_pars_fragment>
float hh(vec2 p){ return sin(p.x*0.21+uTime*1.1)*0.5 + sin(p.y*0.17-uTime*0.9)*0.5 + sin((p.x+p.y)*0.43+uTime*1.7)*0.25 + sin((p.x*0.9-p.y*1.3)*0.9-uTime*2.3)*0.12 + sin((p.x*2.1+p.y*1.7)*1.3+uTime*3.1)*0.05; }
void main(){
  vec2 p = vW.xz; float e = 0.4;
  vec3 n = normalize(vec3(hh(p-vec2(e,0.0))-hh(p+vec2(e,0.0)), 2.4, hh(p-vec2(0.0,e))-hh(p+vec2(0.0,e))));
  vec3 V = normalize(cameraPosition - vW);
  float fr = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  float shore = smoothstep(340.0, 296.0, vW.z);
  vec3 base = mix(uDeep, uShallow, shore*0.7);
  vec3 col = mix(base, uSky, 0.12 + fr*0.7);
  vec3 Rr = reflect(-V, n);
  float sp = pow(max(dot(Rr, normalize(uSun)), 0.0), 220.0);
  col += vec3(1.0,0.86,0.62)*sp*3.0;
  float foam = smoothstep(297.5, 294.6, vW.z) * (0.6 + 0.4*sin(uTime*2.0 + vW.x*0.3));
  col = mix(col, vec3(0.92,0.95,0.96), foam*0.55);
  gl_FragColor = vec4(col, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`,
    fog: true,
  });
}
