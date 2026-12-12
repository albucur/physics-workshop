/* VIII.2 toy "Barrier Gambler" (v25). BONUS toy fit: log10(odds) = −38 + 21(E−4.2)/3.5; 10^21 hits/s; wait = 1/(odds·10^21) s. Hook PW_TUNNEL. */
(function(){const {el,btn,slider,stage}=CH8;const lo=E=>-38+21*(E-4.2)/3.5,lw=E=>-(lo(E)+21);
function crater(box,o){const S=stage(box,900,360),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);let E=o.E||5,t=0;
 const sl=o.fixed?null:slider(row,'Alpha energy',4,8,0.05,E,x=>x.toFixed(2)+' MeV',x=>E=x);if(sl)[-0.05,0.05].forEach(d=>btn(row,(d>0?'+':'−')+'0.05','',()=>sl.set(Math.max(4,Math.min(8,+(E+d).toFixed(2))))));
 S.loop(dt=>{t+=dt;c.clearRect(0,0,900,360);const th=60-(E-4)*12;c.fillStyle='#24344a';c.beginPath();c.arc(200,190,110+th,0,7);c.fill();c.fillStyle='#0b1424';c.beginPath();c.arc(200,190,110,0,7);c.fill();
  const r=Math.min(100,30+E*8);c.fillStyle='#ffb84a';c.beginPath();c.arc(200+Math.cos(t*9)*r*0.7,190+Math.sin(t*13)*r*0.5,8,0,7);c.fill();
  const x0=420,x1=870,w=lw(E),f=Math.max(0,Math.min(1,(w+6)/24));c.fillStyle='#18263a';c.fillRect(x0,170,x1-x0,30);c.fillStyle='#5dffb0';c.fillRect(x0,170,(x1-x0)*f,30);
  c.fillStyle='#e5ecf6';c.font='14px sans-serif';[['blink',-4],['day',4.94],['Earth',17.1]].forEach(([n,v])=>{const x=x0+(x1-x0)*((+v+6)/24);c.fillRect(x,160,2,50);c.fillText(n,x-14,230)});c.fillText('10⁻⁶ s',x0,150);c.fillText('10¹⁸ s',x1-50,150);
  rd.textContent='ENERGY '+E.toFixed(2)+' MeV · ODDS PER HIT 10^'+lo(E).toFixed(1)+' · HITS 10^21/s · WAIT 10^'+w.toFixed(2)+' s'});
 return {get:()=>String(E),set:x=>sl&&sl.set(x),wait:()=>Math.pow(10,lw(E))}}
CH8.quiz('tunnel-root',{hook:'PW_TUNNEL',missions:[
 {n:'Uranium’s Clock',t:'Energy fixed at <b>4.2 MeV</b>: odds 10⁻³⁸ per hit, 10²¹ hits per second. How long is the average wait, in years? (1 year ≈ 3.2×10⁷ s.)',sim:b=>crater(b,{E:4.2,fixed:1}),f:[{l:'Wait ≈',u:'billion years',a:()=>3.1,chk:x=>x>=1&&x<=10}],ok:'About 3 billion years. One wall, a lot of knocking.',v:'Wait = 1 ÷ (odds × hits). Then ÷ 3.2×10⁷.'},
 {n:'A Ten-Thousandth',t:'Slide the energy until the wait is <b>10⁻⁴ s</b>.',sim:b=>crater(b,{E:5}),f:[{l:'',sim:1,a:()=>7.7,tol:0.1}],ok:'7.7 MeV: gone in a ten-thousandth of a second.',v:'More energy, thinner wall. Push it.'},
 {n:'One Day Exactly',t:'Find the energy for a wait of <b>one day</b> (8.6×10⁴ s ≈ 10^4.94).',sim:b=>crater(b,{E:5}),f:[{l:'',sim:1,a:()=>6.2,tol:0.15}],ok:'One day. Two MeV more than uranium: twelve powers of ten faster.',v:'You need odds × 10²¹ to equal one per day. Work backwards in powers of ten.'}],
 win:{msg:'TUNNEL GATE ONLINE. CORE 2/7.',vera:'Rutherford couldn’t explain this. A student on summer leave could. Sometimes being new helps.'}});})();