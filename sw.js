const CACHE='ramadan-prep-v12';
const FILES=['./','./index.html','./content.js','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
   if(res&&res.ok&&e.request.url.indexOf(self.location.origin)===0){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
   return res;
 }).catch(()=>caches.match('./index.html'))));
});
