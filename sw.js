// The page itself comes from the internet when it answers within 2.5 seconds, so updates
// show straight away. Otherwise, and for every other file, the saved copy is used.
const CACHE = 'weight-tracker-v9';
const FILES = ['./', 'config.js', 'foods.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'fonts/figtree.woff2', 'fonts/anton.woff2', 'fonts/saira.woff2', 'fonts/unbounded.woff2', 'fonts/fredoka.woff2', 'fonts/chakra-petch.woff2', 'fonts/fraunces.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('weight-tracker-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const page = e.request.mode === 'navigate';
  const key = page ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(key);
    const fresh = fetch(page ? new Request(url, { cache: 'no-cache' }) : e.request).then(res => {
      if (res.ok) cache.put(key, res.clone());
      return res;
    });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    if (!page) return saved;
    const late = new Promise(done => setTimeout(done, 2500, saved));
    return Promise.race([fresh.then(res => res.ok ? res : saved).catch(() => saved), late]);
  }));
});

// Reminders from supabase/functions/remind. Tapping one opens the right screen.
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(m.title || 'Weight tracker', {
    body: m.body || 'Time to check in.', tag: m.kind || 'reminder', icon: 'icon-192.png', data: { go: m.go || 'today' },
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = e.notification.data?.go || 'today';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async open => {
    const page = open.find(c => c.url.startsWith(self.registration.scope));
    if (!page) return self.clients.openWindow('./?go=' + go);
    await page.focus().catch(() => {});
    page.postMessage({ go });
  }));
});
