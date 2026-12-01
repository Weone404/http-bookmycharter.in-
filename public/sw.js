/* Book My Charter service worker.
 *
 * Repeat visits open instantly and keep working on a weak or dropped
 * connection:
 *  - Build files, fonts and images are content-hashed, so they are served from
 *    the phone's cache first and never re-downloaded.
 *  - Pages always try the network first (so content is never stale) and fall
 *    back to the last saved copy if the network is slow or gone.
 *  - Form submissions and the API are never touched.
 */
const VERSION = 'bmc-v1';
const STATIC = `${VERSION}-static`;
const PAGES = `${VERSION}-pages`;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const isStatic = (url) =>
  url.pathname.startsWith('/_next/static/') ||
  url.pathname.startsWith('/_next/image') ||
  url.pathname.startsWith('/images/') ||
  /\.(woff2|png|jpg|jpeg|webp|avif|svg|ico)$/.test(url.pathname);

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  if (isStatic(url)) {
    event.respondWith(
      caches.open(STATIC).then(async (cache) => {
        const hit = await cache.match(request);
        if (hit) return hit;
        const res = await fetch(request);
        if (res.ok) cache.put(request, res.clone());
        return res;
      }),
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(PAGES);
        try {
          const network = fetch(request);
          // Give the network three seconds before falling back to the saved copy.
          const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 3000));
          const res = await Promise.race([network, timeout]);
          if (res.ok) cache.put(request, res.clone());
          return res;
        } catch {
          return (await cache.match(request)) || (await cache.match('/')) || fetch(request);
        }
      })(),
    );
  }
});
