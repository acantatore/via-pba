const version='via-pba-v5'
const files=['./','./index.html','./via.css','./app.js','./lanus.js','./sign-08.png','./sign-09.png','./sign-10.png','./sign-11.png','./sign-12.png','./sign-13.png','./sign-14.png','./banco.js','./192.png','./512.png','./costa.svg','./manifest.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('via-pba-')&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
})
