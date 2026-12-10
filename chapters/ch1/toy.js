/* Chapter I toy: the monochord (one string, one movable bridge) + "lock in the ratio" challenge.
   Everything renders into #toy-root. Audio = WebAudio, Karplus-Strong plucked-string buffers (no samples needed). */
(function(){
 const F0=220;                       // open string = A3
 const X0=70, X1=830, Y=150, W=900, H=300;
 const NOTCH=[{r:1/2,ratio:'2:1',name:'OCTAVE'},{r:2/3,ratio:'3:2',name:'FIFTH'},{r:3/4,ratio:'4:3',name:'FOURTH'}];
 const MISSIONS=[
  {key:'octave',name:'an OCTAVE',r:1/2,ratio:'2:1',hint:'Half the string length (2:1).'},
  {key:'fifth', name:'a FIFTH',  r:2/3,ratio:'3:2',hint:'Two thirds of the string length (3:2).'},
  {key:'fourth',name:'a FOURTH', r:3/4,ratio:'4:3',hint:'Three quarters of the string length (4:3).'}];
 const TOL=0.015;
 let ctx=null, buffers={}, r=1, mode='explore', mi=0, stars=[], hintOn=false, dragging=false, anim=0;
 const root=document.getElementById('toy-root');

 root.innerHTML=
 '<div class="tabs2"><button class="t2 on" data-m="explore">EXPLORE</button><button class="t2" data-m="challenge">LOCK-IN CHALLENGE</button></div>'+
 '<div id="mission" class="mission" hidden></div>'+
 '<svg id="board" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Monochord: drag the bridge to change the string length"></svg>'+
 '<div class="read" id="read"></div>'+
 '<div class="ctrls">'+
  '<button class="btn" id="b-open">Pluck open string</button>'+
  '<button class="btn primary" id="b-cur">Pluck this length</button>'+
  '<button class="btn" id="b-both">Both together</button>'+
  '<span class="nudge"><button class="btn" id="b-l" aria-label="Longer">◀</button><button class="btn" id="b-r" aria-label="Shorter">▶</button></span>'+
  '<button class="btn amber" id="b-lock" hidden>LOCK IT IN</button>'+
 '</div><div id="msg" class="msg"></div>';

 const svg=document.getElementById('board'), $=id=>document.getElementById(id);
 const NS='http://www.w3.org/2000/svg';
 function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
 // --- board art (pure SVG/CSS; swap for painted art later via <image> if desired)
 const defs=el('defs',{});
 defs.innerHTML='<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4420"/><stop offset=".5" stop-color="#8a5a2c"/><stop offset="1" stop-color="#4a2d12"/></linearGradient>'+
  
  '<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
 el('rect',{x:20,y:60,width:860,height:180,rx:18,fill:'url(#wood)',stroke:'#2b1808','stroke-width':4});
 for(let i=0;i<9;i++)el('path',{d:'M30 '+(72+i*19)+' H870',stroke:'rgba(0,0,0,.14)','stroke-width':2});
 el('rect',{x:X0-14,y:Y-46,width:14,height:92,rx:3,fill:'#2a1a0a'});           // nut (left)
 el('rect',{x:X1,y:Y-46,width:14,height:92,rx:3,fill:'#2a1a0a'});              // fixed end (right)
 const notchG=el('g',{id:'notches'});
 NOTCH.forEach(n=>{const x=X1-n.r*(X1-X0);
   el('path',{d:'M'+x+' '+(Y-40)+'V'+(Y+40),stroke:'#ffb84a','stroke-width':3,'stroke-dasharray':'5 5',opacity:.9},notchG);
   [[n.ratio,Y-72,22],[n.name,Y-54,13]].forEach(a=>{const t=el('text',{x:x,y:a[1],'text-anchor':'middle','font-size':a[2],'font-weight':800,fill:'#ffd58a','font-family':'Avenir Next Condensed,Arial Narrow,sans-serif'},notchG);t.textContent=a[0]});});
 const dead=el('path',{stroke:'#6a5a46','stroke-width':3,fill:'none'});
 const glowP=el('path',{stroke:'#3be3ff','stroke-width':14,fill:'none',opacity:.25,'stroke-linecap':'round'});
 const live=el('path',{stroke:'#aaf6ff','stroke-width':4,fill:'none'});
 const bridge=el('g',{});
 el('path',{d:'M-12 -50 L12 -50 L6 50 L-6 50Z',fill:'#e8c27a',stroke:'#3b2608','stroke-width':3},bridge);
 const knob=el('circle',{cx:0,cy:78,r:28,fill:'#ffb84a',stroke:'#fff3d6','stroke-width':4,filter:'url(#glow)'},bridge);
 el('path',{d:'M-10 72 H10 M-10 84 H10',stroke:'#7a4300','stroke-width':4,'stroke-linecap':'round'},bridge);
 el('path',{d:'M0 -50 V-34',stroke:'#3b2608','stroke-width':3},bridge);

 function xOf(rr){return X1-rr*(X1-X0)}
 function draw(wob,t){
  const x=xOf(r); bridge.setAttribute('transform','translate('+x+','+Y+')');
  dead.setAttribute('d','M'+X0+' '+Y+'H'+x);
  const a=wob?wob*Math.sin(t*60)*Math.max(0,1-t*2.2):0, mid=(x+X1)/2;
  const dd='M'+x+' '+Y+' Q'+mid+' '+(Y+a*2)+' '+X1+' '+Y;live.setAttribute('d',dd);glowP.setAttribute('d',dd);
 }
 function snapped(){ if(mode!=='explore')return null; return NOTCH.find(n=>Math.abs(n.r-r)<0.004)||null }
 function readout(){
  const rd=$('read');
  if(mode==='challenge'){rd.innerHTML='<span class="dim">Use your ears. No labels in challenge mode.</span>';return}
  const n=snapped()||(Math.abs(r-1)<0.004?{ratio:'1:1',name:'OPEN STRING'}:null);
  const hz=F0/r;
  rd.innerHTML='<div><b>'+Math.round(r*100)+'%</b><small>string left sounding</small></div>'+
   '<div><b>'+hz.toFixed(0)+' Hz</b><small>pitch (open = '+F0+')</small></div>'+
   '<div><b>'+(n?n.ratio:(1/r).toFixed(2)+':1')+'</b><small>length ratio, full : sounding</small></div>'+
   '<div class="nm '+(n?'hit':'')+'"><b>'+(n?n.name:'—')+'</b><small>interval</small></div>';
 }
 function setR(v,fromUser){
  r=Math.max(0.25,Math.min(1,v));
  if(mode==='explore'&&fromUser){const n=NOTCH.find(n=>Math.abs(n.r-r)<0.012);if(n)r=n.r;else if(Math.abs(1-r)<0.012)r=1;}
  draw(0,0);readout();
 }
 // --- audio
 function ac(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;ctx=new C()}if(ctx.state==='suspended')ctx.resume();return ctx}
 function buf(freq){
  const c=ac(),key=Math.round(freq*10);if(buffers[key])return buffers[key];
  const sr=c.sampleRate,N=Math.max(2,Math.round(sr/freq)),len=Math.floor(sr*2.2);
  const b=c.createBuffer(1,len,sr),d=b.getChannelData(0),ring=new Float32Array(N);
  for(let i=0;i<N;i++)ring[i]=Math.random()*2-1;
  let p=0,mx=0;
  for(let i=0;i<len;i++){const nx=(p+1)%N;const v=ring[p];d[i]=v;ring[p]=(v+ring[nx])*0.4985;p=nx;mx=Math.max(mx,Math.abs(v))}
  for(let i=0;i<len;i++)d[i]=d[i]/mx*0.8;
  buffers[key]=b;return b;
 }
 function play(freq,gain){const c=ac(),s=c.createBufferSource(),g=c.createGain();s.buffer=buf(freq);g.gain.value=gain||0.8;s.connect(g).connect(c.destination);s.start()}
 function wobble(){const t0=performance.now();cancelAnimationFrame(anim);(function f(){const t=(performance.now()-t0)/1000;draw(14,t);if(t<1.6)anim=requestAnimationFrame(f);else draw(0,0)})()}
 const pluckOpen=()=>{play(F0);};
 const pluckCur =()=>{play(F0/r);wobble()};
 const both=()=>{play(F0,.6);play(F0/r,.6);wobble()};
 const seq=()=>{play(F0);setTimeout(()=>{play(F0/r);wobble()},750)};

 // --- input
 function px(e){const b=svg.getBoundingClientRect();return (e.clientX-b.left)/b.width*W}
 svg.style.touchAction='none';
 svg.addEventListener('pointerdown',e=>{dragging=true;svg.setPointerCapture(e.pointerId);setR((X1-px(e))/(X1-X0),true);e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(dragging)setR((X1-px(e))/(X1-X0),true)});
 const up=()=>{if(!dragging)return;dragging=false;pluckCur()};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',()=>{dragging=false});
 $('b-open').onclick=pluckOpen;$('b-cur').onclick=pluckCur;$('b-both').onclick=both;
 $('b-l').onclick=()=>{setR(r+0.004);};$('b-r').onclick=()=>{setR(r-0.004);};
 document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')setR(r+0.004,false);if(e.key==='ArrowRight')setR(r-0.004,false);if(e.key===' '&&e.target===document.body){e.preventDefault();pluckCur()}});

 // --- modes & challenge
 const msg=t=>{$('msg').innerHTML=t};
 function setMode(m){
  mode=m;document.querySelectorAll('.t2').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
  $('notches').style.display=(m==='explore'||hintOn)?'':'none';
  $('b-lock').hidden=(m!=='challenge');$('mission').hidden=(m!=='challenge');
  $('b-both').hidden=false;
  if(m==='explore'){msg('Drag the bridge. Shorter string, higher note. Snap to the gold marks and pluck <b>both together</b>: the clean blends are the Pythagorean ratios. Then try a spot <i>between</i> marks and listen to the difference.');}
  else{mi=0;stars=[];hintOn=false;$('notches').style.display='none';missionUI();}
  setR(1);
 }
 function missionUI(){
  const m=MISSIONS[mi];hintOn=false;$('notches').style.display='none';
  $('mission').innerHTML='<div class="mnum hd">MISSION '+(mi+1)+' / 3</div><div class="mtxt">Make the string sound <b>'+m.name+'</b> above the open string.</div>'+
   '<div class="mbtns"><button class="btn" id="m-hear">▶ Hear target</button><button class="btn" id="m-hint">Hint</button></div>';
  $('m-hear').onclick=()=>{ac();play(F0);setTimeout(()=>play(F0/m.r),750)};
  $('m-hint').onclick=()=>{hintOn=true;$('notches').style.display='';msg('<b>Hint:</b> '+m.hint+' The gold marks are shown for now; still lock it in by ear.')};
  msg('Drag the bridge until it matches the target, then hit <b>LOCK IT IN</b>. No snapping here.');
  readout();
 }
 $('b-lock').onclick=()=>{
  const m=MISSIONS[mi],err=r-m.r,ae=Math.abs(err);pluckCur();
  if(ae<=TOL){
   const s=ae<=0.004?3:ae<=0.009?2:1;stars[mi]=s;
   msg('<span class="ok">LOCKED ✓ '+'★'.repeat(s)+'☆'.repeat(3-s)+'</span> '+(ae<0.0005?'Dead on.':'Off by '+(ae*100).toFixed(1)+'% of the string.')+' That is the <b>'+m.ratio+'</b> ratio.');
   if(mi<MISSIONS.length-1){mi++;setTimeout(missionUI,1800)}else{setTimeout(finish,1500)}
  }else{
   msg('<span class="bad">Not yet.</span> '+(err>0?'String is a bit too <b>long</b> (the pitch is too low). Shorten it.':'String is a bit too <b>short</b> (the pitch is too high). Lengthen it.')+' Use ◀ ▶ for fine moves.');
  }
 };
 function finish(){
  const tot=stars.reduce((a,b)=>a+b,0);
  PW_STORE.set(1,{built:true,stars:Math.max(tot,(PW_STORE.chapter(1).stars||0))});
  window.dispatchEvent(new CustomEvent('pw-built',{detail:{stars:tot}}));
  $('mission').innerHTML='<div class="mnum hd ok">SENSOR CALIBRATED</div><div class="mtxt">All three intervals locked in. Score: '+'★'.repeat(tot)+' ('+tot+'/9)</div>';
  msg('Acoustic Sensors online. Open the <b>PATCH NOTES</b> tab for the recap.');
 }
 document.querySelectorAll('.t2').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
 setMode('explore');draw(0,0);
 window.PW_TOY={setR:setR,get r(){return r},setMode:setMode,missions:MISSIONS,lock:()=>$('b-lock').click()}; // handy for tests
})();
