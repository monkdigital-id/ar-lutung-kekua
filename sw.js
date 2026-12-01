// Service worker: AR tetap bisa dipakai tanpa internet setelah pernah dibuka / disimpan.
// Ubah VERSI setiap kali ada pembaruan agar HP mengunduh versi baru.
const VERSI = 'v3';
const CACHE_APP = 'lk-app-' + VERSI, CACHE_ASET = 'lk-aset-' + VERSI;
const INTI = ['./', 'index.html', 'fitur.js', 'manifest.json', 'vendor/aframe-v1.5.0.min.js', 'vendor/mindar-image-aframe.prod.js',
              'assets/kekua.png', 'assets/lutung.png', 'assets/jalak.png', 'assets/kakek.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_APP).then(c => c.addAll(INTI)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('lk-') && n !== CACHE_APP && n !== CACHE_ASET).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || req.headers.has('range')) return;
  const besar = /\/assets\/|\/vendor\//.test(url.pathname);
  if (besar) {
    // gambar, data target, pustaka: ambil dari simpanan dulu (hemat kuota), unduh bila belum ada
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(ada => ada || fetch(req).then(r => {
      if (r.ok) { const salin = r.clone(); caches.open(CACHE_ASET).then(c => c.put(req, salin)); }
      return r;
    })));
  } else {
    // halaman & skrip: pakai yang terbaru bila online, simpanan bila offline
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const salin = r.clone(); caches.open(CACHE_APP).then(c => c.put(req, salin)); }
      return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(ada => ada || caches.match('index.html'))));
  }
});
