/* Professor Mode (admin). Spec: content-scripts/ADMIN-MODE.md. Light client-side protection only: the hash below is public.
   Load right after store.js on every page. Normal visitors see nothing except the small version label on the hub. */
(function(){
 const PW_BUILD='build v19';
 const PW_ADMIN_HASH='a0e92e92d69805401664161edf7633677621bd54e9fd481fa54b6a9923aec22a';
 const SK='pw.admin', SW='pw.admin.w';
 let on=false,wr=false;
 try{on=sessionStorage.getItem(SK)==='1';wr=sessionStorage.getItem(SW)==='1'}catch(e){}
 window.PW_ADMIN=on;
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
 async function sha256(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}
 function exit(){try{sessionStorage.removeItem(SK);sessionStorage.removeItem(SW)}catch(e){}location.reload()}
 function setWrites(v){try{if(v)sessionStorage.setItem(SW,'1');else sessionStorage.removeItem(SW)}catch(e){}location.reload()}
 function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}

 function banner(){
  css();document.documentElement.classList.add('pw-adm');
  const b=document.createElement('div');b.id='pw-adm-bar';b.setAttribute('role','region');b.setAttribute('aria-label','Professor mode');
  b.innerHTML='<b class="t">PROFESSOR MODE</b><span class="s">'+(wr?'writes ON':'read-only')+'</span><span class="sp"></span>'+
   '<a class="bt" href="'+root()+'admin/index.html">CONSOLE</a>'+
   '<button class="bt'+(wr?' hot':'')+'" id="pw-adm-w" type="button">WRITES: '+(wr?'ON':'OFF')+'</button>'+
   '<button class="bt" id="pw-adm-x" type="button">EXIT</button>';
  document.body.appendChild(b);
  document.getElementById('pw-adm-x').onclick=exit;
  document.getElementById('pw-adm-w').onclick=function(){
   if(!wr&&!confirm('Turn progress writes ON? Playing toys will then change this device\u2019s saved progress.'))return;setWrites(!wr)};
 }

 let fails=0,until=0;
 function prompt(){
  css();if(document.getElementById('pw-adm-dlg'))return;
  const d=document.createElement('div');d.id='pw-adm-dlg';d.setAttribute('role','dialog');d.setAttribute('aria-label','Professor mode password');
  d.innerHTML='<form class="box" autocomplete="off"><h2>PROFESSOR MODE</h2><input id="pw-adm-in" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Password"><div class="msg" id="pw-adm-msg" role="status"></div><div class="row"><button type="button" id="pw-adm-no" class="bt">CANCEL</button><button type="submit" class="bt pri">ENTER</button></div></form>';
  document.body.appendChild(d);const inp=d.querySelector('input'),msg=d.querySelector('#pw-adm-msg');setTimeout(()=>inp.focus(),30);
  d.querySelector('#pw-adm-no').onclick=()=>d.remove();
  d.querySelector('form').addEventListener('submit',async ev=>{
   ev.preventDefault();const now=Date.now();
   if(now<until){msg.textContent='Wait '+Math.ceil((until-now)/1000)+' s.';return}
   if(!(window.crypto&&crypto.subtle)){msg.textContent='Needs https.';return}
   let h='';try{h=await sha256(inp.value)}catch(e){msg.textContent='Needs https.';return}
   inp.value='';
   if(h===PW_ADMIN_HASH){try{sessionStorage.setItem(SK,'1')}catch(e){}location.reload()}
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

 ready(function(){
  const v=document.getElementById('ver');
  if(v){v.textContent=PW_BUILD;css();longpress(v)}
  if(on)banner();
 });
 /* Page tools in the ribbon (e.g. VERA ASKS 'SKIP QUESTION', owner t14u): ribbon(id,label,onclick,show). Safe to call before the banner exists. */
 function ribbon(id,label,fn,show){const go=()=>{const bar=document.getElementById('pw-adm-bar');if(!bar)return;let b=document.getElementById(id);
  if(!b){b=document.createElement('button');b.type='button';b.className='bt tool';b.id=id;b.textContent=label;bar.insertBefore(b,bar.querySelector('.sp').nextSibling)}b.onclick=fn;b.hidden=!show};
  if(document.getElementById('pw-adm-bar'))go();else ready(go)}
 window.PW_ADMIN_API={real:real,exit:exit,sha256:sha256,writes:()=>wr,build:PW_BUILD,ribbon:ribbon};
})();
