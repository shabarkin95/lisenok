// Keep cache entries and navigation handling inside this game on GitHub Pages.
const base = new URL('./', self.location.href)
const entry = new URL('index.html', base).href
const prefix = 'pereval:' + base.pathname + ':'
const cacheName = prefix + '1275b0c0d6cd'
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.add(new Request(entry, {cache:'reload'})))
    .then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  if (url.href !== base.href && url.href !== entry) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    try {
      const response = await fetch(request)
      if (response.ok || response.status < 500) return response
      return (await cache.match(entry)) || response
    } catch (error) {
      const saved = await cache.match(entry)
      if (saved) return saved
      throw error
    }
  })())
})
