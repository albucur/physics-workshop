/* Archimedes lever toy (sneak preview inside I.2 'coming next' page; becomes part of I.2 when built). Renders into #lever-root. */
const $=id=>document.getElementById(id);
 // ---- lever toy (Archimedes): 6 kg on the left, 2 kg on the right; drag the fulcrum
 (function(){
  const W=700,H=230,XL=60,XR=640,Y=120,mL=6,mR=2;let fx=XL+(XR-XL)/2;
  const root=$('lever-root');
  root.innerHTML='<svg id="lv" viewBox="0 0 '+W+' '+H+'" style="touch-action:none;width:100%;display:block"></svg><div class="read" id="lv-read"></div>';
  const svg=$('lv'),NS='http://www.w3.org/2000/svg';
  svg.innerHTML='<rect x="0" y="196" width="700" height="34" fill="#16100a"/>'+
   '<g id="lv-beam"><rect x="'+XL+'" y="'+(Y-7)+'" width="'+(XR-XL)+'" height="14" rx="5" fill="#cfa15a" stroke="#4a300c" stroke-width="3"/>'+
   '<g transform="translate('+(XL+10)+','+(Y-7)+')"><rect x="-34" y="-62" width="68" height="62" rx="8" fill="#3b7bd8" stroke="#bcd7ff" stroke-width="3"/><text x="0" y="-22" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">'+mL+' kg</text></g>'+
   '<g transform="translate('+(XR-10)+','+(Y-7)+')"><rect x="-22" y="-40" width="44" height="40" rx="7" fill="#e5663a" stroke="#ffd0bd" stroke-width="3"/><text x="0" y="-12" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">'+mR+' kg</text></g></g>'+
   '<g id="lv-fx"><path d="M-26 74 L0 0 L26 74Z" fill="#ffb84a" stroke="#fff3d6" stroke-width="3"/><circle cx="0" cy="84" r="24" fill="#ffb84a" stroke="#fff3d6" stroke-width="4"/><path d="M-9 78H9M-9 90H9" stroke="#7a4300" stroke-width="4" stroke-linecap="round"/></g>';
  const beam=$('lv-beam'),fxg=$('lv-fx'),rd=$('lv-read');
  function upd(){
   const a=fx-XL,b=XR-fx,tl=mL*a,tr=mR*b,ang=Math.max(-14,Math.min(14,(tl-tr)/(tl+tr)*40));
   beam.setAttribute('transform','rotate('+ang+' '+fx+' '+Y+')');
   fxg.setAttribute('transform','translate('+fx+','+Y+')');
   const bal=Math.abs(tl-tr)/(tl+tr)<0.012;
   rd.innerHTML='<div><b>'+mL+' × '+Math.round(a/5.8)/10+'</b><small>left push (kg × arm)</small></div><div><b>'+mR+' × '+Math.round(b/5.8)/10+'</b><small>right push (kg × arm)</small></div><div class="nm '+(bal?'hit':'')+'"><b>'+(bal?'BALANCED':ang>0?'LEFT DOWN':'RIGHT DOWN')+'</b><small>'+(bal?'a 3× lighter weight on a 3× longer arm':'slide the pivot')+'</small></div>';
  }
  let dr=false;const pos=e=>{const b=svg.getBoundingClientRect();return (e.clientX-b.left)/b.width*W};
  const mv=e=>{fx=Math.max(XL+30,Math.min(XR-30,pos(e)));const t=XL+(XR-XL)/4;if(Math.abs(fx-t)<7)fx=t;upd()};
  svg.addEventListener('pointerdown',e=>{dr=true;svg.setPointerCapture(e.pointerId);mv(e);e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(dr)mv(e)});svg.addEventListener('pointerup',()=>dr=false);
  upd();window.PW_LEVER={setFx:v=>{fx=v;upd()},XL:XL,XR:XR};
 })();

/* ---------------- PULLEY MINI-CHALLENGE ----------------
   A loaded ship sits on the shore (left). A fixed frame with one wheel stands on the shore side (right).
   Pick a rig: 1 fixed wheel (only redirects the pull), or add a moving block on the ship so that 2 or 6 rope strands hold it.
   Drag the orange handle down. Mechanical advantage n: you pull with 1/n of the force, but the rope travels n times as far as the ship moves.
   Work = force x distance is the same for every rig. */
