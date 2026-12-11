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

/* ---------------- PULLEY MINI-CHALLENGE (chunky redraw) ----------------
   Layout (SVG 900x430): sand slipway on the left, sea + wooden pier on the right. A big loaded ship starts on the sand.
   A rope from the ship's bow ring runs to a MOVING block, then n strands run horizontally between the moving block and a FIXED block
   bolted to the pier post. The hauling end goes up over a big top wheel and down to the orange handle.
   Mechanical advantage n (1, 2 or 6 strands): you pull with 1/n of the force, but the rope you pull is n times the distance the ship moves.
   Work = force x distance is the same for every rig. Ship bow x = 310 + pull/n.
   2026-12 FIX (owner: "far too trivial"; SUIT-PLAN change 12): three escalating jobs with a hand-force limit and a short rope coil.
   The rig (1-8 strands) is LOCKED once you start hauling. Needed pull = drag / n must be <= the man's limit; rope used = n x distance
   must fit the coil. Only one or two strand counts pass, and Job 3 shares one coil between two ships (only 4 + 8 works).
   Stars from total attempts. Ideal pulleys, no friction (friction would be BONUS, NOT IN THE BOOK: off). */
(function(){
 const root=$('pulley-root'); if(!root)return;
 const NS='http://www.w3.org/2000/svg', W=900, H=430;
 const POST=800, FBX=700, TWX=734, WY=64, AY=252, BOW0=310, SHIP_DIST=210, SEA=440, HY=300, SC=1.2, L=240;
 let n=2, pull=0, dragging=false, sy=0, sp=0, won=false;
 const JOBS=[
  {name:'JOB 1 · THE SLIPWAY',F:400,coil:80,ships:[{D:1200,d:20}],note:'A loaded ship needs <b>1,200</b> of pull to slide. Your seated man can pull <b>400</b> at most. It must slide <b>20 m</b> to float. The pier has an <b>80 m</b> coil of hauling rope.'},
  {name:'JOB 2 · HEAVY CARGO',F:500,coil:90,ships:[{D:2700,d:15}],note:'Full cargo: <b>2,700</b> of drag. Man\u2019s limit <b>500</b>. Distance to the water <b>15 m</b>. Coil <b>90 m</b>.'},
  {name:'JOB 3 · ONE COIL, TWO SHIPS',F:400,coil:115,ships:[{D:1600,d:12},{D:3000,d:8}],note:'Two ships, one <b>115 m</b> coil for both (rope you pull is gone). Ship A: drag <b>1,600</b>, <b>12 m</b>. Ship B: drag <b>3,000</b>, <b>8 m</b>. Man\u2019s limit <b>400</b>. Re-rig between ships.'}];
 let job=0, shipI=0, coilLeft=0, locked=false, tries=0, jobDone=[false,false,false], fail='';
 root.innerHTML=
 '<div class="tabs2" id="jobs"><button class="t2 on" data-j="0">JOB 1</button><button class="t2" data-j="1">JOB 2</button><button class="t2" data-j="2">JOB 3</button></div>'+
 '<div class="mission"><span class="mnum hd" id="pb-job"></span><span class="mtxt" id="pb-note" style="font-size:0.9375rem"></span></div>'+
 '<div class="ctrls" style="margin-bottom:8px"><span class="hd" style="color:var(--amber)">RIG</span><button class="btn" id="pb-minus" aria-label="Fewer strands">−</button><b id="pb-n" class="hd" style="font-size:1.375rem;min-width:120px;text-align:center"></b><button class="btn" id="pb-plus" aria-label="More strands">+</button><span id="pb-lock" class="chip"></span></div>'+
 '<svg id="pb" viewBox="0 0 '+W+' '+H+'" style="touch-action:none;width:100%;display:block;border-radius:14px;border:2px solid #1d3463;user-select:none;-webkit-user-select:none"></svg>'+
 '<div class="read" id="pb-read"></div>'+
 '<div class="ctrls"><button class="btn" id="pb-reset">↺ Reset</button><span class="nudge"><button class="btn" id="pb-l" aria-label="Slack">◀</button><button class="btn" id="pb-r" aria-label="Pull">▶</button></span></div>'+
 '<div id="pb-msg" class="msg"></div>';
 const svg=$('pb'), rd=$('pb-read'), msg=t=>{$('pb-msg').innerHTML=t};
 const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
 const G=id=>document.getElementById(id);
 svg.innerHTML='<defs><linearGradient id="sea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6aa8"/><stop offset="1" stop-color="#06203d"/></linearGradient>'+
  '<linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a55"/><stop offset="1" stop-color="#c0794f"/></linearGradient>'+
  '<linearGradient id="sand2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6c42"/><stop offset="1" stop-color="#3d2d18"/></linearGradient></defs>'+
  '<rect x="0" y="0" width="900" height="300" fill="url(#sky2)"/><circle cx="120" cy="86" r="38" fill="#ffd58a" opacity=".85"/>'+
  '<path d="M'+(SEA-20)+' 300 H900 V430 H'+(SEA-60)+'Z" fill="url(#sea2)"/>'+                       // sea
  '<path d="M0 300 H'+(SEA-20)+' L'+(SEA-60)+' 430 H0Z" fill="url(#sand2)"/>'+                       // sand + slipway edge
  '<path d="M'+(SEA-20)+' 300 H900" stroke="#9ff3ff" stroke-width="4" opacity=".7"/>'+
  '<g id="p-pier"></g><g id="p-frame"></g><g id="p-ship"></g><g id="p-ropes"></g><g id="p-handle"></g><g id="p-fixed"></g>';
 // ---- static: pier, post, beam, arm, fixed bits
 const pier=G('p-pier');
 el('rect',{x:600,y:296,width:300,height:18,fill:'#8a5f2e',stroke:'#2b1808','stroke-width':4},pier);
 [620,700,780,860].forEach(x=>el('rect',{x:x-9,y:314,width:18,height:116,fill:'#5a3d1c',stroke:'#2b1808','stroke-width':3},pier));
 const fr=G('p-frame');
 el('rect',{x:POST-20,y:24,width:40,height:276,rx:5,fill:'#8a5f2e',stroke:'#2b1808','stroke-width':4},fr);          // post
 el('rect',{x:TWX-46,y:18,width:POST-TWX+66,height:22,rx:5,fill:'#9a6c36',stroke:'#2b1808','stroke-width':4},fr);    // top beam
 el('rect',{x:FBX,y:AY-9,width:POST-FBX-20,height:18,rx:4,fill:'#8a5f2e',stroke:'#2b1808','stroke-width':4},fr);     // arm to fixed block
 el('line',{x1:POST-20,y1:150,x2:POST-90,y2:40,stroke:'#6b4820','stroke-width':9,'stroke-linecap':'round'},fr);       // brace
 el('line',{x1:TWX,y1:40,x2:TWX,y2:WY,stroke:'#d8b26a','stroke-width':8,'stroke-linecap':'round'},fr);               // hanger for top wheel
 // big spoked wheel: housing colour ring, hub, 6 spokes; rot = spin angle in degrees
 function wheel(p,cx,cy,r,rot,col){
  el('circle',{cx:cx,cy:cy,r:r,fill:'#2a1b0a',stroke:col||'#e2bb6c','stroke-width':Math.max(5,r*.17)},p);
  for(let k=0;k<6;k++){const a=(rot+k*60)*Math.PI/180;el('line',{x1:cx,y1:cy,x2:cx+Math.cos(a)*(r-3),y2:cy+Math.sin(a)*(r-3),stroke:col||'#e2bb6c','stroke-width':Math.max(3,r*.1),'stroke-linecap':'round'},p)}
  el('circle',{cx:cx,cy:cy,r:Math.max(6,r*.24),fill:'#ffd98a',stroke:'#2b1808','stroke-width':3},p);   // axle / hub
  el('circle',{cx:cx,cy:cy,r:Math.max(2.5,r*.09),fill:'#2b1808'},p);
 }
 // a block = housing + (m wheels fanned behind) + front wheel. dir: +1 housing opens to the right.
 function block(p,cx,cy,m,rot){
  el('rect',{x:cx-44,y:cy-48,width:88,height:96,rx:22,fill:'#6a4a1c',stroke:'#2b1808','stroke-width':5},p);
  for(let k=m-1;k>=1;k--)el('circle',{cx:cx+k*7,cy:cy-k*7,r:34,fill:'#2a1b0a',stroke:'#b08a45','stroke-width':4},p);
  wheel(p,cx,cy,34,rot);
 }
 function job_(){return JOBS[job]} function ship_(){return job_().ships[shipI]}
 function pxPerM(){return SHIP_DIST/ship_().d}
 function shipBow(){return BOW0+pull/n}
 function draw(){
  const bow=shipBow(), spin=pull*1.8;
  // ---- ship (drawn in local coords: bow at 0,0 keel line; scaled)
  const S=G('p-ship');S.innerHTML='';
  const g=el('g',{transform:'translate('+bow+','+HY+') scale('+SC+')'},S);
  el('path',{d:'M'+(-L)+' 0 L-40 0 Q10 -6 34 -56 L8 14 Q-110 78 '+(-L-16)+' 12 Z',fill:'#7a4a24',stroke:'#2b1808','stroke-width':6,'stroke-linejoin':'round'},g);
  el('path',{d:'M'+(-L)+' 0 L-40 0 Q10 -6 34 -56',fill:'none',stroke:'#c9985a','stroke-width':6,'stroke-linecap':'round'},g);   // gunwale highlight
  [-180,-105,-30].forEach(dx=>{el('line',{x1:dx,y1:0,x2:dx,y2:-136,stroke:'#3b2608','stroke-width':8,'stroke-linecap':'round'},g);
   el('path',{d:'M'+(dx+4)+' -130 L'+(dx+58)+' -76 L'+(dx+4)+' -56Z',fill:'#f1e5cb',stroke:'#6b5a3a','stroke-width':4,'stroke-linejoin':'round'},g);});
  el('rect',{x:-170,y:-34,width:88,height:34,rx:4,fill:'#3b7bd8',stroke:'#bcd7ff','stroke-width':4},g);     // cargo
  el('rect',{x:-70,y:-26,width:44,height:26,rx:4,fill:'#e5663a',stroke:'#ffd0bd','stroke-width':4},g);
  el('circle',{cx:22,cy:-30,r:7,fill:'#ffd98a',stroke:'#2b1808','stroke-width':3},g);                      // bow ring
  // water foam once the bow is in the sea; speed lines while sliding on sand
  if(bow>SEA-30){el('ellipse',{cx:bow+10,cy:HY+4,rx:46,ry:9,fill:'#d6fbff',opacity:.75},S);el('ellipse',{cx:bow-90,cy:HY+14,rx:80,ry:8,fill:'#bdeeff',opacity:.5},S)}
  if(pull>0&&pull/n<SHIP_DIST-1){[0,1,2].forEach(i=>el('line',{x1:bow-L*SC-14-i*10,y1:HY-22+i*20,x2:bow-L*SC-46-i*10,y2:HY-22+i*20,stroke:'#fff3d6','stroke-width':4,'stroke-linecap':'round',opacity:.55},S))}
  // ---- ropes + blocks
  const R=G('p-ropes');R.innerHTML='';
  const rope=(d,w)=>el('path',{d:d,stroke:'#f0d9a2',fill:'none','stroke-width':w||9,'stroke-linecap':'round','stroke-linejoin':'round'},R);
  const ringX=bow+22*SC, ringY=HY-30*SC;
  const mbx=bow+110;
  const m=Math.ceil(n/2);
  let hx=FBX, hy=AY-34;   // where the hauling rope leaves the fixed block (top of its wheel)
  if(n===1){
   // single fixed wheel on the pier: rope goes straight to it, turns up to the top wheel
   rope('M'+ringX+' '+ringY+' L'+ringX+' '+(AY+34)+' L'+FBX+' '+(AY+34));
   block(R,FBX,AY,1,spin);hy=AY-34;
  }else{
   rope('M'+ringX+' '+ringY+' L'+ringX+' '+AY+' L'+(mbx-44)+' '+AY);                // bow -> moving block
   const gap=12;
   for(let i=0;i<n;i++){const y=AY+(i-(n-1)/2)*gap;rope('M'+(mbx+30)+' '+y+' L'+(FBX-30)+' '+y,7)}
   block(R,mbx,AY,m,spin);block(R,FBX,AY,m,-spin);
   for(let i=0;i<n;i++){const y=AY+(i-(n-1)/2)*gap;rope('M'+(mbx+22)+' '+y+' L'+(mbx+44)+' '+y,7);rope('M'+(FBX-44)+' '+y+' L'+(FBX-22)+' '+y,7)}
  }
  // hauling end: from the top of the fixed block up the left tangent of the top wheel, over it, down to the handle
  const hyy=150+pull*0.12;
  rope('M'+(FBX)+' '+(AY-48)+' L'+(TWX-34)+' '+WY+' A34 34 0 0 1 '+(TWX+34)+' '+WY+' L'+(TWX+34)+' '+hyy,10);
  const FW=G('p-fixed');FW.innerHTML='';
  wheel(FW,TWX,WY,34,spin*.6);
  // ---- handle
  const Hh=G('p-handle');Hh.innerHTML='';
  el('rect',{x:TWX+34-34,y:hyy,width:68,height:44,rx:13,fill:'#ffb84a',stroke:'#fff3d6','stroke-width':5},Hh);
  el('path',{d:'M'+(TWX+34-16)+' '+(hyy+16)+'H'+(TWX+34+16)+' M'+(TWX+34-16)+' '+(hyy+28)+'H'+(TWX+34+16),stroke:'#7a4300','stroke-width':5,'stroke-linecap':'round'},Hh);
  el('path',{d:'M'+(TWX+34)+' '+(hyy+58)+' l-14 -10 h28z',fill:'#ffb84a'},Hh);   // pull-down arrow hint
  // ---- readout (force and rope gauges; rope in metres = pull px / pxPerM)
 const J=job_(),S0=ship_(),need=S0.D/n,ropeM=pull/pxPerM(),left=coilLeft-ropeM,shipM=ropeM/n;
 const done=pull/n>=SHIP_DIST-0.5;
 rd.innerHTML='<div class="'+(need>J.F?'':'nm hit')+'"><b>'+Math.round(need)+' / '+J.F+'</b><small>pull needed / man\u2019s limit</small></div>'+
  '<div><b>'+left.toFixed(1)+' m</b><small>rope left on the coil</small></div>'+
  '<div><b>'+shipM.toFixed(1)+' / '+S0.d+' m</b><small>ship moved (rope ÷ '+n+')</small></div>'+
  '<div class="nm '+(done?'hit':'')+'"><b>'+(done?'AFLOAT ✓':(J.ships.length>1?'SHIP '+'AB'[shipI]:'HAUL'))+'</b><small>attempts: '+tries+'</small></div>';
 if(done&&!won){won=true;coilLeft=left;locked=false;
  if(shipI<J.ships.length-1){shipI++;won=false;pull=0;msg('<span class="ok">Ship A afloat.</span> '+coilLeft.toFixed(0)+' m of rope left for Ship B. Re-rig, then haul.');setTimeout(draw,0);rig();return}
  jobDone[job]=true;document.querySelectorAll('#jobs .t2')[job].classList.add('done');
  if(jobDone.every(Boolean)){const st=tries<=4?3:tries<=6?2:1;   // perfect run = 4 hauls (job 3 has two ships)
   PW_STORE.set(1,{subs:Object.assign({},PW_STORE.chapter(1).subs||{},{2:true})});PW_STORE.best(1,'toy',2,st);
   window.dispatchEvent(new CustomEvent('pw-built'));
   msg('<span class="ok">ALL THREE JOBS DONE ✓ '+'★'.repeat(st)+'☆'.repeat(3-st)+'</span> Fewer strands: more force, less rope. More strands: less force, more rope. Work = force × distance never changes. Archimedes did it seated.');}
  else msg('<span class="ok">AFLOAT ✓</span> '+n+' strands: pull '+Math.round(need)+' (limit '+J.F+'), rope '+(n*S0.d)+' m. Next job ▶');}
}
function rig(){$('pb-n').textContent=n+' STRAND'+(n>1?'S':'');$('pb-lock').textContent=locked?'LOCKED':'tap − / +';$('pb-minus').disabled=$('pb-plus').disabled=locked}
function startJob(j){job=j;shipI=0;coilLeft=JOBS[j].coil;locked=false;won=false;pull=0;
 document.querySelectorAll('#jobs .t2').forEach((x,i)=>x.classList.toggle('on',i===j));$('pb-job').textContent=JOBS[j].name;$('pb-note').innerHTML=JOBS[j].note;rig();draw();
 msg('Plan first. Pick a rig with − / +, then <b>drag the orange handle down</b>. Once you pull, the rig is locked.')}
function failRun(t){dragging=false;locked=false;msg('<span class="bad">'+t+'</span> Reset and re-plan.');rig()}
 const setPull=v=>{if(won&&v>pull)return;
  if(v>pull&&!locked){if(v>0){locked=true;tries++;rig()}}
  if(v>pull&&ship_().D/n>job_().F){pull=0;draw();failRun('Too heavy: '+Math.round(ship_().D/n)+' of pull needed, the man can manage '+job_().F+'. The rope won\u2019t budge.');return}
  const maxPx=coilLeft*pxPerM();
  if(v>=maxPx&&maxPx<n*SHIP_DIST){pull=maxPx;draw();failRun('OUT OF ROPE. The ship stopped '+((n*SHIP_DIST-maxPx)/n/pxPerM()).toFixed(1)+' m short of the water.');pull=0;coilLeft=job_().coil;shipI=0;setTimeout(draw,700);return}
  pull=Math.max(0,Math.min(n*SHIP_DIST,v));draw()};
 document.querySelectorAll('#jobs .t2').forEach(b=>b.onclick=()=>startJob(+b.dataset.j));
 $('pb-minus').onclick=()=>{if(!locked&&n>1){n--;pull=0;rig();draw()}};$('pb-plus').onclick=()=>{if(!locked&&n<8){n++;pull=0;rig();draw()}};
 const py=e=>{const b=svg.getBoundingClientRect();return (e.clientY-b.top)/b.height*H};
 svg.addEventListener('pointerdown',e=>{dragging=true;sy=py(e);sp=pull;svg.setPointerCapture(e.pointerId);e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(dragging)setPull(sp+(py(e)-sy)*(n*SHIP_DIST)/200)});
 svg.addEventListener('pointerup',()=>dragging=false);svg.addEventListener('pointercancel',()=>dragging=false);
 $('pb-reset').onclick=()=>startJob(job);
 $('pb-r').onclick=()=>setPull(pull+n*25);$('pb-l').onclick=()=>setPull(pull-n*25);
 startJob(0);
 window.PW_PULLEY={job:startJob,setN:v=>{if(!locked){n=v;pull=0;rig();draw()}},setPull:setPull,haul(){setPull(n*SHIP_DIST)},get pull(){return pull},get n(){return n},tries:()=>tries,jobs:()=>jobDone.slice(),
  valid(j){const J=JOBS[j];return [1,2,3,4,5,6,7,8].filter(k=>J.ships.length===1&&J.ships[0].D/k<=J.F&&k*J.ships[0].d<=J.coil)}};
})();
