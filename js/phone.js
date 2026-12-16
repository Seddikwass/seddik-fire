// Seddik's phone: Tab to open. Apps: messages, missions, passport, maps, settings.
import { G } from './game.js';
import { GOVS } from './governorates.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

export class Phone {
  constructor() {
    this.el = $('phone'); this.open = false; this.app = 'home';
    if (!this.el) return;
    this.el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-app]'); if (b) { e.stopPropagation(); this.go(b.dataset.app); }
    });
  }
  toggle(force) {
    if (!this.el) return;
    this.open = force ?? !this.open;
    this.el.hidden = !this.open; document.body.classList.toggle('phone-on', this.open);
    G.paused = this.open;
    if (this.open) { this.go('home'); if (document.exitPointerLock) document.exitPointerLock(); }
  }
  go(app) {
    if (app === 'map') { this.toggle(false); G.hud.toggleBig(true); return; }
    if (app === 'tunisie') { this.toggle(false); G.hud.toggleTunisia(true); return; }
    if (app === 'settings') { this.toggle(false); G.paused = true; $('pause').hidden = false; return; }
    if (app === 'close') { this.toggle(false); return; }
    this.app = app; this.render();
  }
  time() { return G.daynight ? G.daynight.label() : ''; }
  render() {
    const V = G.ville || { fr: 'Zarga' };
    const top = `<header><b>${this.time()}</b><span>Tounes Net · 4G</span></header>`;
    const back = '<button class="back" data-app="home">‹ Accueil</button>';
    let body = '';
    if (this.app === 'home') {
      const n = this.messages().length;
      body = `<div class="wall"><p class="hour">${this.time()}</p><p class="place">${esc(V.fr || V.name)}${G.weather ? ` · ${G.weather.label()} ${esc(G.weather.name())}` : ""}</p></div>
        <nav class="apps">
          <button data-app="sms"><i>💬</i>Messages${n ? `<em>${n}</em>` : ''}</button>
          <button data-app="missions"><i>🎯</i>Missions</button>
          <button data-app="passport"><i>🛂</i>Passeport</button>
          <button data-app="map"><i>🗺️</i>Carte</button>
          <button data-app="tunisie"><i>🇹🇳</i>Tunisie</button>
          <button data-app="settings"><i>⚙️</i>Réglages</button>
        </nav>
        <button class="close" data-app="close">Fermer (Tab)</button>`;
    } else if (this.app === 'sms') {
      body = `${back}<h3>Messages</h3><ul class="sms">${this.messages().map(([who, txt]) => `<li><b>${esc(who)}</b><p>${esc(txt)}</p></li>`).join('')}</ul>`;
    } else if (this.app === 'missions') {
      const st = G.missions ? G.missions.STORY : [];
      const cur = G.missions && G.missions.next ? G.missions.next() : null;
      const obj = (document.getElementById('objective').textContent || '').trim();
      body = `${back}<h3>Missions</h3>${obj ? `<p class="now">${esc(obj)}</p>` : ''}<ul class="ms">${st.map((m) => {
        const done = G.save.done[m.id] || (m.id.startsWith('local-') && G.save.local && G.save.local[m.id.slice(6)]);
        return `<li class="${done ? 'ok' : m === cur ? 'cur' : ''}"><span>${done ? '✓' : m === cur ? '●' : '○'}</span>${esc(m.title)}</li>`;
      }).join('')}</ul><p class="money">Porte-monnaie : <b>${G.save.money} DT</b></p>`;
    } else if (this.app === 'passport') {
      const vis = GOVS.filter((g) => G.save.visited && G.save.visited[g.id]), loc = Object.keys(G.save.local || {}).length;
      body = `${back}<h3>Passeport</h3><div class="stamps">${GOVS.map((g) => {
        const v = G.save.visited && G.save.visited[g.id], f = G.save.local && G.save.local[g.id];
        return `<span class="${f ? 'f' : v ? 'v' : ''}" title="${esc(g.fr)}">${esc(g.fr)}</span>`;
      }).join('')}</div><p class="money">${vis.length}/24 visités · ${loc}/24 spécialités · ${G.save.jasmins.length} jasmins</p>`;
    }
    this.el.innerHTML = `<div class="screen">${top}${body}</div>`;
  }
  messages() {
    const d = G.save.done, loc = Object.keys(G.save.local || {}).length, out = [];
    if (!d.brik) out.push(['Zohra', 'Ya wlidi, viens vite au souk, les briks refroidissent !']);
    if (d.brik && !d.louage) out.push(['Hédi', 'Moncef te cherche à la station louage. Il a du travail.']);
    if (d.louage && !d.cavale) out.push(['Lamine', 'Passe au garage, cousin. J’ai des nouvelles de La Rouge.']);
    if (d.cavale && loc < 3) out.push(['Moncef', `Le louage part de la station. Va goûter la Tunisie ! (${loc}/3 spécialités)`]);
    if (loc >= 3 && !d.filature) out.push(['Hédi', 'Reviens au Café El Bahja. J’ai vu quelque chose de bizarre chez Mansour.']);
    if (d.filature && !d.course) out.push(['Lamine', 'Slim veut une course contre La Rouge. Rendez-vous au garage.']);
    if (d.course && !d.verite) out.push(['Zohra', 'Aujourd’hui, c’est le jour de vérité. Viens me voir au souk.']);
    if (d.verite) out.push(['Zohra', 'Tout le quartier parle de toi. Merci, Gladiateur.']);
    if (loc >= 24) out.push(['Moncef', 'Les 24 gouvernorats ! Même moi, je ne les ai pas tous faits.']);
    out.push(['Ommi', 'Mange bien et appelle ta mère de temps en temps.']);
    return out;
  }
}
