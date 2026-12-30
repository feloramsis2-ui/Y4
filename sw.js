const C='psf4-9';self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','firebase-app-compat.js','firebase-database-compat.js','ducks.jpg'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('psf4-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin)return;
 const page=new URL('./',self.registration.scope);
 const isApp=url.pathname===page.pathname||url.pathname===page.pathname+'index.html';
 e.respondWith(caches.open(C).then(c=>c.match(isApp?page.href:e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
};
