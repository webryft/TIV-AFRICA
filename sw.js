const VERSION='tiv-1.0.1';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL))));
self.addEventListener('message',e=>{if(e.data=='skip')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tiv-')&&n!=VERSION).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Network first, saved copy when offline. Admin page is never saved.
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!='GET'||u.pathname.endsWith('admin.html')||!(u.origin==location.origin||u.hostname=='www.gstatic.com'))return;
e.respondWith(fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r).then(m=>m||(r.mode=='navigate'?caches.match('index.html'):Response.error()))))});
