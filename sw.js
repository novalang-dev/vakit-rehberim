const CACHE_NAME = 'vakit-rehberim-v1.3.5';

const ASSETS = [
  './',
  './index.html',
  './kible.html',
  './zikir.html',
  './kaza.html',
  './hatim.html',
  './aile.html',
  './esma.html',
  './ramazan.html',
  './dini_gunler.html',
  './manifest.json',
  './css/style.css',
  './js/app.js',
  './js/db.js',
  './js/motor.js',
  './js/icerikler.js',
  './js/zikirmatik.js',
  './js/esma_tarih.js',
  './assets/imsak.jpg',
  './assets/sabah.jpg',
  './assets/ogle.jpg',
  './assets/ikindi.jpg',
  './assets/aksam.jpg',
  './assets/yatsi.jpg'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const asset of ASSETS) {
        try {
          await cache.add(asset);
        } catch (err) {
          console.warn('Önbelleğe alınamayan dosya atlandı:', asset);
        }
      }
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(e.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
          }
          return networkResponse;
        })
        .catch(() => {
          if (e.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});