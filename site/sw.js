// Keeps the whole app on the device so it runs without internet after the first launch.
// The page itself is fetched fresh when online (so updates still arrive) and served from
// the cache when offline. Everything else is served from the cache first.
const CACHE = 'thebox-__BUILD__';
const CORE = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './vendor/three.module.min.js', './vendor/fonts/fonts.css',
  './vendor/fonts/figtree-latin-400-normal.woff2', './vendor/fonts/figtree-latin-500-normal.woff2',
  './vendor/fonts/figtree-latin-600-normal.woff2', './vendor/fonts/cormorant-garamond-latin-400-normal.woff2',
  './vendor/fonts/cormorant-garamond-latin-500-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('thebox-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function withTimeout(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    // the page: network first (4 s), cache when offline
    e.respondWith(
      withTimeout(fetch(req), 4000)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html', {ignoreSearch: true}))
    );
    return;
  }
  // everything else: cache first, then network (and keep a copy)
  e.respondWith(
    caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
