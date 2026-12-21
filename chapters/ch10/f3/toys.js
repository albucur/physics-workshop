/* 3.5.3 toy "Spring Bench & Oscillator" (script pack 3.2). Hooke: F = k·x, default k = 25 N/m, elastic limit x = 0.30 m (F = 7.5 N); hanger 50 g + slotted masses.
   Past the limit the line bends (softer) and the spring keeps a permanent set until a NEW SPRING is fitted. Bounce: T = 2π√(m/k), amplitude does not change T (±0.005 s readout noise).
   M1 Find k (≥4 points, typed k ±5%, no point past the limit) · M2 Hidden mass (150–750 g, kept under the limit; m = k·T²/(4π²), ±5%) · M3 Tune to target (stiffness 10–80 N/m + mass, 3 springs, ±3%, stretch under the limit)
   Amplitude check (two releases ≥ 3 cm apart, equal periods) · OVERDRIVE Two springs (side by side 2k, end to end k/2). Win M1+M2+M3+amplitude.
   Stars: 1 + (M1 with no past-limit point) + (M3 on the first spring). Note: slotted masses go to 900 g (script: 700 g) so the elastic limit can actually be reached. Hook: window.PW_SPRING. */
(function(){
 const L=CH10,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,stage,rnd}=L,root=document.getElementById('spring-root');if(!root)return;
 const g=9.81,XL=(window.PW_EXPERT_LABEL||'OVERDRIVE'),LIM=0.30,HANG=50,TAU=2*Math.PI;
 const st={add:0,k:25,set:0,pts:[],past:false,m1:false,m1star:false,hid:rnd(150,750,10),m2:false,m3:false,m3star:false,springs:3,refilled:false,tgt:rnd(0.55,1.00,0.05),k3:30,m3m:250,
  amps:[],ampOk:false,osc:null,trace:[],amp:0.06,lastT:null,ex:false,won:false,stars:0,ov:{k:rnd(20,40,5),m:rnd(200,600,50),cfg:Math.random()<.5?'side':'end'}};
 let m=null;
 const kNow=()=>m&&m.cur()===2?st.k3:st.k;
 const massNow=()=>m&&m.cur()===1?st.hid:(m&&m.cur()===2?st.m3m:HANG+st.add);
 function raw(mg,k){const F=mg/1000*g,Fl=k*LIM;/* elastic limit: 0.30 m of stretch for every spring (7.5 N on the 25 N/m spring) */
  return F<=Fl?F/k:LIM+(F-Fl)/k*2.5}
 function stretch(mg,k){return raw(mg,k)+st.set}
 m=missions(root,['FIND k','HIDDEN MASS','TUNE TO TARGET','AMPLITUDE CHECK',XL+' · TWO SPRINGS'],(i,body)=>{st.osc=null;st.trace=[];mpanel(i,body)});
 const B=bench(root);const sg=stage(B.L,560,500),ctx=sg.ctx;sg.cv.setAttribute('aria-label','Spring on a brass stand with millimetre scale; drag the mass down to set the pull');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const r1=el('div',{class:'row'});ctl.appendChild(r1);btn(r1,'ADD 50 g','',()=>addMass(50));btn(r1,'REMOVE 50 g','',()=>addMass(-50));btn(r1,'LOG POINT','primary',()=>logPt());
 const am=L.fine(ctl,'PULL-DOWN',0.01,0.12,0.005,st.amp,v=>(v*100).toFixed(1)+' cm',v=>{st.amp=v});
 const r2=el('div',{class:'row'});ctl.appendChild(r2);btn(r2,'RELEASE','primary',()=>release());btn(r2,'NEW SPRING','',()=>{st.set=0;st.past=false;V('Fresh spring fitted. It remembers nothing.')});
 const T=tele(B.R,[['load','LOAD (HANGER + MASSES)'],['F','FORCE'],['x','STRETCH'],['T','PERIOD (TRACE)']]);
 const [gc,gx]=L.canvas(B.R,480,430);gc.setAttribute('aria-label','Force against stretch graph and oscilloscope trace');
 const logb=el('div',{class:'log'});B.R.appendChild(logb);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Hang, read, plot. The slope is the spring’s character.';root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 /* drag the mass down to set the pull-down */
 let drag=null;sg.cv.addEventListener('pointerdown',e=>{drag=sg.P(e).y;sg.cv.setPointerCapture(e.pointerId)});sg.cv.addEventListener('pointermove',e=>{if(drag==null)return;const y=sg.P(e).y;am.set(Math.max(0.01,Math.min(0.12,+((y-drag)/700+st.amp).toFixed(3))));drag=y});
 sg.cv.addEventListener('pointerup',()=>{drag=null});sg.cv.addEventListener('pointercancel',()=>{drag=null});
 function addMass(d){st.add=Math.max(0,Math.min(900,st.add+d));const x0=raw(HANG+st.add,st.k);if(x0>LIM+1e-9){st.set=Math.max(st.set,(x0-LIM)*0.6);V('That point is past the elastic limit. The spring won’t forget.')}return {x:x0+st.set,F:(HANG+st.add)/1000*g}}
 function logPt(){const mg=HANG+st.add,F=mg/1000*g,x=stretch(mg,st.k)+(Math.random()*2-1)*0.0005,past=F>7.5+1e-9;st.pts.push({F,x,past});if(past)st.past=true;
  logb.innerHTML=st.pts.map((p,j)=>'<div>#'+(j+1)+' · F '+fx(p.F,2)+' N · x '+fx(p.x*100,1)+' cm'+(p.past?' · PAST LIMIT':'')+'</div>').join('');logb.scrollTop=1e5;return st.pts.slice()}
 function checkK(v,u){if(u!=='N/m'){V('Stiffness is newtons per metre.');return {pass:false}}if(st.pts.length<4){V('Log at least four points first.');return {pass:false}}
  if(st.pts.some(p=>p.past)){V('One of your points is past the elastic limit, and it bends the line. Fit a NEW SPRING and log again without overloading it.');return {pass:false}}
  const ok=near(v,25,.05);if(ok&&!st.m1){st.m1=true;st.m1star=!st.past;m.mark(0);V('k = 25 N/m. Hooke would have written it as an anagram.');check()}else if(!ok)V('Pick two points far apart: force difference ÷ stretch difference.');return {pass:ok}}
 function release(){const mm=massNow(),k=kNow(),x=stretch(mm,k);if(m.cur()===2){if(st.springs<=0){V('Three springs used. Ask for NEW SPRINGS.');return null}st.springs--;upd3()}
  const Tp=TAU*Math.sqrt(mm/1000/k);st.osc={t:0,A:st.amp,T:Tp,x0:x};st.trace=[];const meas=Tp+(Math.random()*2-1)*0.005;st.lastT=meas;
  if(m.cur()===3){st.amps.push({A:st.amp,T:meas});const a=st.amps;if(a.length>=2){const p=a[a.length-1],q=a.find(z=>Math.abs(z.A-p.A)>=0.03);if(q&&!st.ampOk&&Math.abs(q.T-p.T)<0.02){st.ampOk=true;m.mark(3);V('Pulled further, moved faster, same time. Suspicious, but true.');check()}}}
  if(m.cur()===2){const under=raw(mm,k)<=LIM+1e-9;const ok=under&&near(Tp,st.tgt,.03);const out=root.querySelector('#spr-m3out');
   if(out)out.innerHTML='Spring '+k+' N/m, mass '+mm+' g: T = '+fx(meas,3)+' s, stretch '+fx(x*100,1)+' cm '+(under?'':'<span class="bad">(past the limit)</span>')+(ok?' <span class="ok">On target.</span>':'');
   if(ok&&!st.m3){st.m3=true;st.m3star=st.springs===2&&!st.refilled;m.mark(2);check()}}
  return {T:+meas.toFixed(4),x}}
 function guessMass(v,u){if(u!=='g'&&u!=='kg'){V('A mass needs a mass unit.');return {pass:false}}const x=u==='kg'?v*1000:v,ok=near(x,st.hid,.05);if(ok&&!st.m2){st.m2=true;m.mark(1);check()}
  V(ok?'Weighed by its bounce. No scale needed.':'m = k·T² ÷ (4π²). Use k = 25 N/m and the period from the trace.');return {pass:ok}}
 function two(v,u){const kk=st.ov.cfg==='side'?st.ov.k*2:st.ov.k/2,Tp=TAU*Math.sqrt(st.ov.m/1000/kk),ok=u==='s'&&near(v,Tp,.03);if(ok&&!st.ex){st.ex=true;L.ex(1)}V(ok?'Side by side: stiffer, faster. End to end: softer, slower.':'Two springs side by side share the load (twice as stiff). End to end, each stretches the full amount (half as stiff).');return {pass:ok,T:Tp}}
 function refill(){st.springs=3;st.refilled=true;st.tgt=rnd(0.55,1.00,0.05);m.go(2)}
 function upd3(){const c=root.querySelector('#spr-left');if(c)c.textContent='TARGET '+st.tgt.toFixed(2)+' s · SPRINGS LEFT '+st.springs}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3&&st.ampOk))return;st.won=true;const s=1+(st.m1star?1:0)+(st.m3star?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>SPRING TUNER Mk I ONLINE.</b> '+stars(s)+'</p>';vsay(b,'A spring is a clock that cares how heavy you are.');root.appendChild(b)}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);
  if(i===0){box.appendChild(el('p',{class:'lead'},'Add masses (the hanger is 50 g), LOG at least four points, then read the slope of force against stretch.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'k',['N/m','N','m','kg']);btn(r,'CHECK k','primary',()=>{const x=q.get();checkK(x.v,x.u)})}
  if(i===1){box.appendChild(el('p',{class:'lead'},'A mass with a hidden value bounces on the 25 N/m spring. RELEASE it, read the period from the trace, and work out the mass.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Mass',['g','kg','N','s']);btn(r,'WEIGH IT','primary',()=>{const x=q.get();guessMass(x.v,x.u)})}
  if(i===2){box.appendChild(el('p',{class:'lead'},'Pick a spring and a mass that bounce at the target period, with the stretch under the elastic limit. Each RELEASE uses a spring.'));box.appendChild(el('div',{class:'readout',id:'spr-left'},''));upd3();
   L.fine(box,'STIFFNESS',10,80,1,st.k3,v=>v+' N/m',v=>{st.k3=v});L.fine(box,'MASS',50,1000,10,st.m3m,v=>v+' g',v=>{st.m3m=v});const r=el('div',{class:'row'});box.appendChild(r);btn(r,'NEW SPRINGS (new target)','',refill);box.appendChild(el('div',{class:'out',id:'spr-m3out'}))}
  if(i===3){box.appendChild(el('p',{class:'lead'},'Release at one pull-down, then at a pull-down at least 3 cm different. Compare the periods.'))}
  if(i===4){box.classList.add('ovd');box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> Two identical '+st.ov.k+' N/m springs, '+(st.ov.cfg==='side'?'<b>side by side</b>':'<b>end to end</b>')+', carry '+st.ov.m+' g. Predict the period.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'T',['s','Hz','m']);btn(r,'CHECK','primary',()=>{const x=q.get();two(x.v,x.u)})}}
 sg.loop(dt=>{const mm=massNow(),k=kNow(),x0=stretch(mm,k);let y=0;if(st.osc){const o=st.osc;o.t+=dt;y=o.A*Math.cos(TAU*o.t/o.T)*Math.exp(-o.t*0.05);st.trace.push(y);if(st.trace.length>400)st.trace.shift()}
  bg(ctx,560,500);const ax=230,top=50,ppm=900;/* px per metre for stretch display */
  ctx.strokeStyle=C.brass;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(ax-90,top);ctx.lineTo(ax+60,top);ctx.moveTo(ax+60,top);ctx.lineTo(ax+60,470);ctx.moveTo(ax+20,470);ctx.lineTo(ax+100,470);ctx.stroke();ctx.lineWidth=1;
  /* mm scale */for(let c=0;c<=40;c++){const yy=top+60+c*0.01*ppm;if(yy>465)break;ctx.strokeStyle=c%5?C.brassD:C.brass;ctx.beginPath();ctx.moveTo(ax+60,yy+.5);ctx.lineTo(ax+60+(c%5?6:12),yy+.5);ctx.stroke();if(c%10===0)txt(ctx,c+' cm',ax+76,yy+4,C.brass,'left','600 12px ui-monospace,Menlo,monospace')}
  const end=top+60+(x0+y)*ppm;const lenTop=top;ctx.strokeStyle=C.steel;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,lenTop);ctx.lineTo(ax,lenTop+10);const n=16;for(let i=0;i<=n;i++){ctx.lineTo(ax+(i%2?14:-14),lenTop+10+(end-lenTop-20)*i/n)}ctx.lineTo(ax,end);ctx.stroke();ctx.lineWidth=1;
  ctx.strokeStyle=C.amber;ctx.beginPath();ctx.moveTo(ax+8,end+.5);ctx.lineTo(ax+60,end+.5);ctx.stroke();
  const nm=Math.max(1,Math.round(mm/100));ctx.fillStyle=C.steelD;ctx.fillRect(ax-3,end,6,10);for(let i=0;i<Math.min(nm,10);i++){ctx.fillStyle=i%2?C.brass:C.brassD;ctx.fillRect(ax-24,end+10+i*7,48,7)}
  txt(ctx,(m.cur()===1?'? g':mm+' g'),ax-34,end+26,C.brass,'right');txt(ctx,'k = '+(m.cur()===2?st.k3:st.k)+' N/m',20,30,C.cyan);if(st.set>0)txt(ctx,'PERMANENT SET '+fx(st.set*100,1)+' cm',20,490,C.bad);
  graph();const F=mm/1000*g;T.set('load',m.cur()===1?'hidden':mm+' g');T.set('F',fx(F,2)+' N');T.set('x',fx(x0*100,1)+' cm',F>k*LIM+1e-9?'bad':'');T.set('T',st.lastT?fx(st.lastT,3)+' s':'—')});
 function graph(){bg(gx,480,430);/* F–x plot top */const X=x=>50+x*1000*0.7,Y=F=>190-F*18;gx.strokeStyle=C.line;gx.beginPath();gx.moveTo(50,20);gx.lineTo(50,190.5);gx.lineTo(460,190.5);gx.stroke();
  txt(gx,'F (N)',54,26,C.dim,'left','700 11px ui-monospace,Menlo,monospace');txt(gx,'x (cm)',458,182,C.dim,'right','700 11px ui-monospace,Menlo,monospace');for(let c=0;c<=50;c+=10)txt(gx,String(c),X(c/100),206,C.dim,'center','600 11px ui-monospace,Menlo,monospace');for(let f=0;f<=8;f+=2)txt(gx,String(f),44,Y(f)+4,C.dim,'right','600 11px ui-monospace,Menlo,monospace');
  gx.strokeStyle='rgba(255,107,122,.5)';gx.setLineDash([3,4]);gx.beginPath();gx.moveTo(X(LIM),20);gx.lineTo(X(LIM),190);gx.stroke();gx.setLineDash([]);txt(gx,'elastic limit',X(LIM)+4,34,C.bad,'left','600 11px ui-monospace,Menlo,monospace');
  st.pts.forEach(p=>{gx.fillStyle=p.past?C.bad:C.amber;gx.beginPath();gx.arc(X(p.x),Y(p.F),4.5,0,7);gx.fill()});
  /* oscilloscope trace bottom */gx.strokeStyle=C.line;gx.strokeRect(50.5,240.5,410,170);gx.strokeStyle='rgba(120,160,230,.18)';gx.beginPath();gx.moveTo(50,325.5);gx.lineTo(460,325.5);gx.stroke();
  txt(gx,'POSITION vs TIME',54,234,C.dim,'left','700 11px ui-monospace,Menlo,monospace');gx.strokeStyle=C.cyan;gx.lineWidth=2;gx.beginPath();st.trace.forEach((y,i)=>{const xx=50+i*410/400,yy=325-y*650;i?gx.lineTo(xx,yy):gx.moveTo(xx,yy)});gx.stroke();gx.lineWidth=1;
  if(st.lastT)txt(gx,'T = '+fx(st.lastT,3)+' s (averaged over the counted swings)',54,428,C.ink,'left','600 12px ui-monospace,Menlo,monospace')}
 m.go(0);
 window.PW_SPRING={mission:()=>m.cur(),go:i=>m.go(i),addMass:gm=>addMass(gm),logPt,checkK,x:()=>stretch(massNow(),kNow()),k:()=>kNow(),release:a=>{if(a!=null)am.set(a);return release()},period:()=>st.lastT,guessMass,two,
  setK3:k=>{st.k3=k;return k},setM3:gm=>{st.m3m=gm;return gm},target:()=>st.tgt,hidden:()=>st.hid,ov:()=>st.ov,newSpring:()=>{st.set=0;st.past=false},springs:()=>st.springs,refill,state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,amp:st.ampOk,won:st.won}),stars:()=>st.stars};
})();
