// SUPER SEDDIK & JOUD — serveur multijoueur en direct (salons de 2 à 4 joueurs).
// WebSocket écrit à la main (aucune dépendance) : le serveur relaie les positions entre les joueurs d'un même salon.
'use strict';
const http = require('http');
const crypto = require('crypto');

const PORT = process.env.PORT || 10000;
const MAX = 4;
const rooms = new Map();   // code -> { code, host, players: Map(id -> client), cfg, state, ready:Set, goTimer }
let nextId = 1;
const EMO = ['👋', '😂', '🔥', '😎', '💨', '👑'];

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify({ ok: true, game: 'super-joud', rooms: rooms.size, players: [...rooms.values()].reduce((n, r) => n + r.players.size, 0) }));
});

// ---------- WebSocket minimal (RFC 6455, messages texte) ----------
server.on('upgrade', (req, sock) => {
  const key = req.headers['sec-websocket-key'];
  if (!key || (req.headers.upgrade || '').toLowerCase() !== 'websocket') { sock.destroy(); return; }
  const acc = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + acc + '\r\n\r\n');
  sock.setNoDelay(true);
  const c = { id: nextId++, sock, buf: Buffer.alloc(0), frag: [], room: null, name: 'Pilote', car: null, alive: true, last: Date.now() };
  sock.on('data', d => { c.buf = Buffer.concat([c.buf, d]); try { parse(c); } catch (e) { kill(c); } });
  sock.on('close', () => leave(c));
  sock.on('error', () => leave(c));
});

function parse(c) {
  for (;;) {
    const b = c.buf; if (b.length < 2) return;
    const fin = b[0] & 0x80, op = b[0] & 0x0f, masked = b[1] & 0x80; let len = b[1] & 0x7f, off = 2;
    if (len === 126) { if (b.length < 4) return; len = b.readUInt16BE(2); off = 4; }
    else if (len === 127) { if (b.length < 10) return; len = Number(b.readBigUInt64BE(2)); off = 10; }
    if (len > 65536) { kill(c); return; }
    const mo = off; if (masked) off += 4;
    if (b.length < off + len) return;
    const data = Buffer.from(b.subarray(off, off + len));
    if (masked) for (let i = 0; i < len; i++) data[i] ^= b[mo + (i & 3)];
    c.buf = b.subarray(off + len);
    if (op === 8) { kill(c); return; }
    if (op === 9) { frame(c, data, 10); continue; }
    if (op === 10) continue;
    if (op === 1 || op === 0) { c.frag.push(data); if (fin) { const msg = Buffer.concat(c.frag).toString('utf8'); c.frag = []; c.last = Date.now(); onMsg(c, msg); } }
  }
}
function frame(c, payload, op = 1) {
  if (!c.sock.writable) return;
  const p = typeof payload === 'string' ? Buffer.from(payload) : payload, n = p.length;
  const h = n < 126 ? Buffer.from([0x80 | op, n]) : n < 65536 ? Buffer.from([0x80 | op, 126, n >> 8, n & 255]) : null;
  if (!h) return;
  c.sock.write(Buffer.concat([h, p]));
}
const send = (c, o) => frame(c, JSON.stringify(o));
function kill(c) { try { frame(c, Buffer.alloc(0), 8); c.sock.end(); } catch (e) { } leave(c); }

// ---------- salons ----------
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newCode() { for (;;) { let s = ''; for (let i = 0; i < 4; i++) s += CHARS[Math.floor(Math.random() * CHARS.length)]; if (!rooms.has(s)) return s; } }
const plist = r => [...r.players.values()].map(p => ({ id: p.id, name: p.name, car: p.car, host: p.id === r.host }));
const bcast = (r, o, except) => { const s = JSON.stringify(o); for (const p of r.players.values()) if (p !== except) frame(p, s); };
const roomMsg = r => ({ t: 'room', code: r.code, host: r.host, players: plist(r), cfg: r.cfg, state: r.state });

