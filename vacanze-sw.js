// Tiene una copia di «Vacanze a Marioland» per giocare senza internet. Tocca solo i suoi file.
const CACHE = 'vacanze-1', FILES = ['vacanze.html', 'vacanze.webmanifest', 'icona-192.png', 'icona-512.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const name = new URL(e.request.url).pathname.split('/').pop();
  if (e.request.method !== 'GET' || !FILES.includes(name)) return;
  // prima la rete, così arrivano le versioni nuove; senza rete, la copia
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(name, copy)); } return r; }).catch(() => caches.match(name)));
});
