/* Offline cache: stale-while-revalidate for same-origin GETs. Bump CACHE when you change the precache list. */
const CACHE='pw-v9';
const PRE=['./','index.html','assets/css/shared.css','assets/js/chapters.js','assets/js/store.js','assets/js/icons.js',
 'archive/index.html','archive/record.html','archive/records.js','chapters/ch1/index.html','chapters/ch1/preview.html','chapters/ch1/preview.js',
 'chapters/ch1/f1/index.html','chapters/ch1/f1/f1.css','chapters/ch1/f1/story.js','chapters/ch1/f1/toy.js','chapters/ch1/f1/f1.js',
 'chapters/ch1/f2/index.html','chapters/ch1/f2/f2.css','chapters/ch1/f2/story.js','chapters/ch1/f2/toys.js','chapters/ch1/f2/f2.js',
 'chapters/ch1/f3/index.html','chapters/ch1/f3/f3.css','chapters/ch1/f3/story.js','chapters/ch1/f3/toys.js','chapters/ch1/f3/f3.js',
 'chapters/ch1/f4/index.html','chapters/ch1/f4/f4.css','chapters/ch1/f4/story.js','chapters/ch1/f4/toys.js','chapters/ch1/f4/f4.js',
 ...Array.from({length:36},(_,i)=>'assets/art/ch1/p'+(i+1)+'.jpg'),
 ...Array.from({length:6},(_,i)=>'assets/art/ch1/a'+(i+1)+'.jpg'),
 'assets/css/intro.css','assets/css/save.css','assets/js/intro.js','assets/js/save.js','assets/js/savepanel.js','assets/js/admin.js','assets/js/admin-console.js','assets/css/admin.css','admin/index.html','admin/admin.css',
 ...['lab','suit','galileo','newton','einstein'].map(n=>'assets/art/intro/'+n+'.jpg'),
 'chapters/ch2/index.html','chapters/ch2/ch2.css','chapters/ch2/ch2lib.js',
 ...[1,2,3,4].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch2/f'+k+'/'+f)),
 ...Array.from({length:37},(_,i)=>'assets/art/ch2/p'+(i+1)+'.jpg'),
 ...Array.from({length:9},(_,i)=>'assets/art/ch2/a'+(i+1)+'.jpg')];
/* Intro audio is not precached and not intercepted: iPad Safari needs real range (206) responses for media. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.has('range')||/\/audio\//.test(r.url))return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;})));
});
