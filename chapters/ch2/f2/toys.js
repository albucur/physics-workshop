/* II.2 toy "Ramp & Water Clock" (compact build). L = 400 cm ramp, drip every 0.5 s, d(n) = 122.6·sinθ·f·n² cm, f ∈ [0.98,1.00].
   (The rolling-ball 5/7 factor is left out to match Gamow's ideal ramp: BONUS, NOT IN THE BOOK, off.)
   M1 place flags for drips 2..4 at 10° (±14 cm); M2 at 20°, which drip reaches the end (√(400/d1) ≈ 3.09, ±0.25);
   M3 vertical drip-1 distance 122.6 cm (±6%). 5 runs, REFILL resets. Side panel: pulse timer. Hook: window.PW_RAMP. */
(function(){
 const {el,slider,btn,canvas,missions,win}=CH2, root=document.getElementById('toy-root');
 const L=400,W=640,H=300;let runs=5,used=0,f=0.99,won=[0,0,0],flags=[60,140,260],drip=3,vert=100,ang=10;
 const d1=(th,ff)=>122.6*Math.sin(th*Math.PI/180)*(ff||1);
 const runsEl=el('div',{class:'out'});
 function drawRamp(ctx,th,marks){ctx.clearRect(0,0,W,H);const x0=40,y0=40,sc=560/L,t=th*Math.PI/180;const len=L*sc;
  const x1=x0+len*Math.cos(t),y1=y0+len*Math.sin(t);ctx.strokeStyle='#cfe9ff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  (marks||[]).forEach((m,i)=>{const p=[x0+m.d*sc*Math.cos(t),y0+m.d*sc*Math.sin(t)];ctx.fillStyle=m.c||'#3be3ff';ctx.beginPath();ctx.arc(p[0],p[1]-6,m.r||6,0,7);ctx.fill();if(m.lab){ctx.fillStyle='#fff';ctx.font='13px sans-serif';ctx.fillText(m.lab,p[0]-6,p[1]-16)}});
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('ramp '+L+' cm · '+th+'°',x0,H-12)}
 function useRun(){if(runs<=0)return false;runs--;used++;f=0.98+Math.random()*0.02;runsEl.textContent='Water jar: '+runs+' runs left';return true}
 function refill(){runs=5;runsEl.textContent='Water jar: 5 runs left'}
 const m=missions(root,['MARK THE BEATS','CALL THE DRIP','STRAIGHT DOWN'],(i,body)=>{
  body.appendChild(runsEl);runsEl.textContent='Water jar: '+runs+' runs left';
  const [cv,ctx]=canvas(body,W,H);const out=el('div',{class:'out'});const r=el('div',{class:'row'});
  if(i===0){ang=10;drawRamp(ctx,10,[{d:d1(10),lab:'1',c:'#5dffb0'}]);
   body.appendChild(el('p',{class:'lead'},'At 10° the ball passes the first drip at the green mark. Place flags where it will be at drips 2, 3 and 4.'));body.appendChild(r);
   const sl=[0,1,2].map(k=>slider(r,'Drip '+(k+2),0,400,1,flags[k],v=>v+' cm',v=>{flags[k]=v;drawRamp(ctx,10,[{d:d1(10),lab:'1',c:'#5dffb0'}].concat(flags.map((x,j)=>({d:x,lab:'⚑'+(j+2),c:'#ffb84a',r:4}))))}));
   btn(body,'RELEASE','primary',()=>{const res=release();out.innerHTML=res.pass?'<span class="ok">All three flags hit. 1 : 4 : 9 : 16.</span>':(res.empty?'<span class="bad">The jar is empty. REFILL.</span>':'<span class="bad">The ball missed a flag.</span> Look at the distances: '+res.marks.map(x=>x.toFixed(0)).join(', ')+' cm.');drawRamp(ctx,10,res.marks.map((x,j)=>({d:x,lab:''+(j+1)})))})}
  if(i===1){ang=20;drawRamp(ctx,20,[]);body.appendChild(el('p',{class:'lead'},'Now 20°. Run it once to see drip 1, then call the drip at which the ball reaches the end of the 400 cm ramp (fractions allowed).'));body.appendChild(r);
   btn(r,'OBSERVE ONE RUN','',()=>{if(!useRun()){out.innerHTML='<span class="bad">Jar empty.</span>';return}drawRamp(ctx,20,[{d:d1(20,f),lab:'1'}])});
   const g=slider(r,'Ball reaches the end at drip',1,6,0.05,drip,v=>v.toFixed(2),v=>drip=v);
   btn(r,'CALL IT','primary',()=>{const ok=setDripGuess(drip);out.innerHTML=ok?'<span class="ok">Called it: about '+Math.sqrt(L/d1(20)).toFixed(2)+'.</span>':'<span class="bad">Not quite.</span> Distance grows with the square of the drip count.'})}
  if(i===2){drawRamp(ctx,90>80?60:0,[]);ctx.clearRect(0,0,W,H);body.appendChild(el('p',{class:'lead'},'Your points: 10° → '+d1(10).toFixed(1)+' cm, 20° → '+d1(20).toFixed(1)+' cm on drip 1. What if the ramp is straight down?'));body.appendChild(r);
   const v=slider(r,'Vertical drip-1 distance',0,250,0.5,vert,x=>x.toFixed(1)+' cm',x=>{vert=x;ctx.clearRect(0,0,W,H);ctx.fillStyle='#cfe9ff';ctx.fillRect(320,20,4,260);ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.arc(322,20+x,7,0,7);ctx.fill()});
   btn(r,'DROP TEST','primary',()=>{const ok=setVertical(vert);out.innerHTML=ok?'<span class="ok">Straight down: '+d1(90).toFixed(1)+' cm in the first half-second.</span> Stevinus’s sine, in disguise.':'<span class="bad">The drop landed elsewhere.</span> The height of the ramp top sets the pull.'})}
  body.appendChild(out);btn(body,'REFILL','',()=>refill())});
 function done(k){won[k]=1;m.mark(k);if(won.every(Boolean))win(used<=6?3:used<=10?2:1)}
 function release(){if(!useRun())return {empty:true,marks:[],pass:false};const a=d1(10,f);const marks=[1,2,3,4].map(n=>a*n*n);const pass=flags.every((x,k)=>Math.abs(x-marks[k+1])<=14);if(pass)done(0);return {marks,pass}}
 function setDripGuess(n){drip=n;const ok=Math.abs(n-Math.sqrt(L/d1(20)))<=0.25;if(ok)done(1);return ok}
 function setVertical(cm){vert=cm;const ok=Math.abs(cm-122.6)/122.6<=0.06;if(ok)done(2);return ok}
 // side panel: pulse timer (Galileo's last gift to medicine)
 const pb=el('div',{class:'box'});pb.innerHTML='<h3>Pulse timer</h3><p>A pendulum keeps the same beat whatever its bob. Switch the bob and count.</p>';root.appendChild(pb);
 const pr=el('div',{class:'row'});pb.appendChild(pr);let heavy=true,cnt=0,tm=null;const pc=el('span',{class:'val'},'0');
 btn(pr,'BOB: HEAVY','',function(){heavy=!heavy;this.textContent='BOB: '+(heavy?'HEAVY':'LIGHT')});
 btn(pr,'START 10 s','primary',()=>{clearInterval(tm);cnt=0;pc.textContent='0';const t0=Date.now();tm=setInterval(()=>{cnt++;pc.textContent=cnt+' swings';if(Date.now()-t0>=9900)clearInterval(tm)},1000)});pr.appendChild(pc);
 m.go(0);
 window.PW_RAMP={mission:()=>m.cur(),setFlags(a){flags=a.slice()},release,setDripGuess,setVertical,runsLeft:()=>runs,refill,seed(){}};
})();
