/* 5.5.3 toy "Railway Flatcar Bench" (script pack 3.2). v = 343 m/s, horn f = 440 Hz. Source moving: f′ = f·v/(v ∓ v_s) (approaching −, receding +).
   Listener moving toward a still horn: f′ = f·(v + v_o)/v. At 20 m/s: 467.2 Hz approaching, 415.8 Hz receding. Speed from a pass: v_s = v(R − 1)/(R + 1), R = f_before/f_after.
   M1 Target pitch (approaching 460 Hz ±2 → 14.9 m/s) · M2 Hidden speed (8–30 m/s, ±5%) · M3 Coming or going, in noise (3 one-way runs, ±1 Hz noise, 4 runs allowed, direction + speed ±8%)
   OVERDRIVE Both moving (predict f′ = f(v + v_o)/(v − v_s) ±1%). Win M1+M2+M3. Stars: 1 + (M2 first try) + (M3 within 3 runs). Hook: window.PW_FLATCAR. */
(function(){
 const L=CH11,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,rnd}=L,root=document.getElementById('flatcar-root');if(!root)return;
 const VS=343,F0=440,XL=(window.PW_EXPERT_LABEL||'OVERDRIVE');
 const st={v:20,dir:'lr',mode:'src',run:null,fB:null,fA:null,hid:rnd(8,30,0.5),hidOn:false,m1:false,m2:false,m2tries:0,m3:false,m3runs:0,
  cases:[0,1,2].map(()=>({dir:Math.random()<.5?'toward':'away',v:rnd(10,30,1),runs:[]})),ov:{vs:rnd(10,25,1),vo:rnd(3,8,1)},ex:false,won:false,stars:0,trace:[]};
 var ready=false;
 const app=v=>F0*VS/(VS-v),rec=v=>F0*VS/(VS+v),lis=v=>F0*(VS+v)/VS;
 const m=missions(root,['TARGET PITCH','HIDDEN SPEED','COMING OR GOING',XL+' · BOTH MOVING'],(i,body)=>{mpanel(i,body);draw()});
 const B=bench(root);const [cv,ctx]=L.canvas(B.L,560,380);cv.setAttribute('aria-label','Model track with flatcar, brass horn, listener post and wavefronts');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const sp=L.fine(ctl,'SPEED',0,40,0.5,st.v,v=>fx(v,1)+' m/s',v=>{st.v=v;draw()});
 const ds=seg(ctl,'DIRECTION',[['lr','LEFT → RIGHT'],['rl','RIGHT → LEFT']],st.dir,v=>{st.dir=v;draw()});
 const md=seg(ctl,'WHO MOVES',[['src','FLATCAR (horn)'],['lis','LISTENER CART']],st.mode,v=>{st.mode=v;draw()});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'RUN','primary',()=>run());
 const T=tele(B.R,[['f0','HORN'],['fb','BEFORE PASS'],['fa','AFTER PASS'],['R','RATIO']]);
 const [sc,sx]=L.canvas(B.R,480,300);sc.setAttribute('aria-label','Oscilloscope: emitted and heard waveforms, pitch against time');
 const say=el('div',{class:'vsay'});root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};V('Listen before. Listen after. The jump is the speed.');
 let anim=0;
 function draw(){if(!ready)return;bg(ctx,560,380);const ty=250;
  ctx.strokeStyle=C.steelD;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(10,ty);ctx.lineTo(550,ty);ctx.moveTo(10,ty+10);ctx.lineTo(550,ty+10);ctx.stroke();ctx.lineWidth=1;for(let x=14;x<550;x+=18){ctx.strokeStyle='#4a3a2a';ctx.beginPath();ctx.moveTo(x,ty-3);ctx.lineTo(x,ty+13);ctx.stroke()}
  const u=st.run?st.run.u:0.5,sgn=st.dir==='lr'?1:-1,carX=st.mode==='src'?280+sgn*(u-0.5)*520:120,lisX=st.mode==='src'?280:120+(u)*300;
  /* wavefronts */if(st.mode==='src'){ctx.strokeStyle='rgba(59,227,255,.45)';const vv=st.run?st.run.v:st.v;for(let j=1;j<=9;j++){const age=j*0.09,px=carX-sgn*vv/VS*age*900*(st.run?1:0.6),r=age*900*0.55;ctx.beginPath();ctx.arc(px,ty-30,Math.max(2,r*0.4),0,7);ctx.stroke()}}
  else{ctx.strokeStyle='rgba(59,227,255,.45)';for(let j=1;j<=9;j++){ctx.beginPath();ctx.arc(carX,ty-30,j*22,0,7);ctx.stroke()}}
  /* flatcar + horn + duck */ctx.fillStyle='#3a4560';ctx.fillRect(carX-40,ty-22,80,14);ctx.fillStyle=C.steel;[carX-26,carX+26].forEach(x=>{ctx.beginPath();ctx.arc(x,ty-4,6,0,7);ctx.fill()});
  ctx.fillStyle=C.brass;ctx.beginPath();ctx.moveTo(carX-8,ty-30);ctx.lineTo(carX+sgn*22,ty-42);ctx.lineTo(carX+sgn*22,ty-22);ctx.closePath();ctx.fill();ctx.fillRect(carX-14,ty-34,10,10);
  ctx.fillStyle='#e8c547';ctx.beginPath();ctx.ellipse(carX-28,ty-28,7,5,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(carX-33,ty-35,3.5,0,7);ctx.fill();ctx.fillStyle='#d9822b';ctx.fillRect(carX-39,ty-36,3,2);
  /* listener post */ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(lisX,ty+70);ctx.lineTo(lisX,ty+40);ctx.stroke();ctx.beginPath();ctx.arc(lisX,ty+32,8,0,7);ctx.stroke();ctx.lineWidth=1;txt(ctx,'LISTENER',lisX,ty+92,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  txt(ctx,(st.hidOn?'HIDDEN RUN':st.mode==='src'?'FLATCAR '+fx(st.v,1)+' m/s':'LISTENER '+fx(st.v,1)+' m/s')+' · sound 343 m/s · horn 440 Hz',16,26,C.amber)}
 function scope(){bg(sx,480,300);txt(sx,'EMITTED 440 Hz',12,20,C.dim,'left','700 11px ui-monospace,Menlo,monospace');const wave=(y,f,col)=>{sx.strokeStyle=col;sx.lineWidth=2;sx.beginPath();for(let x=0;x<=220;x+=2){const yy=y+22*Math.sin(x/220*2*Math.PI*f/110);x?sx.lineTo(10+x,yy):sx.moveTo(10+x,yy)}sx.stroke();sx.lineWidth=1};
  wave(60,F0,C.steel);const fh=st.run?st.run.f:(st.fB||F0);txt(sx,'HEARD '+fx(fh,1)+' Hz',12,110,C.cyan,'left','700 11px ui-monospace,Menlo,monospace');wave(150,fh,C.cyan);
  const x0=250,y0=20,w=215,h=170;sx.strokeStyle=C.line;sx.strokeRect(x0+.5,y0+.5,w,h);txt(sx,'PITCH vs TIME',x0,y0+h+16,C.dim,'left','700 11px ui-monospace,Menlo,monospace');
  const fy=f=>y0+h/2-(f-F0)/60*h/2;sx.strokeStyle='rgba(255,255,255,.15)';sx.beginPath();sx.moveTo(x0,fy(F0));sx.lineTo(x0+w,fy(F0));sx.stroke();txt(sx,'440',x0+w-2,fy(F0)-3,C.dim,'right','600 10px ui-monospace,Menlo,monospace');
  if(st.trace.length>1){sx.strokeStyle=C.amber;sx.lineWidth=2;sx.beginPath();st.trace.forEach((p,i)=>{const xx=x0+p[0]*w,yy=fy(p[1]);i?sx.lineTo(xx,yy):sx.moveTo(xx,yy)});sx.stroke();sx.lineWidth=1}
  txt(sx,'before '+(st.fB?fx(st.fB,1):'—')+' Hz · after '+(st.fA?fx(st.fA,1):'—')+' Hz',12,230,C.ink);txt(sx,st.fB&&st.fA?'jump '+fx(st.fB-st.fA,1)+' Hz':'',12,256,C.amber)}
 function pitches(v,mode){return mode==='lis'?[lis(v),F0*(VS-v)/VS]:[app(v),rec(v)]}
 function run(opt){opt=opt||{};const v=opt.v!=null?opt.v:(st.hidOn?st.hid:st.v),mode=opt.mode||st.mode,noise=opt.noise||0,one=opt.one;let [fb,fa]=pitches(v,mode);
  if(one==='toward'){fa=fb}else if(one==='away'){fb=fa}
  const n=()=>(Math.random()*2-1)*noise;st.fB=fb+n();st.fA=fa+n();st.trace=[];for(let i=0;i<=60;i++){const u=i/60,f=(one?fb:(u<0.5?fb:fa)+(u>0.45&&u<0.55&&!one?0:0))+n();st.trace.push([u,f])}
  T.set('f0','440 Hz');T.set('fb',fx(st.fB,1)+' Hz','cyan');T.set('fa',fx(st.fA,1)+' Hz','cyan');T.set('R',fx(st.fB/st.fA,4));
  const t0=performance.now(),id=++anim;st.run={u:0,v,f:fb};(function f(){if(id!==anim)return;const u=Math.min(1,(performance.now()-t0)/1400);st.run.u=one==='away'?0.5+u*0.5:one==='toward'?u*0.5:u;st.run.f=u<0.5?st.fB:st.fA;draw();scope();if(u<1)requestAnimationFrame(f);else{st.run=null;draw();scope()}})();
  if(m.cur()===0&&!opt.one&&!st.hidOn&&mode==='src')checkM1();return {fBefore:st.fB,fAfter:st.fA}}
 function checkM1(){const ok=Math.abs(st.fB-460)<=2;const o=root.querySelector('#fc-m1');if(o)o.innerHTML='Approaching: <b>'+fx(st.fB,1)+' Hz</b> '+(ok?'<span class="ok">on the note.</span>':'<span class="bad">target 460 Hz ±2.</span>');
  if(ok&&!st.m1){st.m1=true;m.mark(0);V('460 on the nose. Faster train, bigger jump.');check()}return ok}
 function guessV(v,u){if(u!=='m/s'){V('A speed. Metres per second.');return {pass:false}}st.m2tries++;const ok=near(v,st.hid,.05);if(ok&&!st.m2){st.m2=true;st.m2first=st.m2tries===1;m.mark(1);check()}
  V(ok?'Read the jump, found the speed. Buys Ballot would hire you.':'Use the ratio of before to after: v_s = v(R − 1)/(R + 1).');return {pass:ok}}
 function runCase(i){st.m3runs++;const c=st.cases[i];const r=run({v:c.v,noise:1,one:c.dir});c.runs.push(c.dir==='toward'?r.fBefore:r.fAfter);const o=root.querySelector('#fc-runs');if(o)o.textContent='RUNS USED '+st.m3runs+' / 4';
  if(st.m3runs>4)V('Four runs was the budget. The log says you went over.');return {f:c.runs[c.runs.length-1]}}
 function judge(ans){const ok=ans.every((a,i)=>a&&a.dir===st.cases[i].dir&&near(a.v,st.cases[i].v,.08))&&st.m3runs<=4;const o=root.querySelector('#fc-m3');if(o)o.innerHTML=ok?'<span class="ok">All three called.</span>':'<span class="bad">Not all three. Above 440 means it was coming toward you.</span>';
  if(ok&&!st.m3){st.m3=true;m.mark(2);check()}V(ok?'The note doesn’t lie.':'Higher means coming toward you. Then the ratio to 440 gives the speed.');return {pass:ok}}
 function overdrive(f){const t=F0*(VS+st.ov.vo)/(VS-st.ov.vs),ok=near(f,t,.01);if(ok&&!st.ex){st.ex=true;L.ex(1)}V(ok?'Both moving, both counted. Top sign for the listener, bottom for the source.':'Listener toward the source goes on top; source toward the listener goes on the bottom.');return {pass:ok,f:t}}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3))return;st.won=true;const s=1+(st.m2first?1:0)+(st.m3runs<=3?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>MOTION LISTENER Mk I ONLINE. Coming or going, heard, not seen.</b> '+stars(s)+'</p>';vsay(b,'The note doesn’t lie.');root.appendChild(b)}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);st.hidOn=false;
  if(i===0){md.set('src');st.mode='src';box.appendChild(el('p',{class:'lead',id:'fc-m1'},'Set the flatcar speed so the listener hears <b>460 Hz</b> (±2 Hz) while it approaches. RUN to check.'))}
  if(i===1){st.hidOn=true;md.set('src');st.mode='src';box.appendChild(el('p',{class:'lead'},'A run at an <b>unknown</b> speed. RUN it, read the pitch before and after, and find the speed.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Flatcar speed',['m/s','Hz','m','s']);btn(r,'CHECK','primary',()=>{const x=q.get();guessV(x.v,x.u)})}
  if(i===2){box.appendChild(el('p',{class:'lead'},'Three logged runs with noisy readouts. Each run catches the horn going <b>one way only</b>: toward you or away. Use at most <b>4 runs</b> in total. For each, say which way and how fast.'));
   box.appendChild(el('div',{class:'readout',id:'fc-runs'},'RUNS USED 0 / 4'));const qs=[];
   st.cases.forEach((c,j)=>{const r=el('div',{class:'row'});box.appendChild(r);btn(r,'RUN '+(j+1),'',()=>runCase(j));const d=seg(r,'',[['toward','TOWARD'],['away','AWAY']],null,null);const q=numUnit(r,'speed',['m/s']);qs.push([d,q])});
   const r=el('div',{class:'row'});box.appendChild(r);btn(r,'FILE THE LOG','primary',()=>judge(qs.map(([d,q])=>({dir:d.get(),v:q.get().v}))));box.appendChild(el('div',{class:'out',id:'fc-m3'}))}
  if(i===3){box.classList.add('ovd');box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> The flatcar runs toward you at <b>'+st.ov.vs+' m/s</b> while your cart rolls toward it at <b>'+st.ov.vo+' m/s</b>. Predict the pitch you hear.'));
   const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Heard pitch',['Hz']);btn(r,'PREDICT','primary',()=>overdrive(q.get().v))}
  draw();scope()}
 ready=true;m.go(0);
 window.PW_FLATCAR={mission:()=>m.cur(),go:i=>m.go(i),setSpeed(v){sp.set(v);return st.v},setDir(d){ds.set(d);st.dir=d;return d},setMode(x){md.set(x);st.mode=x;return x},run:()=>run(),fBefore:()=>st.fB,fAfter:()=>st.fA,
  guessV,runCase,judge,overdrive,hidden:()=>st.hid,cases:()=>st.cases.map(c=>({dir:c.dir,v:c.v})),ov:()=>st.ov,state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,won:st.won}),stars:()=>st.stars};
})();
