const CACHE='ledger-v021-static';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ledger-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;e.respondWith(fetch(r).then(async response=>{if(response.ok&&r.mode==='navigate'){const c=await caches.open(CACHE);await c.put('./index.html',response.clone())}return response}).catch(()=>caches.match(r).then(v=>v||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))))});
