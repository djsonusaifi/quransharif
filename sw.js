// Offline support.
//  - App files (html/css/js): network-first → update deploy karte hi sabko naya version milta hai; offline par cache.
//  - Quran data / fonts / icons: cache-first → ek baar download, phir hamesha offline.
const VERSION = 'quran-v2';
const SHELL = [
  './', 'index.html', 'app.css', 'app.js', 'manifest.webmanifest',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'data/surahs.json', 'data/pages.json', 'data/juz.json', 'data/layout.json', 'data/wv.json',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const put = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; };

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const isAsset = /\/(data|fonts|icons)\//.test(url.pathname);
  e.respondWith(isAsset
    ? caches.match(e.request).then(hit => hit || fetch(e.request).then(r => put(e.request, r)))
    : fetch(e.request).then(r => put(e.request, r)).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match('index.html'))));
});
