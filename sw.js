// Guarda o app inteiro no aparelho para abrir sem internet.
const V = 'fctrt-95cafe4c5c';
const FILES = ["./", "fonts/inter.woff2", "fonts/source-serif-4.woff2", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "cards/index.json", "cards/num-set.json", "cards/dt-a05.json", "cards/dt-a06.json", "cards/dt-a04.json", "cards/dt-a07.json", "cards/dt-a02.json", "cards/dt-a03.json", "cards/dt-a01.json", "cards/dt-a08.json", "cards/dt-a09.json", "cards/dt-a11.json", "cards/dt-a12.json", "cards/dt-a10.json", "cards/clt-1.json", "cards/clt-2.json", "cards/clt-3.json", "cards/num.json", "manifest.webmanifest"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fctrt-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch: true});
    return hit || fetch(e.request);
  }));
});
