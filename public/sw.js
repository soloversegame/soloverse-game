// public/sw.js

const ASSET_CACHE_VERSION = 'soloverse-v1-engine';

// Only include paths guaranteed to return HTTP 200 on Vercel
const CRITICAL_STATIC_MANIFEST = [
  '/',
  '/manifest.webmanifest',
  '/assets/images/layouts/soloverse-logo.png'
];

// Installation Lifecycle: Cache core shell and activate immediately
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(ASSET_CACHE_VERSION).then((cache) => {
      return cache.addAll(CRITICAL_STATIC_MANIFEST);
    }).then(() => self.skipWaiting())
  );
});

// Activation Lifecycle: Take control of all open tabs/PWA windows immediately
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((k) => {
        if (k !== ASSET_CACHE_VERSION) {
          return caches.delete(k);
        }
      })
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Fetch Lifecycle: Serve cached assets and pages when offline
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // 1. Images & Media (Cache-First)
  if (url.pathname.includes('/assets/') || url.pathname.match(/\.(png|jpg|jpeg|gif|svg|webp|ico)$/i)) {
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;

        return fetch(e.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(ASSET_CACHE_VERSION).then((cache) => cache.put(e.request, clone));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // 2. HTML Pages, CSS & JS Bundles (Network-First with Guaranteed Offline Fallback)
  e.respondWith(
    fetch(e.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(ASSET_CACHE_VERSION).then((cache) => cache.put(e.request, clone));
        }
        return networkResponse;
      })
      .catch(async () => {
        const cache = await caches.open(ASSET_CACHE_VERSION);

        // Try exact request match first (ignoring query strings)
        const cachedMatch = await cache.match(e.request, { ignoreSearch: true });
        if (cachedMatch) return cachedMatch;

        // If opening the PWA offline (navigation request), always serve the cached root page '/'
        if (e.request.mode === 'navigate' || url.pathname === '/' || url.pathname === '') {
          const rootPage = await cache.match('/');
          if (rootPage) return rootPage;
        }

        return new Response('Offline — asset not cached yet.', {
          status: 503,
          statusText: 'Offline'
        });
      })
  );
});