// Anvi TV service worker: keeps the app shell available offline.
// Playlists are cached by the app itself (IndexedDB); video streams are never cached.
const CACHE = 'anvi-tv-v28';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon-32.png', 'icons/apple-touch-icon.png'];
const HLS = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      await c.addAll(SHELL);
      try { await c.add(HLS); } catch (err) { /* offline install: hls.js is added on first online run */ }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isHls = req.url === HLS;
  if (!sameOrigin && !isHls) return; // playlists, logos and streams go straight to the network

  if (req.mode === 'navigate') {
    // page: network first, fall back to the saved copy
    e.respondWith(
      fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put('index.html', copy));
        return r;
      }).catch(() => caches.match('index.html'))
    );
    return;
  }
  // everything else in the shell: saved copy first, then network
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return r;
    }))
  );
});
