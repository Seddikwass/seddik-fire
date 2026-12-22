// HUD: money, zone, objective, minimap, speedometer, dialogs, bubbles, maps
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { GOVS, OUTLINE, REGIONS } from './governorates.js';
import { PLACES } from './world.js';
import { input } from './input.js';
import { STATIONS } from './audio.js';

const $ = (id) => document.getElementById(id);
export const FARE = 10;
export const REG_FARE = 5;
const v3 = new THREE.Vector3();

export class Hud {
  constructor(W) {
    this.W = W; this.travel = false;
    { const V = W.ville || { name: 'Gabès', ar: 'قابس' }, t = $('bigmap-title'); if (t) t.innerHTML = `${V.name} <span>${V.ar}</span>`; }
    this.el = { money: $('money'), zone: $('zone'), obj: $('objective'), timer: $('timer'), meter: $('meter'), prompt: $('prompt'), speed: $('speed'), toast: $('toasts'), banner: $('banner'), wanted: $('wanted'), dialog: $('dialog'), bubbles: $('bubbles'), radio: $('radio') };
    this.mini = $('minimap'); this.mctx = this.mini.getContext('2d');
    this.bubblesList = []; this.target = null; this.blips = []; this.lastMoney = -1; this.dlg = null;
    this.big = $('bigmap'); this.tun = $('tunisie');
    this.moneyText(G.save.money);
    this.buildTunisia();
  }
  moneyText(v) { this.el.money.textContent = `${v} DT`; }
  moneyChange(n) {
    this.moneyText(G.save.money);
    if (!n) return;
    const s = document.createElement('div'); s.className = 'mdelta ' + (n > 0 ? 'pos' : 'neg'); s.textContent = (n > 0 ? '+' : '') + n + ' DT';
    this.el.money.parentElement.appendChild(s); setTimeout(() => s.remove(), 1800);
  }
  objective(t) { this.el.obj.innerHTML = t || ''; this.el.obj.hidden = !t; }
  timer(sec) { if (sec == null) { this.el.timer.hidden = true; return; } this.el.timer.hidden = false; const s = Math.max(0, Math.ceil(sec)); this.el.timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; this.el.timer.classList.toggle('low', s <= 10); }
  meter(label, v) { if (v == null) { this.el.meter.hidden = true; return; } this.el.meter.hidden = false; this.el.meter.innerHTML = `<span>${label}</span><b><i style="width:${Math.round(v * 100)}%;background:${v > 0.6 ? '#3fbf6a' : v > 0.3 ? '#e3b21c' : '#d6402c'}"></i></b>`; }
  prompt(t) {
    if (t === this._p) return; this._p = t; this.el.prompt.innerHTML = t || ''; this.el.prompt.hidden = !t;
    if (t && input.touch) for (const k of this.el.prompt.querySelectorAll('kbd')) { // on a phone, tap the key in the hint
      const code = { E: 'KeyE', V: 'KeyV', F: 'KeyF', H: 'KeyH', R: 'KeyR', T: 'KeyT', K: 'KeyK', X: 'KeyX', N: 'KeyN', M: 'KeyM', G: 'KeyG' }[k.textContent.trim()];
      if (code) k.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); input.pressed.add(code); });
    }
  }
  toast(title, sub = '', kind = '') {
    const d = document.createElement('div'); d.className = 'toast ' + kind; d.innerHTML = `<b>${title}</b>${sub ? `<span>${sub}</span>` : ''}`;
    this.el.toast.appendChild(d); setTimeout(() => d.classList.add('out'), 3600); setTimeout(() => d.remove(), 4200);
  }
  // car radio banner: station name, genre and the (made-up) song playing
  radio(st, again = false) {
    const el = document.getElementById('radio'); if (!el) return;
    if (typeof st === 'number') st = STATIONS[st];
    clearTimeout(this._rt);
    if (!st) { el.innerHTML = '<b>Radio éteinte</b>'; } else {
      const tr = G.sfx && G.sfx.track ? G.sfx.track() : st.tracks[0];
      el.innerHTML = `<small>${again ? 'Radio' : STATIONS.indexOf(st) + 1 + ' / ' + STATIONS.length}</small><b>${st.name}</b><span>${st.genre}</span><em>« ${tr[0]} » · ${tr[1]}</em>`;
    }
    el.hidden = false; el.classList.remove('out');
    this._rt = setTimeout(() => { el.classList.add('out'); this._rt = setTimeout(() => { el.hidden = true; el.classList.remove('out'); }, 500); }, st ? 4500 : 1500);
  }
  chapter(num, title, sub = '', ms = 4200) {
    const el = document.getElementById('chapter'); if (!el) return Promise.resolve();
    el.innerHTML = `<small>${num}</small><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}<i></i>`;
    el.hidden = false; el.classList.remove('out'); void el.offsetWidth; el.classList.add('in');
    if (G.sfx && G.sfx.ok) G.sfx.ok();
    return new Promise((res) => { setTimeout(() => { el.classList.add('out'); setTimeout(() => { el.hidden = true; el.classList.remove('in', 'out'); res(); }, 700); }, ms); });
  }
  // écran de fin de mission (à la GTA) : titre, statistiques, médaille
  missionResult(ok, title, rows = [], medal = null, reason = '') {
    let el = document.getElementById('mresult');
    if (!el) { el = document.createElement('div'); el.id = 'mresult'; document.body.appendChild(el); }
    const M = { or: ['🥇', 'Or'], argent: ['🥈', 'Argent'], bronze: ['🥉', 'Bronze'] }[medal];
    el.className = ok ? 'ok' : 'ko';
    el.innerHTML = `<div class="mr-band"><small>${ok ? 'نجحت المهمة' : 'فشلت المهمة'}</small><h2>${ok ? 'Mission réussie' : 'Mission ratée'}</h2><p>${title}</p></div>
      ${ok ? `<ul>${rows.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join('')}</ul>${M ? `<div class="mr-medal">${M[0]} <b>Médaille ${M[1]}</b></div>` : ''}` : `<p class="mr-why">${reason}</p><p class="mr-hint">Retourne voir la personne qui t’a confié la mission pour réessayer.</p>`}`;
    el.hidden = false; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); document.body.classList.add('mresult-on');
    clearTimeout(this._mr); this._mr = setTimeout(() => { el.classList.remove('show'); document.body.classList.remove('mresult-on'); setTimeout(() => { el.hidden = true; }, 600); }, ok ? 6500 : 4500);
  }
  banner(big, small = '', color = '#f2c21b') {
    if (big === 'Mission réussie' || big === 'Mission ratée') return; // remplacés par l'écran de fin de mission
    const b = this.el.banner; b.innerHTML = `<h2 style="color:${color}">${big}</h2><p>${small}</p>`; b.hidden = false; b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
    clearTimeout(this._bt); this._bt = setTimeout(() => { b.hidden = true; }, 4200);
  }
  wanted(n) { this.el.wanted.innerHTML = n ? '<span>Police</span>' + '★'.repeat(n) + '<em>' + '★'.repeat(5 - n) + '</em>' : ''; this.el.wanted.classList.toggle('on', n > 0); this.el.wanted.classList.toggle('hot', n >= 4); this.el.wanted.classList.toggle('lost', !!(G.police && G.police.calm > 0.5)); }
  bubble(obj, ar, fr, dur = 3) {
    const d = document.createElement('div'); d.className = 'bubble'; d.innerHTML = `<b>${ar}</b><span>${fr}</span>`;
    this.el.bubbles.appendChild(d); this.bubblesList.push({ obj, d, t: dur });
    if (this.bubblesList.length > 5) { const o = this.bubblesList.shift(); o.d.remove(); }
  }
  // Dialog: lines = [[speaker, derja, french], ...]. Resolves when finished.
  dialog(lines, onLine) {
    return new Promise((res) => {
      let i = 0; const box = this.el.dialog;
      const show = () => {
        const [who, ar, fr] = lines[i];
        box.innerHTML = `<h4>${who}</h4>${ar ? `<p class="ar">${ar}</p>` : ''}<p class="fr">${fr}</p><small>${input.touch ? 'Touche pour continuer' : 'E / Espace pour continuer'} · ${i + 1}/${lines.length}</small>`;
        box.classList.remove('line'); void box.offsetWidth; box.classList.add('line');
        if (onLine) onLine(who);
      };
      box.hidden = false; document.body.classList.add('cine'); show();
      this.dlg = () => { i++; if (i >= lines.length) { box.hidden = true; this.dlg = null; document.body.classList.remove('cine'); if (onLine) onLine(null); res(); } else show(); };
      box.onclick = () => this.dlg && this.dlg();
    });
  }
  setTarget(t) { this.target = t; }
  update(dt, camera, player) {
    if (this.dlg && input.hit('KeyE', 'KeyF', 'Space', 'Enter')) this.dlg();
    const p = player.vehicle ? player.vehicle.pos : player.pos;
    const z = this.W.zoneName(p.x, p.z); if (z !== this._z) { this._z = z; this.el.zone.textContent = z; this.el.zone.classList.remove('flash'); void this.el.zone.offsetWidth; this.el.zone.classList.add('flash'); }
    if (player.vehicle) {
      const v = player.vehicle, hp = Math.round(v.hp ?? 100);
      this.el.speed.hidden = false; this.el.speed.innerHTML = `<b>${Math.round(v.speed * 3.6)}</b><span>km/h</span><em>${v.def.name}${v.owned != null ? ' · à toi' : ''}</em><i class="hp" title="État de la voiture"><u style="width:${hp}%;background:${hp > 60 ? '#3fbf6a' : hp > 25 ? '#e3b21c' : '#d6402c'}"></u></i>`;
    } else this.el.speed.hidden = true;
    // bubbles
    const w = innerWidth, h = innerHeight;
    for (let i = this.bubblesList.length - 1; i >= 0; i--) {
      const b = this.bubblesList[i]; b.t -= dt;
      if (b.t <= 0 || !b.obj.parent) { b.d.remove(); this.bubblesList.splice(i, 1); continue; }
      b.obj.getWorldPosition(v3); v3.y += 2.3; const d2 = v3.distanceToSquared(camera.position); v3.project(camera);
      const vis = v3.z < 1 && d2 < 60 * 60 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1;
      b.d.style.display = vis ? '' : 'none';
      if (vis) b.d.style.transform = `translate(-50%,-100%) translate(${(v3.x * 0.5 + 0.5) * w}px,${(-v3.y * 0.5 + 0.5) * h}px)`;
      b.d.style.opacity = Math.min(1, b.t * 2);
    }
    this.drawMini(camera, player, p);
    if (input.hit('KeyM')) this.toggleBig();
    if (input.hit('KeyN')) this.toggleTunisia();
    if (!this.big.hidden) this.drawBig(p);
  }
  drawMini(camera, player, p) {
    // GTA-style radar: rounded rectangle, north follows the camera, sunset rim
    const c = this.mctx, S = this.mini.width, H = this.mini.height, m = this.W.map, k = S / 250, zoom = (player.vehicle ? 1.15 : 1.75) * k * (0.8 / m.s);
    const yaw = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); // camera looks along -yaw
    const rr = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
    const cx = S / 2, cy = H * 0.62; // the player sits low: more road ahead
    c.save(); c.clearRect(0, 0, S, H);
    rr(3, 3, S - 6, H - 6, 18 * k); c.clip();
    c.fillStyle = '#1f6f99'; c.fillRect(0, 0, S, H);
    c.translate(cx, cy); c.scale(zoom, zoom); c.rotate(yaw);
    c.drawImage(m.canvas, -m.X(p.x), -m.Y(p.z));
    const dot = (x, z, col, r = 3.5) => { c.fillStyle = col; c.beginPath(); c.arc(m.X(x) - m.X(p.x), m.Y(z) - m.Y(p.z), r / zoom * 1.4 * k, 0, Math.PI * 2); c.fill(); };
    if (G.gps) G.gps.draw(c, (x) => m.X(x) - m.X(p.x), (z) => m.Y(z) - m.Y(p.z), 3.2 / zoom * k);
    for (const b of [...this.blips, ...(G.garage ? G.garage.blips() : []), ...(G.stunts ? G.stunts.blips() : [])]) dot(b.x, b.z, b.color, b.r || 3.5);
    if (G.gps && G.gps.waypoint && !this.target) dot(G.gps.waypoint.x, G.gps.waypoint.z, '#b05cff', 5);
    // cônes de vision de la police sur le radar (comme dans GTA) : sors du cône pour te faire oublier
    for (const v of G.police && G.police.level ? G.police.cars : []) {
      const cx2 = m.X(v.pos.x) - m.X(p.x), cy2 = m.Y(v.pos.z) - m.Y(p.z), R = 42 * m.s, a0 = Math.PI / 2 - v.h;
      const g2 = c.createRadialGradient(cx2, cy2, 0, cx2, cy2, R); g2.addColorStop(0, 'rgba(90,130,255,.42)'); g2.addColorStop(1, 'rgba(90,130,255,0)');
      c.fillStyle = g2; c.beginPath(); c.moveTo(cx2, cy2); c.arc(cx2, cy2, R, a0 - 0.55, a0 + 0.55); c.closePath(); c.fill();
    }
    for (const c2 of G.weapons ? G.weapons.cops : []) if (!c2.down) dot(c2.c.root.position.x, c2.c.root.position.z, '#4d7cff', 2.4);
    for (const v of G.police ? G.police.cars : []) dot(v.pos.x, v.pos.z, Math.floor(G.time * 4) % 2 ? '#2a5cff' : '#ff3030', 3);
    if (this.target) dot(this.target.x, this.target.z, '#ffd166', 5);
    c.restore();
    // soft inner shade + target arrow on the rim when off-screen
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(8,5,16,.35)'); gr.addColorStop(0.3, 'rgba(8,5,16,0)'); gr.addColorStop(0.85, 'rgba(8,5,16,0)'); gr.addColorStop(1, 'rgba(8,5,16,.3)');
    c.save(); rr(3, 3, S - 6, H - 6, 18 * k); c.clip(); c.fillStyle = gr; c.fillRect(0, 0, S, H); c.restore();
    if (this.target) {
      const dx = this.target.x - p.x, dz = this.target.z - p.z, a = Math.atan2(dx, dz) - Math.atan2(p.x - camera.position.x, p.z - camera.position.z);
      const d = Math.hypot(dx, dz) * m.s * zoom, ux = -Math.sin(a), uy = -Math.cos(a);
      const tx = ux > 0 ? (S - 12 - cx) / ux : ux < 0 ? (12 - cx) / ux : 1e9, ty = uy > 0 ? (H - 12 - cy) / uy : uy < 0 ? (12 - cy) / uy : 1e9, t = Math.min(tx, ty);
      if (d > t) { c.fillStyle = '#ffd166'; c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(cx + ux * t, cy + uy * t, 6 * k, 0, Math.PI * 2); c.fill(); c.stroke(); }
    }
    // player arrow
    const hd = player.vehicle ? player.vehicle.h : player.heading;
    const rel = hd - Math.atan2(p.x - camera.position.x, p.z - camera.position.z);
    c.save(); c.translate(cx, cy); c.scale(k, k); c.rotate(-rel); c.fillStyle = '#fff'; c.strokeStyle = '#ff3d6e'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(0, -9); c.lineTo(7, 7); c.lineTo(0, 3); c.lineTo(-7, 7); c.closePath(); c.fill(); c.stroke(); c.restore();
    // rim: thin white line with a sunset accent at the bottom
    c.lineWidth = 2.5 * k; c.strokeStyle = 'rgba(255,255,255,.75)'; rr(3, 3, S - 6, H - 6, 18 * k); c.stroke();
    const rg = c.createLinearGradient(0, 0, S, 0); rg.addColorStop(0, '#ff3d6e'); rg.addColorStop(0.55, '#ff8a3d'); rg.addColorStop(1, '#ffd166');
    c.fillStyle = rg; c.fillRect(22 * k, H - 6, S - 44 * k, 3.5 * k);
  }
  toggleBig(force) {
    this.big.hidden = force === undefined ? !this.big.hidden : !force; this.tun.hidden = true;
    G.paused = !this.big.hidden;
  }
  drawBig(p) {
    const cv = this.big.querySelector('canvas'), c = cv.getContext('2d'), m = this.W.map;
    if (!this._bigInit) {
      this._bigInit = true; cv.width = m.canvas.width; cv.height = m.canvas.height;
      // click (or tap) the map to set a waypoint; click it again to remove it
      cv.addEventListener('click', (e) => {
        if (!G.gps) return;
        const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * cv.width / m.s - m.ox, z = (e.clientY - r.top) / r.height * cv.height / m.s - m.oz;
        const w = G.gps.waypoint;
        if (w && Math.hypot(w.x - x, w.z - z) < 14) { G.gps.waypoint = null; this.toast('Repère retiré', ''); }
        else { G.gps.waypoint = { x, z }; G.gps.t = 0; this.toast('Repère placé', this.target ? 'Le GPS suit d’abord la mission en cours.' : 'Suis la ligne violette.'); }
      });
    }
    c.drawImage(m.canvas, 0, 0);
    const f = m.s / 0.8; c.save(); // (la carte est plus détaillée : on agrandit textes et repères d'autant)
    c.font = `bold ${Math.round(11 * f)}px Cairo, sans-serif`; c.textAlign = 'center';
    for (const k in PLACES) { const q = PLACES[k]; c.fillStyle = 'rgba(0,0,0,.55)'; const tw = c.measureText(q.name).width + 8 * f; c.fillRect(m.X(q.x) - tw / 2, m.Y(q.z) - 9 * f, tw, 14 * f); c.fillStyle = '#fff'; c.fillText(q.name, m.X(q.x), m.Y(q.z) + 2); }
    if (G.gps) G.gps.draw(c, m.X, m.Y, 4 * f);
    for (const b of [...this.blips, ...(G.garage ? G.garage.blips() : []), ...(G.stunts ? G.stunts.blips() : [])]) { c.fillStyle = b.color; c.beginPath(); c.arc(m.X(b.x), m.Y(b.z), 4 * f, 0, 7); c.fill(); }
    if (G.weapons && G.weapons.shop && G.save.done.brik) { const q = G.weapons.shop; c.font = `${Math.round(16 * f)}px sans-serif`; c.fillText('🔫', m.X(q.x), m.Y(q.z)); }
    if (G.gps && G.gps.waypoint) { const w = G.gps.waypoint; c.fillStyle = '#b05cff'; c.strokeStyle = '#fff'; c.lineWidth = 2 * f; c.beginPath(); c.moveTo(m.X(w.x), m.Y(w.z)); c.lineTo(m.X(w.x) - 7 * f, m.Y(w.z) - 16 * f); c.lineTo(m.X(w.x) + 7 * f, m.Y(w.z) - 16 * f); c.closePath(); c.fill(); c.stroke(); }
    if (this.target) { c.fillStyle = '#f2c21b'; c.beginPath(); c.arc(m.X(this.target.x), m.Y(this.target.z), 7 * f, 0, 7); c.fill(); }
    c.fillStyle = '#c8102e'; c.strokeStyle = '#fff'; c.lineWidth = 2 * f; c.beginPath(); c.arc(m.X(p.x), m.Y(p.z), 6 * f, 0, 7); c.fill(); c.stroke();
    c.restore();
  }
  // ---- Carte de Tunisie: the 24 governorates ----
  buildTunisia() {
    const cv = this.tun.querySelector('canvas'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
    const lon0 = 7.3, lon1 = 11.8, lat0 = 30.1, lat1 = 37.5;
    const X = (lon) => 20 + (lon - lon0) / (lon1 - lon0) * (W - 40), Y = (lat) => 14 + (lat1 - lat) / (lat1 - lat0) * (H - 28);
    this.tunXY = { X, Y };
    const draw = (sel) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = '#e9dcc0'; c.strokeStyle = '#8a6a3a'; c.lineWidth = 2; c.beginPath();
      OUTLINE.forEach(([la, lo], i) => (i ? c.lineTo(X(lo), Y(la)) : c.moveTo(X(lo), Y(la)))); c.closePath(); c.fill(); c.stroke();
      GOVS.forEach((g, i) => {
        const on = i === sel; c.fillStyle = on ? '#c8102e' : '#1d5fb0'; c.beginPath(); c.arc(X(g.lon), Y(g.lat), on ? 7 : 5, 0, 7); c.fill();
        c.font = (on ? 'bold 13px' : '11px') + ' Cairo, sans-serif'; c.fillStyle = '#2a1d10'; c.textAlign = 'left'; c.fillText(g.fr, X(g.lon) + 8, Y(g.lat) + 4);
      });
      // Gabès, la ville de Seddik : étoile dorée + ses régions
      { const hx = X(10.10), hy = Y(33.88); c.fillStyle = '#f2c21b'; c.strokeStyle = '#2a1d10'; c.lineWidth = 1.5; c.beginPath();
        for (let k = 0; k < 10; k++) { const r = k % 2 ? 4 : 10, a = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(hx + Math.cos(a) * r, hy + Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke();
        c.font = 'italic bold 11px Cairo, sans-serif'; c.fillStyle = '#7a5200'; c.fillText('ta ville', hx + 9, hy + 16);
        for (const r of REGIONS) { c.fillStyle = '#ff8a3d'; c.beginPath(); c.arc(X(r.lon), Y(r.lat), 3.5, 0, 7); c.fill(); c.font = '10px Cairo, sans-serif'; c.fillStyle = '#7a3a10'; c.fillText(r.fr, X(r.lon) + 6, Y(r.lat) + 3); } }
    };
    const list = this.tun.querySelector('ul'), card = this.tun.querySelector('article');
    const select = (i) => {
      draw(i); const g = GOVS[i];
      const home = g.id === 'gabes', cur = G.ville ? G.ville.id : 'zarga';
      const here = home ? cur === 'zarga' : cur === g.id, vu = home || (G.save.visited && G.save.visited[g.id]), fait = G.save.local && G.save.local[g.id];
      const etat = here ? 'Tu es ici.' : vu ? `Déjà visité${fait ? ', spécialité livrée' : ''}.` : 'Pas encore visité.';
      const go = !this.travel ? `<p class="soon">Pour y aller : va à pied à la station louage et appuie sur <kbd>V</kbd> (ou app Régions du téléphone).</p>`
        : home ? (here ? '' : '<button class="go home" data-go="zarga">Rentrer à Gabès · gratuit</button>')
          : here ? '' : `<button class="go" data-go="${g.id}">Partir en louage pour ${g.fr} · ${FARE} DT</button>`;
      const regs = home && this.travel ? REGIONS.filter((r) => r.id !== cur).map((r) => `<button class="go reg" data-go="${r.id}">${r.icon} ${r.fr} · ${REG_FARE} DT</button>`).join('') : '';
      const back = this.travel && cur !== 'zarga' && !home ? '<button class="go home" data-go="zarga">Rentrer à Gabès · gratuit</button>' : '';
      card.innerHTML = `<h3>${g.fr} <span>${g.ar}</span></h3><p class="reg">Gouvernorat n° ${i + 1} sur 24 · ${g.region}${home ? ' · <b>la ville de Seddik</b>' : ''}</p><p><b>À voir :</b> ${g.lieux}</p><p><b>À goûter :</b> ${g.plat}</p><p><b>Le savais-tu ?</b> ${g.fait}</p><p class="etat">${etat}</p>${go}${regs}${back}`;
      for (const b of card.querySelectorAll('[data-go]')) b.onclick = () => this.voyage(b.dataset.go);
      for (const li of list.children) li.classList.toggle('on', +li.dataset.i === i);
    };
    GOVS.forEach((g, i) => { const li = document.createElement('li'); li.dataset.i = i; li.innerHTML = `${g.fr} <span>${g.ar}</span>`; li.onclick = () => select(i); list.appendChild(li); });
    this.tunSelect = select; this.tunList = list;
    cv.onclick = (e) => {
      const r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * W / r.width, my = (e.clientY - r.top) * H / r.height;
      let best = -1, bd = 400; GOVS.forEach((g, i) => { const d = (X(g.lon) - mx) ** 2 + (Y(g.lat) - my) ** 2; if (d < bd) { bd = d; best = i; } }); if (best >= 0) select(best);
    };
    const cid = !G.ville || G.ville.id === 'zarga' || G.ville.region === 'Gabès' ? 'gabes' : G.ville.id, cur = GOVS.findIndex((g) => g.id === cid);
    select(cur >= 0 ? cur : 0);
  }
  toggleTunisia(force, travel = false) {
    this.tun.hidden = force === undefined ? !this.tun.hidden : !force; this.big.hidden = true; G.paused = !this.tun.hidden;
    if (!this.tun.hidden) {
      this.travel = travel;
      const h = this.tun.querySelector('h2'); if (h) h.innerHTML = travel ? 'Voyager en louage <span>اللواج</span>' : 'Les 24 gouvernorats <span>الولايات الأربع والعشرون</span>';
      for (const li of this.tunList.children) { const g = GOVS[+li.dataset.i]; li.classList.toggle('vu', !!(G.save.visited && G.save.visited[g.id])); }
      const pr = $('tun-prog'); if (pr) pr.textContent = this.progress();
      const on = [...this.tunList.children].find((li) => li.classList.contains('on'));
      this.tunSelect(on ? +on.dataset.i : 0);
    }
  }
  progress() {
    const vis = GOVS.filter((g) => G.save.visited && G.save.visited[g.id]).length, loc = GOVS.filter((g) => G.save.local && G.save.local[g.id]).length;
    return `Passeport : ${vis}/24 gouvernorats visités · ${loc}/24 spécialités livrées · ${G.save.jasmins.length} jasmins · ${sauts()} sauts`;
  }
  ending() {
    const vis = GOVS.filter((g) => G.save.visited && G.save.visited[g.id]).length, loc = GOVS.filter((g) => G.save.local && G.save.local[g.id]).length;
    const rows = [['Gouvernorats visités', `${vis}/24`], ['Spécialités livrées', `${loc}/24`], ['Jasmins ramassés', G.save.jasmins.length], ['Sauts réussis', sauts()], ['Argent', `${G.save.money} DT`], ['Heure à Gabès', G.daynight ? G.daynight.label() : '']];
    $('fin-stats').innerHTML = rows.map(([a, b]) => `<li>${a}</li><li><b>${b}</b></li>`).join('');
    $('fin').hidden = false; G.paused = true; if (document.exitPointerLock) document.exitPointerLock();
    $('fin-ok').onclick = () => { $('fin').hidden = true; G.paused = false; };
  }
  voyage(id) {
    if (id === 'gabes') id = 'zarga';
    const fare = id === 'zarga' ? 0 : REGIONS.some((r) => r.id === id) ? REG_FARE : FARE;
    if (fare && G.save.money < fare) { this.toast('Pas assez d’argent', `Le louage coûte ${fare} DT. Fais le taxi ou ramasse des jasmins.`, 'alert'); return; }
    if (G.missions && G.missions.active) { this.toast('Termine d’abord ta mission', '', 'alert'); return; }
    if (fare) addMoney(-fare);
    G.save.ville = id; if (G.hour != null) G.save.hour = G.hour; writeSave();
    const name = id === 'zarga' ? 'Gabès' : ([...GOVS, ...REGIONS].find((g) => g.id === id) || {}).fr;
    this.toggleTunisia(false); G.paused = true;
    const ld = $('loading'); if (ld) { ld.hidden = false; $('load-text').textContent = `Voyage en louage vers ${name}…`; $('load-bar').style.width = '15%'; }
    if (typeof G.onTravel === 'function') G.onTravel(id);
  }
}

function sauts() { return Object.values(G.save.sauts || {}).reduce((n, l) => n + l.length, 0); }
