// SEDDIK GLADIATOR: entry point
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { Lensflare, LensflareElement } from 'three/addons/objects/Lensflare.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { GradeShader, CinemaShader } from './grade.js';
import { DayNight } from './daynight.js';
import { Phone } from './phone.js';
import { Social } from './social.js';
import { Side } from './side.js';
import { Duo } from './duo.js';
import { Weapons } from './weapons.js';
import { Weather } from './weather.js';
import { Gps } from './gps.js';
import { Fx } from './fx.js';
import { Stunts } from './stunts.js';
import { Photo } from './photo.js';
import { Garage } from './garage.js';
import { Jobs } from './jobs.js';
import { G, loadSave } from './game.js';
import { buildWorld } from './world.js';
import { villeById } from './governorates.js';
import { storyState } from './story.js';
import { loadHero, loadHeroModel, loadCharacters, loadMixamoPeople, Peds } from './people.js';
import { loadMixamo, Habitants } from './mixamo.js';
import { Vehicle, collideVehicles, loadCarModels } from './vehicles.js';
import { Traffic, Police } from './traffic.js';
import { Player } from './player.js';
import { Missions } from './missions.js';
import { Hud } from './hud.js';
import { Sfx } from './audio.js';
import { input, initInput } from './input.js';
import { clamp, lerp, wrapAngle } from './util.js';

// tiny event bus
G.events = { h: {}, on(n, f) { (this.h[n] ||= []).push(f); }, off(n, f) { const a = this.h[n]; if (a) { const i = a.indexOf(f); if (i >= 0) a.splice(i, 1); } }, emit(n, d) { for (const f of (this.h[n] || []).slice()) f(d); } };

const $ = (id) => document.getElementById(id);
const loading = (t, p) => { $('load-text').textContent = t; $('load-bar').style.width = Math.round(p * 100) + '%'; };
const params = new URLSearchParams(location.search);

// Aerial perspective: distant things fade towards the sky colour but never vanish completely
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    fogFactor = fogFactor * (0.82 - 0.12 * fogFactor);
  #endif
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;

