// Service worker : rend le site installable et affiche une page claire sans réseau.
// Les pages et les recherches passent toujours par le réseau (données privées, toujours à jour) ;
// seuls les fichiers de présentation (CSS, JS, icônes) et la page hors ligne sont gardés en cache.
const CACHE = 'photos-v1';
const OFFLINE = 'offline.html';
const PRECACHE = [OFFLINE, 'assets/app.css', 'assets/icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match(OFFLINE)));
    return;
  }

  if (url.pathname.includes('/assets/')) {
    // Réponse immédiate depuis le cache, mise à jour en arrière-plan.
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    }));
  }
});
