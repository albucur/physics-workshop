/* I.3 toy: the crown-fraud tester. Renders into #crown-root.
   Physics: equal MASS (1000 g) of gold (19.3 g/mL), silver (10.5 g/mL) and the crown (alloy) are dropped into a brim-full tank.
   Spilled volume = mass / density. Alloy with silver mass-fraction x spills Vg + x*(Vs-Vg) exactly (volume is linear in x for equal total mass),
   so the crown's spill tells you how much silver is in it.
   Round 1: drop all three, then give a verdict (gold or fraud). Correct verdict sets ch[1].subs[3]=true and dispatches 'pw-built'.
   Extra round: new random crown; slide the silver-% marker to match the spill (+-5 points).
   Test hook: window.PW_CROWN = {drop(name), verdict(bool), setX(x), extra(), guess(g), state()} */
(function(){
 const $=id=>document.getElementById(id), root=$('crown-root'); if(!root)return;
 const NS='http://www.w3.org/2000/svg', M=1000, DG=19.3, DS=10.5;
 const vol=x=>M*((1-x)/DG+x/DS), VG=vol(0), VS=vol(1);     // ~51.8 and ~95.2 mL
 let crownX=0.4, res={}, won=false, busy=false, round='main', extraX=0.3, guessed=null;
 const MAXV=110, CY0=330, CH=240, mlY=v=>CY0-v/MAXV*CH;   // measuring cylinder: 0..110 mL
 root.innerHTML=
  '<svg id="cw" viewBox="0 0 900 400" style="width:100%;display:block;border-radius:14px;border:2px solid #1d3463;background:radial-gradient(80% 90% at 50% 0%,#17315f,#08112a);touch-action:manipulation;user-select:none;-webkit-user-select:none"></svg>'+
  '<div class="ctrls" id="cw-btns" style="margin-top:10px;flex-wrap:wrap"><button class="btn" data-d="gold">DROP GOLD</button><button class="btn" data-d="silver">DROP SILVER</button><button class="btn" data-d="crown">DROP CROWN</button><button class="btn" id="cw-reset">↺ Reset</button></div>'+
  '<div class="read" id="cw-read"></div>'+
  '<div id="cw-verdict" style="display:none" class="ctrls"><b class="hd" style="margin-right:6px">VERDICT:</b><button class="btn primary" data-v="gold">PURE GOLD</button><button class="btn primary" data-v="fraud">FRAUD: SILVER INSIDE</button></div>'+
  '<div id="cw-extra" style="display:none;margin-top:12px"><label class="lead" style="display:block;margin-bottom:6px"><b>EXTRA ROUND (optional):</b> press START, drop the second crown, then slide to guess its <b>silver %</b> from the spill.</label><div class="ctrls"><input id="cw-sl" type="range" min="0" max="100" step="5" value="50" style="flex:1;min-width:200px"><b id="cw-slv" class="hd" style="min-width:90px">50% silver</b><button class="btn primary" id="cw-chk">CHECK</button></div></div>'+
  '<div id="cw-msg" class="msg"></div>';
 const svg=$('cw'), msg=t=>{$('cw-msg').innerHTML=t};
 const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
 const TX=90,TW=300,TY=150,TH=190;             // tank
 svg.innerHTML='<defs><linearGradient id="cwW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3aa7e8"/><stop offset="1" stop-color="#0b3a66"/></linearGradient></defs>'+
  '<rect x="0" y="352" width="900" height="48" fill="#0b1224"/>'+
  '<rect x="'+TX+'" y="'+(TY+12)+'" width="'+TW+'" height="'+(TH-12)+'" fill="url(#cwW)" opacity=".85"/>'+
  '<path d="M'+TX+' '+(TY-40)+' V'+(TY+TH)+' H'+(TX+TW)+' V'+(TY-40)+'" fill="none" stroke="#9fe9ff" stroke-width="7" stroke-linejoin="round" opacity=".85"/>'+
  // spout and stream path
  '<path d="M'+(TX+TW)+' '+(TY+10)+' H'+(TX+TW+30)+' L'+(TX+TW+40)+' '+(TY+24)+'" fill="none" stroke="#9fe9ff" stroke-width="7" stroke-linecap="round"/>'+
  '<g id="cw-block"></g><g id="cw-stream"></g>'+
  // measuring cylinder
  '<g id="cw-cyl"><rect x="520" y="'+(CY0-CH-14)+'" width="110" height="'+(CH+34)+'" rx="12" fill="#0b1830" stroke="#9fe9ff" stroke-width="6"/>'+
  '<rect id="cw-fill" x="527" y="'+CY0+'" width="96" height="0" fill="#46b3f0"/></g><g id="cw-ticks"></g><g id="cw-marks"></g>'+
  '<text x="575" y="'+(CY0+34)+'" text-anchor="middle" fill="#8fa3c9" font-size="15" font-weight="800">OVERFLOW (mL)</text>'+
  '<text x="'+(TX+TW/2)+'" y="'+(TY+TH+30)+'" text-anchor="middle" fill="#8fa3c9" font-size="15" font-weight="800">BRIM-FULL TANK</text>';
 // ticks every 10 mL
 const tk=$('cw-ticks');
 for(let v=0;v<=100;v+=10){el('line',{x1:630,y1:mlY(v),x2:648,y2:mlY(v),stroke:'#8fa3c9','stroke-width':3},tk);el('text',{x:690,y:mlY(v)+5,'text-anchor':'middle',fill:'#c4d3ee','font-size':15,'font-weight':800},tk).textContent=v}
 // shelf of three blocks above the tank
 const sh=[['gold',125,'#f2b83a','#fff0b0'],['silver',240,'#c9d2de','#ffffff'],['crown',350,'#f2b83a','#fff0b0']];
 function shelf(){const g=$('cw-block');g.innerHTML='';
  sh.forEach(([k,x,c,h])=>{
   const gg=el('g',{transform:'translate('+x+',60)',style:'cursor:pointer','data-b':k},g);
   if(k==='crown'){el('path',{d:'M-34 34 L-34 0 L-18 16 L0 -6 L18 16 L34 0 L34 34 Z',fill:c,stroke:'#5a3d08','stroke-width':5,'stroke-linejoin':'round'},gg);
     [[-34,0],[0,-6],[34,0]].forEach(p=>el('circle',{cx:p[0],cy:p[1],r:5,fill:'#e5663a',stroke:'#5a3d08','stroke-width':2},gg));}
   else{const w=k==='gold'?44:70,hh=k==='gold'?30:46;el('rect',{x:-w/2,y:34-hh,width:w,height:hh,rx:5,fill:c,stroke:'#3a2a08','stroke-width':5},gg);el('rect',{x:-w/2+6,y:34-hh+5,width:w*.4,height:6,rx:3,fill:h,opacity:.8},gg)}
   el('text',{x:0,y:62,'text-anchor':'middle',fill:'#c4d3ee','font-size':14,'font-weight':800},gg).textContent=(k==='crown'?'CROWN':k.toUpperCase())+' · 1 kg';
   gg.addEventListener('pointerdown',e=>{e.preventDefault();drop(k)});});}
 function marks(){const g=$('cw-marks');g.innerHTML='';
  const col={gold:'#ffd35a',silver:'#e8eef7',crown:'#5dffb0',extra:'#5dffb0'};
  Object.keys(res).forEach(k=>{const y=mlY(res[k]);el('line',{x1:512,y1:y,x2:640,y2:y,stroke:col[k],'stroke-width':4,'stroke-dasharray':k==='crown'||k==='extra'?'':'0'},g);
   el('text',{x:505,y:y+5,'text-anchor':'end',fill:col[k],'font-size':14,'font-weight':800},g).textContent=k==='extra'?'NEW CROWN':k.toUpperCase();})}
 function vOf(k){return k==='gold'?VG:k==='silver'?VS:vol(round==='extra'?extraX:crownX)}
 function readout(){
  const f=k=>res[k]!=null?res[k].toFixed(1)+' mL':'\u2014';
  $('cw-read').innerHTML='<div><b>'+f('gold')+'</b><small>1 kg of gold spills</small></div><div><b>'+f('silver')+'</b><small>1 kg of silver spills</small></div><div class="nm '+(res.crown!=null?'hit':'')+'"><b>'+(round==='extra'?f('extra'):f('crown'))+'</b><small>the crown spills</small></div>';}
 let rafId=0;
 function tween(from,to,ms,fn,done){const t0=performance.now();cancelAnimationFrame(rafId);(function step(t){const u=Math.min(1,(t-t0)/ms);fn(from+(to-from)*(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2));if(u<1)rafId=requestAnimationFrame(step);else done&&done()})(t0)}
 function setFill(v){const h=v/MAXV*CH;$('cw-fill').setAttribute('y',CY0-h);$('cw-fill').setAttribute('height',h)}
 function drop(k){
  if(busy)return; if(round==='extra'&&k!=='crown')return;
  const key=round==='extra'?'extra':k; if(res[key]!=null){msg('Already measured. Reset to run the tests again.');return}
  busy=true;const v=vOf(k);
  const sx={gold:125,silver:240,crown:350}[k];
  // animate: block drops into the tank, stream runs, cylinder fills
  const g=$('cw-block').querySelector('[data-b="'+k+'"]');
  tween(0,1,450,u=>g.setAttribute('transform','translate('+(sx+(TX+TW/2-sx)*u)+','+(60+u*150)+')'),()=>{
   $('cw-stream').innerHTML='<path d="M'+(TX+TW+40)+' '+(TY+24)+' V'+(CY0-CH-6)+'" stroke="#46b3f0" stroke-width="8" stroke-linecap="round" fill="none"/>';
   tween(0,v,900,setFill,()=>{ $('cw-stream').innerHTML='';
    res[key]=v;marks();readout();busy=false;
    tween(1,0,350,u=>g.setAttribute('transform','translate('+(sx+(TX+TW/2-sx)*u)+','+(60+u*150)+')'),()=>{shelf();setFill(0);afterDrop()});});});
 }
 function afterDrop(){
  if(round==='main'){
   const all=['gold','silver','crown'].every(k=>res[k]!=null);
   $('cw-verdict').style.display=all?'flex':'none';
   if(all)msg('Same weight, three different spills. <b>Gold spills '+VG.toFixed(1)+'</b>, <b>silver '+VS.toFixed(1)+'</b>, and the crown spilled <b>'+res.crown.toFixed(1)+'</b>. If the crown were pure gold, it would spill exactly the gold amount. What is your verdict?');
   else msg('Keep going: drop the other lumps too. Same weight, so any difference in spill is a difference in <b>volume</b>.');
  }else if(res.extra!=null){msg('The new crown spilled <b>'+res.extra.toFixed(1)+' mL</b>. Gold is at '+VG.toFixed(1)+' (0% silver) and silver at '+VS.toFixed(1)+' (100% silver). Where in between is it? Slide the guess and check.')}
 }
 function verdict(fraud){
  if(!['gold','silver','crown'].every(k=>res[k]!=null))return false;
  const isFraud=crownX>0.001;
  if(fraud===isFraud){
   msg('<span class="ok">CASE CLOSED ✓</span> The crown took up more room than the same weight of gold, so it can\u2019t be pure gold. Goldsmith: busted. Rule: a body loses as much weight in water as the weight of the water it pushes aside. <b>Ballast / Water-Landing Mk I is installed.</b> Try the extra round for a master goldsmith title.');
   if(!won){won=true;PW_STORE.set(1,{subs:Object.assign({},PW_STORE.chapter(1).subs||{},{3:true})});window.dispatchEvent(new CustomEvent('pw-built'))}
   $('cw-verdict').style.display='none';$('cw-extra').style.display='block';
   return true;
  }
  msg('<span class="bad">Not quite.</span> A pure-gold crown would spill exactly the gold amount ('+VG.toFixed(1)+' mL). Compare it with the crown\u2019s spill.');return false;
 }
 function startExtra(){round='extra';extraX=[.15,.25,.35,.45,.55,.65][Math.floor(Math.random()*6)];res={gold:VG,silver:VS};marks();readout();guessed=null;setFill(0);
  $('cw-btns').querySelectorAll('[data-d="gold"],[data-d="silver"]').forEach(b=>b.style.display='none');
  msg('Extra round: a second crown, same weight. Drop it.');shelf();}
 function check(){ if(res.extra==null)return false; const g=+$('cw-sl').value/100;guessed=g;
  const ok=Math.abs(g-extraX)<=0.051;
  msg(ok?'<span class="ok">MASTER GOLDSMITH ✓</span> It was '+Math.round(extraX*100)+'% silver. Because the weights are equal, the spill moves in a straight line between pure gold and pure silver.':'<span class="bad">Off by '+Math.round(Math.abs(g-extraX)*100)+' points.</span> Hint: the crown\u2019s spill sits a fraction of the way between the gold mark and the silver mark. If it\u2019s halfway, it\u2019s 50% silver.');
  return ok;}
 function reset(){round='main';res={};busy=false;won=won;crownX=[.3,.4,.5,.6][Math.floor(Math.random()*4)];setFill(0);$('cw-stream').innerHTML='';marks();readout();
  $('cw-btns').querySelectorAll('[data-d]').forEach(b=>b.style.display='');$('cw-verdict').style.display='none';$('cw-extra').style.display='none';shelf();
  msg('Drop <b>gold</b>, <b>silver</b> and the <b>crown</b> (tap a lump or use the buttons). Same weight each. Watch the overflow.');}
 $('cw-btns').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>drop(b.dataset.d));
 $('cw-reset').onclick=reset;
 $('cw-verdict').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>verdict(b.dataset.v==='fraud'));
 $('cw-sl').oninput=()=>{$('cw-slv').textContent=$('cw-sl').value+'% silver'};
 $('cw-chk').onclick=check;
 $('cw-extra').insertAdjacentHTML('beforeend','<div class="ctrls" style="margin-top:8px"><button class="btn" id="cw-again">START EXTRA ROUND</button></div>');
 $('cw-again').onclick=startExtra;
 reset();
 window.PW_CROWN={drop:k=>drop(k),verdict:f=>verdict(f),extra:startExtra,guess:g=>{$('cw-sl').value=g;return check()},get won(){return won},get crownX(){return crownX},get extraX(){return extraX},res:()=>res,
  instant:()=>{res={gold:VG,silver:VS,crown:vol(crownX)};marks();readout();afterDrop()},
  instantExtra:()=>{startExtra();res.extra=vol(extraX);marks();readout();afterDrop()}};
})();
