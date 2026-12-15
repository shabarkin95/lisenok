const version='discovery-2026-3'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','collection.js','atlas.js?v=3.0','atlas.css?v=3.0','fox.css','fox.js','nunito.ttf','murals/0.webp','fox-180.png','fox-192.png','fox-512.png','fox-maskable-512.png','atlas.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('discovery-2026-2')])))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET')return
 e.respondWith((async()=>{
 const c=await caches.open(version)
 const media=/\.(webp|mp3|png|ttf)$/.test(r.url)
 const cached=await c.match(r.url)
 if(media&&cached){
  const m=r.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/)
  if(m){
   const b=await cached.blob(),start=Number(m[1]),end=m[2]?Math.min(+m[2],b.size-1):b.size-1
   if(start>end)return new Response(null,{status:416})
   return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+b.size,'Content-Length':end-start+1,'Content-Type':b.type,'Accept-Ranges':'bytes'}})
  }
  return cached
 }
 try{
  const res=await fetch(r)
  if(res.status===200)await c.put(r.url,res.clone()).catch(()=>{})
  return res
 }catch{return cached||(r.mode==='navigate'?await c.match('./'):Response.error())}
 })())
})
