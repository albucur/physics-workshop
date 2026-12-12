/* VIII.4 toy "Cyclotron Rhythm" (v25). f = 15.2 MHz × q/m at 1 T; E = (qBr)²/2m → 0.32 m ≈ 5 MeV; 100 keV per lap → 50 laps. Hook PW_CYCLO. */
(function(){const {el,btn,slider,stage}=CH8;
function dees(box,o){const S=stage(box,900,380),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);let f=10,ph=0,r=8,lap=0;const tf=15.2*o.q/o.m;
 const sl=slider(row,'Beat',2,20,0.05,f,x=>x.toFixed(2)+' MHz',x=>f=x);[-0.05,0.05,-1,1].forEach(d=>btn(row,(d>0?'+':'−')+Math.abs(d),'',()=>sl.set(Math.max(2,Math.min(20,+(f+d).toFixed(2))))));
 S.loop(dt=>{const inStep=Math.abs(f-tf)<=o.tol;ph+=dt*6;if(inStep){r=Math.min(170,r+dt*25);lap+=dt*3}else{r=Math.max(8,r-dt*10)}
  c.clearRect(0,0,900,380);c.fillStyle='rgba(127,240,255,.12)';c.strokeStyle='#7ff0ff';c.lineWidth=2;c.beginPath();c.arc(300,190,180,Math.PI/2,Math.PI*1.5);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(320,190,180,-Math.PI/2,Math.PI/2);c.closePath();c.fill();c.stroke();
  const flash=Math.abs(Math.sin(ph))<0.15;c.fillStyle=flash?'#ffb84a':'#24344a';c.fillRect(304,10,12,360);c.fillStyle=inStep?'#5dffb0':'#ff6b7a';c.beginPath();c.arc(310+Math.cos(ph)*r,190+Math.sin(ph)*r,7,0,7);c.fill();
  c.fillStyle=inStep?'#5dffb0':'#ff6b7a';c.fillRect(560,40,300,20);c.fillStyle='#e5ecf6';c.font='15px sans-serif';c.fillText(inStep?'IN STEP: the spiral grows':'OFF THE BEAT: it stalls',560,90);
  rd.textContent='B 1.00 T · BEAT '+f.toFixed(2)+' MHz · LAP '+Math.floor(lap)+' · '+(o.q===2?'ALPHA':'PROTON')});
 return {get:()=>String(f),set:x=>sl.set(x),inStep:()=>Math.abs(f-tf)<=o.tol}}
CH8.quiz('cyclo-root',{hook:'PW_CYCLO',missions:[
 {n:'Proton Beat',t:'B = 1.00 T, protons. Tune the beat until the spiral grows instead of stalling.',sim:b=>dees(b,{q:1,m:1,tol:0.2}),f:[{l:'',sim:1,a:()=>15.2,tol:0.2}],ok:'In step. Every lap the same time, bigger every lap.',v:'You’re pushing when it’s coming towards you. Listen to the beat.'},
 {n:'Alpha Beat',t:'Swap to alphas: twice the charge, about four times the mass. Retune.',sim:b=>dees(b,{q:2,m:4,tol:0.15}),f:[{l:'',sim:1,a:()=>7.6,tol:0.15}],ok:'Alphas: half the beat.',v:'Double charge, four times mass. Half the beat.'},
 {n:'Size It',t:'Protons at 1 T need <b>5.0 MeV</b>. E = (qBr)² ÷ 2m (proton m = 1.67×10⁻²⁷ kg, q = 1.6×10⁻¹⁹ C, 1 MeV = 1.6×10⁻¹³ J). Dee radius? And at 50 kV per gap crossing (two crossings per lap), how many laps?',f:[{l:'Radius',u:'m',a:()=>0.32,tol:0.01},{l:'Laps',a:()=>50,tol:0}],ok:'0.32 m, 50 laps, 5 MeV. Lithium doesn’t stand a chance.',v:'r = √(2mE)/(qB). 100 keV per lap.'}],
 win:{msg:'PARTICLE GUN ONLINE. CORE 4/7.',vera:'A drummer built an accelerator. Rutherford would’ve asked how many volts. Tell him a million is enough.'}});})();