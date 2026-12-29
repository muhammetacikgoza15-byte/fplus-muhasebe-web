// F(+) Muhasebe — çevrimdışı çalışma için önbellek. Veri burada değil, cihazın IndexedDB'sindedir.
// Ağ önce: internet varsa en yeni sürüm gelir, yoksa son kaydedilen sürüm açılır.
const ONBELLEK = 'fplus-muhasebe-v1';
const DOSYALAR = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== ONBELLEK).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const kopya = r.clone(); caches.open(ONBELLEK).then(c => c.put(e.request, kopya)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
