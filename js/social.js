// Tounsigram : le réseau social de Gabès dans le téléphone de Seddik (à la manière du fil social de GTA 6).
// Le fil mélange des publications liées à l'histoire et des réactions à ce que fait le joueur
// (missions, poursuites, sauts, rencontres). Chaque mission réussie fait grimper les abonnés de Seddik.
import { G, writeSave } from './game.js';

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export const PEOPLE = {
  yasmine: ['Yasmine', '@yasmine.gabes', '🎥', '#ff3d6e'],
  hedi: ['Hédi · Café El Bahja', '@cafe.elbahja', '☕', '#8a5a3a'],
  zohra: ['Zohra du souk', '@zohra.briks', '🥟', '#d9822b'],
  lamine: ['Garage Lamine', '@lamine.garage', '🔧', '#2f5d8a'],
  moncef: ['Moncef Louage', '@louage.moncef', '🚐', '#c8102e'],
  amira: ['Amira', '@amira.voyage', '📸', '#9b5de5'],
  info: ['Gabès Info', '@gabes.info', '📰', '#1d5fb0'],
  ultras: ['Ultras Stade Gabésien', '@usg.ultras', '🟢', '#2b8a3e'],
  oasis: ['Les amis de l’oasis', '@oasis.chenini', '🌴', '#4d8a3a'],
  seddik: ['Seddik', '@seddik.gladiator', '🦁', '#f2c21b'],
  meteo: ['Météo Tounes', '@meteo.tounes', '⛅', '#3fa9f5'],
};
// publications d'ambiance, toujours là (la ville vit sans le joueur)
const AMBIANCE = [
  ['meteo', 'Grand soleil sur le golfe de Gabès aujourd’hui ☀️ Pensez à la crème… et à la citronnade.', 142, '#Gabès #Météo'],
  ['ultras', 'Dimanche au stade, on veut tout le monde en vert et blanc ! Ya Stade ya 3omri 💚🤍', 980, '#StadeGabésien'],
  ['oasis', 'Les dattes de Chenini sont presque mûres. La seule oasis maritime de la Méditerranée, protégeons-la 🌴🌊', 611, '#Chenini #Oasis'],
  ['hedi', 'Nouveau : thé aux pignons + bambalouni chaud dès 7 h. Les habitués savent 😉', 233, '#CaféElBahja'],
  ['zohra', 'Brik à l’œuf, brik au thon, brik aux crevettes… Commandez avant midi, ça part vite !', 318, '#SoukJara #Brik'],
  ['moncef', 'Départs toute la journée vers Tunis, Sfax, Djerba et Matmata. Places libres, yalla !', 97, '#Louage'],
  ['info', 'Le henné de Gabès est le plus réputé du pays : le marché du Souk Jara ouvre tôt ce matin.', 404, '#Henné #SoukJara'],
];
// publications d'histoire, débloquées par les missions terminées
const STORY = {
  brik: ['hedi', 'Seddik est rentré au pays ! Et il a livré mes briks encore chauds 🔥 Bienvenue à la maison, champion.', 512, '#Retour #Gabès'],
  louage: ['moncef', 'Merci à Seddik pour le coup de main au louage. Gabès-Tunis en un temps record 🚐💨', 266, '#Louage'],
  cavale: ['lamine', 'La Rouge est de retour au garage. Ne demandez pas comment 🤫❤️', 1204, '#LaRouge'],
  filature: ['info', 'Mystérieux allers-retours de nuit à l’entrepôt Mansour, au port. Les voisins s’interrogent.', 771, '#Port #Enquête'],
  course: ['ultras', 'Course de folie sur la Corniche hier soir 😱 Le gars à La Rouge a tout éclaté.', 2310, '#Corniche'],
  verite: ['info', 'Affaire Mansour : l’homme d’affaires interpellé par la police de Gabès.', 3120, '#AffaireMansour'],
  chantier: ['yasmine', 'Qui se cache derrière « Berges Invest » ? Les documents commencent à parler… Restez connectés.', 4780, '#SauvonsGabès'],
  live: ['yasmine', 'EN DIRECT de la médina avec Seddik : 48 000 personnes ont regardé ! Merci Tounes 🇹🇳', 48210, '#SauvonsGabès #Live'],
  ouvriers: ['moncef', 'Les ouvriers de la marina sont à l’abri. Personne ne touche à nos frères.', 3902, '#Solidarité'],
  rallye: ['lamine', 'Fares a pris une leçon de pilotage aux Berges. Lamine Garage, merci qui ? 😎', 5212, '#Rallye'],
  arene: ['ultras', 'LE GLADIATEUR A GAGNÉ !!! Le Colisée tremblait 🦁🔥', 18450, '#SeddikGladiator'],
  jasmin: ['yasmine', 'Gabès est libre. Les maisons sont rendues aux familles. On a gagné ensemble 🌼', 91200, '#SauvonsGabès #JourDuJasmin'],
};

