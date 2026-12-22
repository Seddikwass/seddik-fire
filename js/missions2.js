// Chapitres 4, 5 et 6 : Les Berges, Le Colisée, Le jour du jasmin (+ épilogue)
import * as THREE from 'three';
import { G, addMoney, writeSave } from './game.js';
import { Character, LOOKS, randomLook } from './people.js';
import { Vehicle } from './vehicles.js';
import { PLACES } from './world.js';
import { input } from './input.js';
import { pick } from './util.js';

const LOOK = {
  yasmine: { shirt: '#ff3d6e', shirt2: '#f4f1ea', pants: '#223049', skin: '#c68d64', hair: '#1a1210', shoes: '#f0f0f0', heroKey: 'yasmine' },
  ridha: { shirt: '#f4f1ea', shirt2: '#2b2f3a', pants: '#2b2f3a', skin: '#d9a57c', hair: '#8a8a8a', shoes: '#111' },
  tank: { shirt: '#1b1b1b', shirt2: '#1b1b1b', pants: '#3a3a3f', skin: '#8a5a3a', hair: '#141110', shoes: '#111', heroKey: 'survivor' },
  vigile: { shirt: '#1b1b1b', shirt2: '#1b1b1b', pants: '#1f2a2f', skin: '#a8714b', hair: '#141110', shoes: '#111', hat: 'cap', heroKey: 'survivor' },
  ouvrier: { shirt: '#e2b21c', shirt2: '#e2b21c', pants: '#5b4a36', skin: '#a8714b', hair: '#141110', shoes: '#3d2b1f', hat: 'cap' },
};

// ---------- a car that follows a road route (rival in the race, Belkhodja in the chase) ----------
function route(pts) {
  const segs = []; let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], len = Math.hypot(bx - ax, bz - az);
    segs.push({ ax, az, dx: (bx - ax) / len, dz: (bz - az) / len, len, s0: total }); total += len;
  }
  return {
    segs, total,
    at(s) {
      s = Math.max(0, Math.min(total - 1e-3, s));
      let i = segs.findIndex((g) => s < g.s0 + g.len); if (i < 0) i = segs.length - 1;
      const g = segs[i], t = s - g.s0;
      return { x: g.ax + g.dx * t, z: g.az + g.dz * t, h: Math.atan2(g.dx, g.dz), toCorner: g.len - t, last: i === segs.length - 1 };
    },
    // progress of a point along the route (closest point, searching around a hint)
    project(x, z, hint = 0) {
      let best = 0, bd = 1e18;
      for (const g of segs) {
        if (Math.abs(g.s0 - hint) > 600 && Math.abs(g.s0 + g.len - hint) > 600) continue;
        const t = Math.max(0, Math.min(g.len, (x - g.ax) * g.dx + (z - g.az) * g.dz));
        const px = g.ax + g.dx * t, pz = g.az + g.dz * t, d = (px - x) ** 2 + (pz - z) ** 2;
        if (d < bd) { bd = d; best = g.s0 + t; }
      }
      return best;
    },
  };
}
function driveScripted(v, R, st, dt, vmax, vcorner = 13) {
  const p = R.at(st.s);
  const want = p.last ? vmax : Math.min(vmax, Math.sqrt(vcorner * vcorner + 2 * 8.5 * Math.max(0, p.toCorner - 6)));
  st.v += Math.max(-14 * dt, Math.min(9 * dt, want - st.v));
  if (st.stun > 0) { st.stun -= dt; st.v = Math.min(st.v, 7); }
  st.s += st.v * dt;
  const q = R.at(st.s);
  let dh = q.h - v.h; while (dh > Math.PI) dh -= Math.PI * 2; while (dh < -Math.PI) dh += Math.PI * 2;
  v.h += dh * Math.min(1, dt * 7); v.steer = Math.max(-0.5, Math.min(0.5, dh));
  v.pos.set(q.x, 0, q.z); v.vel.set(Math.sin(v.h) * st.v, 0, Math.cos(v.h) * st.v);
  v.sync(dt, G.missions.W);
}

