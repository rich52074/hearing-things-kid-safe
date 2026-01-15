
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open('kid-safe-prompter-cache-20260115005243').then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.webmanifest',
      './icons/icon-192.png',
      './icons/icon-512.png'
    ]))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => { if(k.startsWith('kid-safe-prompter-cache-') && k !== 'kid-safe-prompter-cache-20260115005243') return caches.delete(k); })))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // App shell: try cache first, then network
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((resp) => {
      // cache GET navigations and static assets for offline reuse
      try {
        if (req.method === 'GET' && (req.mode === 'navigate' || req.destination === 'document' || req.destination === 'image' || req.destination === 'style' || req.destination === 'script')) {
          const respClone = resp.clone();
          caches.open('kid-safe-prompter-cache-20260115005243').then((c) => c.put(req, respClone));
        }
      } catch (e) { /* ignore */ }
      return resp;
    }).catch(() => cached))
  );
});
