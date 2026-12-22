// Keyboard, mouse and touch input
export const input = {
  keys: new Set(), pressed: new Set(), mdx: 0, mdy: 0, locked: false, wheel: 0,
  joy: { x: 0, y: 0 }, look: { x: 0, y: 0 }, touch: false, held: new Set(),
  down(...codes) { return codes.some((c) => this.keys.has(c) || this.held.has(c)); },
  hit(...codes) { return codes.some((c) => this.pressed.has(c)); },
  endFrame() { this.pressed.clear(); this.mdx = 0; this.mdy = 0; this.look.x = 0; this.look.y = 0; this.wheel = 0; },
  axis() { // x: right, y: forward
    let x = this.joy.x, y = this.joy.y;
    if (this.down('KeyD', 'ArrowRight')) x += 1; if (this.down('KeyA', 'KeyQ', 'ArrowLeft')) x -= 1;
    if (this.down('KeyW', 'KeyZ', 'ArrowUp')) y += 1; if (this.down('KeyS', 'ArrowDown')) y -= 1;
    return { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
  },
};

export function initInput(canvas) {
  const block = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab']);
  addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (block.has(e.code)) e.preventDefault();
    if (!e.repeat) input.pressed.add(e.code);
    input.keys.add(e.code);
  });
  addEventListener('keyup', (e) => input.keys.delete(e.code));
  addEventListener('blur', () => input.keys.clear());
  canvas.addEventListener('click', () => { if (!input.touch && canvas.requestPointerLock) canvas.requestPointerLock(); });
  document.addEventListener('pointerlockchange', () => { input.locked = document.pointerLockElement === canvas; });
  addEventListener('mousemove', (e) => { if (input.locked) { input.mdx += e.movementX; input.mdy += e.movementY; } });
  // souris : Mouse0 = tir, Mouse2 = viser ; molette = changer d'arme
  canvas.addEventListener('mousedown', (e) => { if (!input.locked) return; const c = 'Mouse' + e.button; input.pressed.add(c); input.keys.add(c); });
  addEventListener('mouseup', (e) => input.keys.delete('Mouse' + e.button));
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('wheel', (e) => { if (input.locked) input.wheel += Math.sign(e.deltaY); }, { passive: true });

  // ---- touch ----
  const ui = document.getElementById('touch');
  if (!('ontouchstart' in window) && !(navigator.maxTouchPoints > 0)) return;
  input.touch = true; ui.hidden = false; document.body.classList.add('is-touch');
  const stick = document.getElementById('stick'), knob = stick.querySelector('i');
  let sid = null, sx = 0, sy = 0, lid = null, lx = 0, ly = 0;
  const R = 56;
  stick.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; sid = t.identifier; const r = stick.getBoundingClientRect(); sx = r.left + r.width / 2; sy = r.top + r.height / 2; move(t); e.preventDefault(); }, { passive: false });
  function move(t) {
    let dx = t.clientX - sx, dy = t.clientY - sy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; }
    knob.style.transform = `translate(${dx}px,${dy}px)`; input.joy.x = dx / R; input.joy.y = -dy / R;
  }
  addEventListener('touchmove', (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === sid) move(t);
      else if (t.identifier === lid) { input.look.x += (t.clientX - lx) * 1.6; input.look.y += (t.clientY - ly) * 1.6; lx = t.clientX; ly = t.clientY; }
    }
  }, { passive: false });
  const end = (e) => { for (const t of e.changedTouches) { if (t.identifier === sid) { sid = null; input.joy.x = input.joy.y = 0; knob.style.transform = ''; } if (t.identifier === lid) lid = null; } };
  addEventListener('touchend', end); addEventListener('touchcancel', end);
  canvas.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; if (lid === null) { lid = t.identifier; lx = t.clientX; ly = t.clientY; } }, { passive: true });
  for (const b of ui.querySelectorAll('[data-key]')) {
    const code = b.dataset.key;
    b.addEventListener('touchstart', (e) => { e.preventDefault(); input.pressed.add(code); input.held.add(code); b.classList.add('on'); }, { passive: false });
    const up = () => { input.held.delete(code); b.classList.remove('on'); };
    b.addEventListener('touchend', up); b.addEventListener('touchcancel', up);
  }
}
