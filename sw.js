// Offline support + automatic updates.
// Online: always fetches the newest version (and refreshes the cache).
// Offline: serves the cached copy.
// When adding a new game, add its files to FILES and bump VERSION.
const VERSION = 'v6';
const CACHE = 'gry-babci-' + VERSION;
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'bubble-shooter/',
  'bubble-shooter/index.html',
  'bubble-shooter/icon.png',
  'pasjans-pajak/',
  'pasjans-pajak/index.html',
  'pasjans-pajak/icon.png',
  'sudoku/',
  'sudoku/index.html',
  'sudoku/icon.png',
  'kulki/',
  'kulki/index.html',
  'kulki/icon.png',
  'saper/',
  'saper/index.html',
  'saper/icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gry-babci-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    const timeout = new Promise(r => setTimeout(() => r(null), 4000));
    const res = await Promise.race([net, timeout]);
    if (res) return res;
    const hit = await cache.match(req, { ignoreSearch: true });
    return hit || (await net) || Response.error();
  })());
});
