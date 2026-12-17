const CACHE_NAME = 'sean-pwa-v1';
const PRECACHE_URLS = [
  '/',
  '/offline.html',
  '/pwa-offline.css',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/sean-pwa-192.png',
  '/icons/sean-pwa-512.png',
  '/icons/sean-pwa-maskable-512.png'
];
const OFFLINE_URL = new URL('/offline.html', self.location.origin);
const HOME_URL = new URL('/', self.location.origin);

async function getNavigationFallback(cache) {
  return (await cache.match(OFFLINE_URL)) || (await cache.match(HOME_URL));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith('sean-pwa-') && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

async function fetchAndCache(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok && response.type !== 'opaque') {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cachedResponse = await cache.match(request);
    if (cachedResponse) return cachedResponse;

    if (request.mode === 'navigate') {
      const offlineResponse = await getNavigationFallback(cache);
      if (offlineResponse) return offlineResponse;
    }
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' || ['style', 'script', 'image', 'font'].includes(request.destination)) {
    event.respondWith(fetchAndCache(request));
  }
});
