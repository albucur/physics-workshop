/* II.1 Field Test "The Moon Roster" (FORECAST). Part 1: T_B = 2.00·(d/150,000)^1.5 days (≤2% = 2 pts, ≤5% = 1 pt).
   Part 2: probe on e = 0.6, T = 10 h; a 30° camera sector; dwell is longest centred on the far point (2.58 h). Hook: window.PW_FT21. */
(function(){
 const {el,slider,btn,ft,stars}=CH2, root=document.getElementById('ft-root');
 const e=0.6;
 const DS=[300000,420000,600000];let d=DS[Math.floor(Math.random()*3)], p1=0, p2=0, done1=false, sector=0;
 const b1=el('div',{class:'box'});root.appendChild(b1);
 b1.innerHTML='<h3>Part 1 · Schedule</h3><p>MOON A · distance 150,000 km · period 2.00 days<br>MOON B · distance <b id="ft21d"></b> km · period ???</p>';
 const r1=el('div',{class:'row'});b1.appendChild(r1);const T=slider(r1,'Moon B period',0,30,0.1,8,v=>v.toFixed(1)+' d');
 const o1=el('div',{class:'out'});
 btn(r1,'COMMIT SCHEDULE','primary',()=>{const r=commit(T.get());o1.innerHTML=(r.pts?'<span class="ok">':'<span class="bad">')+'True period '+r.truth.toFixed(2)+' d. Your error '+r.err.toFixed(1)+'% → '+r.pts+' pt.</span>'});
 btn(r1,'NEW CONTRACT','',()=>{d=DS[Math.floor(Math.random()*3)];show();o1.innerHTML=''});
 b1.appendChild(o1);b1.appendChild(el('textarea',{placeholder:'Scratchpad (not checked)',rows:2,style:'width:100%;font-size:1rem;background:#030916;color:#dff;border-radius:8px'}));
 function show(){document.getElementById('ft21d').textContent=d.toLocaleString('en-US')}show();
 function commit(t){const truth=2*Math.pow(d/150000,1.5),err=Math.abs(t-truth)/truth*100;const pts=err<=2?2:err<=5?1:0;p1=Math.max(p1,pts);done1=true;score();return {truth,err,pts}}
 const b2=el('div',{class:'box'});root.appendChild(b2);
 b2.innerHTML='<h3>Part 2 · Long Exposure</h3><p>The probe orbits Moon B on a stretched path (e = 0.6, one lap = 10 h). The camera can only track a 30° wedge. Point the wedge where the probe lingers longest.</p>';
 const cv=el('canvas',{class:'cv',width:520,height:300});b2.appendChild(cv);const ctx=cv.getContext('2d');
 const r2=el('div',{class:'row'});b2.appendChild(r2);const sl=slider(r2,'Wedge direction',0,355,5,0,v=>v+'°',v=>{sector=v;draw()});
 const o2=el('div',{class:'out'});btn(r2,'RUN ONE ORBIT','primary',()=>{const h=run();o2.innerHTML='Probe stayed in the wedge for <b>'+h.toFixed(2)+' h</b>. '+(h>=2.4?'<span class="ok">Long exposure: sharp image.</span>':'<span class="bad">Too short for a sharp image.</span>')});b2.appendChild(o2);
 const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function rAt(nu){return (1-e*e)/(1+e*Math.cos(nu))}
 function draw(){ctx.clearRect(0,0,520,300);const s=70,cx=330,cy=150;ctx.fillStyle='#9fb4dc';ctx.beginPath();ctx.arc(cx,cy,10,0,7);ctx.fill();
  ctx.strokeStyle='#ffb84a';ctx.beginPath();for(let n=0;n<=360;n++){const nu=n*Math.PI/180,r=rAt(nu)*s;ctx.lineTo(cx+r*Math.cos(nu),cy-r*Math.sin(nu))}ctx.stroke();
  const c=sector*Math.PI/180;ctx.fillStyle='rgba(59,227,255,.25)';ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,320,-(c+Math.PI/12),-(c-Math.PI/12));ctx.closePath();ctx.fill()}
 draw();
 function run(){ // time inside |ν−ψ| ≤ 15°, by Kepler's equation sampling
  let n=0,N=20000;for(let i=0;i<N;i++){const M=2*Math.PI*i/N;let E=M;for(let k=0;k<20;k++)E=E-(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
   let nu=2*Math.atan2(Math.sqrt(1+e)*Math.sin(E/2),Math.sqrt(1-e)*Math.cos(E/2));let dd=Math.abs(((nu*180/Math.PI-sector)%360+540)%360-180);if(dd<=15)n++}
  const h=10*n/N;p2=Math.max(p2,h>=2.4?1:0);score();return h}
 function score(){const s=Math.min(3,p1+p2);sc.textContent='Field score: '+stars(s);if(done1||p2)ft(s);return s}
 window.PW_FT21={setDist(km){d=km;show()},commit,setSector(v){sl.set(v)},run,stars:()=>Math.min(3,p1+p2)};
})();
