/* IV.3 toy "Engine Room". Hill pump x_max = D/(D+H). Engine ceiling η_C = 1 − T_c/T_h; the toy engine reaches η = 0.7·η_C (BONUS simplification).
   M1 Hill House: 3 ft / 12 ft → 20 % ± 1, then 4 ft / 12 ft → 25 % ± 1. M2 Exactly 100: W ≥ 100 with cost ≤ 250 (best 700 K + river → F = 241;
   ice bath 273 K costs 20 → 255). M3 Perpetual Loop (demo): three different loops stall. Stars: 1 + (M2 at F = 241) + (M1 both dams first try). Hook: window.PW_ENGINE. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH4, root=document.getElementById('engine-root');
 const W=900,H=380,DAMS=[{D:3,H:12,x:20},{D:4,H:12,x:25}];
 const PARTS={motor:['MOTOR',.90],gen:['GENERATOR',.90],fly:['FLYWHEEL',1],batt:['EXTRA BATTERY',.95],bear:['ULTRA BEARING',.99],sea:['SEA HEAT MODULE',1]};
 const st={dam:0,tries:[0,0],firstOk:[false,false],m1:false,Th:550,cold:'river',F:200,m2:false,m2best:false,loop:[],stalled:new Set(),m3:false,seaSaid:false};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const Tc=()=>st.cold==='ice'?273:285;
 function readout(){const i=m.cur();if(i===0){const d=DAMS[Math.min(1,st.dam)];rd.textContent='DAM '+(Math.min(1,st.dam)+1)+' / 2 · DROP '+d.D+' ft · HOUSE '+d.H+' ft UP'}else if(i===1){const f=fuel(st.F,true);rd.textContent='Fuel '+st.F+(st.cold==='ice'?' + 20 for ice':'')+' · work '+f.W.toFixed(1)+' · waste '+f.waste.toFixed(1)+' · ceiling '+(f.ceil*100).toFixed(1)+'%'}else rd.textContent='LOOPS STALLED '+st.stalled.size+' / 3'}
 function valve(x){const d=DAMS[Math.min(1,st.dam)],xm=d.D/(d.D+d.H)*100;const stall=x>xm+1+1e-9,ok=!stall&&Math.abs(x-d.x)<=1+1e-9;
  if(st.dam<2){st.tries[st.dam]++;if(ok){st.firstOk[st.dam]=st.tries[st.dam]===1;st.dam++;if(st.dam===2&&!st.m1){st.m1=true;m.mark(0);check()}}}return {stall,flow:stall?0:x,ok}}
 function setT(h,c){st.Th=Math.max(400,Math.min(700,h));st.cold=c==='ice'?'ice':'river';return {ceil:1-Tc()/st.Th}}
 function fuel(F,dry){if(!dry)st.F=F;const ceil=1-Tc()/st.Th,eta=.7*ceil,Wk=eta*F,cost=F+(st.cold==='ice'?20:0);const pass=Wk>=100-1e-9&&cost<=250;
  if(!dry&&pass){if(cost===241)st.m2best=true;if(!st.m2){st.m2=true;m.mark(1);check()}}return {W:Wk,waste:F-Wk,eta,ceil,cost,pass}}
 function loop(parts){const ps=parts.filter(p=>PARTS[p]);const sea=ps.includes('sea');let E=100,laps=0;const k=ps.reduce((a,p)=>a*PARTS[p][1],1)*(ps.includes('fly')?1:.5)*(ps.includes('bear')?1:.97);
  if(sea){laps=1;E=0}else{while(E>=1&&laps<500){E*=k;laps++}}
  const sig=[...ps].sort().join('+')||'empty';st.stalled.add(sig);if(st.stalled.size>=3&&!st.m3){st.m3=true;m.mark(2);check()}return {laps,sea,eff:k,sig}}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3&&!wonOnce){wonOnce=true;const s=1+(st.m2best?1:0)+(st.firstOk[0]&&st.firstOk[1]?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>COOLING LOOP Mk I ONLINE.</b> Waste heat is the law. Now it has somewhere to go. '+stars(s)+'</p>';vsay(b,'You can\u2019t beat the ceiling. You can only stop wasting what\u2019s under it.');root.appendChild(b)}}
 const m=missions(root,['HILL HOUSE','EXACTLY 100','PERPETUAL LOOP'],(i,body)=>{readout();
  if(i===0){const [cv,ctx]=canvas(body,W,H);const out=el('div',{class:'out'});let vs=null,fill=0,stallAnim=false;
   const paint=()=>{const d=DAMS[Math.min(1,st.dam)],x=vs?vs.get():0;ctx.clearRect(0,0,W,H);ctx.textAlign='center';
    ctx.fillStyle='#24331f';ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,300);ctx.lineTo(380,300);ctx.lineTo(380,300+d.D*12);ctx.lineTo(W,300+d.D*12);ctx.lineTo(W,H);ctx.fill();
    ctx.beginPath();ctx.moveTo(380,300);ctx.lineTo(560,300-d.H*16);ctx.lineTo(W,300-d.H*16);ctx.lineTo(W,300);ctx.fill();
    ctx.fillStyle='rgba(59,140,255,.7)';ctx.fillRect(0,290,380,10);ctx.fillRect(380,300+d.D*12-10,520,10);ctx.fillStyle='#8a94a6';ctx.fillRect(372,270,14,30+d.D*12);
    ctx.strokeStyle='#e5ecf6';ctx.lineWidth=3;ctx.beginPath();ctx.arc(400,300+d.D*6,22,0,7);ctx.stroke();ctx.strokeStyle='#9fb4dc';ctx.beginPath();ctx.moveTo(420,300);ctx.lineTo(600,300-d.H*16+20);ctx.stroke();ctx.lineWidth=1;
    ctx.fillStyle='#c9a46b';ctx.fillRect(600,300-d.H*16-60,90,60);ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.moveTo(595,300-d.H*16-60);ctx.lineTo(645,300-d.H*16-95);ctx.lineTo(695,300-d.H*16-60);ctx.fill();
    ctx.fillStyle='rgba(59,140,255,.8)';ctx.fillRect(700,300-d.H*16-50,30,0);ctx.fillRect(700,300-d.H*16-10-fill*40,30,fill*40);ctx.strokeStyle='#9fb4dc';ctx.strokeRect(700,300-d.H*16-50,30,40);
    ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText('drop '+d.D+' ft',330,300+d.D*12+24);ctx.fillText('house '+d.H+' ft up',650,300-d.H*16-110);ctx.fillText('up the pipe: '+x.toFixed(1)+'%',480,40);
    if(stallAnim){ctx.fillStyle='#ff5a5a';ctx.fillText('STALL',400,250)}};
   const r=el('div',{class:'row'});body.appendChild(r);vs=slider(r,'Valve: share of creek up the pipe',0,50,.5,0,v=>v.toFixed(1)+'%',()=>{stallAnim=false;paint()});vs.input.style.minWidth='300px';
   btn(r,'OPEN VALVE','primary',()=>{if(st.dam>=2){out.innerHTML='<span class="ok">Both houses have water.</span>';return}const res=valve(vs.get());stallAnim=res.stall;fill=res.ok?1:res.stall?0:.3;
    out.innerHTML='Up the pipe: '+vs.get().toFixed(1)+'% · '+(res.stall?'<span class="bad">STALL: the wheel can\u2019t lift that much.</span>':res.ok?'<span class="ok">One part up, '+(st.dam===1?'four parts down':'three parts down')+'. The creek paid for the climb.</span>'+(st.dam===1?' A second dam appears: 4 ft drop, same house.':''):'<span class="bad">The tank fills too slowly: the creek could pay for more.</span>');
    if(res.stall)vsay(body,'The house is greedy. The creek is not.');readout();paint()});
   body.appendChild(out);paint()}
  else if(i===1){const [cv,ctx]=canvas(body,W,H);const out=el('div',{class:'out'});let hs=null,fs=null;
   const paint=()=>{const f=fuel(st.F,true);ctx.clearRect(0,0,W,H);ctx.textAlign='center';
    const hh=(st.Th-300)/400*260;ctx.fillStyle='#d9463b';ctx.fillRect(80,330-hh,70,hh);ctx.fillStyle='#3b7bd9';const ch=(Tc()-200)/400*260;ctx.fillRect(190,330-ch,70,ch);
    ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText(st.Th+' K',115,320-hh);ctx.fillText(Tc()+' K',225,320-ch);ctx.font='12px sans-serif';ctx.fillText('boiler',115,350);ctx.fillText(st.cold==='ice'?'ice bath':'river',225,350);
    const gx=470,gy=230;ctx.strokeStyle='#567';ctx.lineWidth=14;ctx.beginPath();ctx.arc(gx,gy,120,Math.PI,2*Math.PI);ctx.stroke();ctx.lineWidth=1;
    const ang=e=>Math.PI+Math.min(1,e)*Math.PI;ctx.strokeStyle='#ff5a5a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(gx+100*Math.cos(ang(f.ceil)),gy+100*Math.sin(ang(f.ceil)));ctx.lineTo(gx+140*Math.cos(ang(f.ceil)),gy+140*Math.sin(ang(f.ceil)));ctx.stroke();
    ctx.strokeStyle='#5dffb0';ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+110*Math.cos(ang(f.eta)),gy+110*Math.sin(ang(f.eta)));ctx.stroke();ctx.lineWidth=1;
    ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText('engine '+(f.eta*100).toFixed(1)+'% · ceiling '+(f.ceil*100).toFixed(1)+'% (red)',gx,gy+30);
    const bars=[['FUEL',f.cost,'#ffb84a'],['WORK',f.W,'#5dffb0'],['WASTE',f.waste,'#ff8a5a']];bars.forEach((b,k)=>{const y=60+k*50;ctx.fillStyle='#9fb4dc';ctx.textAlign='left';ctx.fillText(b[0],660,y);ctx.fillStyle=b[2];ctx.fillRect(660,y+6,Math.min(220,b[1]*.5),18);ctx.fillStyle='#e5ecf6';ctx.fillText(b[1].toFixed(0),660+Math.min(220,b[1]*.5)+6,y+20)});
    ctx.strokeStyle='#e5ecf6';ctx.beginPath();ctx.moveTo(660+50,110);ctx.lineTo(660+50,220);ctx.stroke();ctx.textAlign='center';ctx.fillText('target: 100 units of work',770,250);readout()};
   const r=el('div',{class:'row'});body.appendChild(r);hs=slider(r,'Hot side',400,700,1,st.Th,v=>v+' K',v=>{st.Th=v;if(fs)paint()});
   const r2=el('div',{class:'row pick'});body.appendChild(r2);r2.appendChild(el('span',{class:'small'},'Cold side'));
   [['river','RIVER 285 K · free'],['ice','ICE BATH 273 K · costs 20 fuel']].forEach(([k,t])=>{const b=btn(r2,t,st.cold===k?'on':'',()=>{st.cold=k;[...r2.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b));paint()});b.dataset.v=k});
   const r3=el('div',{class:'row'});body.appendChild(r3);fs=slider(r3,'Fuel',100,400,1,st.F,v=>v+' units',v=>{st.F=v;if(hs)paint()});fs.input.style.minWidth='300px';
   btn(r3,'RUN ENGINE','primary',()=>{const f=fuel(fs.get());
    if(f.W<100-1e-9)out.innerHTML='<span class="bad">Only '+f.W.toFixed(1)+' units of work. Not enough.</span>';
    else if(f.pass)out.innerHTML='<span class="ok">100 units of work for '+f.cost+' fuel.'+(f.cost===241?' You hit the ceiling\u2019s best deal.':' Delivered. Could it be cheaper?')+'</span>';
    else if(st.cold==='ice'){out.innerHTML='<span class="bad">Colder side, better ceiling, but the ice cost more than it saved.</span> (cost '+f.cost+')';vsay(body,'You paid for a colder winter and got a worse deal.')}
    else out.innerHTML='<span class="bad">Delivered, but '+f.cost+' fuel is over the 250 budget.</span>';paint()});
   body.appendChild(out);body.appendChild(el('p',{class:'small'},'The toy engine reaches 70% of the ceiling <span class="badge-bonus">BONUS DATA</span> (real engines always run below it; the book only says \u201clower\u201d).'));paint()}
  else{const [cv,ctx]=canvas(body,W,300);const out=el('div',{class:'out'});let raf=null;
   const lp=el('p',{class:'readout'});const paint=(E,glow,lap)=>{ctx.clearRect(0,0,W,300);ctx.textAlign='center';const n=st.loop.length||1;
    st.loop.forEach((p,k)=>{const t=-Math.PI/2+k*2*Math.PI/n,x=450+170*Math.cos(t),y=150+100*Math.sin(t);ctx.fillStyle='#14233f';ctx.fillRect(x-70,y-18,140,36);ctx.strokeStyle='#3be3ff';ctx.strokeRect(x-70,y-18,140,36);ctx.fillStyle='#e5ecf6';ctx.font='bold 12px sans-serif';ctx.fillText(PARTS[p][0],x,y+4)});
    ctx.fillStyle='rgba(255,120,60,'+Math.min(.8,glow)+')';ctx.beginPath();ctx.arc(450,150,46,0,7);ctx.fill();ctx.strokeStyle='#e5ecf6';ctx.lineWidth=3;ctx.beginPath();ctx.arc(450,150,40,lap,lap+5);ctx.stroke();ctx.lineWidth=1;
    ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText(E.toFixed(1)+' J',450,155)};
   const tray=el('div',{class:'row pick'});body.appendChild(tray);tray.appendChild(el('span',{class:'small'},'Tap parts to add them to the loop (up to 5)'));
   Object.keys(PARTS).forEach(k=>btn(tray,PARTS[k][0]+(PARTS[k][1]<1?' '+Math.round(PARTS[k][1]*100)+'%':''),'',()=>{if(st.loop.length<5)st.loop.push(k);lp.textContent='LOOP: '+st.loop.map(p=>PARTS[p][0]).join(' → ');paint(100,0,0)}));
   const r=el('div',{class:'row'});body.appendChild(r);body.appendChild(lp);
   btn(r,'SPIN UP (free 100 J push)','primary',()=>{if(!st.loop.length){out.innerHTML='<span class="bad">Add some parts first.</span>';return}const res=loop(st.loop);cancelAnimationFrame(raf);
    if(res.sea){out.innerHTML='<span class="bad">NO COLD SIDE: η<sub>C</sub> = 0.</span> The sea module has nowhere to dump heat, so it gives nothing. <span class="chip">WONTFIX: perpetual motion, second kind</span>';paint(0,0,0);readout();return}
    let E=100,n=0;const step=()=>{n++;E*=res.eff;paint(E,(100-E)/100,n*.6);out.textContent='Lap '+n+': '+E.toFixed(1)+' J left';if(E>=1&&n<400)raf=setTimeout(step,Math.max(30,300-n*10));else{out.innerHTML='<span class="bad">STALLED after '+n+' laps. The heat went into the room.</span> <span class="chip">WONTFIX: perpetual motion, first kind</span>';
     if(st.stalled.size===3&&!st.thirdSaid){st.thirdSaid=true;vsay(body,'Three loops, three stalls. The universe doesn\u2019t do free refills.')}readout()}};step()});
   btn(r,'CLEAR LOOP','',()=>{st.loop=[];lp.textContent='LOOP: empty';paint(100,0,0)});
   body.appendChild(out);lp.textContent='LOOP: empty';paint(100,0,0)}
  readout()});
 m.go(0);
 window.PW_ENGINE={mission:()=>m,go:i=>m.go(i),valve,setT,fuel:F=>fuel(F),loop,stalls:()=>st.stalled.size,won:()=>wonOnce,stars:()=>st.stars||0,state:st};
})();
