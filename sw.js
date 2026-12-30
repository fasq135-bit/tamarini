/* Keeps the whole app on the phone. 90df4e2b84 is filled in by tools/build.mjs. */
const CACHE = 'my-workouts-90df4e2b84';
const FILES = ['./', 'style.css', 'figure.js', 'app.js', 'plan.json', 'pics.json', 'body.json', 'body.bin', 'skin.jpg', 'hair.png', 'brows.png', 'lashes.png', 'shoes.jpg', 'eyes.jpg', 'locks.png', 'voice-ar.json', 'voice-en.json', 'manifest.webmanifest', 'emblem.jpg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('my-workouts-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.searchParams.has('check')) return;
  // Saved copy first, so a weak gym signal never slows it down.
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request)).then(r => r || fetch(e.request)));
});
