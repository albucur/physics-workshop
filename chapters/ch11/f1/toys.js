/* 5.5.1 toy "Jar Bank Bench" (script pack 1.2). Each jar C = 10 µF; one crank turn adds 10 µC to the bank. Parallel: C = k·10 µF; series: C = 10/k µF.
   V = Q/C, E = ½CV². Discharge through R = 100 kΩ: V = V0·(0.37 per RC); one jar RC = 1.0 s. Needle noise ±1%.
   M1 Target voltage (1 jar to 10 V ±0.3, then 3 jars in parallel to 10 V) · M2 Hidden jar (5–40 µF, C = Q/V, ±5%) · M3 Burst budget (energy ±5%, ≤4 jars, ≤20 V)
   OVERDRIVE Time constant (2 jars in parallel, unknown R from the 37% time). Win M1+M2+M3. Stars: 1 + (M1 without overshooting) + (M3 first try). Hook: window.PW_JARBANK. */
(function(){
 const L=CH11,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,dial,rnd}=L,root=document.getElementById('jarbank-root');if(!root)return;
 const CJ=10,DQ=10,XL=(window.PW_EXPERT_LABEL||'OVERDRIVE');
 const st={jars:1,link:'par',Q:0,hid:rnd(5,40,1),hidOn:false,R:100,trace:[],m1a:false,m1b:false,m1:false,over:false,m2:false,m3:false,m3tries:0,
  tgtE:[2.0,3.0,4.0,5.0][Math.floor(Math.random()*4)],ovR:rnd(50,200,10),ex:false,dis:null,won:false,stars:0};
 const Ceq=()=>{if(st.hidOn)return st.hid;return st.link==='par'?st.jars*CJ:CJ/st.jars};
 const Vt=()=>st.Q/Ceq();
 const Ev=()=>0.5*Ceq()*1e-6*Vt()*Vt()*1000; /* mJ */
 const noisy=v=>v*(1+(Math.random()*2-1)*0.01);
 let shown=0;
 const m=missions(root,['TARGET VOLTAGE','HIDDEN JAR','BURST BUDGET',XL+' · TIME CONSTANT'],(i,body)=>{mpanel(i,body);draw();scope()});
 const B=bench(root);
 const [cv,ctx]=L.canvas(B.L,560,380);cv.setAttribute('aria-label','Leyden jars, crank generator and spark gap');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const js=seg(ctl,'JARS',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],st.jars,v=>setJars(v));
 const lk=seg(ctl,'LINK',[['par','PARALLEL'],['ser','SERIES']],st.link,v=>setLink(v));
 const row=el('div',{class:'row'});ctl.appendChild(row);
 btn(row,'CRANK +1','primary',()=>crank(1));btn(row,'CRANK +10','',()=>crank(10));btn(row,'DISCHARGE','',()=>discharge());btn(row,'GROUND','',()=>ground());
 const T=tele(B.R,[['C','BANK C'],['Q','CHARGE'],['V','ELECTROMETER'],['E','STORED']]);
 const [sc2,sx]=L.canvas(B.R,480,330);sc2.setAttribute('aria-label','Electrometer dial and discharge strip chart');
 const say=el('div',{class:'vsay'});root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};V('Count your turns. Every turn is charge.');
 function jarX(i,n){const w=Math.min(90,320/n);return 210+i*(w+14)}
 function draw(){bg(ctx,560,380);const n=st.hidOn?1:st.jars;
  /* crank generator */ctx.strokeStyle=C.brass;ctx.lineWidth=2;ctx.beginPath();ctx.arc(90,170,48,0,7);ctx.stroke();ctx.fillStyle='rgba(190,220,255,.08)';ctx.fill();
  const a=st.Q/DQ*0.9;ctx.beginPath();ctx.moveTo(90,170);ctx.lineTo(90+Math.cos(a)*44,170+Math.sin(a)*44);ctx.stroke();ctx.fillStyle=C.brass;ctx.beginPath();ctx.arc(90+Math.cos(a)*44,170+Math.sin(a)*44,6,0,7);ctx.fill();
  ctx.fillStyle='#3a4560';ctx.fillRect(56,224,68,26);ctx.lineWidth=1;txt(ctx,'GENERATOR',90,270,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  /* bus wires */const top=110,bot=300;ctx.strokeStyle=C.steel;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(138,170);ctx.lineTo(180,170);ctx.lineTo(180,top-20);ctx.stroke();
  const w=Math.min(90,320/n);
  for(let i=0;i<n;i++){const x=jarX(i,n),y=top;ctx.strokeStyle='rgba(200,230,255,.75)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y+20);ctx.lineTo(x,y+150);ctx.quadraticCurveTo(x,y+160,x+10,y+160);ctx.lineTo(x+w-10,y+160);ctx.quadraticCurveTo(x+w,y+160,x+w,y+150);ctx.lineTo(x+w,y+20);ctx.stroke();
   /* foil hatching */ctx.save();ctx.beginPath();ctx.rect(x+3,y+80,w-6,77);ctx.clip();ctx.strokeStyle='rgba(174,185,201,.55)';ctx.lineWidth=1;for(let h=-80;h<w+80;h+=7){ctx.beginPath();ctx.moveTo(x+h,y+160);ctx.lineTo(x+h+60,y+80);ctx.stroke()}ctx.restore();
   const fill=Math.min(1,Vt()/40);ctx.fillStyle='rgba(59,227,255,'+(0.08+0.35*fill)+')';ctx.fillRect(x+4,y+82,w-8,74);
   ctx.strokeStyle=C.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+w/2,y+20);ctx.lineTo(x+w/2,y-8);ctx.stroke();ctx.fillStyle=C.brass;ctx.beginPath();ctx.arc(x+w/2,y-14,8,0,7);ctx.fill();ctx.lineWidth=1;
   if(st.hidOn)txt(ctx,'?',x+w/2,y+60,C.amber,'center','700 26px ui-monospace,Menlo,monospace')}
  /* links */ctx.strokeStyle=C.cyan;ctx.lineWidth=2;
  if(st.link==='par'||n===1||st.hidOn){ctx.beginPath();ctx.moveTo(180,top-20);ctx.lineTo(jarX(n-1,n)+w/2,top-20);for(let i=0;i<n;i++){ctx.moveTo(jarX(i,n)+w/2,top-20);ctx.lineTo(jarX(i,n)+w/2,top-22+8)}ctx.stroke();
   ctx.beginPath();ctx.moveTo(180,bot+10);ctx.lineTo(jarX(n-1,n)+w/2,bot+10);for(let i=0;i<n;i++){ctx.moveTo(jarX(i,n)+w/2,top+160);ctx.lineTo(jarX(i,n)+w/2,bot+10)}ctx.stroke()}
  else{ctx.beginPath();ctx.moveTo(180,top-20);ctx.lineTo(jarX(0,n)+w/2,top-20);ctx.lineTo(jarX(0,n)+w/2,top-6);for(let i=0;i<n-1;i++){ctx.moveTo(jarX(i,n)+w/2,top+160);ctx.lineTo(jarX(i,n)+w/2,bot);ctx.lineTo(jarX(i+1,n)+w/2-20,bot);ctx.lineTo(jarX(i+1,n)+w/2-20,top-30);ctx.lineTo(jarX(i+1,n)+w/2,top-30);ctx.lineTo(jarX(i+1,n)+w/2,top-6)}
   ctx.moveTo(jarX(n-1,n)+w/2,top+160);ctx.lineTo(jarX(n-1,n)+w/2,bot+10);ctx.lineTo(180,bot+10);ctx.stroke()}
  ctx.strokeStyle=C.steel;ctx.beginPath();ctx.moveTo(180,bot+10);ctx.lineTo(180,340);ctx.moveTo(168,340);ctx.lineTo(192,340);ctx.moveTo(173,346);ctx.lineTo(187,346);ctx.moveTo(178,352);ctx.lineTo(182,352);ctx.stroke();ctx.lineWidth=1;
  /* spark gap */if(st.dis&&st.dis.t<0.25){ctx.strokeStyle=C.cyan;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(500,60);ctx.lineTo(510,70);ctx.lineTo(502,76);ctx.lineTo(514,88);ctx.stroke();ctx.lineWidth=1}
  ctx.fillStyle=C.brass;ctx.beginPath();ctx.arc(500,52,6,0,7);ctx.arc(516,96,6,0,7);ctx.fill();txt(ctx,'SPARK GAP',508,124,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  /* lamp */const lit=st.dis?Math.max(0,Math.exp(-st.dis.t/st.dis.rc)):0;ctx.fillStyle='rgba(255,184,74,'+(0.15+0.8*lit*Math.min(1,st.dis?st.dis.V0/10:0))+')';ctx.beginPath();ctx.arc(508,300,16,0,7);ctx.fill();ctx.strokeStyle=C.steel;ctx.stroke();txt(ctx,'LAMP · '+(st.dis?st.dis.R:st.R)+' kΩ',508,336,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  txt(ctx,(st.hidOn?'JAR ?':st.jars+' JAR'+(st.jars>1?'S':'')+' · '+(st.link==='par'?'PARALLEL':'SERIES')),16,26,C.amber)}
 function scope(){bg(sx,480,330);dial(sx,120,120,92,shown,40,'ELECTROMETER',fx(shown,2)+' V',null);
  const x0=250,y0=30,w=210,h=180;sx.strokeStyle=C.line;sx.strokeRect(x0+.5,y0+.5,w,h);txt(sx,'V vs t',x0,y0-8,C.dim,'left','700 11px ui-monospace,Menlo,monospace');
  if(st.trace.length>1){const vmax=Math.max(...st.trace.map(p=>p[1]))||1,tmax=Math.max(...st.trace.map(p=>p[0]),0.5);
   for(let i=1;i<5;i++){const xx=x0+w*i/5;sx.strokeStyle='rgba(255,255,255,.08)';sx.beginPath();sx.moveTo(xx,y0);sx.lineTo(xx,y0+h);sx.stroke();txt(sx,fx(tmax*i/5,1),xx,y0+h+14,C.dim,'center','600 10px ui-monospace,Menlo,monospace')}
   const y37=y0+h-h*0.37;sx.strokeStyle=C.amber;sx.setLineDash([4,4]);sx.beginPath();sx.moveTo(x0,y37);sx.lineTo(x0+w,y37);sx.stroke();sx.setLineDash([]);txt(sx,'37%',x0+w-4,y37-4,C.amber,'right','600 10px ui-monospace,Menlo,monospace');
   sx.strokeStyle=C.cyan;sx.lineWidth=2;sx.beginPath();st.trace.forEach((p,i)=>{const xx=x0+w*p[0]/tmax,yy=y0+h-h*p[1]/vmax;i?sx.lineTo(xx,yy):sx.moveTo(xx,yy)});sx.stroke();sx.lineWidth=1;txt(sx,'time (s)',x0+w/2,y0+h+30,C.dim,'center','600 10px ui-monospace,Menlo,monospace')}
  else txt(sx,'DISCHARGE to record a trace',x0+w/2,y0+h/2,C.dim,'center','600 12px ui-monospace,Menlo,monospace');
  txt(sx,'C = '+fx(st.hidOn?NaN:Ceq(),2)+' µF',20,260,C.ink);txt(sx,'Q = '+st.Q+' µC  ·  '+Math.round(st.Q/DQ)+' turns',20,284,C.ink);txt(sx,'E = ½CV² = '+fx(Ev(),2)+' mJ',20,308,C.ink)}
 function readout(){shown=noisy(Vt());T.set('C',st.hidOn?'? µF':fx(Ceq(),2)+' µF');T.set('Q',st.Q+' µC');T.set('V',fx(shown,2)+' V','amber');T.set('E',fx(Ev(),2)+' mJ');draw();scope();
  if(m.cur()===0&&!st.m1){const tv=10;if(Vt()>tv+0.3)st.over=true;checkM1()}}
 function crank(n){n=n|0||1;if(st.dis)st.dis=null;st.Q+=n*DQ;readout();return Vt()}
 function setJars(k){st.jars=k;js.set(k);st.hidOn=false;readout();return Ceq()}
 function setLink(s){st.link=s;lk.set(s);st.hidOn=false;if(s==='ser'&&st.jars>1)V('End to end, less storage. The chain shares the voltage.');else if(s==='par'&&st.jars>1)V('Side by side: more storage. Each volt now holds more charge.');readout();return Ceq()}
 function ground(){st.Q=0;st.dis=null;readout()}
 function discharge(R){const r=R||st.R;const C0=Ceq(),V0=Vt();if(V0<=0){V('Nothing to discharge. Crank first.');return null}
  const rc=C0*1e-6*r*1e3;st.dis={t:0,rc,V0,R:r};st.trace=[[0,V0]];const t0=performance.now();
  (function f(){if(!st.dis)return;const t=(performance.now()-t0)/1000*Math.max(1,rc/1.2);st.dis.t=t;const v=V0*Math.exp(-t/rc);st.trace.push([t,v]);shown=v;T.set('V',fx(v,2)+' V','amber');draw();scope();if(t<rc*4)requestAnimationFrame(f);else{st.Q=0;st.dis=null;readout()}})();
  return {rc,V0}}
 function checkM1(){const v=Vt();if(!st.m1a&&st.jars===1&&!st.hidOn&&Math.abs(v-10)<=0.3){st.m1a=true;V('One jar, 10 V. Now three jars side by side, same 10 V. Count the turns.');ground();setJars(3);setLink('par');const p=root.querySelector('#jb-m1');if(p)p.innerHTML='Step 2: <b>three jars in parallel</b> to 10 V.';return}
  if(st.m1a&&!st.m1b&&st.jars===3&&st.link==='par'&&!st.hidOn&&Math.abs(v-10)<=0.3){st.m1b=true;st.m1=true;m.mark(0);V('Three times the jar, three times the turns, same voltage. Charge per volt: that’s capacitance.');check()}}
 function guessC(v,u){if(u!=='µF'){V('Capacitance in microfarads, please. µF.');return {pass:false}}const ok=near(v,st.hid,.05);if(ok&&!st.m2){st.m2=true;m.mark(1);check()}
  V(ok?'C = Q/V. Weighed with a needle.':'Charge you put in, divided by the volts you read. Count the turns: 10 µC each.');return {pass:ok}}
 function fire(){st.m3tries++;const C0=Ceq(),v=Vt(),E=Ev(),jars=st.jars;const ok=!st.hidOn&&jars<=4&&v<=20&&near(E,st.tgtE,.05);
  const o=root.querySelector('#jb-m3');if(o)o.innerHTML='Burst: <b>'+fx(E,2)+' mJ</b> at '+fx(v,1)+' V from '+fx(C0,2)+' µF. '+(ok?'<span class="ok">On budget.</span>':v>20?'<span class="bad">Over the 20 V limit.</span>':'<span class="bad">Target '+fx(st.tgtE,1)+' mJ ±5%.</span>');
  if(ok&&!st.m3){st.m3=true;m.mark(2);check()}V(ok?'Filled slowly, emptied at once. That’s a bucket.':'More jars in parallel store more at the same voltage. Energy is ½CV².');discharge();return {pass:ok,E}}
 function overdrive(Rk){const ok=near(Rk,st.ovR,.08);if(ok&&!st.ex){st.ex=true;L.ex(1)}V(ok?'Time constant read, resistor found. RC, no calculator required.':'Find the time to fall to 37%. That time is R × C, with C = 20 µF.');return {pass:ok}}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3))return;st.won=true;const s=1+(st.over?0:1)+(st.m3tries===1?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>PULSE BANK Mk I ONLINE. The radio bursts now come from a bucket.</b> '+stars(s)+'</p>';vsay(b,'Filled slowly, emptied at once. That’s a bucket.');root.appendChild(b)}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);st.R=100;
  if(i===0){box.appendChild(el('p',{class:'lead',id:'jb-m1'},'Step 1: charge <b>one jar</b> to <b>10 V</b> (±0.3 V) with the crank. Each turn adds 10 µC. Don’t overshoot if you can help it.'));setJars(1);setLink('par');ground()}
  if(i===1){box.appendChild(el('p',{class:'lead'},'A jar of unknown capacitance is on the bench. Put a counted charge on it (each turn 10 µC), read the electrometer, and work out C = Q/V.'));st.hidOn=true;ground();
   const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Hidden jar C',['µF','µC','V','mJ']);btn(r,'CHECK','primary',()=>{const x=q.get();guessC(x.v,x.u)})}
  if(i===2){st.hidOn=false;ground();box.appendChild(el('p',{class:'lead'},'Deliver a burst of <b>'+fx(st.tgtE,1)+' mJ</b> (±5%) using at most <b>4 jars</b> and no more than <b>20 V</b>. Pick the jars and the link, crank, then FIRE.'));
   const r=el('div',{class:'row'});box.appendChild(r);btn(r,'FIRE','primary',()=>fire());box.appendChild(el('div',{class:'out',id:'jb-m3'}))}
  if(i===3){box.classList.add('ovd');st.hidOn=false;ground();setJars(2);setLink('par');st.R=st.ovR;box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> Two jars in parallel (20 µF) now discharge through a lamp of <b>unknown</b> resistance. Charge, DISCHARGE, read the time to fall to 37% from the trace, and find R.'));
   const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Lamp R',['kΩ']);btn(r,'CHECK','primary',()=>overdrive(q.get().v))}}
 m.go(0);readout();
 window.PW_JARBANK={mission:()=>m.cur(),go:i=>m.go(i),crank,setJars,setLink,ground,V:()=>Vt(),C:()=>Ceq(),E:()=>Ev(),discharge,guessC,fire,overdrive,
  hidden:()=>st.hid,target:()=>st.tgtE,ovR:()=>st.ovR,state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,won:st.won}),stars:()=>st.stars};
})();
