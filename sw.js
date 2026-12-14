const CACHE = 'fasttalk-v16';
const ASSETS = ['./', './index.html', './app.html', './content.js', './packs.js', './manifest.webmanifest', './assets/icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())); });
function offlineShell(){
  return caches.match('./app.html').then(h => h ? new Response(h.body, { status: 200, headers: h.headers }) : Response.error());
}
self.addEventListener('fetch', e => {
  if(e.request.mode === 'navigate'){
    e.respondWith(fetch(e.request).catch(offlineShell));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if(e.request.url.startsWith('https://fonts.g') || e.request.url.includes('/assets/audio/')){ const cl = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cl)); }
    return r;
  }).catch(offlineShell)));
});
