const CACHE = 'nestor-oct26-v29';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png','./vendor/tailwind.js', './vendor/fonts.css'];

self.addEventListener('install', e => {
  e.waitUntil(
    fetch('./vendor/fonts.css').then(r => r.text()).then(css => {
      const fuentes = [...css.matchAll(/url\(([^)]+\.woff2)\)/g)].map(m => './vendor/' + m[1]);
      return caches.open(CACHE).then(c => c.addAll(ARCHIVOS.concat(fuentes)));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
