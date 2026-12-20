// Service worker : garde l'appli en cache pour qu'elle s'ouvre sans réseau.
// Stratégie : on répond tout de suite depuis le cache, et on rafraîchit le cache
// en arrière-plan quand il y a du réseau. Une mise à jour apparaît donc au lancement suivant.
const CACHE = 'tables-v1';
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'fonts/bricolage-grotesque.woff2',
  'fonts/playwrite-fr-moderne.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const fresh = caches.open(CACHE).then(cache =>
    fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; })
  );
  event.respondWith(caches.match(req, { ignoreSearch: true }).then(cached => cached || fresh));
  event.waitUntil(fresh.catch(() => {}));
});
