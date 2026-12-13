/* Professor Mode (admin). Spec: content-scripts/ADMIN-MODE.md. Light client-side protection only: the hashes below are public.
   Load right after store.js on every page. Normal visitors see nothing except the small version label on the hub.
   v28: Demo Mode (owner t85u-t87u) = the same Professor Mode, unlocked by a second parent passcode (only its SHA-256 is stored here),
   a visible DEMO MODE button on the Workshop hub (PW_DEMO_BTN) and a ?demo=<passcode> magic link. In Professor/Demo Mode, lesson pages with
   a Toy or Field Test load assets/js/prof-answers.js (SHOW ANSWERS + PLUG THEM IN); student mode never loads it. */
window.PW_DEMO_BTN = true;   /* flip to false to hide the Workshop's DEMO MODE button (the magic link and the long-press keep working) */
(function(){
 const PW_BUILD='build v31';
 const PW_ADMIN_HASH='a0e92e92d69805401664161edf7633677621bd54e9fd481fa54b6a9923aec22a';  /* personal Professor Mode password */
 const PW_DEMO_HASH='04efaf080f5a3e74e1c29d1ca6a48569382cbbcd324e8d59d2b83ef21c039f00';   /* parent demo passcode (v28) */
 const SK='pw.admin', SW='pw.admin.w', SD='pw.admin.demo';
 /* Pure-JS SHA-256 (sync). Used for the magic link (must run before the page builds) and as the fallback where crypto.subtle is missing. */
 function sha256Sync(str){
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const b=Array.from(new TextEncoder().encode(str)),l=b.length*8;b.push(0x80);while(b.length%64!==56)b.push(0);
  for(let i=7;i>=0;i--)b.push(i>=4?0:(l>>>(i*8))&255);
  let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];const w=new Array(64),r=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let o=0;o<b.length;o+=64){for(let i=0;i<16;i++)w[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
   for(let i=16;i<64;i++){const s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3),s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
   let [a,bb,c,d,e,f,g,h]=H;
   for(let i=0;i<64;i++){const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])|0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&bb)^(a&c)^(bb&c),t2=(S0+mj)|0;
    h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0}
   H=H.map((x,i)=>(x+[a,bb,c,d,e,f,g,h][i])|0)}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
 async function sha256(s){try{if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}return sha256Sync(s)}
 function grant(h){try{sessionStorage.setItem(SK,'1');if(h===PW_DEMO_HASH)sessionStorage.setItem(SD,'1');else sessionStorage.removeItem(SD)}catch(e){}}
 /* Magic link: ?demo=<passcode>. Checked synchronously so the intro gate never shows; the passcode is stripped from the URL bar at once. */
 let magic=null;
 try{const u=new URL(location.href);if(u.searchParams.has('demo')){const v=u.searchParams.get('demo')||'',h=sha256Sync(v);
   u.searchParams.delete('demo');history.replaceState(history.state,'',u.pathname+(u.search||'')+u.hash);
   if(h===PW_DEMO_HASH||h===PW_ADMIN_HASH){grant(h);magic='ok'}else magic='bad'}}catch(e){}
 let on=false,wr=false,demo=false;
 try{on=sessionStorage.getItem(SK)==='1';wr=sessionStorage.getItem(SW)==='1';demo=on&&sessionStorage.getItem(SD)==='1'}catch(e){}
 if(demo)wr=false;
 window.PW_ADMIN=on;window.PW_DEMO=demo;window.PW_MAGIC=magic;
 const real={};
 if(window.PW_STORE)['write','set','backup','restoreBackup','reset'].forEach(k=>{real[k]=PW_STORE[k]});
 /* While in admin mode with WRITES off, nothing can change this device's progress. */
 if(on&&!wr&&window.PW_STORE){
  PW_STORE.write=function(){return false};PW_STORE.set=function(){};PW_STORE.backup=function(){};
  PW_STORE.restoreBackup=function(){return false};PW_STORE.reset=function(){};
 }
 const here=(document.currentScript&&document.currentScript.src)||'';
 const base=here.replace(/admin\.js(\?.*)?$/,'');
 function css(){if(document.getElementById('pw-admin-css'))return;const l=document.createElement('link');l.id='pw-admin-css';l.rel='stylesheet';l.href=base.replace(/js\/$/,'css/')+'admin.css';document.head.appendChild(l)}
 function root(){return base.replace(/assets\/js\/$/,'')}
 function exit(){try{sessionStorage.removeItem(SK);sessionStorage.removeItem(SW);sessionStorage.removeItem(SD)}catch(e){}location.reload()}
 function setWrites(v){try{if(v)sessionStorage.setItem(SW,'1');else sessionStorage.removeItem(SW)}catch(e){}location.reload()}
 function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}

 function banner(){
  css();document.documentElement.classList.add('pw-adm','pw-has-banner');if(demo)document.documentElement.classList.add('pw-demo');
  document.documentElement.style.setProperty('--pw-banner-h','38px'); /* provisional (matches admin.css) until the real height is measured below */
  const b=document.createElement('div');b.id='pw-adm-bar';b.setAttribute('role','region');b.setAttribute('aria-label',demo?'Demo mode':'Professor mode');
  b.innerHTML='<b class="t">'+(demo?'DEMO MODE':'PROFESSOR / DEMO MODE')+'</b><span class="s">'+(demo?'all unlocked':(wr?'writes ON':'read-only'))+'</span><span class="sp"></span>'+
   (demo?'':'<a class="bt" href="'+root()+'admin/index.html">CONSOLE</a>'+
   '<button class="bt'+(wr?' hot':'')+'" id="pw-adm-w" type="button">WRITES: '+(wr?'ON':'OFF')+'</button>')+
   '<button class="bt" id="pw-adm-x" type="button">EXIT</button>';
  document.body.appendChild(b);
  /* v29: publish the banner's real rendered height as --pw-banner-h (re-measured on stylesheet load, resize, wrapping and font changes) */
  const setH=()=>{if(getComputedStyle(b).position!=='fixed')return;const h=Math.ceil(b.getBoundingClientRect().height);if(h>0)document.documentElement.style.setProperty('--pw-banner-h',h+'px')};
  setH();const cl=document.getElementById('pw-adm-css');if(cl)cl.addEventListener('load',setH);
  window.addEventListener('resize',setH);window.addEventListener('orientationchange',()=>setTimeout(setH,150));
  if('ResizeObserver' in window)new ResizeObserver(setH).observe(b);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(setH);
  document.getElementById('pw-adm-x').onclick=exit;
  const wb=document.getElementById('pw-adm-w');
  if(wb)wb.onclick=function(){
   if(!wr&&!confirm('Turn progress writes ON? Playing toys will then change this device\u2019s saved progress.'))return;setWrites(!wr)};
 }

 let fails=0,until=0;
 function prompt(title){
  css();if(document.getElementById('pw-adm-dlg'))return;
  const d=document.createElement('div');d.id='pw-adm-dlg';d.setAttribute('role','dialog');d.setAttribute('aria-label',(title||'Professor mode')+' password');
  d.innerHTML='<form class="box" autocomplete="off"><h2>'+(title||'PROFESSOR MODE')+'</h2>'+(title?'<p class="hint">Enter the demo passcode you were given.</p>':'')+'<input id="pw-adm-in" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Password"><div class="msg" id="pw-adm-msg" role="status"></div><div class="row"><button type="button" id="pw-adm-no" class="bt">CANCEL</button><button type="submit" class="bt pri">ENTER</button></div></form>';
  document.body.appendChild(d);const inp=d.querySelector('input'),msg=d.querySelector('#pw-adm-msg');setTimeout(()=>inp.focus(),30);
  d.querySelector('#pw-adm-no').onclick=()=>d.remove();
  d.querySelector('form').addEventListener('submit',async ev=>{
   ev.preventDefault();const now=Date.now();
   if(now<until){msg.textContent='Wait '+Math.ceil((until-now)/1000)+' s.';return}
   let h='';try{h=await sha256(inp.value)}catch(e){msg.textContent='Could not check the password here.';return}
   inp.value='';
   if(h===PW_ADMIN_HASH||h===PW_DEMO_HASH){grant(h);location.reload()}
   else{fails++;until=Date.now()+Math.min(30000,2000*Math.pow(2,fails-1));msg.textContent='Nope.';d.querySelector('.box').classList.remove('shake');void d.offsetWidth;d.querySelector('.box').classList.add('shake')}
  });
 }

 function longpress(el){
  let t=null,x0=0,y0=0;
  const stop=()=>{if(t){clearTimeout(t);t=null}};
  el.addEventListener('pointerdown',e=>{stop();x0=e.clientX;y0=e.clientY;t=setTimeout(()=>{t=null;if(on)return;prompt()},3000)});
  ['pointerup','pointerleave','pointercancel'].forEach(n=>el.addEventListener(n,stop));
  el.addEventListener('pointermove',e=>{if(t&&Math.hypot(e.clientX-x0,e.clientY-y0)>10)stop()});
  el.addEventListener('contextmenu',e=>e.preventDefault());
 }

 /* Lesson pages with a Toy or Field Test: load the answer registry (Professor/Demo Mode only). */
 function hasToy(){return !!document.querySelector('#s-toy,#s-field,#toy-root,#ft-root,[data-pa-toy]')}
 function loadAnswers(){if(window.PW_PA||document.getElementById('pw-pa-js')||!hasToy())return;const s=document.createElement('script');s.id='pw-pa-js';s.src=base+'prof-answers.js';document.body.appendChild(s)}

 /* v29 (owner t91u): ?from=toys | checkrides | ch9f2 rewrites the page's top Back link to return to where you came from (student, Professor and Demo mode alike).
    root() is computed from this script's own URL, so it works at any depth (chapters/chN/fK/ is 3 deep, chapters/chN/vera.html is 2). */
 function returnLink(){
  let f='';try{f=new URLSearchParams(location.search).get('from')||''}catch(e){}
  const M={toys:['toys.html','\u25c0 All Toys & Field Tests'],checkrides:['checkrides.html','\u25c0 All Checkrides'],ch9f2:['chapters/ch9/f2/index.html#toy','\u25c0 Back to IX.2']};
  const m=Object.prototype.hasOwnProperty.call(M,f)?M[f]:null,a=m&&document.querySelector('a.back');
  if(!a)return;a.href=root()+m[0];a.textContent=m[1];a.dataset.ret=f}
 ready(function(){
  document.documentElement.style.setProperty('--pw-banner-h','0px'); /* no banner unless Professor/Demo Mode is on (banner() below raises it) */
  returnLink();
  const v=document.getElementById('ver');
  if(v){v.textContent=PW_BUILD;css();longpress(v)}
  const db=document.getElementById('demobtn');
  if(db){css();db.hidden=!(window.PW_DEMO_BTN&&!on);db.addEventListener('click',()=>prompt('DEMO MODE'))}
  if(on){banner();loadAnswers()}
 });
 /* Page tools in the ribbon (e.g. VERA ASKS 'SKIP QUESTION', owner t14u): ribbon(id,label,onclick,show). Safe to call before the banner exists. */
 function ribbon(id,label,fn,show){const go=()=>{const bar=document.getElementById('pw-adm-bar');if(!bar)return;let b=document.getElementById(id);
  if(!b){b=document.createElement('button');b.type='button';b.className='bt tool';b.id=id;b.textContent=label;bar.insertBefore(b,bar.querySelector('.sp').nextSibling)}b.textContent=label;b.onclick=fn;b.hidden=!show};
  if(document.getElementById('pw-adm-bar'))go();else ready(go)}
 window.PW_ADMIN_API={real:real,exit:exit,sha256:sha256,sha256Sync:sha256Sync,writes:()=>wr,demo:()=>demo,build:PW_BUILD,ribbon:ribbon,prompt:prompt,base:base};
})();
