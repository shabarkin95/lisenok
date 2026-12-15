// Offline support. The build fills in the list of files and a version derived from their content.
const VERSION = '2dcdbbc742eb';
const FILES = ["apple-touch-icon.png","assets/audio/cut-and-run.mp3","assets/audio/funky-chunk.mp3","assets/audio/motorcycle.mp3","assets/audio/rocket-power.mp3","assets/brand/icon-192.png","assets/brand/icon-512.png","assets/brand/icon-maskable-512.png","assets/brand/preview.png","assets/brand/wordmark.svg","assets/fonts/RobotoCondensed-Regular.ttf","assets/google-05p2TrQw.js","assets/index-B90-hyOx.js","assets/index-BmlL0gkq.css","assets/levels/levels.mrg","assets/sprites/3x/btn_b_down.9.png","assets/sprites/3x/btn_b_up.9.png","assets/sprites/3x/btn_br_down.9.png","assets/sprites/3x/btn_br_up.9.png","assets/sprites/3x/btn_n_down.9.png","assets/sprites/3x/btn_n_up.9.png","assets/sprites/3x/btn_r_down.9.png","assets/sprites/3x/btn_r_up.9.png","assets/sprites/3x/ic_downloaded.png","assets/sprites/3x/ic_downloaded_selected.png","assets/sprites/3x/ic_installed.png","assets/sprites/3x/ic_installed_selected.png","assets/sprites/3x/ic_menu_down.png","assets/sprites/3x/ic_menu_up.png","assets/sprites/3x/ic_sort_down.png","assets/sprites/3x/ic_sort_up.png","assets/sprites/3x/levels_wheel0.png","assets/sprites/3x/levels_wheel1.png","assets/sprites/3x/levels_wheel2.png","assets/sprites/3x/s_arrow_down.png","assets/sprites/3x/s_arrow_up.png","assets/sprites/3x/s_bluearm.png","assets/sprites/3x/s_bluebody.png","assets/sprites/3x/s_blueleg.png","assets/sprites/3x/s_engine.png","assets/sprites/3x/s_fender.png","assets/sprites/3x/s_flag_finish0.png","assets/sprites/3x/s_flag_finish1.png","assets/sprites/3x/s_flag_finish2.png","assets/sprites/3x/s_flag_start0.png","assets/sprites/3x/s_flag_start1.png","assets/sprites/3x/s_flag_start2.png","assets/sprites/3x/s_helmet.png","assets/sprites/3x/s_lock0.png","assets/sprites/3x/s_lock1.png","assets/sprites/3x/s_lock2.png","assets/sprites/3x/s_medal_bronze.png","assets/sprites/3x/s_medal_gold.png","assets/sprites/3x/s_medal_silver.png","assets/sprites/3x/s_steering.png","assets/sprites/3x/s_wheel1.png","assets/sprites/3x/s_wheel2.png","favicon.svg","./","manifest.webmanifest"];
const CACHE = `wheelie-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      // A replay link opens the same page whatever follows the address.
      // Servers that answer with `Vary: Origin` would otherwise hide scripts and styles from the lookup.
      const cached = await cache.match(request.mode === 'navigate' ? './' : request.url, {
        ignoreSearch: true,
        ignoreVary: true,
      });
      if (cached) return cached;
      const response = await fetch(request);
      // Whole files fetched later (level packs) are kept for offline play too.
      if (response.status === 200) await cache.put(request, response.clone());
      return response;
    })(),
  );
});
