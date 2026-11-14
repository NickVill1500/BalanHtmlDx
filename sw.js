const CACHE_NAME = 'balan-064-dx-android-v1';
const APP_ROOT = self.registration.scope;
const APP_FILES = [
  './index.html',
  './manifest.webmanifest',
  './pwa-register.js',
  './Data/styles.css',
  './Data/menu.js',
  './Data/game.html',
  './Data/script.js',
  './Data/aviva-pastoral.js',
  './Data/Images/fbalan0.png',
  './Data/Images/fbalan0go.png',
  './Data/Images/fbalan1.png',
  './Data/Images/fbalan2.png',
  './Data/Images/fgbalan.png',
  './Data/Images/fgbover.png',
  './Data/Images/lbalan.png',
  './Data/Images/lbalango.png',
  './Data/Images/lbalanpest.png',
  './Data/Images/app-icon-192.png',
  './Data/Images/app-icon-512.png',
  './Data/Music/mmenu1.mp3',
  './Data/Music/mmenu2.mp3',
  './Data/Music/mgame1.mp3',
  './Data/Music/mgame2.mp3',
  './Data/Music/mgame3.mp3',
  './Data/Music/mgame4.mp3',
  './Data/Music/mgover.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES.map(path => new Request(new URL(path, APP_ROOT), { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('balan-064-dx-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          const path = new URL(request.url).pathname;
          if (path.endsWith('/game.html')) await cache.put(new URL('./Data/game.html', APP_ROOT), response.clone());
          else if (path.endsWith('/') || path.endsWith('/index.html')) await cache.put(new URL('./index.html', APP_ROOT), response.clone());
        }
        return response;
      } catch (_) {
        const cache = await caches.open(CACHE_NAME);
        const path = new URL(request.url).pathname;
        const fallback = path.endsWith('/game.html') ? './Data/game.html' : './index.html';
        return (await cache.match(new URL(fallback, APP_ROOT))) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
