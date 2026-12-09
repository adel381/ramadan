const CACHE='ramadan-prep-v27f';
const AUC='ramadan-audio-v1';
const TJC='ramadan-tajweed-v1';
const QFC='ramadan-qcf-v1';
const ADC='ramadan-adhkar-v2';
const LAC='ramadan-lessons-audio-v1';
const DATA=['./quran.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(QFC).then(c=>c.addAll(DATA.map(f=>new Request(f,{cache:'reload'})))).catch(()=>{}).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==TJC&&k!==AUC&&k!==QFC&&k!==ADC&&k!==LAC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){
  /* الصفحة نفسها دايماً من النت، مش من كاش قديم */
  e.respondWith(fetch(e.request,{cache:'no-store'}));
  return;
 }
 const u=e.request.url;
 if(u.indexOf('qurancdn.com')>-1&&u.indexOf('.woff2')>-1){
  e.respondWith(caches.open(QFC).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}))).catch(()=>fetch(e.request)));
  return;
 }
 if(u.indexOf('everyayah.com')>-1){
  if(e.request.headers.get('range'))return;
  e.respondWith(caches.open(AUC).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request))).catch(()=>fetch(e.request)));
  return;
 }
 if(u.indexOf('uthmani_tajweed')>-1){
  e.respondWith(caches.open(TJC).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}))).catch(()=>fetch(e.request)));
  return;
 }
 if(u.indexOf(self.location.origin)===0&&u.indexOf('/adhkar/')>-1){
  e.respondWith(caches.open(ADC).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}))).catch(()=>fetch(e.request)));
  return;
 }
 if(u.indexOf(self.location.origin)===0&&(u.indexOf('/quran.js')>-1||u.indexOf('quran-')>-1)){
  e.respondWith(caches.open(QFC).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}))).catch(()=>fetch(e.request)));
  return;
 }
});
