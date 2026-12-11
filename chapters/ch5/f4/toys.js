/* V.4 toy "Shake the Magnet". Drag a bar magnet in and out of a coil; hold FLIP (other thumb) to reverse the coupling on out-strokes.
   Induced push ∝ magnet speed. Charge rate dQ/dt = 0.25·g·s·|v| units/s (v in cm/s, capped at 60), s = +1 for IN with FLIP released or OUT with FLIP held, −1 otherwise.
   Still magnet → 0. Battery 0–100 units. M1 "Twenty Seconds": g = 1, full within 20 s. M2 "Faraday's Rewire": windings one long coil (g 0.35), eight joined at the ends (g 1.5),
   one helix (g 0.3); 5 s test runs, then full within 12 s (only the parallel winding makes it). Rates from a coil-into-low-resistance-load model (BONUS simplification); the order matches Faraday's notes.
   Win: M1 + M2. Stars: 1 + (M1 ≤ 15 s) + (M2 picked with ≤ 2 tests). Time-based sim; two-thumb multi-touch via pointerId. Hook: window.PW_INDUCT. */
(function(){
 const {el,btn,canvas,missions,win,stars}=CH5, root=document.getElementById('induct-root');
 const W=900,H=420,CAP=60,WIND={long:{n:'ONE LONG COIL',g:0.35},eight:{n:'EIGHT JOINED AT THE ENDS',g:1.5},one:{n:'ONE HELIX ONLY',g:0.3}};
 const st={l:0,x:0,flip:false,q:0,run:false,t0:null,t:0,lim:20,last:null,lastReal:0,v:0,s:0,rate:0,wind:'long',tests:0,tested:{},testing:false,testEnd:0,testQ:0,
  passed:[false,false],m1t:null,stars:0,saidStill:false,saidNoFlip:false,saidLong:false,fail:false,net:[]};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const hint=el('div',{class:'rotate-hint'},'↻ Turn the iPad sideways: this one is a two-thumb game.');root.appendChild(hint);
 function g(){return st.l===0?1:WIND[st.wind].g}
 function readout(){rd.textContent='CHARGE '+Math.round(st.q)+'% · '+st.t.toFixed(1)+' s'+(st.run?' / '+st.lim+' s':'')+' · RATE '+st.rate.toFixed(1)+'/s'+(st.l===1?' · '+WIND[st.wind].n:'')}
 let out=null,body=null,ctx=null;
 function start(){st.run=true;st.fail=false;st.q=0;st.t0=null;st.t=0;st.last=null;st.lim=st.l===0?20:12;st.saidStill=false;if(out)out.textContent='Go: drag the magnet in and out. Hold FLIP on the way out.';return true}
 /* core: the magnet is at x (cm, 0 = out, 8 = deep in the coil) at time t (ms) */
 function drag(x,t){if(t==null)t=performance.now();x=Math.max(0,Math.min(8,x));st.lastReal=performance.now();
  if(!st.last){st.last={x,t};st.x=x;return state()}
  let dt=(t-st.last.t)/1000;if(dt<=0){return state()}if(dt>0.25)dt=0.25;
  let v=(x-st.last.x)/dt;if(Math.abs(v)>CAP){v=Math.sign(v)*CAP;x=st.last.x+v*dt}
  const s=v>0?(st.flip?-1:1):v<0?(st.flip?1:-1):0;const rate=0.25*g()*s*Math.abs(v);
  st.v=v;st.s=s;st.rate=rate;st.x=x;st.last={x,t};
  if(st.testing){st.testQ=Math.max(st.testQ,0)+rate*dt}
  if(st.run&&!st.fail){if(st.t0==null&&v!==0)st.t0=t-dt*1000;if(st.t0!=null){st.q=Math.max(0,Math.min(100,st.q+rate*dt));st.t=(t-st.t0)/1000;
    st.net.push([t,rate]);while(st.net.length&&t-st.net[0][0]>1500)st.net.shift();
    if(st.q>=100)pass();else if(st.t>st.lim)failRun()}}
  if(s<0&&v<0&&!st.flip&&st.run&&out){out.innerHTML='<span class="warn">Draining: out-stroke without FLIP.</span>'}
  return state()}
 function state(){return {x:st.x,q:st.q,t:st.t,rate:st.rate,v:st.v,s:st.s}}
 function netRate(){if(st.net.length<2)return 0;const a=st.net[0][0],b=st.net[st.net.length-1][0];if(b-a<300)return 0;let sum=0;for(let i=1;i<st.net.length;i++)sum+=st.net[i][1]*(st.net[i][0]-st.net[i-1][0])/1000;return sum/((b-a)/1000)}
 function flip(b){st.flip=!!b;return st.flip}
 function failRun(){st.fail=true;st.run=false;if(out)out.innerHTML='<span class="bad">Time. '+Math.round(st.q)+'%. Are your out-strokes helping or hurting?</span> START again.';
  if(!st.saidNoFlip&&body){st.saidNoFlip=true;vsay(body,'In charges, out drains. You\u2019re running in place.')}}
 function pass(){st.run=false;const t=st.t;
  if(st.l===0){st.passed[0]=true;st.m1t=Math.min(st.m1t==null?99:st.m1t,t);m.mark(0);if(out)out.innerHTML='<span class="ok">Full in '+t.toFixed(1)+' s. Motion in, current out.</span> Next: M2.'}
  else{if(st.wind!=='eight'){return}st.passed[1]=true;m.mark(1);if(out)out.innerHTML='<span class="ok">Eight coils side by side. Faraday was right, and so are you.</span>'}
  check()}
 function wind(type){if(!WIND[type])return null;st.wind=type;if(type==='long'&&!st.saidLong&&body){st.saidLong=true;vsay(body,'Longer isn\u2019t stronger. Ask Faraday\u2019s notebook.')}draw();readout();return WIND[type].g}
 function test(){st.tests++;st.tested[st.wind]=true;const G=WIND[st.wind].g;st.testing=true;st.testQ=0;st.testEnd=performance.now()+5000;
  if(out)out.textContent=WIND[st.wind].n+': rate ×'+G+' (5 s test: shake it and watch the meter).';return {g:G,rate:Math.round(0.25*G*30*100)/100}}
 let wonOnce=false;
 function check(){if(st.passed.every(Boolean)&&!wonOnce){wonOnce=true;const s=1+((st.m1t!=null&&st.m1t<=15)?1:0)+(st.tests<=2?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>REGEN CHARGER Mk I ONLINE.</b> Every step tops up the cell. '+stars(s)+'</p>';vsay(b,'Two thumbs, one coil, full battery. You just built a generator. It\u2019s a motor running backwards.');root.appendChild(b)}}
 /* drawing */
 const MX=x=>130+x*32;
 function draw(){if(!ctx)return;const now=performance.now();ctx.clearRect(0,0,W,H);ctx.textAlign='center';ctx.font='13px sans-serif';
  // track
  ctx.strokeStyle='#33476e';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(60,250);ctx.lineTo(470,250);ctx.stroke();ctx.lineWidth=1;
  // coil (windings)
  const G=st.l===1?st.wind:'std';ctx.fillStyle='rgba(160,200,255,.08)';ctx.fillRect(340,195,210,110);
  ctx.strokeStyle='#d98b3a';ctx.lineWidth=3;const turns=G==='one'?5:16;
  for(let i=0;i<turns;i++){const x=345+i*(200/turns);if(G==='eight'&&i%2===1)ctx.strokeStyle='#f0b060';else ctx.strokeStyle='#d98b3a';ctx.beginPath();ctx.ellipse(x+6,250,6,52,0,0,7);ctx.stroke()}
  ctx.lineWidth=1;ctx.fillStyle='#9fb4dc';ctx.fillText(st.l===1?WIND[st.wind].n:'COIL',445,325);
  // magnet
  const mx=MX(st.x);ctx.fillStyle='#c8323a';ctx.fillRect(mx-120,232,60,36);ctx.fillStyle='#c9ced8';ctx.fillRect(mx-60,232,60,36);ctx.fillStyle='#fff';ctx.font='bold 14px sans-serif';ctx.fillText('S',mx-90,255);ctx.fillStyle='#222';ctx.fillText('N',mx-30,255);
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('◀ drag the magnet ▶',mx-60,222);
  // galvanometer
  const gx=445,gy=120;ctx.strokeStyle='#cfd6e2';ctx.beginPath();ctx.arc(gx,gy,48,Math.PI,0);ctx.stroke();const cur=Math.max(-1,Math.min(1,st.rate/12));const fresh=now-st.lastReal<150;
  const a=-Math.PI/2+(fresh?cur:0)*1.2;ctx.strokeStyle=cur>=0?'#5dffb0':'#ff5a5a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+40*Math.cos(a),gy+40*Math.sin(a));ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#9fb4dc';ctx.fillText('current pulse',gx,gy+18);
  // battery
  ctx.strokeStyle='#cfd6e2';ctx.strokeRect(600,40,260,34);ctx.fillStyle=st.q>=100?'#5dffb0':'#ffb84a';ctx.fillRect(603,43,254*st.q/100,28);ctx.fillStyle='#e5ecf6';ctx.fillText('BATTERY '+Math.round(st.q)+'%',730,92);
  // NET arrow
  const nr=netRate();ctx.font='bold 14px sans-serif';ctx.fillStyle=Math.abs(nr)<0.4?'#9fb4dc':nr>0?'#5dffb0':'#ff5a5a';ctx.fillText('NET '+(Math.abs(nr)<0.4?'≈ 0  ⟷':nr>0?'▲ +'+nr.toFixed(1)+'/s':'▼ '+nr.toFixed(1)+'/s'),730,120);
  // flip pad
  ctx.fillStyle=st.flip?'rgba(255,184,74,.55)':'rgba(255,184,74,.14)';ctx.strokeStyle='#ffb84a';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect?ctx.roundRect(640,170,220,200,22):ctx.rect(640,170,220,200);ctx.fill();ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#ffe2b0';ctx.font='bold 22px sans-serif';ctx.fillText(st.flip?'FLIP: ON':'HOLD FLIP',750,265);ctx.font='12px sans-serif';ctx.fillText('other thumb · hold on out-strokes',750,290);
  if(st.run&&st.t0!=null&&now-st.lastReal>1000){ctx.fillStyle='#ffb84a';ctx.font='bold 15px sans-serif';ctx.fillText('Magnet still. Field not changing. Nothing.',300,380)}}
 let raf=null;
 function loop(){cancelAnimationFrame(raf);const fr=()=>{const now=performance.now();
   if(st.testing&&now>st.testEnd){st.testing=false;if(out)out.textContent=WIND[st.wind].n+': rate ×'+WIND[st.wind].g+' · test run charged '+Math.max(0,st.testQ).toFixed(0)+' units in 5 s.'}
   if(st.run&&st.t0!=null&&now-st.lastReal>1000){st.rate=0;if(!st.saidStill&&st.l===0&&body){st.saidStill=true;vsay(body,'You\u2019ve done this one already. Ledger eleven.')}}
   if(st.run&&st.t0!=null&&st.last&&now-st.lastReal>300){/* real-time clock keeps running while the hand rests */const t=st.last.t+(now-st.lastReal);st.t=(t-st.t0)/1000;if(st.t>st.lim&&st.q<100)failRun()}
   draw();readout();raf=requestAnimationFrame(fr)};raf=requestAnimationFrame(fr)}
 const m=missions(root,['TWENTY SECONDS','FARADAY\u2019S REWIRE'],(i,b)=>{st.l=i;st.run=false;st.q=0;st.t=0;st.rate=0;body=b;
  const [cv,c2]=canvas(b,W,H);ctx=c2;cv.classList.add('drag','nosel');
  const ids={mag:null,flip:null};
  const P=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();const [x,y]=P(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}
   if(x>=620){ids.flip=e.pointerId;flip(true)}else{ids.mag=e.pointerId;drag((x+60-130)/32,performance.now())}});
  cv.addEventListener('pointermove',e=>{if(e.pointerId===ids.mag){e.preventDefault();const [x]=P(e);drag((x+60-130)/32,performance.now())}});
  const up=e=>{if(e.pointerId===ids.flip){ids.flip=null;flip(false)}if(e.pointerId===ids.mag)ids.mag=null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  if(i===1){const wr=el('div',{class:'row'});b.appendChild(wr);
   Object.keys(WIND).forEach(k=>{const bb=btn(wr,WIND[k].n,'',()=>{wind(k);wr.querySelectorAll('button').forEach(x=>x.classList.remove('primary'));bb.classList.add('primary')});if(k===st.wind)bb.classList.add('primary')});
   b.appendChild(el('p',{class:'small'},'Same 220 ft of wire every time (Faraday\u2019s October 1831 notes). TEST a winding for 5 s, then RUN: full in 12 s. Rates come from a simple coil-and-load model <span class="badge-bonus">BONUS, NOT IN THE BOOK</span>; the order is Faraday\u2019s own finding.'))}
  const r=el('div',{class:'row'});b.appendChild(r);
  if(i===1)btn(r,'TEST 5 s','',()=>test());
  btn(r,i===0?'START (20 s)':'RUN (12 s)','primary',()=>start());
  out=el('div',{class:'out'});b.appendChild(out);out.textContent=i===0?'Fill the battery in 20 seconds. One thumb drags the magnet, the other holds FLIP on the out-strokes.':'Pick a winding, TEST it, then RUN.';
  b.appendChild(el('p',{class:'small'},'Two fingers at once work: the magnet follows one, the FLIP pad listens to the other. Keyboard: hold F for FLIP.'));
  loop()});
 document.addEventListener('keydown',e=>{if(e.key==='f'||e.key==='F')flip(true)});document.addEventListener('keyup',e=>{if(e.key==='f'||e.key==='F')flip(false)});
 m.go(0);
 window.PW_INDUCT={mission:()=>m,go:i=>m.go(i),start,drag,flip,charge:()=>st.q,wind,test,passed:()=>st.passed.slice(),won:()=>wonOnce,stars:()=>st.stars,netRate,state:st};
})();
