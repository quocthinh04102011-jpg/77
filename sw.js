const C='cho-noi-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{const b=r.clone();caches.open(C).then(c=>c.put(e.request,b));return r}).catch(()=>caches.match(e.request)))});
