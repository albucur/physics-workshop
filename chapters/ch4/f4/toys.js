/* IV.4 toy "Shutter Duty". 2D gas, 60 molecules (30 per side) with 2D Maxwell speeds; colour by speed (red above the median, blue below).
   Gap G = (KE_R − KE_L)/KE_avg in %, smoothed over 1.5 s so random flicker can't pass. The wall conducts: each side relaxes toward the average with a 20 s time constant. 2 new molecules arrive per second at the average temperature.
   M1 Demon: hold the door, reach G ≥ 40 % within 60 s. M2 Tiny Demon: 0–250 ms door lag, 20 % colour flicker, random 50 ms door jiggles (~1/s); G ≥ 15 %;
   after 2 failed runs it completes anyway with the explanation card. M3 Smell Clock: 10 m ≈ 20 days, t ∝ d²: 1 m → 0.2 days (4.8 h), 30 m → 180 days (±10 %);
   ears: 331 m/s at 273 K (BONUS DATA), v ∝ √T → 303 K: 349 ± 3 m/s. Stars: 1 + (M1 at G ≥ 60 %) + (M2 actually passed). Hook: window.PW_DEMON. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH4, root=document.getElementById('demon-root');
 const W=900,H=400,TOP=40,WALL=450,DOOR=[TOP+100,TOP+250],SIG=260,MAXN=140;
 const st={m1:false,m1best:0,m2:false,m2pass:false,m2fails:0,m3:{d1:false,d2:false,ear:false},m3done:false,linSaid:false};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 let rs=7;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647};
 const mk=(side)=>{const sp=SIG*Math.sqrt(-2*Math.log(1-rnd()*.999)),a=rnd()*6.283;const x0=side?WALL+20:20;return {x:x0+rnd()*410,y:TOP+10+rnd()*(H-TOP-20),vx:sp*Math.cos(a),vy:sp*Math.sin(a),flip:false}};
 const sim={mols:[],t:0,left:60,open:false,want:false,lagT:0,jig:0,tiny:false,run:false,G:0,max:0,arr:0,lastG:0,leakSaid:false};
 let runs=0;function reset(tiny){rs=(tiny?11:7)+97*(runs++);sim.mols=[];for(let i=0;i<60;i++)sim.mols.push(mk(i>=30));{const s0=sides(),T0=2*SIG*SIG;for(const mo of sim.mols){const k=Math.sqrt(T0/(mo.x<WALL?s0.L:s0.R));mo.vx*=k;mo.vy*=k}}sim.t=0;sim.left=60;sim.open=false;sim.want=false;sim.lagT=0;sim.jig=0;sim.tiny=!!tiny;sim.run=false;sim.max=0;sim.arr=0;sim.leakSaid=false;sim.Gs=gap();sim.G=sim.Gs}
 const ke=m=>m.vx*m.vx+m.vy*m.vy;
 function sides(){let L=0,nl=0,R=0,nr=0;for(const m of sim.mols){if(m.x<WALL){L+=ke(m);nl++}else{R+=ke(m);nr++}}return {L:nl?L/nl:0,R:nr?R/nr:0,nl,nr}}
 function gap(){const s=sides(),avg=(s.L+s.R)/2;sim.G=avg?(s.R-s.L)/avg*100:0;return sim.G}
 function median(){const v=sim.mols.map(ke).sort((a,b)=>a-b);return v[v.length>>1]||1}
 function door(o){if(sim.want!==!!o){sim.want=!!o;if(!sim.tiny)sim.open=sim.want;else sim.lagT=rnd()*.25}if(o&&!sim.run&&sim.left>0)sim.run=true}
 function step(dt){if(!sim.run)return;sim.t+=dt;sim.left=Math.max(0,60-sim.t);
  if(sim.tiny){if(sim.lagT>0){sim.lagT-=dt;if(sim.lagT<=0)sim.open=sim.want}else sim.open=sim.want;if(sim.jig>0)sim.jig-=dt;else if(rnd()<dt*1)sim.jig=.05}
  const op=sim.open||(sim.tiny&&sim.jig>0);
  for(const m of sim.mols){const ox=m.x;m.x+=m.vx*dt;m.y+=m.vy*dt;
   if(m.y<TOP+4){m.y=TOP+4;m.vy=Math.abs(m.vy)}if(m.y>H-4){m.y=H-4;m.vy=-Math.abs(m.vy)}
   if(m.x<4){m.x=4;m.vx=Math.abs(m.vx)}if(m.x>W-4){m.x=W-4;m.vx=-Math.abs(m.vx)}
   const cross=(ox<WALL)!==(m.x<WALL);if(cross&&!(op&&m.y>DOOR[0]&&m.y<DOOR[1])){m.x=ox<WALL?WALL-4:WALL+4;m.vx=-m.vx}}
  const s=sides(),avg=(s.L+s.R)/2,f=dt/20;
  if(s.L>0&&s.R>0){const kl=Math.sqrt((s.L+(avg-s.L)*f)/s.L),kr=Math.sqrt((s.R+(avg-s.R)*f)/s.R);for(const m of sim.mols){const k=m.x<WALL?kl:kr;m.vx*=k;m.vy*=k}}
  sim.arr+=dt*2;while(sim.arr>=1){sim.arr--;const n=mk(rnd()<.5),sp=Math.sqrt(avg),an=rnd()*6.283;n.vx=sp*Math.cos(an);n.vy=sp*Math.sin(an);if(sim.mols.length>=MAXN)sim.mols.splice(Math.floor(rnd()*sim.mols.length),1);sim.mols.push(n)}
  const raw=gap();sim.Gs+=(raw-sim.Gs)*Math.min(1,dt/1.5);sim.G=sim.Gs;sim.max=Math.max(sim.max,sim.G);if(sim.left<=0)sim.run=false}
 let cur=null;
 function finish(){const tiny=sim.tiny,G=sim.max;let msg='';
  if(!tiny){st.m1best=Math.max(st.m1best,G);if(G>=40-1e-9){msg='<span class="ok">Hot side, cold side, made by hand. The second law sends its regards.</span> (best gap '+G.toFixed(0)+'%)';if(!st.m1){st.m1=true;m.mark(0);check()}}
   else{st.m1fails=(st.m1fails||0)+1;msg='<span class="bad">Gap '+G.toFixed(0)+'%. You let slow ones through, or the wall leaked it back.</span>';if(st.m1fails===2&&cur)vsay(cur,'Tip: watch the door, not the room. Open only for a red one heading right, or a blue one heading left, and let go at once.')}}
  else{if(G>=15-1e-9){st.m2pass=true;msg='<span class="ok">TINY DEMON · '+G.toFixed(0)+'%. You beat the jitter. Rare.</span>';if(!st.m2){st.m2=true;m.mark(1);check()}}
   else{st.m2fails++;msg='<span class="bad">Your own jitter mixed it again.</span> (best gap '+G.toFixed(0)+'%)';
    if(st.m2fails>=2&&!st.m2){st.m2=true;m.mark(1);msg+='<div class="box small"><b>EXPLANATION CARD.</b> A demon small enough to see molecules is small enough to be shoved by them. Too few atoms, too many mistakes.</div>';check();cur&&vsay(cur,'Now you know why the demon has to be big. And a big demon needs food. Nothing\u2019s free.')}}}
  const o=cur&&cur.querySelector('.out');if(o)o.innerHTML=msg;return {G,msg}}
 function readout(){const i=m.cur();if(i<2)rd.textContent=(sim.tiny?'TINY DEMON · ':'')+'GAP '+sim.G.toFixed(0)+'% · '+Math.ceil(sim.left)+' s LEFT · '+sim.mols.length+' MOLECULES';else rd.textContent='SMELL CLOCK · STILL AIR · 10 m ≈ 20 days'}
 const smell=d=>20*(d/10)**2;
 const sound=T=>331*Math.sqrt(T/273);
 function guess(which,val){let pass=false;if(which===1){pass=Math.abs(val-.2)<=.02+1e-9;if(pass)st.m3.d1=true}else if(which===2){pass=Math.abs(val-180)<=18+1e-9;if(pass)st.m3.d2=true}
  else if(which==='ear'){pass=Math.abs(val-349)<=3+1e-9;if(pass)st.m3.ear=true}
  if(st.m3.d1&&st.m3.d2&&st.m3.ear&&!st.m3done){st.m3done=true;m.mark(2);check()}return {pass}}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3done&&!wonOnce){wonOnce=true;const s=1+(st.m1best>=60-1e-9?1:0)+(st.m2pass?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>ACOUSTIC SENSORS Mk II + FLOW GOVERNOR ONLINE.</b> You can\u2019t sort the crowd. You can predict it. '+stars(s)+'</p>';vsay(b,'Brilliant demon, temporary result. Classic.');root.appendChild(b)}}
 let raf=null,last=0;
 const m=missions(root,['DEMON','TINY DEMON','SMELL CLOCK'],(i,body)=>{cancelAnimationFrame(raf);cur=body;
  if(i<2){reset(i===1);const [cv,ctx]=canvas(body,W,H);cv.classList.add('nosel');const out=el('div',{class:'out'});
   const paint=()=>{ctx.clearRect(0,0,W,H);const s=sides(),avg=(s.L+s.R)/2||1,med=median();
    ctx.fillStyle='#0b1428';ctx.fillRect(0,TOP,W,H-TOP);
    [['LEFT',s.L,20],['RIGHT',s.R,WALL+20]].forEach(([n,k,x])=>{const w=Math.min(400,k/avg*200);ctx.fillStyle='#22324f';ctx.fillRect(x,8,400,14);ctx.fillStyle=k>avg?'#ff6a4a':'#4aa3ff';ctx.fillRect(x,8,w,14);ctx.fillStyle='#e5ecf6';ctx.font='bold 12px sans-serif';ctx.textAlign='left';ctx.fillText(n+' temperature',x,34)});
    ctx.fillStyle='#8a94a6';ctx.fillRect(WALL-3,TOP,6,DOOR[0]-TOP);ctx.fillRect(WALL-3,DOOR[1],6,H-DOOR[1]);
    const op=sim.open||(sim.tiny&&sim.jig>0);ctx.fillStyle=op?'rgba(93,255,176,.35)':'#ffb84a';ctx.fillRect(WALL-3,DOOR[0],6,op?6:DOOR[1]-DOOR[0]);
    for(const mo of sim.mols){let hot=ke(mo)>med;if(sim.tiny&&rnd()<.2)hot=!hot;ctx.strokeStyle=hot?'rgba(255,106,74,.35)':'rgba(74,163,255,.35)';ctx.beginPath();ctx.moveTo(mo.x,mo.y);ctx.lineTo(mo.x-mo.vx*.06,mo.y-mo.vy*.06);ctx.stroke();ctx.fillStyle=hot?'#ff6a4a':'#4aa3ff';ctx.beginPath();ctx.arc(mo.x,mo.y,4,0,7);ctx.fill()}
    ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('GAP '+sim.G.toFixed(0)+'% · target '+(sim.tiny?15:40)+'%',WALL,H-10)};
   const r=el('div',{class:'row'});body.appendChild(r);
   const hold=btn(r,'HOLD TO OPEN DOOR','primary holdbtn',()=>{});hold.onclick=null;
   const dn=e=>{e.preventDefault();door(true);hold.classList.add('on')},up=e=>{door(false);hold.classList.remove('on')};
   hold.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(t=>hold.addEventListener(t,up));hold.addEventListener('contextmenu',e=>e.preventDefault());
   btn(r,'RESTART RUN','',()=>{reset(i===1);out.innerHTML='';paint();readout()});
   body.appendChild(out);if(i===0)vsay(body,'Red goes right. Blue stays left. Blink and they mix.');
   body.appendChild(el('p',{class:'small'},'The clock starts the first time you open the door. Every second two more molecules wander in. The wall leaks heat back slowly.'));
   let wasRun=false,closedG=null;
   const loop=ts=>{if(!body.isConnected)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
    if(!document.hidden){step(dt);if(sim.run){wasRun=true;if(!sim.want&&!sim.tiny){if(closedG===null)closedG=sim.G;else if(!sim.leakSaid&&closedG>20&&sim.G<closedG-8){sim.leakSaid=true;vsay(body,'The wall is leaking your hard work. Heat always goes back.')}}else closedG=null}
     else if(wasRun){wasRun=false;const f=finish();out.innerHTML=f.msg}
     paint();readout()}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
  else{const [cv,ctx]=canvas(body,W,260);const paint=(d)=>{ctx.clearRect(0,0,W,260);ctx.fillStyle='#0b1428';ctx.fillRect(20,60,860,140);rs=3;let x=60,y=130;ctx.strokeStyle='#5dffb0';ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<400;k++){x+=(rnd()-.42)*14;y+=(rnd()-.5)*14;x=Math.max(30,Math.min(870,x));y=Math.max(70,Math.min(190,y));ctx.lineTo(x,y)}ctx.stroke();
    ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.arc(60,130,8,0,7);ctx.fill();ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.textAlign='left';ctx.fillText('popcorn',40,52);ctx.textAlign='right';ctx.fillText('nose',870,52);ctx.textAlign='center';ctx.fillText('reference: 10 m of still air ≈ 20 days by random walk',450,230)};paint();
   const out=el('div',{class:'out'});
   const dial=(label,which,unitOpts)=>{const r=el('div',{class:'row'});body.appendChild(r);r.appendChild(el('span',{class:'small'},label));const inp=el('input',{type:'number',step:'any',min:'0',class:'num',inputmode:'decimal'});r.appendChild(inp);
    const sel=el('select',{class:'num'});unitOpts.forEach(u=>sel.appendChild(el('option',{value:u},u)));r.appendChild(sel);
    btn(r,'CHECK','primary',()=>{const v=+inp.value;if(!(v>0)){out.innerHTML='<span class="bad">Type a time first.</span>';return}const days=sel.value==='hours'?v/24:v;const g=guess(which,days),d=which===1?1:30;
     out.innerHTML=d+' m → '+(sel.value==='hours'?v+' h':v+' days')+' · '+(g.pass?'<span class="ok">'+(which===2?'Ten times further, a hundred times longer. ':'Right. ')+'(model: '+(which===1?'0.2 days ≈ 4.8 h':'180 days')+')</span>':'<span class="bad">Not quite. Distance grows with the square root of the steps.</span>');
     if(!g.pass&&which===1&&Math.abs(days-2)<.2&&!st.linSaid){st.linSaid=true;vsay(body,'Distance grows with the square root. Time grows with the square.')}if(g.pass)inp.classList.add('ok')})};
   dial('Dial 1 · popcorn to a nose 1 m away',1,['hours','days']);dial('Dial 2 · popcorn to a nose 30 m away',2,['days','hours']);
   const er=el('div',{class:'row'});body.appendChild(er);er.appendChild(el('span',{class:'small'},'👂 Ears: sound is 331 m/s at 273 K <span class="badge-bonus">BONUS DATA</span>, speed ∝ √T. Hangar at 303 K:'));
   const es=slider(er,'',320,380,1,331,v=>v+' m/s');btn(er,'RECALIBRATE','primary',()=>{const g=guess('ear',es.get());out.innerHTML=g.pass?'<span class="ok">Hangar sound speed '+es.get()+' m/s. Ears recalibrated.</span>':'<span class="bad">'+es.get()+' m/s is off. Warmer air, faster molecules: use the square root of the temperature ratio.</span>'});
   body.appendChild(out)}
  readout()});
 m.go(0);
 window.PW_DEMON={mission:()=>m,go:i=>m.go(i),door,gap:()=>sim.G,tiny:b=>{m.go(b?1:0)},smell,guess,sound,step,sim,finish,won:()=>wonOnce,stars:()=>st.stars||0,state:st,median};
})();
