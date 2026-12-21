/* 3.5.2 toy "Whirling-Bung Bench" (script pack 2.2). Balanced when the cord tension equals the hanging weight: M·g = m·ω²·r, so the lap time
   τ = 2π√(m·r/(M·g)), g = 9.81. Example: m 100 g, r 0.40 m, M 200 g → τ 0.897 s, v 2.80 m/s, F 1.96 N. Timing noise ±0.01 s. LEVEL lamp within ±2% of balance.
   M1 Balance the weight (M 200 g then 400 g at r 0.40 m, both logged level, ±0.03 s) · M2 Hidden bung (60–180 g, m = M·g·τ²/(4π²r), ±5%)
   M3 Target lap (r ≤ 0.50 m, 3 cords, ±0.03 s) · CUT CORD once (tangent release) · OVERDRIVE Moon check (4π²r/T², about 0.27 cm/s²).
   Win M1+M2+M3+cut. Stars: 1 + (M1 level on the first log of each load) + (M3 inside the first 3 cords). Hook: window.PW_BUNG. */
(function(){
 const L=CH10,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,stage,rnd}=L,root=document.getElementById('bung-root');if(!root)return;
 const g=9.81,XL=(window.PW_EXPERT_LABEL||'OVERDRIVE'),TAU=2*Math.PI;
 const st={M:200,r:0.40,f:0.8,hid:rnd(60,180,10),phi:0,cut:null,cutOnce:false,pred:null,logs:[],m1:{a:false,b:false,tries:{200:0,400:0}},m1ok:false,m1star:true,m2:false,
  m3:false,m3star:false,cords:3,refilled:false,tgt:rnd(0.60,0.80,0.05),ex:false,won:false,stars:0,lastLap:null,lapT:0,drift:0};
 const bungM=()=>m&&m.cur()===1?st.hid:100;
 const fBal=(M,r,mb)=>Math.sqrt(M/1000*g/(mb/1000*r))/TAU;
 const ratio=()=>{const mb=bungM()/1000,w=TAU*st.f;return mb*w*w*st.r/(st.M/1000*g)};
 const level=()=>Math.abs(ratio()-1)<=0.02&&!st.cut;
 const lap=()=>st.f>0?1/st.f:Infinity;
 let m=null;
 m=missions(root,['BALANCE THE WEIGHT','HIDDEN BUNG','TARGET LAP','CUT CORD',XL+' · MOON CHECK'],(i,body)=>{mpanel(i,body)});
 const B=bench(root);
 const sg=stage(B.L,560,440),ctx=sg.ctx;sg.cv.setAttribute('aria-label','Side view: glass tube, cord, whirling bung and hanging masses');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const sp=L.fine(ctl,'SPIN',0.20,3.00,0.002,st.f,v=>v.toFixed(3)+' rev/s',v=>{st.f=v});
 const hm=L.fine(ctl,'HANGING MASS',50,500,50,st.M,v=>v+' g',v=>{st.M=v});
 const rs=L.fine(ctl,'RADIUS',0.20,0.80,0.01,st.r,v=>v.toFixed(2)+' m',v=>{st.r=v});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'TIME A LAP · LOG','primary',()=>log());btn(row,'CUT CORD','',()=>cut());btn(row,'NEW CORD','',()=>{st.cut=null});
 const T=tele(B.R,[['lap','LAP (PHOTOGATE)'],['lvl','LEVEL'],['v','SPEED'],['F','PULL (M·g)']]);
 const sg2=stage(B.R,480,380),tx=sg2.ctx;sg2.cv.setAttribute('aria-label','Top view: drag in a circle to whirl the bung');
 const logb=el('div',{class:'log'});B.R.appendChild(logb);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>The hanging weights are the pull. Read them, don’t guess them.';root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 /* drag-to-whirl on the top view */
 let dragA=null,dragT=0,wEst=0;
 sg2.cv.addEventListener('pointerdown',e=>{const p=sg2.P(e);dragA=Math.atan2(p.y-190,p.x-240);dragT=performance.now();sg2.cv.setPointerCapture(e.pointerId)});
 sg2.cv.addEventListener('pointermove',e=>{if(dragA==null)return;const p=sg2.P(e),a=Math.atan2(p.y-190,p.x-240),t=performance.now();let da=a-dragA;if(da>Math.PI)da-=TAU;if(da<-Math.PI)da+=TAU;const dt=Math.max(1,t-dragT)/1000;
  wEst=wEst*0.8+0.2*Math.abs(da)/dt;dragA=a;dragT=t;const f=Math.max(0.2,Math.min(3,wEst/TAU));sp.set(+f.toFixed(3))});
 const endDrag=()=>{dragA=null};sg2.cv.addEventListener('pointerup',endDrag);sg2.cv.addEventListener('pointercancel',endDrag);
 /* animation: real-time whirl, drift of the hanging masses, cut-cord trail */
 sg.loop((dt)=>{const q=ratio();st.drift+=((Math.max(-1,Math.min(1,(q-1)*6)))*40-st.drift)*Math.min(1,dt*3);
  if(!st.cut){st.phi+=TAU*st.f*dt;st.lapT+=dt;if(st.lapT>=lap()){st.lapT=0;st.lastLap=lap()+(Math.random()*2-1)*0.01}}else{st.cut.t+=dt}
  drawSide();drawTop();tele1()});
 function tele1(){T.set('lap',st.lastLap?fx(st.lastLap,3)+' s':'—');const lv=level();T.set('lvl',st.cut?'CORD CUT':lv?'LEVEL':ratio()<1?'SINKING':'CLIMBING',st.cut?'bad':lv?'ok':'amber');
  T.set('v',fx(TAU*st.r*st.f,2)+' m/s');T.set('F',fx(st.M/1000*g,2)+' N')}
 function drawSide(){bg(ctx,560,440);const cx0=280,ty=200,R=st.r*290;
  /* tube */ctx.strokeStyle='rgba(190,230,255,.75)';ctx.lineWidth=2;ctx.strokeRect(cx0-7,ty,14,130);ctx.lineWidth=1;txt(ctx,'GLASS TUBE',cx0+16,ty+70,C.dim,'left','600 11px ui-monospace,Menlo,monospace');
  /* bung orbit (projected) */ctx.strokeStyle='rgba(59,227,255,.25)';ctx.setLineDash([3,5]);ctx.beginPath();ctx.ellipse(cx0,ty-8,R,R*0.22,0,0,TAU);ctx.stroke();ctx.setLineDash([]);
  let bx,by;if(!st.cut){bx=cx0+R*Math.cos(st.phi);by=ty-8+R*0.22*Math.sin(st.phi)}else{const c=st.cut;bx=cx0+R*Math.cos(c.phi)-Math.sin(c.phi)*c.v*c.t*290*0.6;by=ty-8+R*0.22*Math.sin(c.phi)+Math.cos(c.phi)*c.v*c.t*290*0.13+c.t*c.t*120}
  if(!st.cut){ctx.strokeStyle=C.steel;ctx.beginPath();ctx.moveTo(cx0,ty);ctx.lineTo(bx,by);ctx.stroke()}
  ctx.fillStyle='#7d838f';ctx.beginPath();ctx.ellipse(bx,by,13,9,0,0,TAU);ctx.fill();
  /* photogate ring */ctx.strokeStyle=C.amber;ctx.beginPath();ctx.ellipse(cx0+R,ty-8,10,18,0,0,TAU);ctx.stroke();txt(ctx,'PHOTOGATE',cx0+R+14,ty-30,C.amber,'left','600 11px ui-monospace,Menlo,monospace');
  /* cord below, marker clip, hanging masses */const my=ty+150+(st.cut?Math.min(200,st.cut.t*st.cut.t*300):st.drift);ctx.strokeStyle=C.steel;ctx.beginPath();ctx.moveTo(cx0,ty+130);ctx.lineTo(cx0,my);ctx.stroke();
  ctx.fillStyle=C.amber;ctx.fillRect(cx0-8,ty+142+(st.cut?0:st.drift*0.2),16,5);const n=Math.round(st.M/50);for(let i=0;i<Math.min(n,10);i++){ctx.fillStyle=i%2?C.brass:C.brassD;ctx.fillRect(cx0-22,my+i*6,44,6)}
  if(n>10)txt(ctx,'×'+n,cx0+30,my+30,C.brass);txt(ctx,st.M+' g',cx0-30,my+20,C.brass,'right');
  /* level lamp */const lv=level();ctx.fillStyle=lv?C.ok:'#33405c';ctx.beginPath();ctx.arc(60,60,14,0,TAU);ctx.fill();txt(ctx,'LEVEL',82,66,lv?C.ok:C.dim);
  txt(ctx,'r = '+st.r.toFixed(2)+' m',20,420,C.cyan)}
 function drawTop(){bg(tx,480,380);const cx0=240,cy0=190,R=st.r*215;tx.strokeStyle='rgba(59,227,255,.35)';tx.beginPath();tx.arc(cx0,cy0,R,0,TAU);tx.stroke();
  tx.strokeStyle=C.dim;tx.setLineDash([2,4]);tx.beginPath();tx.moveTo(cx0,cy0);tx.lineTo(cx0+R,cy0);tx.stroke();tx.setLineDash([]);txt(tx,'r',cx0+R/2,cy0-6,C.dim,'center');
  tx.fillStyle=C.steel;tx.beginPath();tx.arc(cx0,cy0,5,0,TAU);tx.fill();
  if(!st.cut){const bx=cx0+R*Math.cos(st.phi),by=cy0+R*Math.sin(st.phi);tx.strokeStyle=C.steel;tx.beginPath();tx.moveTo(cx0,cy0);tx.lineTo(bx,by);tx.stroke();tx.fillStyle='#7d838f';tx.beginPath();tx.arc(bx,by,9,0,TAU);tx.fill();
   /* inward pull arrow */const ux=(cx0-bx)/R,uy=(cy0-by)/R;tx.strokeStyle=C.amber;tx.lineWidth=2;tx.beginPath();tx.moveTo(bx,by);tx.lineTo(bx+ux*40,by+uy*40);tx.stroke();tx.lineWidth=1}
  else{const c=st.cut,x0=cx0+R*Math.cos(c.phi),y0=cy0+R*Math.sin(c.phi),tx0=-Math.sin(c.phi),ty0=Math.cos(c.phi),d=Math.min(600,c.v*c.t*215);
   tx.strokeStyle=C.cyan;tx.setLineDash([5,5]);tx.beginPath();tx.moveTo(x0,y0);tx.lineTo(x0+tx0*d,y0+ty0*d);tx.stroke();tx.setLineDash([]);tx.fillStyle='#7d838f';tx.beginPath();tx.arc(x0+tx0*d,y0+ty0*d,9,0,TAU);tx.fill();
   txt(tx,'ALONG THE TANGENT',20,360,C.cyan)}
  txt(tx,'TOP VIEW · drag in a circle to whirl',20,24,C.dim,'left','600 12px ui-monospace,Menlo,monospace')}
 /* actions */
 function log(){if(st.cut){V('The cord is cut. Fit a NEW CORD first.');return null}const lv=level(),tau=lap()+(Math.random()*2-1)*0.01,i=m.cur(),mb=bungM(),tt=TAU*Math.sqrt(mb/1000*st.r/(st.M/1000*g));
  const rec={M:st.M,r:st.r,tau:+tau.toFixed(3),level:lv,bung:i===1?'?':100};st.logs.push(rec);st.lastLap=tau;
  logb.innerHTML=st.logs.map((p,j)=>'<div>#'+(j+1)+' · M '+p.M+' g · r '+p.r.toFixed(2)+' m · lap '+p.tau.toFixed(3)+' s · '+(p.level?'LEVEL':'not level')+(p.bung==='?'?' · hidden bung':'')+'</div>').join('');logb.scrollTop=1e5;
  if(!lv)V(ratio()<1?'Weights sliding down: not enough spin.':'Climbing: too much spin.');
  if(i===0){const key=st.M===200&&Math.abs(st.r-0.40)<0.005?200:st.M===400&&Math.abs(st.r-0.40)<0.005?400:0;
   if(key){st.m1.tries[key]++;const ok=lv&&Math.abs(tau-tt)<=0.03;if(ok){if(key===200)st.m1.a=true;else st.m1.b=true}else st.m1star=false}
   if(st.m1.a&&st.m1.b&&!st.m1ok){st.m1ok=true;m.mark(0);V('Double the pull, and the lap shortens by √2. Not by half. The weights don’t lie.');check()}}
  if(i===2){if(st.cords<=0){V('Three cords used. Ask for NEW CORDS.');st.logs.pop();return rec}st.cords--;upd3();
   const ok=lv&&st.r<=0.505&&Math.abs(tau-st.tgt)<=0.03;if(st.r>0.505)V('Radius is capped at 0.50 m for this run.');
   if(ok&&!st.m3){st.m3=true;st.m3star=!st.refilled;m.mark(2);V('On the target lap. Pull, radius and spin, balanced on purpose.');check()}else if(!ok&&lv&&st.r<=0.505)V('Level, but not the target lap. Change the pull or the radius, then balance again.')}
  return rec}
 function cut(pred){if(st.cut)return {tangent:true};if(pred)st.pred=pred;st.cut={phi:st.phi,v:TAU*st.r*st.f,t:0};
  if(!st.cutOnce){st.cutOnce=true;m.mark(3)}V(st.pred==='out'?'Straight. Along the tangent. The ‘outward force’ was the cord pulling in.':'It goes straight, along the tangent. Nothing pulls it in any more.');check();return {tangent:true}}
 function guessMass(v,u){if(u!=='g'&&u!=='kg'){V('A mass needs a mass unit.');return {pass:false}}const x=u==='kg'?v*1000:v,ok=near(x,st.hid,.05);if(ok&&!st.m2){st.m2=true;m.mark(1);check()}
  V(ok?'Weighed it by spinning it. Huygens would approve.':'From a level log: m = M·g·τ² ÷ (4π²·r). Use the lap you timed while LEVEL.');return {pass:ok}}
 function moon(v){const a=4*Math.PI*Math.PI*3.84e8/Math.pow(27.3*86400,2)*100,ok=near(v,a,.05);if(ok&&!st.ex){st.ex=true;L.ex(1)}V(ok?'0.27 cm/s². The Moon is a whirling stone, and gravity is the cord.':'Use a = 4π²r ÷ T², with r in metres and T in seconds. Then turn m/s² into cm/s².');return {pass:ok,a}}
 function refill(){st.cords=3;st.refilled=true;st.tgt=rnd(0.60,0.80,0.05);m.go(2)}
 function upd3(){const c=root.querySelector('#bung-cords');if(c)c.textContent='TARGET LAP '+st.tgt.toFixed(2)+' s · r ≤ 0.50 m · CORDS LEFT '+st.cords}
 function check(){if(st.won||!(st.m1ok&&st.m2&&st.m3&&st.cutOnce))return;st.won=true;const s=1+(st.m1star?1:0)+(st.m3star?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>BANK &amp; SWING GYRO LINK Mk I ONLINE.</b> '+stars(s)+'</p>';vsay(b,'Circles are just straight lines that keep getting bent.');root.appendChild(b)}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);
  if(i===0){box.appendChild(el('p',{class:'lead'},'Set the hanging mass to <b>200 g</b> and the radius to <b>0.40 m</b>. Whirl until the LEVEL lamp lights, then TIME A LAP. Repeat with <b>400 g</b>. How much shorter is the lap when the pull doubles?'));hm.set(200);rs.set(0.40)}
  if(i===1){box.appendChild(el('p',{class:'lead'},'This bung’s mass is hidden. Balance it at any load and radius, log a LEVEL lap, and work out its mass: the hanging weight is the pull.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Bung mass',['g','kg','N','s']);btn(r,'WEIGH IT','primary',()=>{const x=q.get();guessMass(x.v,x.u)})}
  if(i===2){box.appendChild(el('p',{class:'lead'},'Hit the target lap with a 100 g bung. Choose the hanging mass and a radius of at most 0.50 m, balance it, then TIME A LAP. Each timed lap uses a cord.'));box.appendChild(el('div',{class:'readout',id:'bung-cords'},''));upd3();const r=el('div',{class:'row'});box.appendChild(r);btn(r,'NEW CORDS (new target)','',refill)}
  if(i===3){box.appendChild(el('p',{class:'lead'},'Before you cut: where does the bung go?'));const s=seg(box,'',[['out','STRAIGHT OUTWARD'],['tan','ALONG THE TANGENT']],st.pred,v=>{st.pred=v});const r=el('div',{class:'row'});box.appendChild(r);btn(r,'CUT CORD','primary',()=>cut())}
  if(i===4){box.classList.add('ovd');box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> The Moon circles the Earth at r = 3.84 × 10⁸ m once every 27.3 days. What is its centripetal acceleration, in cm/s²? Compare with the III.2 Moon test.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'a',['cm/s²']);btn(r,'CHECK','primary',()=>moon(q.get().v))}}
 m.go(0);
 window.PW_BUNG={mission:()=>m.cur(),go:i=>m.go(i),setM(g2){hm.set(g2);return st.M},setR(r){rs.set(r);return st.r},setSpin(f){sp.set(f);return st.f},
  balance(){const f=fBal(st.M,st.r,bungM());sp.set(+f.toFixed(3));return st.f},level,lap,log,cut,guessMass,moon,refill,hidden:()=>st.hid,target:()=>st.tgt,cords:()=>st.cords,
  state:()=>({m1:st.m1ok,m2:st.m2,m3:st.m3,cut:st.cutOnce,won:st.won}),stars:()=>st.stars};
})();