export function installStory(Missions) {
  const P = Missions.prototype;

  P.spawn = function (look, x, z, ry = 0, scale = 1) {
    const c = new Character(look); c.root.position.set(x, this.W.heightAt(x, z), z); c.root.rotation.y = ry; c.root.scale.setScalar(scale);
    this.scene.add(c.root); this.extra.push(c); return c;
  };
  P.updExtras = function (dt) { for (const o of this.extra) if (o instanceof Character) o.update(dt); };

  // ================= CHAPITRE 4 : LES BERGES =================
  P.mChantier = async function () {
    await this.say([
      ['Hédi', 'Mansour 7ka fil 7abs. Ken y5dem m3a Si Ridha Belkhodja, mol « Berges Invest ».', 'Mansour a parlé en cellule. Il travaillait pour Si Ridha Belkhodja, le patron de « Berges Invest ».'],
      ['Hédi', 'Les tours el jdod fil centre-ville… kolhom mte3ou.', 'Les nouvelles tours de verre du centre-ville… elles sont toutes à lui.'],
      ['Hédi', 'Fil chantier mte3ou fama wra9 m5abbin. Sawarhom, w rod belek mel 7ras.', 'Sur son chantier, il cache des documents. Prends-les en photo, et méfie-toi des vigiles.'],
    ]);
    await this.goTo(43, -43, 'Va au <b>chantier des Berges</b>, au centre-ville', 9);
    const guards = [
      { c: this.spawn(LOOK.vigile, 47.6, -56), a: [47.6, -54], b: [47.6, -112], t: 0 },
      { c: this.spawn(LOOK.vigile, 60, -47.6), a: [54, -47.6], b: [112, -47.6], t: 0.5 },
    ];
    for (const g of guards) g.c.play('Walk');
    // crates of the site, on the kerb
    const crateMat = new THREE.MeshStandardMaterial({ color: 0x8a6a3e, roughness: 0.9 });
    for (const [x, z] of [[44.6, -92], [96, -44.6], [44.6, -70]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.6), crateMat); m.position.set(x, 0.6, z); m.castShadow = true; this.scene.add(m); this.extra.push(m); }
    let sus = 0;
    const patrol = this.until((dt) => {
      const p = this.player.pos;
      for (const g of guards) {
        g.t += dt * 1.35 / Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1]);
        const k = g.t % 2, u = k < 1 ? k : 2 - k, x = g.a[0] + (g.b[0] - g.a[0]) * u, z = g.a[1] + (g.b[1] - g.a[1]) * u;
        const dx = (g.b[0] - g.a[0]) * (k < 1 ? 1 : -1), dz = (g.b[1] - g.a[1]) * (k < 1 ? 1 : -1);
        g.c.root.position.set(x, 0.15, z); g.c.root.rotation.y = Math.atan2(dx, dz);
        const ox = p.x - x, oz = p.z - z, d = Math.hypot(ox, oz), facing = (ox * Math.sin(g.c.root.rotation.y) + oz * Math.cos(g.c.root.rotation.y)) / (d || 1);
        if (d < 8 && facing > 0.25) sus += dt * (1.2 - d / 10);
      }
      sus = Math.max(0, sus - dt * 0.1);
      G.hud.meter('Discrétion · passe derrière les vigiles', Math.max(0, 1 - sus));
      G.hud.blips = guards.map((g) => ({ x: g.c.root.position.x, z: g.c.root.position.z, color: '#d6402c', r: 3.5 }));
      if (sus >= 1) this.fail('Un vigile t’a repéré.');
      return false;
    });
    patrol.catch(() => {});
    await this.goTo(44.8, -89.5, 'Photo 1/2 : les plans, près des <b>caisses</b> (à pied)', 2.2, true);
    G.sfx.coin(); G.hud.toast('📸 Photo 1/2', 'Les plans de « Gabès Bay »');
    await this.goTo(93.5, -44.8, 'Photo 2/2 : le cadastre, près des <b>caisses</b> (à pied)', 2.2, true);
    G.sfx.coin(); G.hud.toast('📸 Photo 2/2', 'Les titres de propriété');
    this.waits = this.waits.filter((w) => w.p !== patrol); G.hud.meter(null); G.hud.blips = [];
    await this.say([
      ['Seddik', '« Gabès Bay »… port de plaisance privé, hôtel, 300 appartement.', '« Gabès Bay » : port de plaisance privé, hôtel de luxe, 300 appartements…'],
      ['Seddik', 'W hedhi el kharita… Sidi Boulbaba w el Corniche mchatbin bel a7mer.', 'Et ce plan… Sidi Boulbaba et la Corniche barrés en rouge : tout doit être rasé.'],
      ['Seddik', 'Dar Zohra, el café mte3 Hédi, el garage… kolhom.', 'La maison de Zohra, le café de Hédi, le garage… tout.'],
    ]);
    G.police.raise(2, 'Une alarme s’est déclenchée sur le chantier');
    G.hud.objective('<b>Sème la police</b>, puis rapporte les photos à Hédi');
    await this.until(() => G.police.level === 0);
    await this.goTo(PLACES.cafe.x + 4, PLACES.cafe.z - 2, 'Rapporte les photos à <b>Hédi, Café El Bahja</b>', 7);
    await this.say([
      ['Hédi', 'Yhadmou el 7ouma lkol ?! W el 9anoun ?', 'Raser tout le quartier ?! Et la loi, alors ?'],
      ['Hédi', 'Belkhodja 3andou titres mzawrin : y9oul elli el ardh mte3ou.', 'Belkhodja a de faux titres de propriété : il prétend que les terrains sont à lui.'],
      ['Hédi', 'Lazem el blad lkol ta3ref. Yasmine, bent o5t Zohra, 3andha page kbira.', 'Il faut que tout le pays le sache. Yasmine, la nièce de Zohra, a une grosse page en ligne.'],
    ]);
    addMoney(150); G.sfx.coin(); G.hud.banner('Mission réussie', '+150 DT · Le projet « Gabès Bay » est découvert');
  };

  P.mLive = async function () {
    const gv = this.givers.zohra.gv;
    const yas = this.spawn(LOOK.yasmine, gv.x + 1.6, gv.z + 0.8, gv.h);
    this.cast = { Yasmine: yas.root };
    await this.say([
      ['Zohra', 'Seddik, hedhi Yasmine, bent o5ti. Journaliste, w 3andha « Gabès Live ».', 'Seddik, voici Yasmine, ma nièce. Journaliste, elle tient la page « Gabès Live ».'],
      ['Yasmine', 'Aslema ya Gladiateur ! Nheb na3mel live : el 7ouma elli bech yhadmouha.', 'Salut, le Gladiateur ! Je veux faire un direct : le quartier qu’ils veulent raser.'],
      ['Yasmine', 'Sou9 bechwaya, w 9ef fi kol blasa bech nsawer.', 'Conduis en douceur et arrête-toi à chaque lieu pour que je filme. Le pays entier doit voir Gabès !'],
    ]);
    const car = new Vehicle(this.scene, 'citadine', -122.5, -152, Math.PI, { color: '#f2f2ee' }); this.extra.push(car);
    await this.goTo(-122.5, -152, 'Monte dans la <b>voiture de Yasmine</b>', 3.5);
    await this.until(() => this.player.vehicle === car);
    yas.root.visible = false; G.sfx.door(); G.hud.toast('Yasmine est à bord', '« On est en direct dans 3, 2, 1… »');
    let views = 120, live = 1;
    const COMMENTS = [['@amira_sfax', 'Gabès ma tetba3ch ! 🇹🇳'], ['@kais.tn', 'Ya3tik essa7a Yasmine 👏'], ['@nour_djerba', 'Sidi Boulbaba, a7la blasa fil dénia'], ['@hamma_zarga', 'Ena m3akom ! #SauvonsGabès'], ['@salma.bizerte', 'On partage partout, tenez bon !'], ['@baba_lotfi', 'J’ai grandi dans ce souk…'], ['@yassine_gafsa', 'Belkhodja, on te regarde 👀']];
    const onCrash = (e) => { if (this.player.vehicle === car && e.impact > 3) { live -= Math.min(0.3, e.impact * 0.03); views = Math.max(0, views - 300); G.hud.toast('Le direct tremble !', '« Doucement, Seddik ! »', 'alert'); } };
    G.events.on('crash', onCrash);
    const watch = this.until((dt) => {
      if (this.player.vehicle === car) { if (car.drift > 4.5) live -= dt * 0.08; if (car.speed > 4 && car.speed < 18) views += dt * 22; }
      live = Math.max(0, live); G.hud.meter(`🔴 En direct · ${Math.round(views).toLocaleString('fr-FR')} vues`, live);
      if (live <= 0) this.fail('Le direct a coupé : trop secoué.');
      return false;
    });
    watch.catch(() => {});
    const stops = [['Bab El Bhar', -194, -118], ['la Place de l’Horloge', 3, 34], ['Sidi Boulbaba', 194, 186], ['la Corniche', 90, 280]];
    try {
      for (let i = 0; i < stops.length; i++) {
        const [name, x, z] = stops[i];
        G.hud.blips = [{ x, z, color: '#ff3d6e' }];
        await this.goTo(x, z, `Lieu ${i + 1}/4 : arrête-toi à <b>${name}</b> pour que Yasmine filme`, 9);
        let t = 0;
        await this.until((dt) => { if (car.speed < 1.2 && this.player.vehicle === car) t += dt; G.hud.objective(`Yasmine filme ${name}… <b>reste immobile</b> (${Math.max(0, Math.ceil(3.5 - t))})`); return t >= 3.5; });
        views += 2400 + Math.round(this.r() * 1800); G.sfx.coin();
        const [who, txt] = pick(COMMENTS, this.r); G.hud.toast(who, txt);
      }
    } finally { G.events.off('crash', onCrash); }
    this.waits = this.waits.filter((w) => w.p !== watch); G.hud.meter(null); G.hud.blips = [];
    if (this.player.vehicle === car) { car.vel.set(0, 0, 0); this.player.exit(); }
    yas.root.visible = true; yas.root.position.set(car.pos.x + Math.cos(car.h) * 2, 0.15, car.pos.z - Math.sin(car.h) * 2);
    const v = Math.round(views).toLocaleString('fr-FR');
    await this.say([
      ['Yasmine', `${v} vues ! #SauvonsGabès fil trending !`, `${v} vues ! #SauvonsGabès est en tendance dans tout le pays !`],
      ['Si Ridha', 'Ya Seddik… ena Ridha Belkhodja. Rja3 l blastek, 9bal ma ytaye7 7ad.', '(au téléphone) Seddik… ici Ridha Belkhodja. Rentre dans le rang, avant que quelqu’un ne se blesse.'],
      ['Seddik', 'Gabès mouch lel bi3, ya Si Ridha.', 'Gabès n’est pas à vendre, Si Ridha.'],
      ['Yasmine', 'Moncef 9alli elli 3ommel el chantier ma 5dhewch flous. Y7ebbou yeshhdou.', 'Moncef m’a dit que les ouvriers du chantier ne sont pas payés. Ils veulent témoigner.'],
    ]);
    const gain = 100 + Math.round(views / 200);
    addMoney(gain); G.sfx.coin(); G.hud.banner('Direct réussi', `+${gain} DT · ${v} vues`);
  };

  P.mOuvriers = async function () {
    await this.say([
      ['Moncef', 'Tlatha 3ommel mte3 el chantier m5abbin. Belkhodja yhaddedhom.', 'Trois ouvriers du chantier se cachent. Belkhodja les menace.'],
      ['Moncef', 'Jibhom lel garage mte3 Lamine. Ghadi ykounou fil amen.', 'Emmène-les au garage de Lamine. Là-bas, ils seront en sécurité.'],
      ['Moncef', 'Ama rod belek : s7ab Belkhodja fil police ydourou fil 7ouma.', 'Mais attention : les amis de Belkhodja dans la police tournent dans le quartier.'],
    ]);
    const van = new Vehicle(this.scene, 'louage', 94, -250, 0, {}); this.extra.push(van);
    await this.goTo(94, -250, 'Monte dans le <b>louage</b>', 3.5);
    await this.until(() => this.player.vehicle === van);
    const stops = [['Bab Jedid', -121, -200, -126.5, -198], ['le Lycée Ibn Khaldoun', -160, 36, -160, 31], ['le Port', -194, 270, -188.5, 268]];
    for (let i = 0; i < stops.length; i++) {
      const [name, x, z, px, pz] = stops[i];
      const c = this.spawn(LOOK.ouvrier, px, pz); c.play('Standing');
      G.hud.blips = [{ x, z, color: '#f2c21b' }];
      await this.goTo(x, z, `Ouvrier ${i + 1}/3 : arrête le louage à <b>${name}</b>`, 8);
      await this.until(() => van.speed < 1.5 && this.player.vehicle === van);
      c.play('Walk');
      await this.until((dt) => { const dx = van.pos.x - c.root.position.x, dz = van.pos.z - c.root.position.z, d = Math.hypot(dx, dz); c.root.rotation.y = Math.atan2(dx, dz); c.root.position.x += dx / d * 2 * dt; c.root.position.z += dz / d * 2 * dt; return d < 2.4; });
      c.root.visible = false; G.sfx.door(); G.hud.toast(`Ouvrier ${i + 1}/3 à bord`, pick(['« Rabbi y7afdhek, ya Seddik. »', '« Ils ne nous ont rien payé depuis 4 mois… »', '« J’ai des preuves, tout est dans mon téléphone. »'], this.r));
      if (i === 1) G.police.raise(2, 'Les amis de Belkhodja te recherchent');
    }
    G.hud.blips = [];
    if (G.police.level > 0) { G.hud.objective('<b>Sème la police</b> avant d’aller au garage'); await this.until(() => G.police.level === 0); }
    await this.goTo(PLACES.garage.x, PLACES.garage.z, 'Conduis les ouvriers au <b>Garage Lamine</b>', 9);
    await this.until(() => van.speed < 1.5 || this.player.vehicle !== van);
    if (this.player.vehicle) this.player.exit();
    const w = this.spawn(LOOK.ouvrier, van.pos.x + 2.5, van.pos.z + 1.5); this.cast = { 'L’ouvrier': w.root };
    await this.say([
      ['Lamine', 'Marhba bikom. Hna 7add ma ymessekom.', 'Bienvenue. Ici, personne ne vous touchera.'],
      ['L’ouvrier', 'Belkhodja 9al 3al chantier : « El Gladiateur ? Kassartou marra, nkassrou marra o5ra. »', 'Belkhodja a dit sur le chantier : « Le Gladiateur ? Je l’ai brisé une fois, je le briserai encore. »'],
      ['Seddik', '« Marra »… ? Chnoua y9sed ?', '« Une fois » ? Qu’est-ce qu’il veut dire ?'],
      ['Lamine', 'Fares, el chauffeur mte3ou, ya3ref. Ama ma yahki ken lel elli yaghlbou fil course.', 'Fares, son chauffeur, le sait. Mais il ne parle qu’à celui qui le bat en course.'],
    ]);
    addMoney(200); G.sfx.coin(); G.hud.banner('Mission réussie', '+200 DT · Trois témoins en sécurité · Chapitre 4 terminé');
  };

  // ================= CHAPITRE 5 : LE COLISÉE =================
  P.mRallye = async function () {
    await this.say([
      ['Lamine', 'Fares yestanna fil Berges b « La Gazelle » mte3 Belkhodja.', 'Fares t’attend aux Berges avec « La Gazelle » de Belkhodja.'],
      ['Lamine', 'Course fi Gabès lkol. Ken ghlebtou, yahki.', 'Une course à travers tout Gabès. Si tu le bats, il parle.'],
      ['Lamine', 'Ta3ref el 9a3da : ma fammach 9a3da. Yalla !', 'Les règles ? Il n’y a pas de règles. Yalla !'],
    ]);
    const car = this.rouge || new Vehicle(this.scene, 'gazelle', 140, -86, Math.PI / 2, {});
    if (!this.rouge) this.extra.push(car);
    if (this.player.vehicle !== car) { await this.goTo(car.pos.x, car.pos.z, `Monte dans <b>${car.def.name}</b>`, 4); await this.until(() => this.player.vehicle === car); }
    const PTS = [[120, -40], [120, 120], [-40, 120], [-40, 280], [200, 280], [200, -120], [40, -120], [40, -40], [120, -40]];
    const R = route(PTS);
    const rival = new Vehicle(this.scene, 'gazelle', 117, -10, 0, { color: '#f2f2ee' }); rival.locked = true; rival.ai = { scripted: true }; this.extra.push(rival);
    const st = { s: R.project(117, -14), v: 0, stun: 0 };
    await this.goTo(123, -22, 'Place-toi sur la <b>ligne de départ</b>, à côté de Fares', 5);
    await this.until(() => car.speed < 1.5);
    G.hud.banner('3… 2… 1… Yalla !', 'Le rallye des Berges', '#ff3d6e');
    await this.wait(1.6);
    let cp = 1, ps = 0, lost = false;
    const rivalRun = this.until((dt) => {
      const p = this.player.vehicle ? this.player.vehicle.pos : this.player.pos;
      ps = Math.max(ps, R.project(p.x, p.z, ps));
      const gap = st.s - ps, vmax = gap > 110 ? 26 : gap < -30 ? 42 : 36;
      driveScripted(rival, R, st, dt, vmax);
      G.hud.meter(gap > 0 ? `Fares devant de ${Math.round(gap)} m` : `Tu mènes de ${Math.round(-gap)} m`, Math.max(0, Math.min(1, 0.5 - gap / 300)));
      G.hud.blips = [...PTS.slice(cp + 1, cp + 3).map(([x, z]) => ({ x, z, color: '#ffd166', r: 4 })), { x: rival.pos.x, z: rival.pos.z, color: '#f2f2ee', r: 4.5 }];
      if (st.s >= R.total - 2) { lost = true; this.fail('Fares a franchi la ligne avant toi.'); }
      return false;
    });
    rivalRun.catch(() => {});
    for (; cp < PTS.length; cp++) {
      await this.goTo(PTS[cp][0], PTS[cp][1], `Rallye : point ${cp}/${PTS.length - 1}`, 11);
      G.sfx.coin();
    }
    if (lost) return;
    this.waits = this.waits.filter((w) => w.p !== rivalRun); G.hud.meter(null); G.hud.blips = [];
    rival.vel.set(0, 0, 0);
    await this.wait(1.2);
    if (this.player.vehicle) { this.player.vehicle.vel.set(0, 0, 0); this.player.exit(); }
    const fares = this.spawn({ shirt: '#f2f2ee', shirt2: '#1d1d1f', pants: '#1d1d1f', skin: '#b57d55', hair: '#141110', shoes: '#111' }, this.player.pos.x + 2.5, this.player.pos.z + 1);
    this.cast = { Fares: fares.root };
    await this.say([
      ['Fares', 'Ya3tik essa7a… ghlebtni.', 'Bravo… tu m’as battu.'],
      ['Fares', 'El 3arka mte3 el port, 9bal tmen snin… Hamza « Le Tank » kan m5allas. Belkhodja 5allsou.', 'La bagarre du port, il y a huit ans… Hamza « le Tank » était payé. C’est Belkhodja qui l’a payé.'],
      ['Fares', 'Bech yna77ilek el licence, w bech bouk ybi3 ardhou mte3 el Corniche.', 'Pour qu’on te retire ta licence, et pour que ton père vende son terrain de la Corniche.'],
      ['Seddik', 'W baba rfadh… w ba3thoulou Mansour.', 'Et mon père a refusé… alors ils lui ont envoyé Mansour.'],
      ['Fares', 'Les titres mzawrin fil coffre, fil « Colisée » : el entrepôt mte3 el port. Kol jem3a fama 3arkat fil lil.', 'Les faux titres sont dans le coffre du « Colisée » : l’entrepôt du port. Chaque vendredi soir, il y a des combats clandestins.'],
    ]);
    addMoney(300); G.sfx.coin(); G.hud.banner('Rallye gagné', '+300 DT · Fares a parlé');
  };

  // wrestling duel: press Space / E / tap when the needle is in the green zone
  P.duel = function (tank) {
    const hud = document.getElementById('hud'), el = document.createElement('div'); el.id = 'duel';
    el.innerHTML = `<div class="dq"><div class="side me"><b>Seddik</b><small>Le Gladiateur</small><i class="hp"><u></u></i></div><div class="vs">VS</div><div class="side op"><b>Hamza</b><small>Le Tank</small><i class="hp"><u></u></i></div></div>
      <div class="dbar"><span class="zone"></span><span class="needle"></span></div><p class="dhelp">${input.touch ? 'Touche l’écran' : '<kbd>Espace</kbd> ou <kbd>E</kbd>'} quand l’aiguille est dans la zone verte</p><p class="dmsg"></p>`;
    hud.appendChild(el);
    const $ = (s) => el.querySelector(s), pl = this.player;
    let me = 5, op = 6, u = 0, dir = 1, zc = 0.5, zw = 0.22, win = 2.6, cool = 0, tap = false, msgT = 0;
    const tapF = () => { tap = true; }; el.addEventListener('pointerdown', tapF);
    const newZone = () => { zw = Math.max(0.12, 0.26 - (6 - op) * 0.025); zc = zw / 2 + 0.05 + this.r() * (0.9 - zw); win = 2.6; const z = $('.zone'); z.style.left = (zc - zw / 2) * 100 + '%'; z.style.width = zw * 100 + '%'; };
    const draw = () => { $('.me u').style.width = (me / 5) * 100 + '%'; $('.op u').style.width = (op / 6) * 100 + '%'; };
    const msg = (t, k) => { const m = $('.dmsg'); m.textContent = t; m.className = 'dmsg ' + k; msgT = 1.1; };
    newZone(); draw(); G.lockPlayer = true;
    G.cine = { obj: tank.root, seddik: false }; document.body.classList.add('cine');
    return this.until((dt) => {
      if (msgT > 0) { msgT -= dt; if (msgT <= 0) $('.dmsg').textContent = ''; }
      if (cool > 0) { cool -= dt; if (cool <= 0) { pl.c.play('Idle', 0.2); if (op > 0) tank.play('Idle', 0.2); } return false; }
      const sp = 0.6 + (6 - op) * 0.12;
      u += dir * dt * sp; if (u > 1) { u = 2 - u; dir = -1; } if (u < 0) { u = -u; dir = 1; }
      $('.needle').style.left = u * 100 + '%';
      win -= dt;
      const hit = tap || input.hit('Space', 'KeyE', 'Enter'); tap = false;
      if (hit || win <= 0) {
        if (hit && Math.abs(u - zc) <= zw / 2) {
          op--; pl.c.play('Punch', 0.1, true); tank.play('Jump', 0.1, true); G.shake = 0.35; G.sfx.door(); msg(pick(['Prise de hanche !', 'Bel enchaînement !', 'Le Gladiateur est de retour !', 'Hamza vacille !'], this.r), 'ok');
        } else {
          me--; tank.play('Punch', 0.1, true); pl.c.play('Jump', 0.1, true); G.shake = 0.5; G.sfx.bad(); msg(win <= 0 && !hit ? 'Trop lent !' : 'Raté !', 'ko');
        }
        draw(); cool = 0.75; newZone();
        if (op <= 0) { tank.play('Death', 0.2, true); }
      }
      return op <= 0 || me <= 0;
    }).then(() => new Promise((res) => setTimeout(() => res(op <= 0), 1400)))
      .finally(() => { el.remove(); G.lockPlayer = false; G.cine = null; document.body.classList.remove('cine'); });
  };

  P.mArene = async function () {
    await this.say([
      ['Hédi', 'El lila jem3a. Belkhodja fil Colisée, w Hamza ya3mel el show.', 'Ce soir, c’est vendredi. Belkhodja est au Colisée, et Hamza fait le spectacle.'],
      ['Hédi', 'Ya Seddik… ma temchich bech tdhreb. Emchi bech tjib el 7a9.', 'Seddik… n’y va pas pour cogner. Va chercher la vérité.'],
    ]);
    await this.goTo(-220, 262, 'Va au <b>Colisée</b> : l’entrepôt Mansour, au port (entre à pied)', 4, true);
    const p = this.player.pos, cx = p.x - 2, cz = p.z;
    this.player.heading = -Math.PI / 2;
    const tank = this.spawn(LOOK.tank, cx - 2.4, cz, Math.PI / 2, 1.14);
    const ridha = this.spawn(LOOK.ridha, cx - 3, cz + 4.6, Math.PI * 0.85);
    const crowd = [];
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.3; if (Math.abs(Math.sin(a)) < 0.35) continue; const c = this.spawn(randomLook(this.r), cx + Math.cos(a) * 6.2, cz + Math.sin(a) * 6.2, Math.atan2(-Math.cos(a), -Math.sin(a))); c.play('Clapping'); crowd.push(c); }
    this.cast = { 'Si Ridha': ridha.root, Hamza: tank.root };
    G.lockPlayer = true;
    await this.say([
      ['Si Ridha', 'Marhba bel Gladiateur ! Tmen snin w enti t5ammem fiya ?', 'Bienvenue au Gladiateur ! Huit ans que tu penses à moi ?'],
      ['Seddik', 'Jit 3al titres mte3 el 7ouma.', 'Je suis venu chercher les titres du quartier.'],
      ['Si Ridha', 'Ghleb Hamza, w el coffre mte3ek. T5sar… w Gabès mte3i.', 'Bats Hamza, et le coffre est à toi. Perds… et Gabès est à moi.'],
      ['Hamza', 'El marra el 5ra 9a3adtek fil ardh, ya Gladiateur.', 'La dernière fois, je t’ai laissé par terre, Gladiateur.'],
    ]);
    G.lockPlayer = false;
    const won = await this.duel(tank);
    if (!won) throw new this.constructor.Abort('Hamza t’a mis au tapis. Reprends ton souffle et retente.');
    for (const c of crowd) c.play('Clapping');
    await this.say([
      ['Hamza', 'Sama7ni ya Seddik… 5allsouni. Kan lazemni el flous.', 'Pardonne-moi, Seddik… on m’a payé. J’avais besoin d’argent.'],
      ['Seddik', 'A7ki kol chay 9oddem el commissaire, w nsame7ek.', 'Raconte tout au commissaire, et je te pardonne.'],
      ['Si Ridha', 'Fares ! El karhba ! Taw !', 'Fares ! La voiture ! Tout de suite !'],
    ]);
    ridha.root.visible = false;
    G.save.titres = true; writeSave();
    addMoney(250); G.sfx.coin(); G.hud.banner('Hamza est au tapis', '+250 DT · Les faux titres sont à toi · Belkhodja s’enfuit !', '#ff8a3d');
  };

  // ================= CHAPITRE 6 : LE JOUR DU JASMIN =================
  P.mJasmin = async function () {
    { const p = this.player.vehicle ? this.player.vehicle.pos : this.player.pos;
      if (Math.hypot(p.x + 203, p.z - 276) > 70) await this.goTo(-203, 276, 'Belkhodja se cache au port : fonce à l’<b>entrepôt</b>', 10); }
    const PTS = [[-200, 262], [-200, 200], [-120, 200], [-120, 40], [40, 40], [40, -120], [120, -120], [120, -296]];
    const R = route(PTS);
    const boss = new Vehicle(this.scene, 'gazelle', -200, 262, Math.PI, { color: '#1b1c20' }); boss.locked = true; boss.ai = { scripted: true }; this.extra.push(boss);
    const st = { s: 0, v: 0, stun: 0 };
    let ride = this.player.vehicle;
    if (!ride) { ride = new Vehicle(this.scene, 'sahara', -203, 282, Math.PI, { color: '#c8102e' }); this.extra.push(ride); G.hud.toast('Le 4x4 de Lamine t’attend', 'Il vient d’arriver devant l’entrepôt.'); }
    G.hud.objective('Monte dans le <b>4x4</b> et rattrape Belkhodja !');
    let started = false, hits = 0, cool = 0;
    const onCrash = (e) => { if (e.other === boss && cool <= 0 && e.impact > 2.2) { hits++; cool = 0.8; st.stun = 1.3; G.shake = 0.6; G.hud.toast(`Choc ${hits}/5`, pick(['« Wa9ef ya Ridha ! »', 'La Gazelle tangue !', 'Encore !'], this.r), 'ok'); } };
    G.events.on('crash', onCrash);
    try {
      await this.until((dt) => {
        cool -= dt;
        const p = this.player.vehicle ? this.player.vehicle.pos : this.player.pos, d = Math.hypot(p.x - boss.pos.x, p.z - boss.pos.z);
        if (!started && (this.player.vehicle === ride || G.time > 0 && d > 30)) started = true;
        if (started) {
          const vmax = d > 90 ? 17 : d < 16 ? 33 : 28;
          driveScripted(boss, R, st, dt, vmax, 12);
          G.hud.setTarget(boss.pos); G.hud.blips = [{ x: boss.pos.x, z: boss.pos.z, color: '#d6402c', r: 5 }];
          G.hud.objective('<b>Percute la voiture noire de Belkhodja</b> avant qu’il quitte Gabès par la route de Tunis');
          G.hud.meter(`Voiture de Belkhodja · ${hits}/5 chocs`, 1 - hits / 5);
          if (st.s >= R.total - 4) this.fail('Belkhodja a quitté Gabès par la route de Tunis.');
          if (d > 240) this.fail('Tu as perdu Belkhodja.');
        } else boss.sync(dt, this.W);
        return hits >= 5;
      });
    } finally { G.events.off('crash', onCrash); }
    // he spins out and stops
    G.hud.meter(null); G.hud.blips = []; G.hud.setTarget(null);
    boss.hp = 0; boss.vel.set(0, 0, 0); boss.h += 0.9; boss.sync(0.016, this.W); G.slow = 1.2;
    G.hud.banner('Belkhodja est arrêté net', 'La Gazelle noire est hors d’usage', '#ff3d6e');
    await this.wait(1.5);
    if (this.player.vehicle) { this.player.vehicle.vel.set(0, 0, 0); this.player.exit(); }
    const bx = boss.pos.x, bz = boss.pos.z, sh = Math.sin(boss.h), ch = Math.cos(boss.h);
    const ridha = this.spawn(LOOK.ridha, bx + ch * 2.4, bz - sh * 2.4, boss.h + Math.PI / 2);
    const com = this.spawn(LOOKS.police, bx + ch * 4.8 + sh * 1.5, bz - sh * 4.8 + ch * 1.5, boss.h - Math.PI / 2);
    this.spawn(LOOKS.police, bx + ch * 4.8 - sh * 1.5, bz - sh * 4.8 - ch * 1.5, boss.h - Math.PI / 2);
    this.cast = { 'Si Ridha': ridha.root, 'Le commissaire': com.root };
    G.police.clear();
    await this.say([
      ['Si Ridha', 'Ma tnajjamch t7ebsni ! 3andi s7abi…', 'Tu ne peux pas m’arrêter ! J’ai des amis…'],
      ['Le commissaire', 'S7abek fil 7abs, ya Si Ridha. Hamza w Fares 7kew kol chay.', 'Vos amis sont en cellule, Si Ridha. Hamza et Fares ont tout raconté.'],
      ['Le commissaire', 'Ridha Belkhodja, enti mo9boudh 3lik : tazwir, rachwa w tahdid.', 'Ridha Belkhodja, vous êtes en état d’arrestation : faux en écriture, corruption et menaces.'],
      ['Seddik', 'W hedhom el titres mzawrin. Gabès mte3 wledha.', 'Et voici les faux titres. Gabès appartient à ses enfants.'],
    ]);
    // ---------- épilogue : la fête du jasmin, place de l'Horloge ----------
    await G.hud.chapter('Épilogue', 'Une semaine plus tard', 'Place de l’Horloge, c’est la fête du jasmin.', 4200);
    for (const o of this.extra.splice(0)) { if (o.remove) o.remove(this.scene); else this.scene.remove(o.root || o); }
    const px = PLACES.place.x + 10, pz = PLACES.place.z + 12;
    this.player.pos.set(px, 0.15, pz); this.player.heading = Math.PI; G.camSnap = true;
    const ring = [['Zohra', LOOKS.zohra], ['Yasmine', LOOK.yasmine], ['Lamine', LOOKS.lamine], ['Hédi', LOOKS.hedi], ['Moncef', LOOKS.moncef], ['Hamza', LOOK.tank]];
    this.cast = {};
    ring.forEach(([n, look], i) => { const a = Math.PI + (i - 2.5) * 0.42, c = this.spawn(look, px + Math.sin(a) * 3.4, pz + Math.cos(a) * 3.4, a + Math.PI); this.cast[n] = c.root; });
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, c = this.spawn(randomLook(this.r), px + Math.sin(a) * 8 + (this.r() - 0.5), pz + Math.cos(a) * 8, a + Math.PI); c.play('Clapping'); }
    
    await this.say([
      ['Zohra', 'El 7ouma 9a3da. Les titres mzawrin t7ar9ou, w kol dar rja3et l moulaha.', 'Le quartier reste debout. Les faux titres ont brûlé, et chaque maison est rendue à sa famille.'],
      ['Yasmine', '« Gabès Bay » mat. W #SauvonsGabès dar el blad lkol !', '« Gabès Bay », c’est fini. Et #SauvonsGabès a fait le tour du pays !'],
      ['Lamine', 'W el fédération rajja3tlek el licence, ya champion.', 'Et la fédération t’a rendu ta licence, champion.'],
      ['Hamza', 'Ken t7eb, nkoun awel wa7ed fil club mte3ek.', 'Si tu veux bien, je serai le premier inscrit à ton club.'],
      ['Hédi', 'W taw, chnoua, ya Gladiateur ?', 'Et maintenant, Gladiateur ?'],
      ['Seddik', 'Nafta7 club lutte fil entrepôt mte3 el port. Lel sghar mte3 el 7ouma, bla flous.', 'J’ouvre un club de lutte dans l’entrepôt du port. Pour les jeunes du quartier, gratuit.'],
      ['Moncef', 'W el louage dima yestanna : mazelou 24 wileya !', 'Et le louage t’attend toujours : il reste 24 gouvernorats à découvrir !'],
    ]);
    G.save.done.jasmin = true; writeSave();
    addMoney(1000); G.sfx.coin();
    { const pc = this.player.c; this.player._clap = true; pc.play(pc.actions.Dance ? 'Dance' : 'Clapping', 0.3); } // Seddik danse (capture Mixamo)
    G.hud.banner('Gabès est libre', '+1000 DT · Fin de l’histoire de Seddik Gladiator', '#ffd166');
    await this.wait(3.5);
    G.hud.ending();
  };

  // ================= LES RÉGIONS DE GABÈS : une mission propre à chaque région =================
  P.mRegion = async function () {
    const id = this.V.id;
    if (id === 'chenini') return this.mDattes();
    if (id === 'matmata') return this.mGuide();
    if (id === 'chott') return this.mMirage();
  };
  // Chenini : la récolte des dattes, 6 cagettes à ramasser à mobylette entre les palmiers
  P.mDattes = async function () {
    await this.say([
      ['Le cafetier', 'Ya Seddik, el jni mte3 el tmar bda ! El 3ommel kollhom fi Gabès.', 'Seddik, la récolte des dattes a commencé ! Et tous les ouvriers sont partis à Gabès.'],
      ['Le cafetier', 'Lemm 6 cagettes 9bal ma tetba3 el chams 3lihom.', 'Ramasse les 6 cagettes avant que le soleil ne les abîme. La mobylette est devant le souk.'],
    ]);
    const bike = new Vehicle(this.scene, 'mobylette', -122.5, -152, Math.PI, { color: '#2c7a4b' }); this.extra.push(bike);
    await this.goTo(-122.5, -152, 'Monte sur la <b>mobylette</b>', 3.5);
    await this.until(() => this.player.vehicle === bike);
    const mat = new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.8 }), fruit = new THREE.MeshStandardMaterial({ color: 0x6b2f14, roughness: 0.5, emissive: 0x2a0c00 });
    const crates = [];
    for (let i = 0; i < 6; i++) {
      let q; for (let k = 0; k < 40; k++) { q = this.W.randomRoadPoint(this.r); if (crates.every((c) => Math.hypot(c.x - q.x, c.z - q.z) > 70)) break; }
      const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1, 0.5, 0.7), mat); b.position.y = 0.4; const f = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.6), fruit); f.position.y = 0.7; g.add(b, f);
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.8, 32), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; g.add(ring);
      g.position.set(q.x, 0, q.z); this.scene.add(g); this.extra.push(g); crates.push({ x: q.x, z: q.z, g, got: false });
    }
    this.timeLeft = 150; let n = 0;
    await this.until((dt) => {
      const p = this.player.vehicle ? this.player.vehicle.pos : this.player.pos;
      for (const c of crates) { if (c.got) continue; c.g.rotation.y += dt; if ((p.x - c.x) ** 2 + (p.z - c.z) ** 2 < 9) { c.got = true; c.g.visible = false; n++; G.sfx.coin(); G.hud.toast(`Cagette ${n}/6`, pick(['Deglet nour, les dattes de lumière', 'Encore chaudes de soleil', 'Le jardinier sourit'], this.r)); } }
      const left = crates.filter((c) => !c.got); G.hud.blips = left.map((c) => ({ x: c.x, z: c.z, color: '#ffd166', r: 4 }));
      if (left.length) { const c = left.reduce((a, b) => (Math.hypot(a.x - p.x, a.z - p.z) < Math.hypot(b.x - p.x, b.z - p.z) ? a : b)); G.hud.setTarget({ x: c.x, z: c.z }); }
      G.hud.objective(`Ramasse les <b>cagettes de dattes</b> (${n}/6)`);
      return n >= 6;
    });
    this.timeLeft = null; G.hud.timer(null); G.hud.blips = []; G.hud.setTarget(null);
    await this.goTo(PLACES.cafe.x + 4, PLACES.cafe.z - 2, 'Rapporte la récolte au <b>café</b>', 7);
    await this.say([['Le cafetier', 'Ya3tik essa7a ! Hedhi tmar Chenini, a7la tmar fil dénia.', 'Merci ! Ce sont les dattes de Chenini, les meilleures du monde. Prends-en un sac pour Zohra.']]);
    addMoney(140); G.sfx.coin(); G.hud.banner('Récolte terminée', '+140 DT · Oasis de Chenini');
  };
  // Matmata : guide de touristes, en louage, de cour troglodyte en cour troglodyte
  P.mGuide = async function () {
    await this.say([
      ['Le cafetier', 'Fama touristes yheb ychoufou el dyar ta7t el ardh.', 'Des touristes veulent visiter les maisons sous la terre.'],
      ['Le cafetier', 'Warrihom 3 dyar, w sou9 bechwaya : el thniya t9allab !', 'Montre-leur 3 maisons, et conduis doucement : la piste secoue !'],
    ]);
    const van = new Vehicle(this.scene, 'louage', 94, -250, 0, {}); this.extra.push(van);
    await this.goTo(94, -250, 'Monte dans le <b>louage</b> des touristes', 3.5);
    await this.until(() => this.player.vehicle === van);
    let comfort = 1;
    const onCrash = (e) => { if (this.player.vehicle === van && e.impact > 3) { comfort -= Math.min(0.3, e.impact * 0.025); G.hud.toast('Les touristes s’accrochent !', '« Slowly please, Seddik ! »', 'alert'); } };
    G.events.on('crash', onCrash);
    const watch = this.until((dt) => { if (this.player.vehicle === van) { if (van.drift > 4.5) comfort -= dt * 0.08; if (van.speed > 19) comfort -= dt * 0.03; } comfort = Math.max(0, comfort); G.hud.meter('Confort des touristes', comfort); if (comfort <= 0) this.fail('Les touristes sont descendus, furieux.'); return false; });
    watch.catch(() => {});
    const T = (this.W.troglos || []).slice().sort((a, b) => Math.hypot(a.x - 94, a.z + 250) - Math.hypot(b.x - 94, b.z + 250));
    const picks = []; for (const t of T) { if (picks.every((q) => Math.hypot(q.x - t.x, q.z - t.z) > 90)) picks.push(t); if (picks.length === 3) break; }
    const facts = ['Ici, on creuse la cour d’abord, puis les chambres tout autour : 7 mètres sous la terre.', 'En été il fait 45 °C dehors, mais 22 °C dans les chambres creusées.', 'Les jarres d’huile d’olive se gardent dans la pièce la plus profonde.'];
    try {
      for (let i = 0; i < picks.length; i++) {
        const t = picks[i]; G.hud.blips = [{ x: t.x, z: t.z, color: '#ff8a3d' }];
        await this.goTo(t.x, t.z, `Maison troglodyte ${i + 1}/${picks.length} : approche-toi et arrête-toi`, t.r + 16);
        await this.until(() => van.speed < 1.2 && this.player.vehicle === van);
        G.sfx.coin(); G.hud.toast(`Visite ${i + 1}/${picks.length}`, facts[i % 3]);
        await this.wait(2.5);
      }
      await this.goTo(80, -236, 'Ramène les touristes à la <b>station louage</b>', 9);
      await this.until(() => van.speed < 1.5);
    } finally { G.events.off('crash', onCrash); }
    G.hud.meter(null); G.hud.blips = [];
    const gain = 90 + Math.round(comfort * 80);
    addMoney(gain); G.sfx.coin(); G.hud.banner('Visite réussie', `+${gain} DT · confort ${Math.round(comfort * 100)} % · Matmata`);
  };
  // Chott el Fejej : course contre le « Mirage », sur la grande boucle de la croûte de sel
  P.mMirage = async function () {
    await this.say([
      ['Le cafetier', 'Fama wa7ed y9oulou « El Mirage ». 7add ma ghelbou fil chott.', 'Il y a un pilote qu’on appelle « le Mirage ». Personne ne l’a jamais battu sur le chott.'],
      ['Le cafetier', 'Hez el 4x4 mte3i, w warrih chkoun el Gladiateur.', 'Prends mon 4x4 et montre-lui qui est le Gladiateur.'],
    ]);
    const car = new Vehicle(this.scene, 'sahara', -116, -250, 0, { color: '#c8102e' }); this.extra.push(car);
    await this.goTo(car.pos.x, car.pos.z, 'Monte dans le <b>4x4</b>', 4);
    await this.until(() => this.player.vehicle === car);
    const PTS = [[-120, -200], [-120, -280], [280, -280], [280, 200], [-280, 200], [-280, -120], [-120, -120], [-120, -200]];
    const R = route(PTS);
    const rival = new Vehicle(this.scene, 'sahara', -123, -214, Math.PI, { color: '#f4f1ea' }); rival.locked = true; rival.ai = { scripted: true }; this.extra.push(rival);
    const st = { s: R.project(-123, -214), v: 0, stun: 0 };
    await this.goTo(-117, -208, 'Place-toi sur la <b>ligne de départ</b>, à côté du Mirage', 6);
    await this.until(() => car.speed < 1.5);
    G.hud.banner('3… 2… 1… Yalla !', 'Le mirage du Chott', '#ff8a3d'); await this.wait(1.6);
    let cp = 1, ps = 0;
    const run = this.until((dt) => {
      const p = this.player.vehicle ? this.player.vehicle.pos : this.player.pos; ps = Math.max(ps, R.project(p.x, p.z, ps));
      const gap = st.s - ps; driveScripted(rival, R, st, dt, gap > 110 ? 26 : gap < -30 ? 40 : 34);
      G.hud.meter(gap > 0 ? `Le Mirage devant de ${Math.round(gap)} m` : `Tu mènes de ${Math.round(-gap)} m`, Math.max(0, Math.min(1, 0.5 - gap / 300)));
      G.hud.blips = [...PTS.slice(cp + 1, cp + 3).map(([x, z]) => ({ x, z, color: '#ffd166', r: 4 })), { x: rival.pos.x, z: rival.pos.z, color: '#f4f1ea', r: 4.5 }];
      if (st.s >= R.total - 2) this.fail('Le Mirage a disparu dans la chaleur… avant toi.');
      return false;
    });
    run.catch(() => {});
    for (; cp < PTS.length; cp++) { await this.goTo(PTS[cp][0], PTS[cp][1], `Course : point ${cp}/${PTS.length - 1}`, 11); G.sfx.coin(); }
    G.hud.meter(null); G.hud.blips = [];
    addMoney(250); G.sfx.coin(); G.hud.banner('Le Mirage est battu', '+250 DT · Roi du Chott');
  };
}