async function boot() {
  loadSave();
  const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  G.quality = params.get('q') || localStorage.getItem('seddik-gladiator-q') || (touch ? 'bas' : 'haut');
  if (!['bas', 'moyen', 'haut'].includes(G.quality)) G.quality = 'haut';
  const hi = G.quality === 'haut', mid = G.quality === 'moyen'; G.fxOn = hi || mid;
  loading('Polices et textures…', 0.1);
  try { await Promise.all([document.fonts.load('700 40px Cairo'), document.fonts.load('400 40px Lalezar')]); } catch (e) { /* offline */ }

  const canvas = $('game');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: hi, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, hi ? 1.75 : mid ? 1.3 : 1));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = hi ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  G.maxAniso = renderer.capabilities.getMaxAnisotropy();
  G.renderer = renderer;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.2, 2600);
  // sky + sun
  const sky = new Sky(); sky.scale.setScalar(2000); scene.add(sky); // follows the camera, drawn first and behind everything
  sky.material.depthTest = false; sky.material.depthWrite = false; sky.renderOrder = -10; sky.frustumCulled = false; sky.userData.noAO = true;
  sky.onBeforeRender = (r, s, cam) => { sky.position.copy(cam.position); sky.updateMatrixWorld(); };
  const su = sky.material.uniforms; su.turbidity.value = 3.4; su.rayleigh.value = 2.1; su.mieCoefficient.value = 0.0035; su.mieDirectionalG.value = 0.86; su.gain.value = 0.5;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 34), THREE.MathUtils.degToRad(215));
  su.sunPosition.value.copy(sunDir);
  // Reflections: the sky is re-baked into the environment map as the sun moves, so glass,
  // car paint and wet roads reflect the real sky (gold at sunset, dark at night).
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); const sky2 = new Sky(); sky2.scale.setScalar(50); sky2.material.uniforms.gain.value = 0.62; envScene.add(sky2);
  const groundDisc = new THREE.Mesh(new THREE.CircleGeometry(40, 24).rotateX(-Math.PI / 2).translate(0, -2, 0), new THREE.MeshBasicMaterial({ color: 0x6b5d4a })); envScene.add(groundDisc);
  let envRT = null, envKey = '';
  G.refreshEnv = (force) => {
    const u = sky.material.uniforms, u2 = sky2.material.uniforms, sp = u.sunPosition.value;
    const key = [sp.x, sp.y, sp.z, u.turbidity.value, u.rayleigh.value].map((v) => v.toFixed(2)).join();
    if (!force && key === envKey) return; envKey = key;
    for (const k of ['sunPosition', 'turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG', 'up']) if (u[k]) { if (u[k].value.copy) u2[k].value.copy(u[k].value); else u2[k].value = u[k].value; }
    groundDisc.material.color.setHex(0x6b5d4a).multiplyScalar(Math.max(0.05, Math.min(1, sp.y * 3 + 0.3)));
    const rt = pm.fromScene(envScene, 0.02); scene.environment = rt.texture; if (envRT) envRT.dispose(); envRT = rt;
  };
  sky2.material.uniforms.sunPosition.value.copy(sunDir); G.refreshEnv(true);
  scene.environmentIntensity = 0.7;
  scene.fog = new THREE.Fog(0xb9cddb, 240, hi ? 1500 : mid ? 1100 : 700);
  const hemi = new THREE.HemisphereLight(0xe8ecee, 0xc49a6c, 0.7); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe4bf, 3.4); sun.position.copy(sunDir).multiplyScalar(120); sun.castShadow = true;
  const sm = hi ? 4096 : mid ? 2048 : 1024, ext = hi ? 75 : mid ? 65 : 55;
  sun.shadow.mapSize.set(sm, sm); Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 320 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04; scene.add(sun, sun.target);

  const V = villeById(params.get('ville') || G.save.ville); G.ville = V;
  const zarga = V.id === 'zarga';
  if (['sud', 'troglo', 'desert'].includes(V.zone)) { scene.fog.color.set(0xe6d6bd); hemi.color.set(0xf2e4cc); su.turbidity.value = V.zone === 'desert' ? 6 : 5; }
  else if (V.zone === 'nordouest') { scene.fog.color.set(0xc9d6d8); }
  loading(zarga ? 'Construction de Gabès…' : `Voyage en louage vers ${V.fr}…`, 0.3);
  await new Promise((r) => setTimeout(r, 30));
  const W = buildWorld(scene, V); G.world = W;
  W.water.material.uniforms.uSun.value.copy(sunDir);
  if (params.has('heure')) G.save.hour = clamp(parseFloat(params.get('heure')) || 0, 0, 23.99);
  G.daynight = new DayNight({ scene, sky, sun, hemi, W, hi, fogDay: scene.fog.color.getHex() });
  // reflets d'objectif du soleil (textures générées : halo, anneaux, hexagones)
  const flareTex = (size, stops, hex = false) => { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g;
    if (hex) { x.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; x.lineTo(size / 2 + Math.cos(a) * size / 2, size / 2 + Math.sin(a) * size / 2); } x.closePath(); x.fill(); } else x.fillRect(0, 0, size, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  let flare = null;
  if (hi || mid) {
    flare = new THREE.PointLight(0xffffff, 0, 1); flare.castShadow = false;
    const lf = new Lensflare(), main = flareTex(256, [[0, 'rgba(255,250,235,1)'], [0.12, 'rgba(255,230,180,.8)'], [0.4, 'rgba(255,170,90,.15)'], [1, 'rgba(255,150,60,0)']]);
    const hx = flareTex(128, [[0, 'rgba(160,220,255,.35)'], [0.8, 'rgba(120,180,255,.18)'], [1, 'rgba(120,180,255,0)']], true), ring = flareTex(128, [[0, 'rgba(255,200,120,0)'], [0.8, 'rgba(255,200,120,0)'], [0.9, 'rgba(255,210,150,.35)'], [1, 'rgba(255,200,120,0)']]);
    lf.addElement(new LensflareElement(main, 420, 0, new THREE.Color(0xffffff)));
    lf.addElement(new LensflareElement(hx, 60, 0.45)); lf.addElement(new LensflareElement(hx, 90, 0.62)); lf.addElement(new LensflareElement(ring, 160, 0.8)); lf.addElement(new LensflareElement(hx, 40, 1.0));
    flare.add(lf); scene.add(flare); G.flare = flare;
  }
  // title screen at golden hour; the saved time comes back when the game starts
  G.realHour = G.daynight.hour; if (!params.has('heure')) G.daynight.hour = 17.35;
  G.weather = new Weather({ scene, sky, sun, hemi, zone: V.zone, hi, force: params.get('meteo'), W });
  // post-processing (high quality): light bloom on lamps, windows, headlights and the sun
  let composer = null;
  if ((hi || mid) && renderer.capabilities.isWebGL2) {
    try {
      const rt = new THREE.WebGLRenderTarget(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio(), { type: THREE.HalfFloatType, samples: hi ? 4 : 2 });
      composer = new EffectComposer(renderer, rt);
      composer.addPass(new RenderPass(scene, camera));
      // ambient occlusion (GTAO) at half resolution: contact shadows under cars, in corners and alleys
      if (hi && params.get('ao') !== '0') {
        const pr = renderer.getPixelRatio(), half = (v) => Math.max(1, Math.round(v * pr / 2));
        const ao = new GTAOPass(scene, camera, half(innerWidth), half(innerHeight));
        ao.updateGtaoMaterial({ radius: 1.6, distanceExponent: 1.4, thickness: 1.2, scale: 1.25, samples: 12, distanceFallOff: 1, screenSpaceRadius: false });
        ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 12 });
        ao.blendIntensity = 0.9;
        const setSize = ao.setSize.bind(ao); ao.setSize = (w, h) => setSize(Math.max(1, Math.round(w / 2)), Math.max(1, Math.round(h / 2)));
        composer.addPass(ao); G.ao = ao;
      }
      G.bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.22, 0.5, 0.88);
      composer.addPass(G.bloom);
      // profondeur de champ cinéma pendant les dialogues (le décor derrière les personnages devient flou)
      G.dof = new BokehPass(scene, camera, { focus: 4, aperture: 0.0016, maxblur: 0.01 }); G.dof.enabled = false; composer.addPass(G.dof);
      composer.addPass(new OutputPass());
      G.cinema = new ShaderPass(CinemaShader); G.cinema.uniforms.uSun.value = new THREE.Vector2(0.5, 0.5); composer.addPass(G.cinema);
      G.grade = new ShaderPass(GradeShader); composer.addPass(G.grade); document.body.classList.add('fx');
    } catch (e) { console.warn('Effets désactivés', e); composer = null; G.bloom = null; }
  }
  loading(`Habitants de ${V.name} (personnages Mixamo)…`, 0.6);
  const mixP = loadMixamo();
  try { await loadCharacters(); } catch (e) { console.warn('Personnages: version simplifiée', e); }
  loading('Seddik se prépare…', 0.5); await loadHero();
  loadHeroModel('swat'); loadHeroModel('survivor'); // policiers d'intervention et hommes de main (en arrière-plan)
  if (G.quality !== 'bas') { loading('Les voitures arrivent…', 0.55); await loadCarModels(); }
  try { const m = await loadMixamoPeople(); if (m.length) console.info('Mixamo :', m.length, 'personnes animées'); } catch (e) { console.warn('Mixamo', e); }
  const mixGeos = await mixP;

  // vehicles
  for (const p of W.parked) new Vehicle(scene, p.type, p.x, p.z, p.h);
  new Vehicle(scene, 'mobylette', 15, 277, Math.PI / 2, { color: '#1d5fb0' });
  new Vehicle(scene, 'taxi', -30, 277.5, -Math.PI / 2);
  new Vehicle(scene, 'gazelle', 2, 277.5, -Math.PI / 2, { locked: true, color: '#b3121c' }); // la sportive en vitrine (à gagner au garage)
  if (!zarga) new Vehicle(scene, 'mobylette', 93, -205, Math.PI / 2, { color: '#c8102e' });
  G.hud = new Hud(W); G.phone = new Phone(); G.gps = new Gps(W);
  G.sfx = new Sfx();
  G.player = zarga ? new Player(scene, W, -6, 272.5, Math.PI) : new Player(scene, W, 84, -205, 0);
  if (!zarga) { G.save.visited[V.id] = true; (await import('./game.js')).writeSave(); }
  G.traffic = new Traffic(scene, W, hi ? 26 : mid ? 20 : 16);
  G.police = new Police(scene, W);
  G.peds = new Peds(scene, W, hi ? 32 : mid ? 24 : 16);
  G.camera = camera; G.input = input;
  G.habitants = new Habitants(scene, W, mixGeos, hi ? 40 : mid ? 28 : 20);
  G.missions = new Missions(scene, W, G.player);
  G.social = new Social(); G.side = new Side(scene, W, G.missions); G.duo = new Duo(scene, W, G.player); G.weapons = new Weapons(scene, W, G.player);
  G.garage = new Garage(scene, W);
  G.stunts = new Stunts(scene, W);
  G.photo = new Photo(camera, renderer, W);
  G.jobs = new Jobs(scene, W);
  G.fx = new Fx(scene, hi ? 700 : 350);
  G.onTravel = () => { const u = new URL(location.href); u.searchParams.delete('ville'); setTimeout(() => location.replace(u.href), 400); };
  loading('Prêt', 1);
  initInput(canvas);

  // ---------- camera rig ----------
  const cam = { yaw: Math.PI, pitch: 0.28, dist: 5.2, lastMouse: -10, pos: new THREE.Vector3() }; G.camRig = cam;
  G.camSnap = true;
  const tgt = new THREE.Vector3(), want = new THREE.Vector3();
  // la nuit, une lumière d'appoint discrète suit le personnage (lisibilité, comme au cinéma)
  const fill = G.quality === 'bas' ? null : new THREE.PointLight(0xc4d4ff, 0, 9, 1.6); if (fill) scene.add(fill);
  // dialogue shot: over the shoulder, on whoever is talking
  const cineLook = new THREE.Vector3(), cineHead = new THREE.Vector3();
  function cineShot(dt, v) {
    const c = G.cine, o = c && c.obj; if (!o) { cam.cineT = 0; return false; }
    const pl = G.player, P = v ? v.pos : pl.pos, py = v ? v.root.position.y : pl.pos.y;
    const S = o.position, dx = S.x - P.x, dz = S.z - P.z, d = Math.hypot(dx, dz);
    if (d > 26 || d < 0.3) return false;
    const ux = dx / d, uz = dz / d, px = -uz, pz = ux;
    o.rotation.y += wrapAngle(Math.atan2(-dx, -dz) - o.rotation.y) * Math.min(1, dt * 6);
    if (!v) pl.heading += wrapAngle(Math.atan2(dx, dz) - pl.heading) * Math.min(1, dt * 6);
    const back = v ? 4.5 : 2.3, side = v ? 1.6 : 0.85;
    if (c.seddik) { // reverse shot: behind the listener, looking at Seddik
      want.set(S.x + ux * back + px * side, S.y + 1.75, S.z + uz * back + pz * side);
      cineHead.set(P.x, py + (v ? 1.6 : 1.5), P.z);
    } else {
      want.set(P.x - ux * back - px * side, py + (v ? 2.4 : 1.75), P.z - uz * back - pz * side);
      cineHead.set(S.x, S.y + 1.55, S.z);
    }
    want.y = Math.max(want.y, W.heightAt(want.x, want.z) + 0.4);
    const k = cam.cineT ? Math.min(1, dt * 4) : 1; cam.cineT = 1;
    cam.pos.lerp(want, k); cineLook.lerp(cineHead, k);
    camera.position.copy(cam.pos); camera.lookAt(cineLook);
    if (Math.abs(camera.fov - 42) > 0.05) { camera.fov = lerp(camera.fov, 42, Math.min(1, dt * 4 || 1)); camera.updateProjectionMatrix(); }
    G.camYaw = cam.yaw;
    return true;
  }
  // opening shot: from high over the corniche down to Seddik
  const introFrom = new THREE.Vector3(), introAt = new THREE.Vector3();
  function introShot(dt) {
    const it = G.intro; if (!it) return false;
    const pl = G.player;
    it.t += dt; if (input.hit('KeyE', 'Space', 'Enter') && it.t > 1) it.t = it.dur;
    const u = Math.min(1, it.t / it.dur), e = u * u * (3 - 2 * u), a = 2.4 - e * 2.1;
    const r = 90 - e * 84, hgt = 62 - e * 59.6;
    introFrom.set(pl.pos.x + Math.sin(a) * r, pl.pos.y + hgt, pl.pos.z + Math.cos(a) * r);
    introFrom.y = Math.max(introFrom.y, W.heightAt(introFrom.x, introFrom.z) + 1);
    introAt.set(pl.pos.x, pl.pos.y + 1.4 + (1 - e) * 6, pl.pos.z);
    camera.position.copy(introFrom); camera.lookAt(introAt); cam.pos.copy(introFrom);
    cam.yaw = Math.atan2(pl.pos.x - introFrom.x, pl.pos.z - introFrom.z);
    if (u >= 1) { G.intro = null; document.body.classList.remove('cine'); G.camSnap = true; }
    return true;
  }
  function updateCamera(dt) {
    if (introShot(dt)) return;
    const pl = G.player, v = pl.vehicle;
    const sens = 0.0026 * (G.settings.sens || 1);
    const mdx = input.mdx + input.look.x, mdy = input.mdy + input.look.y;
    if (mdx || mdy) { cam.yaw -= mdx * sens; cam.pitch = clamp(cam.pitch + mdy * sens, -0.25, 1.1); cam.lastMouse = G.time; }
    if (input.down('KeyJ')) cam.yaw += dt * 2; if (input.down('KeyL')) cam.yaw -= dt * 2;
    let dist, height;
    if (v) {
      const sp = v.speed;
      dist = (v.def.bike ? 4.2 : v.type === 'louage' ? 8.5 : 6.6) + sp * 0.06; height = v.def.bike ? 1.7 : 2.1;
      const back = v.forwardSpeed() < -2 ? v.h + Math.PI : v.h;
      if (G.time - cam.lastMouse > 1.2) { cam.yaw += wrapAngle(back - cam.yaw) * Math.min(1, dt * (1.2 + sp * 0.08)); cam.pitch += (0.2 - cam.pitch) * Math.min(1, dt * 1.5); }
      tgt.set(v.pos.x, v.root.position.y + height, v.pos.z);
    } else {
      const ak = G.aimK || 0; dist = lerp(4.6, 2.3, ak); height = lerp(1.55, 1.62, ak); // en visée : caméra rapprochée par-dessus l'épaule
      tgt.set(pl.pos.x, pl.pos.y + height, pl.pos.z);
      // caméra à l'épaule (personnage légèrement à gauche de l'écran, comme dans GTA)
      cam.sh = lerp(cam.sh || 0, G.hud.dlg ? 0 : lerp(0.42, 0.78, G.aimK || 0), Math.min(1, dt * 3 + (G.aimK || 0) * dt * 8));
      tgt.x -= Math.cos(cam.yaw) * cam.sh; tgt.z += Math.sin(cam.yaw) * cam.sh;
      if (!(G.aimK > 0.1) && G.time - cam.lastMouse > 2.5 && pl.moveSpeed > 3) cam.yaw += wrapAngle(pl.heading - cam.yaw) * Math.min(1, dt * 0.8);
    }
    if (cineShot(dt, v)) return;
    const cp = Math.cos(cam.pitch), sp2 = Math.sin(cam.pitch);
    want.set(tgt.x - Math.sin(cam.yaw) * cp * dist, tgt.y + sp2 * dist, tgt.z - Math.cos(cam.yaw) * cp * dist);
    const f = W.colliders.rayFrac(tgt.x, tgt.z, want.x, want.z, tgt.y, want.y);
    if (f < 1) want.lerpVectors(tgt, want, Math.max(0.15, f - 0.06));
    want.y = Math.max(want.y, W.heightAt(want.x, want.z) + 0.4);
    if (G.camSnap) { cam.pos.copy(want); G.camSnap = false; } else cam.pos.lerp(want, Math.min(1, dt * (v ? 9 : 14)));
    camera.position.copy(cam.pos);
    if (G.shake > 0) { camera.position.x += (Math.random() - 0.5) * G.shake; camera.position.y += (Math.random() - 0.5) * G.shake; G.shake = Math.max(0, G.shake - dt * 1.5); }
    camera.lookAt(tgt);
    const fov = v ? 62 + Math.min(14, v.speed * 0.35) : 62; if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = lerp(camera.fov, fov, Math.min(1, dt * 3)); camera.updateProjectionMatrix(); }
    G.camYaw = cam.yaw;
    const nt = G.daynight ? G.daynight.night : 0;
    if (fill) fill.intensity = 7 * nt; // (toujours « visible » : basculer la visibilité recompilerait les shaders)
    if (fill && nt > 0.05) { const P = v ? v.pos : pl.pos; fill.position.set(lerp(P.x, cam.pos.x, 0.35), (v ? v.root.position.y : pl.pos.y) + 2.4, lerp(P.z, cam.pos.z, 0.35)); }
  }

  // ---------- title screen ----------
  const title = $('title');
  $('loading').hidden = true; title.hidden = false; clearInterval(window.__tipT);
  { const ss = storyState(G.save); $('chap').textContent = !zarga ? `Monde ouvert · 100 % tunisien · En voyage : ${V.fr}` : `Monde ouvert · 100 % tunisien · ${ss.label}`; G.story = ss; }
  const QN = { bas: 'économie', moyen: 'moyen', haut: 'ultra' }, QNEXT = { bas: 'moyen', moyen: 'haut', haut: 'bas' };
  $('q-label').textContent = 'Graphismes : ' + QN[G.quality];
  // progress card on the title screen
  {
    const sv = G.save, nDone = Object.keys(sv.done || {}).filter((k) => sv.done[k]).length, nGov = Object.keys(sv.local || {}).length, nVis = Object.keys(sv.visited || {}).length;
    const fresh = !sv.intro && !nDone;
    $('play-label').textContent = fresh ? 'Nouvelle partie' : 'Continuer';
    $('play-sub').textContent = fresh ? 'Chapitre 1 · Le retour à Gabès' : $('chap').textContent.replace('Monde ouvert · 100 % tunisien · ', '');
    if (!fresh) $('tcard').innerHTML = `<small>Ta partie · ${Math.round(G.story.pct * 100)} % de l’histoire</small><h3>${G.story.title || 'Histoire terminée'}</h3><div class="prog"><i style="width:${Math.round(G.story.pct * 100)}%"></i></div><p>${zarga ? 'Gabès' : V.fr} · ${G.daynight.label ? '' : ''}${G.save.done.jasmin ? 'Le Gladiateur a sauvé Gabès.' : 'L’histoire continue.'}</p>`
      + `<ul><li><b>${sv.money} DT</b><span>en poche</span></li><li><b>${nDone}</b><span>missions réussies</span></li><li><b>${nGov}/24</b><span>spécialités livrées</span></li><li><b>${nVis}</b><span>gouvernorats visités</span></li></ul>`;
  }
  $('q-toggle').onclick = () => { localStorage.setItem('seddik-gladiator-q', QNEXT[G.quality]); location.reload(); };
  $('play').onclick = async () => {
    if (input.touch) { // Android : plein écran et paysage
      try { const d = document.documentElement; if (d.requestFullscreen && !document.fullscreenElement) await d.requestFullscreen({ navigationUI: 'hide' }); } catch (e) { /* refusé */ }
      try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape'); } catch (e) { /* non supporté */ }
    }
    title.hidden = true; G.started = true; if (!params.has('heure')) G.daynight.hour = G.realHour; G.paused = false; G.sfx.start(); if (G.onSfxStart) G.onSfxStart(); $('hud').hidden = false;
    if (!input.touch && canvas.requestPointerLock) canvas.requestPointerLock();
    if (!zarga) {
      G.hud.banner(`Bienvenue à ${V.fr}`, `${V.ar} · Gouvernorat de ${V.fr} · ${V.region}`);
      setTimeout(() => G.hud.toast(`Le savais-tu ? ${V.fr}`, V.fait), 2600);
      setTimeout(() => G.hud.toast('À voir dans la région', V.lieux), 7000);
    } else if (!G.save.intro) {
      G.intro = { t: 0, dur: 7.5 }; document.body.classList.add('cine');
      await G.hud.chapter('Chapitre 1', 'Le retour à Gabès', 'Seddik descend du louage, après des années loin du quartier.', 5200);
      await new Promise((r) => { const k = () => (G.intro ? requestAnimationFrame(k) : r()); k(); });
      await G.missions.say([
        ['Hédi', 'Seddik ! Ya Gladiateur ! Ba3d el sinin hedhom, wallit l Gabès !', 'Seddik ! Le Gladiateur ! Après toutes ces années, tu es revenu à Gabès !'],
        ['Seddik', 'Wallit ya Hédi. Sma3t elli el 7ouma tbaddlet.', 'Je suis revenu, Hédi. On m’a dit que le quartier avait changé.'],
        ['Hédi', 'El Hadj Mansour wallé y7akkem fi kol chay… w 5tha karhbet bouk.', 'El Hadj Mansour contrôle tout maintenant… et il a pris la voiture de ton père.'],
        ['Hédi', 'Abda b chwaya 5edma. Zohra fil Souk Jara t7eb t3awnek.', 'Commence par un peu de travail. Zohra, au Souk Jara, a besoin d’aide.'],
        ['Hédi', 'El mobylette mte3i 9odemek. M pour la carte, N pour les 24 gouvernorats.', 'Ma mobylette est devant toi. M pour la carte de Gabès, N pour la carte des 24 gouvernorats.'],
      ]);
      G.save.intro = true; (await import('./game.js')).writeSave();
    }
  };
  // ---------- settings (pause menu), kept in this browser ----------
  const SK = 'seddik-gladiator-reglages';
  let saved = {}; try { saved = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (e) { saved = {}; }
  G.settings = Object.assign({ vol: 0.7, sens: 1, day: 60 }, saved);
  const applySettings = () => {
    localStorage.setItem(SK, JSON.stringify(G.settings));
    if (G.sfx.master) G.sfx.master.gain.value = G.settings.vol;
    G.daynight.speed = G.settings.day;
  };
  $('set-vol').value = G.settings.vol; $('set-sens').value = G.settings.sens; $('set-day').value = String(G.settings.day);
  $('set-vol').oninput = (e) => { G.settings.vol = +e.target.value; applySettings(); };
  $('set-sens').oninput = (e) => { G.settings.sens = +e.target.value; applySettings(); };
  $('set-day').onchange = (e) => { G.settings.day = +e.target.value; applySettings(); };
  $('set-q').textContent = `Graphismes : ${QN[G.quality]} → ${QN[QNEXT[G.quality]]} (recharge)`;
  $('set-q').onclick = () => { localStorage.setItem('seddik-gladiator-q', QNEXT[G.quality]); if (G.daynight) G.save.hour = G.daynight.hour; import('./game.js').then((m) => { m.writeSave(); location.reload(); }); };
  applySettings();
  G.onSfxStart = applySettings;
  $('help-btn').onclick = () => { $('help').hidden = !$('help').hidden; };
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); if (composer) composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

  // ---------- loop ----------
  const clock = new THREE.Clock();
  let frames = 0, fpsT = 0, clockT = 0, envT = 0; const sunScr = new THREE.Vector3(), sunScr2 = new THREE.Vector3();
  function frame() {
    requestAnimationFrame(frame);
    let dt = Math.min(0.05, clock.getDelta());
    if (G.photo.on && input.hit('KeyK', 'Escape', 'KeyP')) G.photo.toggle(false);
    else if (G.photo.on) { /* photo mode */ }
    else if (G.garage.open && input.hit('KeyP', 'Escape', 'KeyE')) G.garage.show(false);
    else if (G.garage.open) { /* garage menu is open */ }
    else if (input.hit('KeyK') && G.started) G.photo.toggle(true);
    else if (input.hit('Tab') && G.started && $('fin').hidden && $('pause').hidden && !G.intro && !G.hud.dlg) G.phone.toggle();
    else if (input.hit('KeyP', 'Escape') && G.started && G.phone.open) G.phone.toggle(false);
    else if (input.hit('KeyP', 'Escape') && G.started) { if (!$('bigmap').hidden || !$('tunisie').hidden) { G.hud.toggleBig(false); G.hud.toggleTunisia(false); } else if ($('fin').hidden) { G.paused = !G.paused; $('pause').hidden = !G.paused; if (G.paused && document.exitPointerLock) document.exitPointerLock(); } }
    const live = G.started && !G.paused && !G.photo.on;
    if (live && G.slow > 0) { G.slow -= dt; dt *= 0.35; } // slow motion during a jump
    const pl = G.player;
    if (live) {
      G.time += dt;
      const focus = pl.vehicle ? pl.vehicle.pos : pl.pos;
      if (!G.hud.dlg && !G.intro && !G.lockPlayer) { pl.update(dt, G.camYaw ?? Math.PI); } else if (pl.vehicle) { pl.vehicle.drive(0, 0, true, dt); } else { pl.moveSpeed = 0; if (!G.lockPlayer) pl.c.play('Idle', 0.3); pl.c.root.position.copy(pl.pos); pl.c.root.rotation.y = pl.heading; pl.c.update(dt); }
      if (pl.vehicle) { pl.vehicle.physics(dt, W); G.stunts.step(pl.vehicle, dt); pl.vehicle.sync(dt, W); }
      G.traffic.update(dt, focus);
      G.police.update(dt, pl);
      for (const v of G.vehicles) {
        if (v.driver === 'player' || v.ai || v.cop) continue;
        const far = (v.pos.x - focus.x) ** 2 + (v.pos.z - focus.z) ** 2 > 200 * 200; v.root.visible = !far;
        if (!far && v.speed > 0.05) { v.idle(dt); v.physics(dt, W); v.sync(dt, W); }
      }
      collideVehicles(G.vehicles);
      G.peds.update(dt, focus);
      G.habitants.update(dt, G.time);
      W.update(dt, G.time);
      // audio
      const v = pl.vehicle;
      if ((v ? v.type : '') !== G._vt) { G._vt = v ? v.type : ''; document.body.classList.toggle('in-car', !!v); document.body.classList.toggle('in-taxi', !!v && v.type === 'taxi'); }
      if (v) { if (v.drift > 4 && v.speed > 8) G.fx.tyres(v, clamp((v.drift - 4) * 0.25, 0.2, 1)); G.fx.engine(v, dt); }
      for (const o of G.vehicles) if (o !== v && o.hp < 60 && o.root.visible) G.fx.engine(o, dt);
      if (v) { const rpm = clamp(Math.abs(v.forwardSpeed()) / v.def.maxSpeed, 0, 1); G.sfx.engine(v.hp > 0, (rpm * 3.2) % 1 * 0.5 + rpm * 0.6 + Math.max(0, v.throttle) * 0.12, v.def.bike); G.sfx.screech(v.drift > 4 && v.speed > 8 ? (v.drift - 4) * 0.03 : 0); }
      else { G.sfx.engine(false, 0); G.sfx.screech(0); }
      let nearCop = 1e9; for (const c of G.police.cars) nearCop = Math.min(nearCop, Math.hypot(c.pos.x - focus.x, c.pos.z - focus.z));
      G.sfx.siren(G.police.level, nearCop);
      G.sfx.ambience(clamp(1 - (294 - focus.z) / 120, 0, 1));
      G.hud.wanted(G.police.level);
    }
    if (G.started) {
      if (G.photo.on) G.photo.update(dt); else updateCamera(live ? dt : 0);
      const fp = pl.vehicle ? pl.vehicle.pos : pl.pos;
      G.daynight.update(live ? dt : 0, fp, pl.vehicle);
      G.weather.update(live ? dt : 0, camera.position);
      envT -= dt; if (envT <= 0) { envT = 1.5; G.refreshEnv(); }
      if (G.cinema) {
        const cu = G.cinema.uniforms, dn = G.daynight, sp = sunScr.copy(dn.dir).multiplyScalar(1500).add(camera.position).project(camera);
        const vis = sp.z < 1 && sp.x > -1.4 && sp.x < 1.4 && sp.y > -1.4 && sp.y < 1.4 ? (1 - Math.max(0, Math.abs(sp.x) - 1) * 2.5) * (1 - Math.max(0, Math.abs(sp.y) - 1) * 2.5) : 0;
        cu.uSun.value.set(sp.x * 0.5 + 0.5, sp.y * 0.5 + 0.5); cu.uSunVis.value = Math.max(0, vis) * clamp(dn.dir.y * 6, 0, 1) * (1 - 0.8 * G.weather.k.nuages - G.weather.k.pluie) * (G.photo.on ? 1 : 0.85);
        const v = pl.vehicle, sk = v && !G.photo.on ? clamp((v.speed - 18) / 30, 0, 1) : 0; cu.uBlur.value += (sk * 0.045 - cu.uBlur.value) * Math.min(1, dt * 4);
        cu.uHeat.value = ['sud', 'troglo', 'desert', 'zarga', 'oasis'].includes(V.zone) ? clamp(dn.day * (G.hour > 11 && G.hour < 17 ? 1 : 0.3), 0, 1) * (V.zone === 'desert' ? 1.4 : 0.6) : 0; cu.uTime.value = G.time;
      }
      if (G.grade) { const u = G.grade.uniforms, dn = G.daynight; u.uTime.value = G.time; u.uWarm.value = clamp(0.35 + dn.dusk * 0.65 - dn.night * 0.35, 0, 1); u.uVig.value = document.body.classList.contains('cine') ? 0.5 : 0.32; u.uSat.value = 1.2 - 0.3 * G.weather.k.pluie - 0.1 * G.weather.k.nuages; }
      if (flare) { const dn = G.daynight; flare.visible = dn.dir.y > 0.02 && G.weather.k.pluie < 0.3 && !G.photo.on; flare.position.copy(dn.dir).multiplyScalar(1200).add(camera.position); }
      if (G.dof) { const on = !!G.hud.dlg || !$('fin').hidden; G.dof.enabled = on; if (on) { const t = G.missions && G.missions.cast && G.missions.cast.last ? G.missions.cast.last : pl.c.root; t.getWorldPosition(sunScr2); G.dof.uniforms.focus.value = camera.position.distanceTo(sunScr2); } }
      // chaussée mouillée sous la pluie : plus sombre et plus réfléchissante
      if (W.M && W.M.road) { const wet = G.weather.k.pluie || 0; W.M.road.roughness = 0.96 - wet * 0.62; W.M.road.envMapIntensity = 0.6 + wet * 1.6; W.M.road.color.setScalar(1 - wet * 0.35); if (W.M.side) { W.M.side.roughness = 0.9 - wet * 0.5; W.M.side.color.setScalar(1 - wet * 0.25); } }
      clockT -= dt; if (clockT <= 0) { clockT = 0.5; $('clock').textContent = `${G.weather.label()} ${G.daynight.label()}`; }
      G.gps.update(dt, fp);
      G.hud.update(live ? dt : 0, camera, pl);
      if (live) { G.duo.update(dt); if (input.hit('KeyX') && !G.hud.dlg && !G.paused) G.duo.swap(); G.missions.update(dt); G.side.update(dt); G.weapons.update(dt, camera); G.social.update(dt); G.jobs.update(dt); G.garage.update(dt); }
      G.fx.update(live ? dt : 0, camera, 1 - 0.75 * G.daynight.night);
    } else { // title: slow orbit over the corniche
      // slow crane over the corniche, sun behind the camera (golden hour light on the façades)
      const t = performance.now() / 1000, u = Math.sin(t * 0.045);
      camera.position.set(-150 + u * 70, 34 + Math.sin(t * 0.07) * 6, 318 - u * 20); camera.lookAt(30 + u * 40, 12, 110);
      W.update(dt, performance.now() / 1000);
      G.daynight.update(0, { x: 0, z: 200 }, null);
      G.weather.update(dt, camera.position);
      envT -= dt; if (envT <= 0) { envT = 1.5; G.refreshEnv(); }
    }
    if (composer) composer.render(dt); else renderer.render(scene, camera);
    if (G.photo.on) G.photo.afterRender();
    input.endFrame();
    frames++; fpsT += dt; if (fpsT > 1) { G.fps = frames / fpsT; frames = 0; fpsT = 0; if (G.started && G.quality !== 'haut') { G.fastS = G.fps > 55 ? (G.fastS || 0) + 1 : 0; if (G.fastS === 10 && !G._qTip) { G._qTip = true; G.hud.toast('Ton appareil est puissant', `Passe en graphismes « ${G.quality === 'bas' ? 'moyen' : 'ultra'} » dans le menu Pause pour plus de détails.`, 'ok'); } } if (params.has('debug')) $('zone').title = Math.round(G.fps) + ' fps · ' + renderer.info.render.calls + ' draws'; }
  }
  frame();
  G.scene = scene; window.__G = G;
}

boot().catch((e) => { console.error(e); loading('Erreur : ' + e.message, 1); });
