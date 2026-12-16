// Photo mode (key K): the game freezes, the HUD hides, a free camera flies around Seddik.
// Filters, zoom and a button that saves the picture as a PNG.
import * as THREE from 'three';
import { G } from './game.js';
import { input } from './input.js';
import { clamp } from './util.js';

export const FILTERS = [
  { name: 'Naturel', css: 'none' },
  { name: 'Pellicule chaude', css: 'sepia(0.3) saturate(1.25) contrast(1.06)' },
  { name: 'Noir et blanc', css: 'grayscale(1) contrast(1.22) brightness(1.04)' },
  { name: 'Bleu Sidi Bou', css: 'hue-rotate(-10deg) saturate(1.35) brightness(1.05) contrast(1.05)' },
  { name: 'Couchant de Tozeur', css: 'sepia(0.45) hue-rotate(-18deg) saturate(1.7) contrast(1.08)' },
];
const RANGE = 60; // how far the camera may fly from Seddik

export class Photo {
  constructor(camera, renderer, W) {
    this.camera = camera; this.renderer = renderer; this.W = W;
    this.on = false; this.filter = 0; this.fov = 55; this.yaw = 0; this.pitch = 0; this.shot = false; this.count = 0;
    this.pos = new THREE.Vector3(); this.el = document.getElementById('photo'); this.wheel = 0;
    addEventListener('wheel', (e) => { if (this.on) this.wheel += e.deltaY; }, { passive: true });
  }
  canOpen() { return G.started && !G.paused && !G.intro && !G.hud.dlg && !G.phone.open && !(G.garage && G.garage.open) && !G.cine; }
  toggle(on = !this.on) {
    if (on && !this.canOpen()) return;
    this.on = on; document.body.classList.toggle('photo', on);
    const c = this.camera;
    if (on) {
      this.pos.copy(c.position); const d = new THREE.Vector3(); c.getWorldDirection(d);
      this.yaw = Math.atan2(d.x, d.z); this.pitch = Math.asin(clamp(d.y, -1, 1)); this.fov = c.fov; this.filter = 0;
      if (G.sfx) G.sfx.door();
    } else { this.css(''); G.camSnap = true; }
    this.draw();
  }
  draw() {
    if (!this.el) return; this.el.hidden = !this.on; if (!this.on) return;
    const f = FILTERS[this.filter];
    this.el.innerHTML = `<b>📸 Mode photo</b><span class="pf">${FILTERS.map((x, i) => `<i class="${i === this.filter ? 'on' : ''}">${i + 1} ${x.name}</i>`).join('')}</span>
      <small>Souris : regarder · ZQSD : bouger · Espace / Maj : monter / descendre · molette ou + / − : zoom · <kbd>Entrée</kbd> : enregistrer · <kbd>K</kbd> : quitter</small>
      <button data-photo="save">Enregistrer la photo</button><em>${this.note || ''}</em>`;
    this.css(f.css === 'none' ? '' : f.css);
    for (const b of this.el.querySelectorAll ? this.el.querySelectorAll('[data-photo]') : []) b.onclick = () => { this.shot = true; };
  }
  css(v) { const el = this.renderer.domElement; if (el && el.style) el.style.filter = v; }
  update(dt) {
    for (let i = 0; i < FILTERS.length; i++) if (input.hit('Digit' + (i + 1), 'Numpad' + (i + 1))) { this.filter = i; this.note = ''; this.draw(); }
    if (input.hit('Enter', 'NumpadEnter')) this.shot = true;
    const k = (input.down('Equal', 'NumpadAdd') ? -1 : 0) + (input.down('Minus', 'NumpadSubtract') ? 1 : 0);
    this.fov = clamp(this.fov + k * dt * 30 + this.wheel * 0.04, 18, 95); this.wheel = 0;
    const mdx = input.mdx + input.look.x, mdy = input.mdy + input.look.y;
    this.yaw -= mdx * 0.0025; this.pitch = clamp(this.pitch - mdy * 0.0025, -1.4, 1.4);
    const a = input.axis(), sp = (input.down('ControlLeft') ? 3 : 9) * dt;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    this.pos.x += (fx * a.y - fz * a.x) * sp; this.pos.z += (fz * a.y + fx * a.x) * sp;
    if (input.down('Space')) this.pos.y += sp; if (input.down('ShiftLeft', 'ShiftRight')) this.pos.y -= sp;
    const pl = G.player, P = pl.vehicle ? pl.vehicle.pos : pl.pos, dx = this.pos.x - P.x, dz = this.pos.z - P.z, d = Math.hypot(dx, dz);
    if (d > RANGE) { this.pos.x = P.x + dx * RANGE / d; this.pos.z = P.z + dz * RANGE / d; }
    this.pos.y = clamp(this.pos.y, this.W.heightAt(this.pos.x, this.pos.z) + 0.3, 80);
    const c = this.camera, cp = Math.cos(this.pitch);
    c.position.copy(this.pos);
    c.lookAt(this.pos.x + Math.sin(this.yaw) * cp, this.pos.y + Math.sin(this.pitch), this.pos.z + Math.cos(this.yaw) * cp);
    if (Math.abs(c.fov - this.fov) > 0.01) { c.fov = this.fov; c.updateProjectionMatrix(); }
  }
  // called right after the frame is drawn, while the picture is still in the canvas
  afterRender() {
    if (!this.shot) return; this.shot = false;
    try {
      const src = this.renderer.domElement, out = document.createElement('canvas');
      out.width = src.width; out.height = src.height;
      const ctx = out.getContext('2d'); const f = FILTERS[this.filter].css;
      if (f !== 'none') ctx.filter = f;
      ctx.drawImage(src, 0, 0); ctx.filter = 'none';
      const s = Math.max(14, Math.round(out.height / 40));
      ctx.font = `700 ${s}px system-ui, sans-serif`; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = s / 3;
      ctx.fillText(`SEDDIK GLADIATOR · ${G.ville ? G.ville.fr : 'Zarga'}`, s, out.height - s);
      const a = document.createElement('a'); this.count++;
      a.download = `seddik-gladiator-${G.ville ? G.ville.id : 'zarga'}-${this.count}.png`; a.href = out.toDataURL('image/png'); a.click();
      this.note = 'Photo enregistrée dans tes téléchargements';
      G.save.photos = (G.save.photos || 0) + 1;
    } catch (e) { this.note = 'Ce navigateur n’a pas pu enregistrer la photo'; }
    if (G.sfx) G.sfx.coin();
    this.draw();
  }
}