function leave(c) {
  if (!c.alive) return; c.alive = false;
  const r = c.room; if (!r) return; c.room = null;
  r.players.delete(c.id);
  if (!r.players.size) { clearTimeout(r.goTimer); rooms.delete(r.code); return; }
  if (r.host === c.id) r.host = r.players.keys().next().value;
  r.ready.delete(c.id);
  bcast(r, { t: 'left', id: c.id }); bcast(r, roomMsg(r));
  if (r.state === 'loading') checkGo(r);
}
function checkGo(r) {
  if (r.state !== 'loading') return;
  if ([...r.players.keys()].every(id => r.ready.has(id))) go(r);
}
function go(r) { if (r.state !== 'loading') return; clearTimeout(r.goTimer); r.state = 'race'; bcast(r, { t: 'go' }); }

function onMsg(c, raw) {
  let m; try { m = JSON.parse(raw); } catch (e) { return; }
  if (!m || typeof m.t !== 'string') return;
  const r = c.room;
  switch (m.t) {
    case 'hello': c.name = String(m.name || 'Pilote').slice(0, 18); c.car = m.car && typeof m.car === 'object' ? { s: String(m.car.s || '').slice(0, 30), c: String(m.car.c || '').slice(0, 9), n: String(m.car.n || '').slice(0, 30) } : null; send(c, { t: 'hi', id: c.id }); if (r) bcast(r, roomMsg(r)); break;
    case 'create': {
      if (r) leave(c), c.alive = true;
      const room = { code: newCode(), host: c.id, players: new Map([[c.id, c]]), cfg: null, state: 'lobby', ready: new Set(), goTimer: null };
      rooms.set(room.code, room); c.room = room; send(c, roomMsg(room)); break;
    }
    case 'join': {
      const room = rooms.get(String(m.code || '').toUpperCase().trim());
      if (!room) { send(c, { t: 'err', e: 'nofound' }); break; }
      if (room.players.size >= MAX) { send(c, { t: 'err', e: 'full' }); break; }
      if (room.state !== 'lobby') { send(c, { t: 'err', e: 'busy' }); break; }
      if (r && r !== room) { leave(c); c.alive = true; }
      room.players.set(c.id, c); c.room = room; bcast(room, roomMsg(room)); break;
    }
    case 'leave': leave(c); c.alive = true; send(c, { t: 'out' }); break;
    case 'cfg': if (r && r.host === c.id && r.state === 'lobby') { r.cfg = m.cfg; bcast(r, roomMsg(r)); } break;
    case 'start':
      if (r && r.host === c.id && r.state === 'lobby' && r.cfg && r.players.size >= 2) {
        r.state = 'loading'; r.ready = new Set();
        bcast(r, { t: 'start', cfg: r.cfg, order: [...r.players.keys()], players: plist(r) });
        r.goTimer = setTimeout(() => go(r), 25000);   // un joueur trop lent ne bloque pas les autres
      }
      break;
    case 'ready': if (r && r.state === 'loading') { r.ready.add(c.id); checkGo(r); } break;
    case 'st': if (r && (r.state === 'race' || r.state === 'loading')) { m.id = c.id; bcast(r, m, c); } break;
    case 'fin': if (r) bcast(r, { t: 'fin', id: c.id, time: +m.time || 0, best: +m.best || 0 }, c); break;
    case 'lobby': if (r && r.host === c.id) { r.state = 'lobby'; r.ready = new Set(); clearTimeout(r.goTimer); bcast(r, roomMsg(r)); } break;
    case 'bots': if (r && r.host === c.id && (r.state === 'race' || r.state === 'loading') && Array.isArray(m.b) && m.b.length <= 6) bcast(r, { t: 'bots', b: m.b }, c); break;
    case 'emo': if (r && EMO.includes(m.e)) { const now = Date.now(); if (now - (c.emoT || 0) > 1200) { c.emoT = now; bcast(r, { t: 'emo', id: c.id, e: m.e }, c); } } break;
    case 'ping': send(c, { t: 'pong', k: m.k }); break;
  }
}

// connexions mortes
setInterval(() => { const now = Date.now(); for (const r of rooms.values()) for (const p of r.players.values()) if (now - p.last > 45000) kill(p); }, 15000);

server.listen(PORT, () => console.log('super-joud online : port ' + PORT));
