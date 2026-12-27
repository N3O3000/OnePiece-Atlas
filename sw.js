const version='op-atlas-v16-1',core=['/','/index.html','/atlas-main.js','/atlas.css','/extra.css','/atlas10.css','/studio.css','/lecture15.css','/fan16.svg','/manga16.css','/evol16.css','/peuples16.css','/logo.png','/sea.webp','/o.ttf','/r.ttf','/manifest.webmanifest','/icon192.png','/icon512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(core))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('op-atlas-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin||!core.includes(u.pathname)||u.search)return
 e.respondWith(fetch(r).catch(()=>caches.match(r)))
})
