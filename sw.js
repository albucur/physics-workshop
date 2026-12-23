/* Offline cache: stale-while-revalidate for same-origin GETs. Bump CACHE when you change the precache list. */
const CACHE='pw-v35';
const PRE=['./','index.html','assets/css/shared.css','assets/js/chapters.js','assets/js/store.js','assets/js/icons.js',
 'archive/index.html','archive/record.html','archive/records.js','chapters/ch1/index.html','chapters/ch1/preview.html','chapters/ch1/preview.js',
 'chapters/ch1/f1/index.html','chapters/ch1/f1/f1.css','chapters/ch1/f1/story.js','chapters/ch1/f1/toy.js','chapters/ch1/f1/f1.js',
 'chapters/ch1/f2/index.html','chapters/ch1/f2/f2.css','chapters/ch1/f2/story.js','chapters/ch1/f2/toys.js','chapters/ch1/f2/f2.js',
 'chapters/ch1/f3/index.html','chapters/ch1/f3/f3.css','chapters/ch1/f3/story.js','chapters/ch1/f3/toys.js','chapters/ch1/f3/f3.js',
 'chapters/ch1/f4/index.html','chapters/ch1/f4/f4.css','chapters/ch1/f4/story.js','chapters/ch1/f4/toys.js','chapters/ch1/f4/f4.js',
 ...Array.from({length:36},(_,i)=>'assets/art/ch1/p'+(i+1)+'.jpg'),
 ...Array.from({length:6},(_,i)=>'assets/art/ch1/a'+(i+1)+'.jpg'),
 'assets/css/intro.css','assets/css/teaser.css','assets/js/teaser.js','assets/video/teaser-poster.jpg','assets/css/save.css','assets/js/intro.js','assets/js/save.js','assets/js/savepanel.js','source/index.html','assets/js/sourcecode.js','assets/js/sourcecode-data.js','assets/css/sourcecode.css','assets/vendor/katex/katex.min.js','assets/vendor/katex/katex.min.css',
 ...['KaTeX_AMS-Regular.woff2', 'KaTeX_Caligraphic-Bold.woff2', 'KaTeX_Caligraphic-Regular.woff2', 'KaTeX_Fraktur-Bold.woff2', 'KaTeX_Fraktur-Regular.woff2', 'KaTeX_Main-Bold.woff2', 'KaTeX_Main-BoldItalic.woff2', 'KaTeX_Main-Italic.woff2', 'KaTeX_Main-Regular.woff2', 'KaTeX_Math-BoldItalic.woff2', 'KaTeX_Math-Italic.woff2', 'KaTeX_SansSerif-Bold.woff2', 'KaTeX_SansSerif-Italic.woff2', 'KaTeX_SansSerif-Regular.woff2', 'KaTeX_Script-Regular.woff2', 'KaTeX_Size1-Regular.woff2', 'KaTeX_Size2-Regular.woff2', 'KaTeX_Size3-Regular.woff2', 'KaTeX_Size4-Regular.woff2', 'KaTeX_Typewriter-Regular.woff2'].map(f=>'assets/vendor/katex/fonts/'+f),
 'assets/js/admin.js','assets/js/prof-answers.js','toys.html','checkrides.html','assets/js/toys-index.js','assets/js/arch-thumbs.js','archive/list.js','assets/js/admin-console.js','assets/css/admin.css','admin/index.html','admin/admin.css',
 ...['lab','suit','galileo','newton','einstein'].map(n=>'assets/art/intro/'+n+'.jpg'),
 'chapters/ch2/index.html','chapters/ch2/ch2.css','chapters/ch2/ch2lib.js',
 ...[1,2,3,4].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch2/f'+k+'/'+f)),
 ...Array.from({length:37},(_,i)=>'assets/art/ch2/p'+(i+1)+'.jpg'),
 ...Array.from({length:9},(_,i)=>'assets/art/ch2/a'+(i+1)+'.jpg'),
 'chapters/ch3/index.html','chapters/ch3/ch3.css','chapters/ch3/ch3lib.js','assets/js/sctab.js',
 ...[1,2,3,4,5,6].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch3/f'+k+'/'+f)),
 ...Array.from({length:48},(_,i)=>'assets/art/ch3/p'+(i+1)+'.jpg'),
 ...Array.from({length:3},(_,i)=>'assets/art/ch3/a'+(i+1)+'.jpg'),
 'chapters/ch4/index.html','chapters/ch4/ch4.css','chapters/ch4/ch4lib.js',
 ...[1,2,3,4,5].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch4/f'+k+'/'+f)),
 ...Array.from({length:43},(_,i)=>'assets/art/ch4/p'+(i+1)+'.jpg'),
 ...Array.from({length:4},(_,i)=>'assets/art/ch4/a'+(i+1)+'.jpg'),
 'chapters/ch5/index.html','chapters/ch5/ch5.css','chapters/ch5/ch5lib.js',
 ...[1,2,3,4,5].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch5/f'+k+'/'+f)),
 ...Array.from({length:43},(_,i)=>'assets/art/ch5/p'+(i+1)+'.jpg'),
 ...Array.from({length:6},(_,i)=>'assets/art/ch5/a'+(i+1)+'.jpg'),
 'chapters/ch7/index.html','chapters/ch7/ch7.css','chapters/ch7/ch7lib.js',
 ...[1,2,3,4,5,6,7].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch7/f'+k+'/'+f)),
 ...Array.from({length:55},(_,i)=>'assets/art/ch7/p'+(i+1)+'.jpg'),
 ...Array.from({length:5},(_,i)=>'assets/art/ch7/k'+(i+1)+'.jpg'),
 ...Array.from({length:7},(_,i)=>'assets/art/ch7/a'+(i+1)+'.jpg'),
 'chapters/ch6/index.html','chapters/ch6/ch6.css','chapters/ch6/ch6lib.js',
 ...[1,2,3,4,5].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch6/f'+k+'/'+f)),
 ...Array.from({length:44},(_,i)=>'assets/art/ch6/p'+(i+1)+'.jpg'),
 ...Array.from({length:5},(_,i)=>'assets/art/ch6/a'+(i+1)+'.jpg'),
 'chapters/ch8/index.html','chapters/ch8/ch8.css','chapters/ch8/ch8lib.js','chapters/finale/index.html','chapters/ch8/vera.html','chapters/ch8/vera-data.js',
 ...[1,2,3,4,5,6,7].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch8/f'+k+'/'+f)),
 ...Array.from({length:53},(_,i)=>'assets/art/ch8/p'+(i+1)+'.jpg'),
 ...Array.from({length:6},(_,i)=>'assets/art/ch8/a'+(i+1)+'.jpg'),
 'assets/js/vera-config.js','assets/js/vera-asks.js','assets/js/grav-splash.js','assets/css/vera-asks.css','chapters/ch3/vera.html','chapters/ch3/vera-data.js','chapters/ch2/vera.html','chapters/ch2/vera-data.js','chapters/ch4/vera.html','chapters/ch4/vera-data.js','chapters/ch5/vera.html','chapters/ch5/vera-data.js','assets/js/vera-tile.js','chapters/ch6/vera.html','chapters/ch6/vera-data.js','chapters/ch7/vera.html','chapters/ch7/vera-data.js',
 /* v33: Chapter 3.5 (ch10) and Chapter 5.5 (ch11) */
 'chapters/ch10/index.html','chapters/ch10/ch10.css','chapters/ch10/ch10lib.js','chapters/ch10/vera.html','chapters/ch10/vera-data.js',
 ...[1,2,3,4].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch10/f'+k+'/'+f)),
 ...Array.from({length:33},(_,i)=>'assets/art/ch10/p'+(i+1)+'.jpg'),
 ...Array.from({length:10},(_,i)=>'assets/art/ch10/a'+(i+1)+'.jpg'),
 'chapters/ch11/index.html','chapters/ch11/ch11.css','chapters/ch11/ch11lib.js','chapters/ch11/vera.html','chapters/ch11/vera-data.js',
 ...[1,2,3,4,5].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch11/f'+k+'/'+f)),
 ...Array.from({length:41},(_,i)=>'assets/art/ch11/p'+String(i+1).padStart(2,'0')+'.jpg'),
 ...Array.from({length:10},(_,i)=>'assets/art/ch11/a'+(i+1)+'.jpg'),
 'chapters/ch9/index.html','chapters/ch9/ch9.css','chapters/ch9/ch9lib.js','chapters/ch9/vera.html','chapters/ch9/vera-data.js',
 'chapters/ch9/f1/index.html','chapters/ch9/f1/flight.js','chapters/ch9/f1/toy.js','chapters/ch9/f2/index.html','chapters/ch9/f3/index.html','chapters/ch9/f3/system.js','chapters/ch9/f5/index.html','chapters/ch9/f5/closer.js',
 /* v34: Suit Boosters Experimental Bay */
 'boosters/index.html','boosters/boosterlib.js','boosters/boosters.css',
 'boosters/b1/index.html','boosters/b1/story.js','boosters/b1/toys.js','boosters/b1/field.js',
 'boosters/b2/index.html','boosters/b2/story.js','boosters/b2/toys.js','boosters/b2/field.js',
 'boosters/b3/index.html','boosters/b3/closer.js',
 ...['ch9-intro-card','ascent-hero','stage-1-liftoff','stage-2-staging','stage-3-maxq','stage-4-telemetry','stage-5-avionics','stage-6-orbit-seco','fail-no-recoil','fail-no-fma','fail-no-gravity','fail-thermal-oven','fail-energy-chaos','fail-quantum-blackout','fail-core-drop','fail-spin-tumble','fail-doppler-optics','referee-hero','censor-desk','split-map-lantern','split-airport-carriages','split-city-dark','split-clipper-abacus','workshop-scroll','workshop-ox-pulley','workshop-ac-dead','workshop-abacus-cpu','fen-pitch','all-stamped-candles','allup-briefing','blueprint-quantum-gravity','blueprint-dark-matter','blueprint-arrow-of-time','blueprint-cold-fusion','geo-zoom-ribbon','avram-closer'].map(n=>'assets/art/ch9/'+n+'.jpg'),
 ...['v-stern','v-sceptic','v-facepalm','v-tick','v-smile','v-argue','fen-eager','fen-sheepish','fen-confused','fen-sorry','s-liftoff','s-turbulence','u-torque','u-slick','u-glare','u-ferrum'].map(n=>'assets/art/vera/'+n+'.jpg')];
/* Intro audio/video (the 720p teaser MP4) is never precached and never intercepted (no .mp4 URL, no Range request): iPad Safari needs real range (206) responses for media. v31. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.has('range')||/\.(mp4|m4v|mov|mp3|m4a|webm)(\?|$)/i.test(new URL(r.url).pathname)||/\/(audio|video)\//.test(r.url))return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;})));
});
