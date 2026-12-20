// eerst internet, zonder internet de bewaarde versie
const C='schaken-2',SF='schaken-stockfish-19',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('schaken-')&&x!==C&&x!==SF).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/versie.json')||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
 // Stockfish verandert nooit: een keer laden is genoeg
 if(u.pathname.includes('/sf/'))return e.respondWith(caches.match(r,{ignoreSearch:true}).then(a=>a||fetch(r).then(b=>{if(b.ok){const k=b.clone();e.waitUntil(caches.open(SF).then(c=>c.put(r,k)))}return b})));
 e.respondWith(fetch(r).then(a=>{if(a.ok||a.type==='opaque'){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
