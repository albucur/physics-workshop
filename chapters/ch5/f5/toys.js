/* V.5 toy "Tune the Station". Receiver response A(f) = 1/√((1 − (f/f₀)²)² + (f/(f₀·Q))²), Q = 60 (shown normalised: A/Q, 1 at resonance).
   Stations 0.920, 1.000, 1.070 MHz on a 0.800–1.200 dial (coarse outer ring, fine inner ring); one (random, hidden) carries the voice, the others a carrier hum.
   M1 "Find the Voice": battery 60 s; lock = within ±0.004 MHz of a station for 2 s; pass = lock the voice station. M2 "Two Spheres": C ∈ {10,20,40,80} pF, L ∈ {1.25,2.5,5,10} mH,
   T = 2π√(LC) (BONUS DATA, standard formula), target 2.0 µs ± 3 %; coil heat ∝ coil size (more wire) so big coils decay faster; best pair (1.25 mH, 80 pF).
   Win: M1 + M2 (f5 also shows #chapter-done). Stars: 1 + (M1 with ≥ 30 s battery left) + (M2 with the lowest-loss pair). Audio only after a tap and only with SOUND on. Hook: window.PW_TUNE. */
(function(){
 const {el,btn,canvas,missions,win,stars}=CH5, root=document.getElementById('tune-root');
 const W=900,H=420,Q=60,ST=[0.920,1.000,1.070],MSG='SUIT TO LAB. LEFT GLOVE STICKY. OVER.';
 const CS=[10,20,40,80],LS=[1.25,2.5,5,10];
 const st={l:0,f:0.850,voice:ST[Math.floor(Math.random()*3)],bat:60,run:false,lastT:0,lockS:null,lockT:0,locked:false,m1left:null,lastF:0.85,lastFT:0,fast:0,
  C:10,L:10,T:null,okT:false,best:false,passed:[false,false],stars:0,sound:false,saidBat:false,saidFast:false};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const A=(f,f0)=>1/Math.sqrt(Math.pow(1-Math.pow(f/f0,2),2)+Math.pow(f/(f0*Q),2))/Q;
 function amp(f){let best=0,s=null;ST.forEach(f0=>{const a=A(f,f0);if(a>best){best=a;s=f0}});return {amp:Math.min(1,best),station:best>0.5?s:null}}
 const bar=a=>'▮'.repeat(Math.round(a*10))+'▯'.repeat(10-Math.round(a*10));
 function readout(){if(st.l===0)rd.textContent=st.f.toFixed(3)+' MHz · SIGNAL '+bar(amp(st.f).amp)+' · BATTERY '+Math.ceil(st.bat)+' s';
  else rd.textContent=(st.T?'Period '+st.T.toFixed(2)+' µs':'Pick spheres and a coil')+' · target 2.0 µs ± 3 %'}
 let out=null,body=null,ctx=null,wonOnce=false;
 function start(fresh){st.run=true;st.bat=60;st.lastT=performance.now();st.locked=false;st.lockS=null;if(fresh)st.voice=ST[Math.floor(Math.random()*3)];if(out)out.textContent='Battery running. Find the voice.';return true}
 function dial(f){f=Math.max(0.8,Math.min(1.2,Math.round(f*10000)/10000));const now=performance.now();
  const sp=Math.abs(f-st.lastF)/Math.max(0.016,(now-st.lastFT)/1000);if(sp>0.08&&amp(f).amp>0.2){st.fast++;if(st.fast>6&&!st.saidFast&&body){st.saidFast=true;vsay(body,'Resonance is picky. Slow down near a peak.')}}
  st.lastF=f;st.lastFT=now;st.f=f;if(!st.run&&st.l===0&&!st.passed[0]&&!wonOnce&&st.bat===60)start();tick();return amp(f)}
 function tick(){const now=performance.now();if(st.l!==0)return;
  if(st.run){st.bat=Math.max(0,st.bat-(now-st.lastT)/1000);st.lastT=now;
   if(st.bat<15&&!st.saidBat&&body){st.saidBat=true;vsay(body,'The battery is not a suggestion.')}
   if(st.bat<=0){st.run=false;st.lockS=null;if(out)out.innerHTML='<span class="bad">Battery flat.</span> RESTART (the voice may move).';return}
   const near=ST.find(s=>Math.abs(st.f-s)<=0.004);
   if(near){if(st.lockS!==near){st.lockS=near;st.lockT=now}
    if(now-st.lockT>=2000&&!st.locked){if(near===st.voice){st.locked=true;st.run=false;st.m1left=st.bat;st.passed[0]=true;m.mark(0);
      if(out)out.innerHTML='<span class="ok">LOCKED. Message: '+MSG+'</span> Next: M2.';speak();check()}
     else if(out&&!out.dataset.c){out.textContent='Station at '+near.toFixed(3)+': carrier only.'}}}
   else st.lockS=null}}
 function speak(){if(!st.sound)return;try{const u=new SpeechSynthesisUtterance('Suit to lab. Left glove sticky. Over.');u.rate=1.05;speechSynthesis.speak(u)}catch(_){}}
 function pick(C,L){if(!CS.includes(C)||!LS.includes(L))return null;st.C=C;st.L=L;const T=2*Math.PI*Math.sqrt(L*1e-3*C*1e-12)*1e6;st.T=T;st.okT=Math.abs(T-2)/2<=0.03;const decay=L/10;
  if(st.okT){if(L===1.25){st.best=true;if(wonOnce&&st.stars<3){st.stars=Math.min(3,st.stars+1);win(st.stars)}}if(!st.passed[1]){st.passed[1]=true;m.mark(1)}
   if(out)out.innerHTML=L>=5?'<span class="warn">On time, but the coil\u2019s heat is eating the swing.</span>':'<span class="ok">Sloshing on time. Every swing throws a wave.</span>';
   if(L===10&&body)vsay(body,'Right rhythm, leaky swing. Less wire.');check()}
  else if(out)out.textContent='Period '+T.toFixed(2)+' µs · target 2.0';st.sloshT0=performance.now();readout();return {T:Math.round(T*1000)/1000,decay,ok:st.okT}}
 function check(){if(st.passed.every(Boolean)&&!wonOnce){wonOnce=true;const s=1+((st.m1left||0)>=30?1:0)+(st.best?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>RADIO LINK Mk I ONLINE.</b> '+(PW_STORE.chapterDone(5)?'POWER SYSTEMS + COIL DRIVE + RADIO LINK: CHAPTER V COMPLETE. ':'Finish the other Chapter V files to complete the chapter. ')+stars(s)+'</p>';
  vsay(b,'You tuned a radio by feel. Hertz did it with sparks. Same physics, better posture.');root.appendChild(b)}}
 /* drawing */
 const DX=260,DY=210;
 function drawDial(now){ctx.clearRect(0,0,W,H);ctx.textAlign='center';
  ctx.fillStyle='#1a1410';ctx.beginPath();ctx.arc(DX,DY,170,0,7);ctx.fill();ctx.strokeStyle='#c89b5a';ctx.lineWidth=3;ctx.stroke();ctx.lineWidth=1;
  for(let i=0;i<=40;i++){const f=0.8+i*0.01,a=-Math.PI*1.25+(f-0.8)/0.4*Math.PI*1.5;ctx.strokeStyle='#e8d2a8';ctx.beginPath();ctx.moveTo(DX+150*Math.cos(a),DY+150*Math.sin(a));ctx.lineTo(DX+(i%5?140:130)*Math.cos(a),DY+(i%5?140:130)*Math.sin(a));ctx.stroke();
   if(i%10===0){ctx.fillStyle='#e8d2a8';ctx.font='12px sans-serif';ctx.fillText(f.toFixed(1),DX+115*Math.cos(a),DY+115*Math.sin(a)+4)}}
  const a=-Math.PI*1.25+(st.f-0.8)/0.4*Math.PI*1.5;ctx.strokeStyle='#ff5a5a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(DX,DY);ctx.lineTo(DX+150*Math.cos(a),DY+150*Math.sin(a));ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#2a2018';ctx.beginPath();ctx.arc(DX,DY,62,0,7);ctx.fill();ctx.strokeStyle='#8a6a3a';ctx.stroke();
  const fa=(st.f*1000%10)/10*Math.PI*2;for(let i=0;i<10;i++){const b=fa+i*Math.PI/5;ctx.strokeStyle='#c89b5a';ctx.beginPath();ctx.moveTo(DX+50*Math.cos(b),DY+50*Math.sin(b));ctx.lineTo(DX+60*Math.cos(b),DY+60*Math.sin(b));ctx.stroke()}
  ctx.fillStyle='#e8d2a8';ctx.font='bold 14px sans-serif';ctx.fillText(st.f.toFixed(3),DX,DY+5);ctx.font='10px sans-serif';ctx.fillText('FINE',DX,DY+22);ctx.fillText('COARSE RING',DX,DY-176+0);
  // meter + trace
  const am=amp(st.f).amp;ctx.strokeStyle='#cfd6e2';ctx.strokeRect(500,40,360,24);ctx.fillStyle=am>0.85?'#5dffb0':'#ffb84a';ctx.fillRect(502,42,356*am,20);ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('SIGNAL',680,80);
  ctx.strokeStyle='#5dc8ff';ctx.beginPath();for(let x=0;x<=360;x+=2){const y=170+Math.sin((x+now*0.3)/10)*50*am+(Math.random()-0.5)*60*(1-am);x?ctx.lineTo(500+x,y):ctx.moveTo(500+x,y)}ctx.stroke();ctx.fillText('waveform',680,240);
  ctx.strokeStyle='#cfd6e2';ctx.strokeRect(500,270,360,18);ctx.fillStyle=st.bat<15?'#ff5a5a':'#5dffb0';ctx.fillRect(502,272,356*st.bat/60,14);ctx.fillStyle='#9fb4dc';ctx.fillText('RECEIVER BATTERY '+Math.ceil(st.bat)+' s',680,306);
  if(st.lockS){ctx.fillStyle='#ffe2b0';ctx.font='bold 14px sans-serif';ctx.fillText('HOLDING '+Math.min(2,(now-st.lockT)/1000).toFixed(1)+' / 2.0 s',680,340)}
  if(st.locked){ctx.fillStyle='#5dffb0';ctx.font='bold 15px sans-serif';ctx.fillText(MSG,680,370)}}
 function drawSlosh(now){ctx.clearRect(0,0,W,H);ctx.textAlign='center';ctx.font='13px sans-serif';
  // spheres + coil
  ctx.fillStyle='#9fb4dc';const r=10+Math.sqrt(st.C)*3;ctx.beginPath();ctx.arc(110,120,r,0,7);ctx.fill();ctx.beginPath();ctx.arc(110,300,r,0,7);ctx.fill();ctx.fillText(st.C+' pF spheres',110,350);
  ctx.strokeStyle='#d98b3a';ctx.lineWidth=2;const turns=Math.round(st.L*3);for(let i=0;i<turns;i++){ctx.beginPath();ctx.ellipse(220,140+i*(140/turns),22,5,0,0,7);ctx.stroke()}ctx.lineWidth=1;ctx.fillStyle='#9fb4dc';ctx.fillText(st.L+' mH coil',220,310);
  ctx.strokeStyle='#5a6a8a';ctx.beginPath();ctx.moveTo(110,120);ctx.lineTo(220,120);ctx.lineTo(220,140);ctx.moveTo(110,300);ctx.lineTo(220,300);ctx.lineTo(220,280);ctx.stroke();
  // energy bar (slow motion: 1 µs → 1 s)
  const t=(now-(st.sloshT0||now))/1000;const T=st.T||2;const dec=Math.exp(-t*(st.L/10)*0.25);const e=0.5+0.5*Math.cos(2*Math.PI*t/T);
  ctx.fillStyle='#22345c';ctx.fillRect(330,150,400,30);ctx.fillStyle='#5dc8ff';ctx.fillRect(330,150,400*e*dec,30);ctx.fillStyle='#ffb84a';ctx.fillRect(330+400*e*dec,150,400*(1-e)*dec,30);
  ctx.fillStyle='#e5ecf6';ctx.fillText('ELECTRIC',360,140);ctx.fillText('MAGNETIC',700,140);ctx.fillText('energy sloshing (slowed a million times) · amplitude '+Math.round(dec*100)+'%',530,200);
  // pendulum ghost at the target period
  const ga=0.5*Math.cos(2*Math.PI*t/2);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(800,230);ctx.lineTo(800+120*Math.sin(ga),230+120*Math.cos(ga));ctx.stroke();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(800+120*Math.sin(ga),230+120*Math.cos(ga),10,0,7);ctx.fill();ctx.fillText('target 2.0',800,385);
  const ya=0.5*Math.cos(2*Math.PI*t/T)*dec;ctx.strokeStyle='#5dffb0';ctx.beginPath();ctx.moveTo(600,230);ctx.lineTo(600+120*Math.sin(ya),230+120*Math.cos(ya));ctx.stroke();ctx.fillStyle='#5dffb0';ctx.beginPath();ctx.arc(600+120*Math.sin(ya),230+120*Math.cos(ya),10,0,7);ctx.fill();ctx.fillText('yours '+(st.T?st.T.toFixed(2):'?'),600,385)}
 let raf=null;function loop(){cancelAnimationFrame(raf);const fr=()=>{const now=performance.now();if(st.l===0){tick();drawDial(now)}else drawSlosh(now);readout();raf=requestAnimationFrame(fr)};raf=requestAnimationFrame(fr)}
 const m=missions(root,['FIND THE VOICE','TWO SPHERES'],(i,b)=>{st.l=i;body=b;const [cv,c2]=canvas(b,W,H);ctx=c2;cv.classList.add('drag','nosel');
  if(i===0){let drag=null;const P=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
   cv.addEventListener('pointerdown',e=>{const [x,y]=P(e),d=Math.hypot(x-DX,y-DY);if(d>175)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}drag={id:e.pointerId,fine:d<70,a:Math.atan2(y-DY,x-DX)}});
   cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;e.preventDefault();const [x,y]=P(e),a=Math.atan2(y-DY,x-DX);let da=a-drag.a;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;drag.a=a;
    dial(st.f+da/(2*Math.PI)*(drag.fine?0.01:0.25))});
   const up=e=>{if(drag&&e.pointerId===drag.id)drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
   const r=el('div',{class:'row'});b.appendChild(r);[-0.01,-0.001,0.001,0.01].forEach(d=>btn(r,(d>0?'+':'−')+Math.abs(d).toFixed(3),'',()=>dial(st.f+d)));
   btn(r,'RESTART','primary',()=>{start(true);st.f=0.85});const sb=btn(r,'SOUND: '+(st.sound?'ON':'OFF'),'',()=>{st.sound=!st.sound;sb.textContent='SOUND: '+(st.sound?'ON':'OFF')});
   out=el('div',{class:'out'});b.appendChild(out);out.textContent='Turn the dial: the outer ring is coarse, the small inner knob is fine. The battery starts when you touch it.';
   b.appendChild(el('p',{class:'small'},'The message is always shown as text; with SOUND on it is also read aloud.'))}
  else{const r1=el('div',{class:'row'});b.appendChild(r1);r1.appendChild(el('b',null,'Spheres: '));CS.forEach(C=>{const x=btn(r1,C+' pF','',()=>{pick(C,st.L);r1.querySelectorAll('button').forEach(z=>z.classList.toggle('primary',z===x))})});
   const r2=el('div',{class:'row'});b.appendChild(r2);r2.appendChild(el('b',null,'Coil: '));LS.forEach(L=>{const x=btn(r2,L+' mH','',()=>{pick(st.C,L);r2.querySelectorAll('button').forEach(z=>z.classList.toggle('primary',z===x))})});
   out=el('div',{class:'out'});b.appendChild(out);out.textContent='Pick a sphere pair and a coil. Make the swing match the ghost: one full slosh every 2.0 µs.';
   b.appendChild(el('p',{class:'small'},'Period of a sphere-and-coil oscillator: T = 2π√(LC) <span class="badge-bonus">BONUS DATA</span> (the book gives the picture, not the formula). More coil means more wire, and more heat.'))}
  loop()});
 m.go(0);
 window.PW_TUNE={mission:()=>m,go:i=>m.go(i),start,dial,locked:()=>st.locked,battery:()=>st.bat,pick,voice:()=>st.voice,passed:()=>st.passed.slice(),won:()=>wonOnce,stars:()=>st.stars,state:st};
})();
