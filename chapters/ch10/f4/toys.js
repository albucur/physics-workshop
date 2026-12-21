/* 3.5.4 toy "Gyro & Flywheel Bench" (script pack 4.2). Three stations: FLYWHEEL (τ = r·m·g, α = τ/I, ω = α·t from rest; default I = 0.050 kg·m²; 0.200 kg at 0.040 m → τ 0.0785 N·m, α 1.57 rad/s²),
   GYRO (a fast wheel resists tilting: platform tilt rate = 8·(disturbance − steer)/(1 + spin/20) °/s; spin decays slowly), TURNTABLE (L = I·ω constant; I = 0.010 + 2·0.5·r² kg·m²).
   M1 Torque budget (target ω in 6 s, mass ≤ 300 g and arm ≤ 0.060 m, ±5%) · M2 Hidden flywheel (I 0.02–0.12, I = τ·t/ω, ±5%) · M3 Gyro balance (tilt within ±3° for 10 s)
   Turntable demo (masses pulled in to ≤ 0.12 m while L stays level) · OVERDRIVE chain (3.5.1–3.5.3). Win M1+M2+M3+turntable.
   Stars: 1 + (M1 on the first release) + (M3 with the gyro still above 60% spin at the end). Hook: window.PW_GYRO. */
(function(){
 const L=CH10,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,stage,rnd}=L,root=document.getElementById('gyro-root');if(!root)return;
 const g=9.81,XL=(window.PW_EXPERT_LABEL||'OVERDRIVE'),TAU=2*Math.PI;
 const st={stn:'fly',mass:200,arm:0.040,I:0.050,hid:rnd(0.02,0.12,0.005),tgt:rnd(8,14,1),fly:null,m1:false,m1tries:0,m1star:false,m2:false,
  S:0,u:0,th:0,run:null,m3:false,m3star:false,auto:false,tr:{r:0.25,w:0,L:0},turn:false,ex:false,won:false,stars:0,ang:0,gyA:0};
 let m=null;
 const Iw=()=>m&&m.cur()===1?st.hid:st.I;
 const torque=()=>st.arm*st.mass/1000*g;
 m=missions(root,['TORQUE BUDGET','HIDDEN FLYWHEEL','GYRO BALANCE','TURNTABLE',XL+' · JUMP AND LAND'],(i,body)=>{mpanel(i,body)});
 const B=bench(root);
 const stb=seg(B.L,'STATION',[['fly','FLYWHEEL'],['gyro','GYRO'],['turn','TURNTABLE']],st.stn,v=>{st.stn=v;panes()});stb.set('fly');
 const sg=stage(B.L,560,440),ctx=sg.ctx;sg.cv.setAttribute('aria-label','Gyro and flywheel bench');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const pFly=el('div',{class:'ctl'}),pGyro=el('div',{class:'ctl'}),pTurn=el('div',{class:'ctl'});ctl.appendChild(pFly);ctl.appendChild(pGyro);ctl.appendChild(pTurn);
 const ms=L.fine(pFly,'HANGING MASS',50,500,10,st.mass,v=>v+' g',v=>{st.mass=v});const as=L.fine(pFly,'LEVER ARM',0.010,0.080,0.005,st.arm,v=>v.toFixed(3)+' m',v=>{st.arm=v});
 const rf=el('div',{class:'row'});pFly.appendChild(rf);btn(rf,'RELEASE','primary',()=>release());
 const rg=el('div',{class:'row'});pGyro.appendChild(rg);const crank=btn(rg,'CRANK (hold)','',()=>{});btn(rg,'START 10 s RUN','primary',()=>startRun());
 let cranking=false;crank.addEventListener('pointerdown',e=>{e.preventDefault();cranking=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>crank.addEventListener(ev,()=>{cranking=false}));
 const ts=L.fine(pGyro,'TILT HANDLE',-1,1,0.02,0,v=>(v>=0?'+':'')+v.toFixed(2),v=>{st.u=v});
 const rr=L.fine(pTurn,'SLIDING MASSES',0.10,0.25,0.005,0.25,v=>v.toFixed(3)+' m',v=>{slide(v)});const rt=el('div',{class:'row'});pTurn.appendChild(rt);btn(rt,'SPIN THE TURNTABLE','primary',()=>spinTT());
 const T=tele(B.R,[['a','READOUT A'],['b','READOUT B'],['c','READOUT C'],['d','READOUT D']]);
 const out=el('div',{class:'out'});B.R.appendChild(out);const logb=el('div',{class:'log'});B.R.appendChild(logb);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Same push, further out: more twist. That’s the lever, grown up.';root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 function panes(){pFly.style.display=st.stn==='fly'?'':'none';pGyro.style.display=st.stn==='gyro'?'':'none';pTurn.style.display=st.stn==='turn'?'':'none'}
 const Ttt=r=>0.010+2*0.5*r*r;
 function spinTT(){st.tr.r=0.25;rr.set(0.25);st.tr.L=Ttt(0.25)*3;st.tr.w=3;return st.tr.w}
 function slide(r){st.tr.r=r;if(st.tr.L>0){st.tr.w=st.tr.L/Ttt(r);if(r<=0.12&&!st.turn){st.turn=true;m.mark(3);V('Nobody pushed it faster. The masses moved in, and the spin sped up.');check()}}return {w:st.tr.w,L:st.tr.L}}
 function release(){if(st.fly&&st.fly.t<st.fly.dur)return null;const i=m.cur(),tt=i===1?4:6,tq=torque(),I=Iw(),w=tq/I*tt;st.fly={t:0,dur:tt,alpha:tq/I,w};
  const rec='τ '+fx(tq,4)+' N·m · t '+tt+' s · ω '+fx(w,2)+' rad/s';logb.innerHTML+='<div>'+(i===1?'hidden flywheel · ':'')+rec+'</div>';logb.scrollTop=1e5;
  if(i===0){st.m1tries++;const inB=st.mass<=300&&st.arm<=0.0605;const ok=inB&&near(w,st.tgt,.05);
   out.innerHTML=!inB?'<span class="bad">Over budget: mass ≤ 300 g and arm ≤ 0.060 m.</span>':'ω after 6 s: <b>'+fx(w,2)+' rad/s</b> (target '+st.tgt+') '+(ok?'<span class="ok">On target.</span>':'');
   if(ok&&!st.m1){st.m1=true;st.m1star=st.m1tries===1;m.mark(0);V('Push harder, or push further out. You picked well.');check()}}
  return {omega:+w.toFixed(3),tau:tq,t:tt}}
 function guessI(v,u){if(u!=='kg·m²'){V('Moment of inertia is in kg·m².');return {pass:false}}const ok=near(v,st.hid,.05);if(ok&&!st.m2){st.m2=true;m.mark(1);check()}
  V(ok?'Known twist, measured spin-up. The inertia is what’s left.':'I = τ·t ÷ ω. Torque from the hanging weight times the arm.');return {pass:ok}}
 const D=t=>0.6*Math.sin(0.7*t)+0.4*Math.sin(1.9*t+1);
 function startRun(){if(st.S<20){V('Spin the gyro up first. A still wheel is just a weight.');}st.run={t:0,ok:true,max:0};st.th=0;st.gyA=0;return true}
 function autopilot(on){st.auto=!!on;return st.auto}
 function spinGyro(v){st.S=Math.max(0,Math.min(120,v));return st.S}
 function tilt(a){ts.set(a);return st.u}
 sg.loop(dt=>{
  if(st.fly){st.fly.t=Math.min(st.fly.dur,st.fly.t+dt*2);st.ang+=st.fly.alpha*st.fly.t*dt*2}
  if(cranking)st.S=Math.min(120,st.S+45*dt);
  if(st.run){const r=st.run;r.t+=dt;if(st.auto){st.u=D(r.t);ts.set(Math.round(st.u*50)/50);st.u=D(r.t)}st.S=Math.max(0,st.S-1.5*dt);st.th+=8*(D(r.t)-st.u)/(1+st.S/20)*dt;r.max=Math.max(r.max,Math.abs(st.th));if(Math.abs(st.th)>3)r.ok=false;
   if(!r.ok||r.t>=10){const ok=r.ok&&r.t>=10;st.run=null;out.innerHTML=ok?'<span class="ok">Level for 10 s. Max tilt '+fx(r.max,1)+'°.</span>':'<span class="bad">Tilted past 3°. '+(st.S<30?'The gyro was too slow to help.':'Steer with the handle.')+'</span>';
    if(ok&&!st.m3){st.m3=true;st.m3star=st.S>=72;m.mark(2);V('Spin is stubborn. You used that.');check()}else if(!ok)V(st.S<30?'A slow gyro is just a wheel. Crank it up.':'Feel the drift, steer against it. The gyro buys you time.')}}
  else if(!cranking)st.S=Math.max(0,st.S-0.6*dt);
  st.gyA+=st.S*dt*0.3;draw();teleUpd()});
 function teleUpd(){if(st.stn==='fly'){const w=st.fly?st.fly.alpha*st.fly.t:0;T.set('a','TORQUE '+fx(torque(),4)+' N·m');T.set('b','ENCODER '+fx(w,2)+' rad/s',w?'cyan':'');T.set('c','TIME '+(st.fly?fx(st.fly.t,1):'0.0')+' s');T.set('d',m.cur()===1?'FLYWHEEL I = ?':'FLYWHEEL I = '+st.I+' kg·m²')}
  else if(st.stn==='gyro'){T.set('a','SPIN '+Math.round(st.S/1.2)+' %',st.S>=72?'ok':st.S>=30?'amber':'bad');T.set('b','TILT '+(st.th>=0?'+':'')+fx(st.th,1)+'°',Math.abs(st.th)<=3?'ok':'bad');T.set('c','RUN '+(st.run?fx(st.run.t,1):'—')+' s');T.set('d','HANDLE '+fx(st.u,2))}
  else{const Iv=Ttt(st.tr.r);T.set('a','r '+fx(st.tr.r,3)+' m');T.set('b','I '+fx(Iv,4)+' kg·m²');T.set('c','ω '+fx(st.tr.w,2)+' rad/s','cyan');T.set('d','L = Iω '+fx(st.tr.L,4),'ok')}}
 function draw(){bg(ctx,560,440);
  if(st.stn==='fly'){const cx0=220,cy0=190,R=120;ctx.strokeStyle=C.brass;ctx.lineWidth=10;ctx.beginPath();ctx.arc(cx0,cy0,R,0,TAU);ctx.stroke();ctx.lineWidth=1;
   for(let i=0;i<6;i++){const a=st.ang+i*TAU/6;ctx.strokeStyle=C.brassD;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx0,cy0);ctx.lineTo(cx0+Math.cos(a)*(R-6),cy0+Math.sin(a)*(R-6));ctx.stroke()}ctx.lineWidth=1;
   for(let i=0;i<48;i++){const a=st.ang+i*TAU/48;ctx.strokeStyle='rgba(255,230,170,.35)';ctx.beginPath();ctx.moveTo(cx0+Math.cos(a)*(R-14),cy0+Math.sin(a)*(R-14));ctx.lineTo(cx0+Math.cos(a)*(R-9),cy0+Math.sin(a)*(R-9));ctx.stroke()}
   const ar=st.arm*900;ctx.fillStyle=C.steelD;ctx.beginPath();ctx.arc(cx0,cy0,ar,0,TAU);ctx.fill();ctx.strokeStyle=C.steel;ctx.stroke();txt(ctx,'DRUM r = '+st.arm.toFixed(3)+' m',cx0,cy0+R+30,C.steel,'center');
   const dropY=cy0+(st.fly?Math.min(170,st.fly.alpha*st.fly.t*st.fly.t*0.5*st.arm*1400*0.4):0);ctx.strokeStyle=C.steel;ctx.beginPath();ctx.moveTo(cx0+ar,cy0);ctx.lineTo(cx0+ar,cy0+60+dropY*0.3);ctx.stroke();
   ctx.fillStyle=C.brass;ctx.fillRect(cx0+ar-14,cy0+60+dropY*0.3,28,18+st.mass/25);txt(ctx,st.mass+' g',cx0+ar+22,cy0+76+dropY*0.3,C.brass);
   txt(ctx,'ROTARY ENCODER',420,60,C.dim,'center','600 11px ui-monospace,Menlo,monospace');ctx.strokeStyle=C.line;ctx.strokeRect(360.5,70.5,120,44);txt(ctx,fx(st.fly?st.fly.alpha*st.fly.t:0,2),420,100,C.cyan,'center','700 20px ui-monospace,Menlo,monospace');txt(ctx,'rad/s',420,130,C.dim,'center')}
  else if(st.stn==='gyro'){const cx0=200,cy0=230,th=st.th*Math.PI/180*4;ctx.save();ctx.translate(cx0,cy0+90);ctx.rotate(th);ctx.fillStyle='#2b3140';ctx.fillRect(-150,-8,300,16);ctx.strokeStyle=C.steel;ctx.strokeRect(-150,-8,300,16);ctx.restore();
   txt(ctx,'PLATFORM TILT (×4 view)',cx0,cy0+140,C.dim,'center','600 11px ui-monospace,Menlo,monospace');
   ctx.strokeStyle=C.steelD;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx0,cy0,110,110,0,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(cx0,cy0,80,110,0,0,TAU);ctx.stroke();ctx.lineWidth=1;
   const pa=st.u*0.9+Math.sin(st.gyA*0.05)*0.05;ctx.save();ctx.translate(cx0,cy0);ctx.rotate(pa);ctx.strokeStyle=C.brass;ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(0,0,64,64*Math.abs(Math.cos(st.gyA*0.2))*0.25+4,0,0,TAU);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle=C.cyan;ctx.beginPath();ctx.moveTo(0,-100);ctx.lineTo(0,100);ctx.stroke();ctx.restore();ctx.lineWidth=1;
   txt(ctx,'SPIN AXIS (cyan) swings sideways when you push the tilt handle: precession',20,30,C.dim,'left','600 12px ui-monospace,Menlo,monospace');
   const bw=160;ctx.strokeStyle=C.line;ctx.strokeRect(370.5,80.5,bw,14);ctx.fillStyle=st.S>=72?C.ok:st.S>=30?C.amber:C.bad;ctx.fillRect(372,82,(bw-3)*st.S/120,11);txt(ctx,'GYRO SPIN',370,72,C.dim,'left','600 11px ui-monospace,Menlo,monospace')}
  else{const cx0=220,cy0=200,R=150;ctx.strokeStyle=C.steel;ctx.beginPath();ctx.arc(cx0,cy0,R,0,TAU);ctx.stroke();st.ang2=(st.ang2||0)+st.tr.w*0.016;
   ctx.strokeStyle=C.steelD;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx0-Math.cos(st.ang2)*R,cy0-Math.sin(st.ang2)*R);ctx.lineTo(cx0+Math.cos(st.ang2)*R,cy0+Math.sin(st.ang2)*R);ctx.stroke();ctx.lineWidth=1;
   [1,-1].forEach(s=>{const d=st.tr.r*560*s;ctx.fillStyle=C.brass;ctx.fillRect(cx0+Math.cos(st.ang2)*d-12,cy0+Math.sin(st.ang2)*d-12,24,24)});
   txt(ctx,'TURNTABLE · top view',20,30,C.dim,'left','600 12px ui-monospace,Menlo,monospace');txt(ctx,'ω '+fx(st.tr.w,2)+' rad/s',420,120,C.cyan,'center','700 18px ui-monospace,Menlo,monospace');txt(ctx,'L '+fx(st.tr.L,4),420,150,C.ok,'center','700 16px ui-monospace,Menlo,monospace')}}
 function chain(e,T2,th){const E=120*3.73*0.80,Tp=TAU*Math.sqrt(60/12000),b=Math.atan(36/(15*9.81))*180/Math.PI;const ok=near(e,E,.03)&&near(T2,Tp,.03)&&Math.abs(th-b)<=0.5;if(ok&&!st.ex){st.ex=true;L.ex(1)}
  V(ok?'Energy, bounce and bank in one run. That’s Chapter 3.5 in a jump.':'One of the three is off. Mars g is 3.73 m/s²; the period ignores g; the bank uses tan θ = v² ÷ (r·g).');return {pass:ok,ans:[E,Tp,b]}}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3&&st.turn))return;st.won=true;const s=1+(st.m1star?1:0)+(st.m3star?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>REACTION WHEEL Mk I ONLINE. GYROS &amp; SUSPENSION COMPLETE.</b> '+stars(s)+'</p>';vsay(b,'Spin is stubborn. Use that.');root.appendChild(b)}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);const go=s=>{stb.set(s);st.stn=s;panes()};
  if(i===0){go('fly');box.appendChild(el('p',{class:'lead'},'Spin the flywheel (I = 0.050 kg·m²) from rest to <b>'+st.tgt+' rad/s in 6 s</b>. Budget: hanging mass at most 300 g, lever arm at most 0.060 m. Choose, then RELEASE.'))}
  if(i===1){go('fly');box.appendChild(el('p',{class:'lead'},'A flywheel with a hidden moment of inertia. Apply a known torque, read ω after 4 s, and work out I.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'I',['kg·m²','kg','N·m','rad/s']);btn(r,'CHECK I','primary',()=>{const x=q.get();guessI(x.v,x.u)})}
  if(i===2){go('gyro');box.appendChild(el('p',{class:'lead'},'Keep the platform within ±3° for 10 s. Hold CRANK to spin the gyro up, START the run, and steer with the tilt handle. The faster the gyro, the slower the drift.'))}
  if(i===3){go('turn');box.appendChild(el('p',{class:'lead'},'SPIN THE TURNTABLE, then slide both masses inward to 0.12 m or less. Watch ω and L.'))}
  if(i===4){box.classList.add('ovd');box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> Jump and land on Mars: the 120 kg suit drops 0.80 m (0.38 g, 3.73 m/s²). (1) Landing energy? (2) The 60 kg leg rides a 12,000 N/m spring: bounce period? (3) A banked landing ramp, r = 15 m, taken at 6.0 m/s on Earth: bank angle with no friction?'));
   const r=el('div',{class:'row'});box.appendChild(r);const a=numUnit(r,'Energy',['J']),b=numUnit(r,'Period',['s']),c=numUnit(r,'Bank',['°']);btn(r,'CHECK ALL THREE','primary',()=>chain(a.get().v,b.get().v,c.get().v))}}
 panes();m.go(0);
 window.PW_GYRO={station:()=>st.stn,mission:()=>m.cur(),go:i=>m.go(i),setMass(gm){ms.set(gm);return st.mass},setArm(a){as.set(a);return st.arm},release,omega:()=>st.fly?st.fly.w:0,guessI,hidden:()=>st.hid,target:()=>st.tgt,
  spinGyro,tilt,startRun,autopilot,running:()=>!!st.run,spinTT,slide:r=>{rr.set(r);return slide(r)},chain,state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,turn:st.turn,won:st.won}),stars:()=>st.stars};
})();
