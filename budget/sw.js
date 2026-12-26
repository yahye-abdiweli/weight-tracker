// Works like the tracker's sw.js: the page comes from the internet when it answers within 2.5 seconds,
// otherwise the saved copy is used. Only the app's own files are saved here, never your figures.
const CACHE = 'budget-v1';
const FILES = ['./', 'xlsx.full.min.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', '../config.js',
  '../fonts/inter.woff2', '../fonts/jetbrains-mono.woff2', '../fonts/plus-jakarta-sans.woff2', '../fonts/space-grotesk.woff2', '../fonts/urbanist.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('budget-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const page = e.request.mode === 'navigate';
  const key = page ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(key);
    if (saved && !page) return saved;
    const fresh = fetch(page ? new Request(url, { cache: 'no-cache' }) : e.request).then(res => {
      if (res.ok) cache.put(key, res.clone());
      return res;
    });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    const late = new Promise(done => setTimeout(done, 2500, saved));
    return Promise.race([fresh.then(res => res.ok ? res : saved).catch(() => saved), late]);
  }));
});
