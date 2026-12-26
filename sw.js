const version='werkstatt-5'
const files=['./','index.html','game.js','style.css','land.svg','toys.js','world.js','icon-192.png','icon-512.png','app.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('werkstatt-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true}))))
})
