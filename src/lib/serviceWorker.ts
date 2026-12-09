/**
 * The service worker's source, written to dist/sw.js by the build (scripts/prerender.mjs), so that SITE.offline
 * decides what every visitor's browser runs:
 *
 * - On: pages are fetched from the network first (a fresh deploy always shows), with the last copy kept for
 *   when there is no connection. Build files (/assets/, content-hashed) and fonts are kept once fetched; photos
 *   are served from the saved copy and refreshed in the background, up to a fixed number. Only this site's own
 *   files: YouTube, maps and anything else from another address are never touched.
 * - Off (the kill switch): a worker that deletes everything it saved and unregisters itself. Browsers check
 *   /sw.js for changes on every visit, so this reaches every installed copy, even one whose page is out of date.
 */
const CACHE_PREFIX = 'nw-';

export function serviceWorkerSource(enabled: boolean, version: string): string {
  if (!enabled) {
    return `// Offline support is switched off (SITE.offline): remove the saved files and this worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('${CACHE_PREFIX}')) await caches.delete(key);
      await self.registration.unregister();
    })(),
  );
});
`;
  }

  return `// New Wine School of the Spirit: offline support. Build ${version}.
const PAGES = '${CACHE_PREFIX}pages-${version}';
const BUILD = '${CACHE_PREFIX}build-${version}';
const MEDIA = '${CACHE_PREFIX}media';
const MEDIA_MAX = 80;
const KEEP = [PAGES, BUILD, MEDIA];

self.addEventListener('install', (event) => {
  // Keep the home page for offline visits from the start
  event.waitUntil(caches.open(PAGES).then((cache) => cache.add(new Request('/', { cache: 'reload' }))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('${CACHE_PREFIX}') && !KEEP.includes(key)) await caches.delete(key);
      if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
      await self.clients.claim();
    })(),
  );
});

async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

async function page(event) {
  const cache = await caches.open(PAGES);
  // Each page is kept under its own path (the home page under "/"), so another page never replaces the home page
  const path = new URL(event.request.url).pathname;
  const key = path === '/index.html' ? '/' : path;
  try {
    const response = (await event.preloadResponse) || (await fetch(event.request));
    if (response.ok && response.type === 'basic') cache.put(key, response.clone());
    return response;
  } catch (error) {
    return (await cache.match(key)) || (await cache.match('/')) || Response.error();
  }
}

async function build(request) {
  const cache = await caches.open(BUILD);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function media(event) {
  const cache = await caches.open(MEDIA);
  const saved = await cache.match(event.request);
  const fresh = fetch(event.request).then(async (response) => {
    if (response.ok && response.type === 'basic') {
      await cache.put(event.request, response.clone());
      await trim(cache, MEDIA_MAX);
    }
    return response;
  });
  if (saved) {
    event.waitUntil(fresh.catch(() => {}));
    return saved;
  }
  return fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') return event.respondWith(page(event));
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/fonts/')) return event.respondWith(build(request));
  if (/\\.(avif|webp|jpe?g|png|svg)$/i.test(url.pathname)) return event.respondWith(media(event));
});
`;
}
