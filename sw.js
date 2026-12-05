const CACHE='ramadan-prep-v25g';
const AUC='ramadan-audio-v1';
const TJC='ramadan-tajweed-v1';
const FILES=['./','./index.html','./content.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./quran-font.woff2','./adhan-makkah.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==TJC&&k!==AUC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=e.request.url;
 if(u.indexOf('everyayah.com')>-1){
  if(e.request.headers.get('range'))return;
  e.respondWith(caches.open(AUC).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request))).catch(()=>fetch(e.request)));
  return;
 }
 if(u.indexOf('api.quran.com/api/v4/quran/verses/uthmani_tajweed')>-1){
  e.respondWith(caches.open(TJC).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}))).catch(()=>fetch(e.request)));
  return;
 }
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
   if(res&&res.ok&&e.request.url.indexOf(self.location.origin)===0){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
   return res;
 }).catch(()=>caches.match('./index.html'))));
});