(function(){
 const root=$('pulley-root'); if(!root)return;
 const NS='http://www.w3.org/2000/svg', W=900, H=430;
 const FX=700, WY=64, SHORE=560, SHIP_DIST=300;   // ship bow starts at 300 (units), reach = 300 more
 let n=2, pull=0, dragging=false, sy=0, sp=0, won=false;
 root.innerHTML=
 '<div class="tabs2" id="rigs"><button class="t2" data-n="1">1 WHEEL · REDIRECTS</button><button class="t2 on" data-n="2">2 WHEELS · ½ FORCE</button><button class="t2" data-n="6">6 WHEELS · ⅙ FORCE</button></div>'+
 '<svg id="pb" viewBox="0 0 '+W+' '+H+'" style="touch-action:none;width:100%;display:block;border-radius:14px;border:2px solid #1d3463;user-select:none;-webkit-user-select:none"></svg>'+
 '<div class="read" id="pb-read"></div>'+
 '<div class="ctrls"><button class="btn" id="pb-reset">↺ Reset</button><span class="nudge"><button class="btn" id="pb-l" aria-label="Slack">◀</button><button class="btn" id="pb-r" aria-label="Pull">▶</button></span></div>'+
 '<div id="pb-msg" class="msg"></div>';
 const svg=$('pb'), rd=$('pb-read'), msg=t=>{$('pb-msg').innerHTML=t};
 const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
 svg.innerHTML='<defs><linearGradient id="sea2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a5a90"/><stop offset="1" stop-color="#07203c"/></linearGradient>'+
  '<linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a55"/><stop offset="1" stop-color="#b5714f"/></linearGradient>'+
  '<linearGradient id="sand2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5f3c"/><stop offset="1" stop-color="#3d2d18"/></linearGradient></defs>'+
  '<rect x="0" y="0" width="900" height="290" fill="url(#sky2)"/>'+
  '<circle cx="120" cy="80" r="34" fill="#ffd58a" opacity=".85"/>'+
  '<path d="M0 290 H900 V430 H0Z" fill="url(#sand2)"/>'+
  '<path d="M'+SHORE+' 290 Q'+(SHORE+30)+' 360 '+(SHORE+10)+' 430 H900 V290Z" fill="url(#sea2)"/>'+
  '<path d="M'+SHORE+' 290 Q'+(SHORE+30)+' 360 '+(SHORE+10)+' 430" stroke="#7ff0ff" stroke-width="3" fill="none" opacity=".6"/>'+
  '<g id="p-frame"></g><g id="p-ropes"></g><g id="p-ship"></g><g id="p-handle"></g><g id="p-fixed"></g>';
 const G=id=>document.getElementById(id);
 const fr=G('p-frame');
 el('rect',{x:FX-14,y:30,width:28,height:400,rx:6,fill:'#6b4a26',stroke:'#2b1808','stroke-width':3},fr);
 el('rect',{x:FX-60,y:20,width:120,height:16,rx:5,fill:'#7a5630',stroke:'#2b1808','stroke-width':3},fr);
 // fixed wheel hanging under beam
 el('line',{x1:FX,y1:36,x2:FX,y2:WY-26,stroke:'#d8b26a','stroke-width':4},fr);
 function shipBow(){return 250+pull/n}
 function draw(){
  const bow=shipBow();   // x of bow (right end of ship)
  const SHIFT=-40;      // shift the whole ship left a little for a nicer start
  // ---- ship
  const S=G('p-ship');S.innerHTML='';
  const hy=310, L=250;
  el('path',{d:'M'+(bow-L)+' '+(hy)+' L'+(bow-40)+' '+hy+' Q'+(bow+10)+' '+(hy-6)+' '+(bow+34)+' '+(hy-56)+' L'+(bow+8)+' '+(hy+14)+' Q'+(bow-110)+' '+(hy+78)+' '+(bow-L-16)+' '+(hy+12)+' Z',fill:'#6b3f1f',stroke:'#2b1808','stroke-width':4},S);
  [-170,-100,-30].forEach(dx=>{el('line',{x1:bow+dx,y1:hy,x2:bow+dx,y2:hy-130,stroke:'#3b2608','stroke-width':5},S);
   el('path',{d:'M'+(bow+dx+3)+' '+(hy-126)+' L'+(bow+dx+52)+' '+(hy-70)+' L'+(bow+dx+3)+' '+(hy-56)+'Z',fill:'#efe3ca',stroke:'#6b5a3a','stroke-width':2},S);});
  el('rect',{x:bow-150,y:hy-26,width:70,height:26,rx:3,fill:'#3b7bd8',stroke:'#bcd7ff','stroke-width':2},S);
  // ---- ropes
  const R=G('p-ropes');R.innerHTML='';
  const rope=(d)=>el('path',{d:d,stroke:'#ecd39c','stroke-width':4,fill:'none','stroke-linecap':'round'},R);
  const attachY=hy-40;
  const BOW=bow; const mbx=bow+70;   // moving block just right of bow
  if(n===1){
   rope('M'+(bow+30)+' '+attachY+' L'+(FX-26)+' '+(WY+8));
  }else{
   // moving block
   el('rect',{x:mbx-16,y:attachY-30,width:34,height:62,rx:12,fill:'#4a3113',stroke:'#d8b26a','stroke-width':4},R);
   rope('M'+(bow+30)+' '+attachY+' L'+(mbx-16)+' '+attachY);
   const strands=n;                       // total rope segments connecting the two blocks
   const gap=Math.min(9,46/(strands));
   for(let i=0;i<strands;i++){
    const off=(i-(strands-1)/2)*gap;
    rope('M'+(mbx+off)+' '+(attachY-14)+' L'+(FX-26+off*0.3)+' '+(WY+8+off*0.2));
   }
  }
   
  const FW=G('p-fixed');FW.innerHTML='';el('circle',{cx:FX,cy:WY,r:28,fill:'#4a3113',stroke:'#d8b26a','stroke-width':6},FW);el('circle',{cx:FX,cy:WY,r:5,fill:'#d8b26a'},FW);
  // ---- handle: rope from right side of wheel going down
  const hyy=170+pull*0.11;
  const Hh=G('p-handle');Hh.innerHTML='';
  el('path',{d:'M'+(FX+28)+' '+(WY)+' Q'+(FX+30)+' '+(WY+30)+' '+(FX+30)+' '+(WY+40)+' L'+(FX+30)+' '+hyy,stroke:'#ecd39c','stroke-width':5,fill:'none','stroke-linecap':'round'},Hh);
  el('rect',{x:FX+30-28,y:hyy,width:56,height:36,rx:11,fill:'#ffb84a',stroke:'#fff3d6','stroke-width':4},Hh);
  el('path',{d:'M'+(FX+16)+' '+(hyy+14)+'H'+(FX+44)+' M'+(FX+16)+' '+(hyy+23)+'H'+(FX+44),stroke:'#7a4300','stroke-width':4,'stroke-linecap':'round'},Hh);
  // ---- readout
  const done=pull/n>=SHIP_DIST-0.5;
  rd.innerHTML='<div><b>1/'+n+'</b><small>your pull vs. the ship\u2019s drag</small></div>'+
   '<div><b>'+Math.round(pull)+'</b><small>rope you pulled</small></div>'+
   '<div><b>'+Math.round(pull/n)+'</b><small>ship moved = rope ÷ '+n+'</small></div>'+
   '<div class="nm '+(done?'hit':'')+'"><b>'+(done?'LAUNCHED ✓':n+' WHEEL'+(n>1?'S':''))+'</b><small>'+(done?'the ship is in the water':'pull the handle down')+'</small></div>';
  if(done&&!won){won=true;
   PW_STORE.set(1,{subs:Object.assign({},PW_STORE.chapter(1).subs||{},{2:true})});
   window.dispatchEvent(new CustomEvent('pw-built'));
   msg('<span class="ok">SHIP LAUNCHED ✓</span> You pulled with <b>1/'+n+'</b> of the force, but had to pull <b>'+n+'×</b> as much rope ('+Math.round(pull)+'). Work = force × distance is the same for every rig. Archimedes did it seated.');}
 }
 const setPull=v=>{pull=Math.max(0,Math.min(n*SHIP_DIST,v));draw()};
 document.querySelectorAll('#rigs .t2').forEach(b=>b.onclick=()=>{n=+b.dataset.n;won=false;document.querySelectorAll('#rigs .t2').forEach(x=>x.classList.toggle('on',x===b));setPull(0);
  msg(n===1?'One fixed wheel only <b>changes the direction</b> of your pull: same force, same rope.':'<b>'+n+' rope strands</b> hold the ship: your pull is <b>1/'+n+'</b> of the force, but you need <b>'+n+'×</b> the rope. Drag the orange handle down.');});
 const py=e=>{const b=svg.getBoundingClientRect();return (e.clientY-b.top)/b.height*H};
 svg.addEventListener('pointerdown',e=>{dragging=true;sy=py(e);sp=pull;svg.setPointerCapture(e.pointerId);e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(dragging)setPull(sp+(py(e)-sy)*(n*SHIP_DIST)/220)});
 svg.addEventListener('pointerup',()=>dragging=false);svg.addEventListener('pointercancel',()=>dragging=false);
 $('pb-reset').onclick=()=>{won=false;setPull(0)};
 $('pb-r').onclick=()=>setPull(pull+n*25);$('pb-l').onclick=()=>setPull(pull-n*25);
 msg('Pick a rig, then <b>drag the orange handle down</b>. Watch how far the ship moves compared with the rope.');
 setPull(0);
 window.PW_PULLEY={setN:v=>{n=v;won=false;setPull(0)},setPull:setPull,get pull(){return pull},get n(){return n}};
})();
