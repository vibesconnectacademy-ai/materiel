/*
  VCA Equipment Manager — service worker
  Version 0.1 — 13/12/2026 (étape 0)
  Rôle : permettre l'ajout à l'écran d'accueil et garder une copie des fichiers
  de la page. Le réseau est toujours prioritaire, pour que chaque mise à jour
  publiée sur GitHub soit visible immédiatement. Aucune donnée n'est stockée ici.
*/
const CACHE = 'vca-materiel-v0.1';
const FICHIERS = ['./', './index.html', './jsQR.min.js', './manifest.json', './vca-logo.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(rep => {
      const copie = rep.clone();
      caches.open(CACHE).then(c => c.put(req, copie));
      return rep;
    }).catch(() => caches.match(req, {ignoreSearch: true}))
  );
});
