// Seddik's phone: Tab to open. Apps: messages, missions, passport, maps, settings.
import { G } from './game.js';
import { GOVS, REGIONS } from './governorates.js';
import { STATIONS } from './audio.js';
import { VEHICLES } from './vehicles.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

export class Phone {
  constructor() {
    this.el = $('phone'); this.open = false; this.app = 'home';
    if (!this.el) return;
    this.el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-app]'); if (b) { e.stopPropagation(); this.go(b.dataset.app, b.dataset.v); }
    });
  }
  toggle(force) {
    if (!this.el) return;
    this.open = force ?? !this.open;
    this.el.hidden = !this.open; document.body.classList.toggle('phone-on', this.open);
    G.paused = this.open;
    if (this.open) { this.go('home'); if (document.exitPointerLock) document.exitPointerLock(); }
  }
  go(app, val) {
    if (app === 'station') { const i = +val; if (G.sfx.radioOn && G.sfx.station === i) G.sfx.radio(false); else G.sfx.radio(true, i); this.app = 'radio'; this.render(); return; }
    if (app === 'deliver') {
      const r = G.garage ? G.garage.deliver(+val) : 'none';
      this.note = { ok: 'Lamine l’a garée dans la rue la plus proche. Le point bleu clair sur la carte te montre où.', money: 'Il te faut 10 DT pour la livraison.', driving: 'Tu es déjà au volant de celle-ci.', nowhere: 'Aucune rue libre près de toi. Essaie un peu plus loin.', none: 'Cette voiture est introuvable.' }[r];
      this.app = 'garage'; this.render(); return;
    }
    if (app === 'job') {
      const r = val === 'stop' ? (G.jobs.stop('Boulot arrêté'), 'stop') : G.jobs.start(val);
      if (r === 'ok' || r === 'stop') { this.toggle(false); return; }
      this.note = { busy: 'Finis d’abord ta mission ou ton service de taxi.', car: 'Monte d’abord sur un scooter ou dans une voiture.' }[r];
      this.app = 'jobs'; this.render(); return;
    }
    if (app === 'travel') {
      if (G.missions && G.missions.active) { this.note = 'Termine d’abord ta mission en cours.'; this.app = 'regions'; this.render(); return; }
      this.toggle(false); G.hud.voyage(val); return;
    }
    if (app === 'map') { this.toggle(false); G.hud.toggleBig(true); return; }
    if (app === 'tunisie') { this.toggle(false); G.hud.toggleTunisia(true); return; }
    if (app === 'settings') { this.toggle(false); G.paused = true; $('pause').hidden = false; return; }
    if (app === 'close') { this.toggle(false); return; }
    if (app === 'swap') { const why = G.duo && G.duo.blocked(); if (why) { this.note = why; this.app = 'duo'; this.render(); return; } this.toggle(false); G.duo.swap(); return; }
    this.app = app; this.render();
  }
  time() { return G.daynight ? G.daynight.label() : ''; }
  render() {
    const V = G.ville || { fr: 'Gabès' };
    const top = `<header><b>${this.time()}</b><span>Tounes Net · 4G</span></header>`;
    const back = '<button class="back" data-app="home">‹ Accueil</button>';
    let body = '';
    if (this.app === 'home') {
      const n = this.messages().length;
      body = `<div class="wall"><p class="hour">${this.time()}</p><p class="place">${esc(V.fr || V.name)}${G.weather ? ` · ${G.weather.label()} ${esc(G.weather.name())}` : ""}</p></div>
        <nav class="apps">
          <button data-app="sms"><i>💬</i>Messages${n ? `<em>${n}</em>` : ''}</button>
          <button data-app="duo"><i>👥</i>Duo</button>
          <button data-app="social"><i>📷</i>Tounsigram${G.save.unread ? `<em>${G.save.unread}</em>` : ''}</button>
          <button data-app="missions"><i>🎯</i>Missions</button>
          <button data-app="passport"><i>🛂</i>Passeport</button>
          <button data-app="map"><i>🗺️</i>Carte</button>
          <button data-app="regions"><i>🏜️</i>Régions</button>
          <button data-app="tunisie"><i>🇹🇳</i>Tunisie</button>
          <button data-app="radio"><i>📻</i>Radio</button>
          <button data-app="garage"><i>🔧</i>Garage</button>
          <button data-app="jobs"><i>💼</i>Boulots</button>
          <button data-app="settings"><i>⚙️</i>Réglages</button>
        </nav>
        <button class="close" data-app="close">Fermer (Tab)</button>`;
    } else if (this.app === 'duo') {
      const D = G.duo, cur = D ? D.cur : 'seddik', un = D && D.unlocked();
      const card = (k, n, sub, em) => `<li class="${cur === k ? 'on' : ''}"><button data-app="${cur === k ? 'duo' : 'swap'}"><b>${em} ${n}</b><span>${sub}</span>${cur === k ? '<em>En jeu</em>' : un || k === 'seddik' ? '<em>Jouer</em>' : '<em>🔒</em>'}</button></li>`;
      body = `${back}<h3>Duo</h3>${this.note ? `<p class="now">${esc(this.note)}</p>` : ''}<ul class="radio">${card('seddik', 'Seddik', 'Le Gladiateur. Les missions de l’histoire, les courses, le Colisée.', '🦁')}${card('yasmine', 'Yasmine', un ? 'La journaliste de Tounsigram. Ses propres Rencontres : filatures et scoops.' : 'Se débloque au chapitre 4 (« En direct de la médina »).', '🎥')}</ul>
        <p class="money">Sur ordinateur : touche <b>K</b> pour changer de personnage. Celui que tu quittes t’attend là où tu l’as laissé.</p>`;
      this.note = null;
    } else if (this.app === 'social') {
      body = `${back}${G.social ? G.social.render() : ''}`;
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
      const vis = GOVS.filter((g) => G.save.visited && G.save.visited[g.id]), loc = GOVS.filter((g) => G.save.local && G.save.local[g.id]).length;
      body = `${back}<h3>Passeport</h3><div class="stamps">${GOVS.map((g) => {
        const v = G.save.visited && G.save.visited[g.id], f = G.save.local && G.save.local[g.id];
        return `<span class="${f ? 'f' : v ? 'v' : ''}" title="${esc(g.fr)}">${esc(g.fr)}</span>`;
      }).join('')}</div><p class="money">${vis.length}/24 visités · ${loc}/24 spécialités · ${G.save.jasmins.length} jasmins</p>`;
    } else if (this.app === 'regions') {
      const cur = G.ville ? G.ville.id : 'zarga';
      const rows = [{ id: 'zarga', icon: '🏙️', fr: 'Gabès ville', tag: 'Ta ville : corniche, Jara, tours des Berges', fare: 0 }, ...REGIONS.map((r) => ({ ...r, fare: 5 }))];
      body = `${back}<h3>Régions de Gabès</h3>${this.note ? `<p class="now">${esc(this.note)}</p>` : ''}<ul class="radio">${rows.map((r) => `<li class="${r.id === cur ? 'on' : ''}"><button data-app="${r.id === cur ? 'regions' : 'travel'}" data-v="${r.id}"><b>${r.icon} ${esc(r.fr)}</b><span>${esc(r.tag)}</span><em>${r.id === cur ? 'Tu es ici' : r.fare ? `Louage · ${r.fare} DT` : 'Retour gratuit'}</em></button></li>`).join('')}</ul>
        <p class="money">Chaque région est une carte à explorer, avec sa spécialité à livrer, ses rampes de saut et ses contre-la-montre.</p>`;
      this.note = null;
    } else if (this.app === 'radio') {
      const on = G.sfx && G.sfx.radioOn, cur = G.sfx ? G.sfx.station ?? 0 : 0;
      body = `${back}<h3>Radio</h3><ul class="radio">${STATIONS.map((st, i) => `<li class="${on && cur === i ? 'on' : ''}"><button data-app="station" data-v="${i}"><b>${esc(st.name)}</b><span>${esc(st.genre)}</span>${on && cur === i ? `<em>« ${esc(G.sfx.track()[0])} » · ${esc(G.sfx.track()[1])}</em>` : ''}</button></li>`).join('')}</ul>
        <p class="money">La radio joue quand tu es au volant. Dans la voiture, <b>R</b> change de station.</p>`;
    } else if (this.app === 'jobs') {
      const a = G.jobs && G.jobs.active, key = G.ville ? G.ville.id : 'zarga', rec = G.save.chrono && G.save.chrono[key];
      body = `${back}<h3>Boulots</h3>${this.note ? `<p class="now">${esc(this.note)}</p>` : ''}
        <ul class="radio">
          <li><button data-app="job" data-v="livraison"><b>🛵 Livreur de quartier</b><span>5 commandes à livrer avant qu’elles refroidissent. Pourboire si tu es rapide.</span><em>Tournées finies : ${G.save.livraisons || 0}</em></button></li>
          <li><button data-app="job" data-v="chrono"><b>⏱️ Contre-la-montre</b><span>Un circuit de portes vertes dans les rues de ${esc((G.ville && G.ville.fr) || 'Gabès')}. Médaille d’or, d’argent ou de bronze.</span><em>${rec ? `Ton record ici : ${rec} s` : 'Pas encore de record ici'}</em></button></li>
        </ul>${a ? '<button class="close" data-app="job" data-v="stop">Arrêter le boulot en cours</button>' : ''}
        <p class="money">Il faut être sur un scooter ou dans une voiture pour commencer.</p>`;
      this.note = null;
    } else if (this.app === 'garage') {
      const cars = G.save.garage || [];
      body = `${back}<h3>Garage</h3>${this.note ? `<p class="now">${esc(this.note)}</p>` : ''}${cars.length ? `<ul class="ms cars">${cars.map((c, i) => `<li class="ok"><span style="color:${c.color || '#fff'}">●</span>${esc((VEHICLES[c.type] || {}).name || c.type)}<button data-app="deliver" data-v="${i}">Faire livrer · 10 DT</button></li>`).join('')}</ul>`
        : '<p class="now">Tu n’as pas encore de voiture à toi. Passe au garage (point bleu sur la carte) pour en acheter une.</p>'}
        <p class="money">Porte-monnaie : <b>${G.save.money} DT</b></p>`;
      this.note = null;
    }
    this.el.innerHTML = `<div class="screen">${top}${body}</div>`;
  }
  messages() {
    const d = G.save.done, loc = Object.keys(G.save.local || {}).filter((k) => k !== 'gabes').length, out = [];
    if (!d.brik) out.push(['Zohra', 'Ya wlidi, viens vite au souk, les briks refroidissent !']);
    if (d.brik && !d.louage) out.push(['Hédi', 'Moncef te cherche à la station louage. Il a du travail.']);
    if (d.louage && !d.cavale) out.push(['Lamine', 'Passe au garage, cousin. J’ai des nouvelles de La Rouge.']);
    if (d.cavale && loc < 3) out.push(['Moncef', `Le louage part de la station. Va goûter la Tunisie ! (${loc}/3 spécialités)`]);
    if (loc >= 3 && !d.filature) out.push(['Hédi', 'Reviens au Café El Bahja. J’ai vu quelque chose de bizarre chez Mansour.']);
    if (d.filature && !d.course) out.push(['Lamine', 'Slim veut une course contre La Rouge. Rendez-vous au garage.']);
    if (d.course && !d.verite) out.push(['Zohra', 'Aujourd’hui, c’est le jour de vérité. Viens me voir au souk.']);
    if (d.verite && !d.chantier) out.push(['Hédi', 'Mansour a parlé d’un certain Belkhodja. Passe au café, vite.']);
    if (d.chantier && !d.live) out.push(['Zohra', 'Ma nièce Yasmine est au souk. Elle veut montrer Gabès au pays entier.']);
    if (d.live && !d.ouvriers) out.push(['Moncef', 'Des ouvriers du chantier se cachent. Viens à la station, on va les mettre à l’abri.']);
    if (d.live && !d.ouvriers) out.push(['Numéro masqué', 'Arrête de jouer au héros, Gladiateur. — R.B.']);
    if (d.ouvriers && !d.rallye) out.push(['Lamine', 'Fares accepte la course. La Rouge est prête, passe au garage.']);
    if (d.rallye && !d.arene) out.push(['Hédi', 'Vendredi soir, le Colisée ouvre ses portes. Passe me voir avant.']);
    if (d.arene && !d.jasmin) out.push(['Yasmine', 'Belkhodja file vers la route de Tunis ! Ne le laisse pas partir !']);
    if (d.jasmin) out.push(['Zohra', 'Tout le quartier parle de toi. Merci, Gladiateur.'], ['Hamza', 'Entraînement au club demain à 7 h. Je ramène les petits du quartier.']);
    if (loc >= 24) out.push(['Moncef', 'Les 24 gouvernorats ! Même moi, je ne les ai pas tous faits.']);
    if (d.brik && G.side && G.side.list.some((x) => !d[x.id])) out.push(['Gabès Info', 'Des habitants ont besoin d’un coup de main : cherche les « ? » jaunes sur la carte (Rencontres).']);
    if (G.save.unread) out.push(['Tounsigram', `${G.save.unread} nouvelle(s) publication(s) sur ton fil. Ouvre l’app Tounsigram.`]);
    out.push(['Ommi', 'Mange bien et appelle ta mère de temps en temps.']);
    return out;
  }
}
