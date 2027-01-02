const CACHE_NAME = 'billing-v2';

self.addEventListener('install', () => self.skipWaiting());

// Remove copies saved by the old version.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Always try the internet first. Use the saved page only when offline.
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          e.waitUntil(caches.open(CACHE_NAME).then((c) => c.put('/index.html', copy)));
        }
        return response;
      })
      .catch(() => caches.match('/index.html').then((r) => r || Response.error()))
  );
});
