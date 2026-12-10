/* Offline cache: stale-while-revalidate for same-origin GETs. Bump CACHE when you change the precache list. */
const CACHE='pw-v1';
const PRE=['./','index.html','assets/css/shared.css','assets/js/chapters.js','assets/js/store.js','assets/js/icons.js',
 'chapters/ch1/index.html','chapters/ch1/ch1.css','chapters/ch1/story.js','chapters/ch1/toy.js','chapters/ch1/ch1.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;})));
});
