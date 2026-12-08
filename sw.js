
const root = new URL(self.registration.scope);
const cachePrefix = root.pathname === '/' ? 'mio-diet-' : 'mio-diet:' + root.pathname + ':';
const cacheName = cachePrefix + "36f626b9f1af";
const assets = ["","manifest.webmanifest","icon-192.png","icon-512.png","assets/lunch-table.jpg","assets/food-guide.jpg","assets/food-guide-extra.jpg","assets/index-BVNIbzwC.js","assets/index-N65zfZxc.css"].map((name) => new URL(name, root).pathname);
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith(cachePrefix) && key !== cacheName).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.open(cacheName).then((cache) => cache.match(root.pathname))));
  } else if (assets.includes(url.pathname)) {
    event.respondWith(caches.open(cacheName).then((cache) => cache.match(url.pathname)).then((cached) => cached || fetch(event.request)));
  }
});