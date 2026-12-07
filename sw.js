// Офлајн кеш. При свакој новој верзији подићи version у app.json.
const CACHE = 'sv-v10';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'img/uci/GSFC_20171208_Archive_e000276.webp', 'img/uci/GSFC_20171208_Archive_e000923.webp', 'img/uci/GSFC_20171208_Archive_e002035.webp', 'img/uci/GSFC_20171208_Archive_e002069.webp', 'img/uci/PIA00003.webp', 'img/uci/PIA00049.webp', 'img/uci/PIA00104.webp', 'img/uci/PIA00254.webp', 'img/uci/PIA00300.webp', 'img/uci/PIA00317.webp', 'img/uci/PIA00346.webp', 'img/uci/PIA00407.webp', 'img/uci/PIA00601.webp', 'img/uci/PIA01492.webp', 'img/uci/PIA02308.webp', 'img/uci/PIA02418.webp', 'img/uci/PIA03456.webp', 'img/uci/PIA03530.webp', 'img/uci/PIA04866.webp', 'img/uci/PIA07758.webp', 'img/uci/PIA10369.webp', 'img/uci/PIA11682.webp', 'img/uci/PIA11826.webp', 'img/uci/PIA14642.webp', 'img/uci/PIA14909.webp', 'img/uci/PIA14934.webp', 'img/uci/PIA15160.webp', 'img/uci/PIA16827.webp', 'img/uci/PIA16853.webp', 'img/uci/PIA17172.webp', 'img/uci/PIA18071.webp', 'img/uci/PIA18182.webp', 'img/uci/PIA18432.webp', 'img/uci/PIA19048.webp', 'img/uci/PIA19445.webp', 'img/uci/PIA21376.webp', 'img/uci/PIA23791.webp', 'img/uci/PIA24681.webp', 'img/uci/as08-14-2383.webp', 'img/uci/as17-148-22727.webp', 'img/uci/iss040e080833.webp'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put('index.html', cp)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); } return r; })));
});