export class Social {
  constructor() {
    G.save.feed = G.save.feed || []; G.save.followers = G.save.followers || 120; G.save.unread = G.save.unread || 0;
    this.lastWanted = 0;
    G.events.on('busted', () => this.post('info', 'Interpellation musclée ce soir dans les rues de Gabès. Le conducteur a fini au poste 🚓', 1300 + this.r(900), '#Police', 40));
  }
  r(n) { return Math.floor(Math.random() * n); }
  // nouvelle publication dans le fil + notification
  post(who, text, likes = 50, tags = '', follow = 0, silent = false) {
    const f = G.save.feed;
    f.unshift({ who, text, likes, tags, h: G.hour ?? 12, d: G.save.day || 0 });
    if (f.length > 40) f.length = 40;
    if (follow) G.save.followers += follow;
    if (!silent) { G.save.unread = (G.save.unread || 0) + 1; const P = PEOPLE[who]; if (G.hud) G.hud.toast(`📱 Tounsigram · ${P ? P[1] : who}`, text.length > 70 ? text.slice(0, 68) + '…' : text); }
    writeSave();
  }
  // réaction à une mission réussie (appelée par missions.start)
  missionDone(m, st) {
    const s = STORY[m.id];
    if (s) this.post(s[0], s[1], s[2] + this.r(300), s[3], 300 + Math.round(s[2] / 20));
    else this.post('seddik', `Mission « ${m.title} » ✅ ${st.medal === 'or' ? 'Sans une égratignure 🥇' : 'Mission accomplie 💪'}`, 200 + this.r(500), '#Gabès #SeddikGladiator', 150);
  }
  update(dt) {
    const lv = G.police ? G.police.level : 0;
    if (lv >= 2 && this.lastWanted < 2) this.post('info', 'URGENT : course-poursuite en cours dans Gabès, plusieurs voitures de police mobilisées 🚨😳', 900 + this.r(2000), '#Gabès #Police', 60);
    this.lastWanted = lv;
  }
  render() {
    const d = G.save.done || {}, feed = [];
    for (const [id, p] of Object.entries(STORY)) if (d[id]) feed.push({ who: p[0], text: p[1], likes: p[2], tags: p[3], story: true });
    const all = [...G.save.feed, ...feed.reverse(), ...AMBIANCE.map(([who, text, likes, tags]) => ({ who, text, likes, tags }))];
    G.save.unread = 0;
    const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + ' k' : String(n));
    const head = `<div class="tg-me"><span style="background:#f2c21b">🦁</span><div><b>Seddik</b><small>@seddik.gladiator</small></div><p><b>${fmt(G.save.followers)}</b><small>abonnés</small></p></div>`;
    return `<h3 class="tg-logo">Tounsigram</h3>${head}<ul class="tg">${all.map((p) => {
      const P = PEOPLE[p.who] || [p.who, '', '💬', '#555'];
      return `<li><header><span style="background:${P[3]}">${P[2]}</span><b>${esc(P[0])}</b><small>${esc(P[1])}</small></header><p>${esc(p.text)}</p>${p.tags ? `<em>${esc(p.tags)}</em>` : ''}<footer>❤️ ${fmt(p.likes)} · 💬 ${fmt(Math.round(p.likes / 9))} · ↗ Partager</footer></li>`;
    }).join('')}</ul>`;
  }
}
