// Fast Talk service worker — v17 (2026-12-14).
// Page navigations are network-first and are always answered with a clean,
// non-redirected response from the network; the cached shell is used only when
// the network really fails.
// Nothing that is not a same-origin, status-200, non-redirected response is ever
// written to the cache: Cloudflare answers *.html with a 308 to the clean path,
// and a cached redirect served to a navigation is what breaks the app with
// ERR_FAILED. Cross-origin requests are left to the browser.
const CACHE = 'fasttalk-v18-nav-network-first';
const SHELL_KEY = new URL('__shell__', self.registration.scope).href;
const OFFLINE = '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1"><title>Fast Talk</title>' +
  '<body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;' +
  'background:#0c2346;color:#fff;font-family:system-ui,sans-serif;text-align:center">' +
  '<div><h1 style="font-size:20px;margin:0 0 8px">لا يوجد اتصال بالإنترنت</h1>' +
  '<p style="margin:0;opacity:.75">افتح الصفحة تاني لما الشبكة ترجع.</p></div></body></html>';

function clean(res) {
  return !!res && res.status === 200 && res.ok === true && res.redirected !== true && res.type === 'basic';
}

function asClean(res, type) {
  // Rebuild the response so no redirect flag can travel with it.
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: { 'Content-Type': res.headers.get('Content-Type') || type }
  });
}

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function networkFirstNavigation(req) {
  try {
    const res = await fetch(req);
    if (res.redirected) return asClean(res, 'text/html; charset=utf-8');
    if (clean(res)) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(SHELL_KEY, copy)).catch(() => {});
    }
    return res;
  } catch (err) {
    const hit = await caches.match(SHELL_KEY);
    if (hit) return new Response(hit.body, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    return new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => {
    if (clean(res)) cache.put(req, res.clone()).catch(() => {});
    return res;
  }).catch(() => hit);
  return hit || net;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate' || req.destination === 'document') {
    e.respondWith(networkFirstNavigation(req));
    return;
  }
  e.respondWith(staleWhileRevalidate(req));
});
