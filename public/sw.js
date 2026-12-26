const CACHE_NAME = 'macos-27-proled-full-v2';

// 預先快取核心首頁與所有常用桌布、圖示
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icons/apple.png',
  './Wallpaper/GoldenGate_6k.webp',
  './Wallpaper/BigSur_6k.webp',
  './Wallpaper/Monterey_6k.webp',
  './Wallpaper/Ventura_6k.webp',
  './Wallpaper/Sonoma_6k.webp',
  './Wallpaper/Sequoia_6k.webp',
  './Wallpaper/Catalina_6k.webp',
  './Wallpaper/Mojave_6k.webp',
  './Wallpaper/HighSierra_6k.webp',
  './Wallpaper/Sierra_6k.webp',
  './Wallpaper/ElCapitan_6k.webp',
  './Wallpaper/Yosemite_6k.webp',
  './Wallpaper/Mavericks_6k.webp',
  './Wallpaper/MountainLion_6k.webp',
  './Wallpaper/Lion_6k.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // 逐一快取，即使單一檔名不存在也不會中斷整體快取
      return Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          fetch(url).then((res) => {
            if (res && res.status === 200) return cache.put(url, res);
          }).catch(() => {})
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

