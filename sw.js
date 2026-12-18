// Cache per uso offline. Cambiare VERSION a ogni rilascio.
const VERSION = 'v0.4.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'img/logo-giacomini.png', 'img/logo-giacomini-bianco.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const u = new URL(e.request.url);
    if (r.ok && (u.origin === location.origin || u.host === 'cdn.jsdelivr.net' || u.host.endsWith('fonts.googleapis.com') || u.host === 'fonts.gstatic.com')) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
