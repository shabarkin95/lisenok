// PWA cache scoped to /pereval/ only; never changes game save storage.
const base = new URL('./', self.location.href);
const entry = new URL('index.html', base).href;
const prefix = 'pereval:' + base.pathname + ':';
const cacheName = prefix + 'pwa-v2-approved-icon';
const assets = ['index.html','pwa.js','manifest.webmanifest','icon-180-v2.png','icon-192-v2.png','icon-512-v2.png','icon-maskable-512-v2.png'].map(p=>new URL(p,base).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'}))))
    .then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);url.search='';url.hash='';
  const nav=url.href===base.href||url.href===entry;
  if(!nav&&!assets.includes(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const key=nav?entry:url.href;
    try {
      const response=await fetch(event.request);
      if(response.ok){await cache.put(key,response.clone());return response;}
      if(response.status<500)return response;
      return (await cache.match(key))||response;
    }catch(error){const saved=await cache.match(key);if(saved)return saved;throw error;}
  })());
});