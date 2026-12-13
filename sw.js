const CACHE = 'fasttalk-v13-quick-wins';
const ASSETS = ['./', './index.html', './app.html', './content.js', './packs.js', './manifest.webmanifest', './assets/icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())); });
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if(e.request.url.startsWith('https://fonts.g') || e.request.url.includes('/assets/audio/')){ const cl = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cl)); }
    return r;
  }).catch(() => caches.match('./app.html'))));
});
