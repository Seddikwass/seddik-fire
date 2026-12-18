// Service worker : le jeu s'installe sur l'écran d'accueil Android et se relance même sans réseau.
// Réseau d'abord (toujours la dernière version du jeu), cache si le téléphone est hors ligne.
const VERSION = 'sg-19';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then((c) => c.addAll(['./', 'index.html', 'css/style.css', 'css/next.css', 'css/fonts.css', 'js/main.js', 'lib/three.module.min.js', 'manifest.webmanifest', 'icons/icon-192.png']).catch(() => {}))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then((c) => fetch(e.request).then((r) => { if (r && r.ok) c.put(e.request, r.clone()); return r; })
    .catch(() => c.match(e.request, { ignoreSearch: true }))));
});
