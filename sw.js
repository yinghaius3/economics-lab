const prefix='econlab:'+self.registration.scope+':', current=prefix+'463ac6cf39a6'
const assets=["app.js","app.webmanifest","art.js","challenges.js","concepts.js","course.js","draw.js","harbor.js","index.html","lessons/A01.js","lessons/A02.js","lessons/A03.js","lessons/A04.js","lessons/A05.js","lessons/A06.js","lessons/A07.js","lessons/A08.js","lessons/A09.js","lessons/A10.js","lessons/A11.js","lessons/A12.js","lessons/M01.js","lessons/M02.js","lessons/M03.js","lessons/M04.js","lessons/M05.js","lessons/M06.js","lessons/M07.js","lessons/M08.js","lessons/M09.js","lessons/M10.js","lessons/M11.js","lessons/M12.js","macro.js","store.js","style.css","icon-180.png","icon-192.png","icon-512.png"]
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(current)
 await cache.addAll(assets.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==current)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 const name=url.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(assets.includes(name))event.respondWith(caches.open(current).then(c=>c.match(new URL(name,self.registration.scope).href)).then(r=>r||fetch(event.request)))
})
