/* VI.2 toy "Train Sync" (v23 sims). Car rest length 100 m (L/c = 333.6 ns), β slider 0–0.95. Car-fired flashes: platform gap γ·β·L/c (rear first).
   Platform-fired: car gap β·L/c (front first). Light clock on the car ticks at 1/γ for the platform. VIEW toggle redraws from either frame (the moving one contracted).
   Light fronts drawn with real kinematics: in the platform frame the rear meets its pulse at τ = Lc/(2c(1+β)), the front at Lc/(2c(1−β)). Hook: window.PW_TRAIN (+ .sim()). */
(function(){const {el,btn,slider,stage}=CH6,LC=333.6;
function train(box,o){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={b:o.b0||0,by:o.by||'car',view:'platform',tau:0,ticksP:0,ticksC:0};
 const g=()=>1/Math.sqrt(1-st.b*st.b),dc=()=>st.by==='car'?0:st.b*LC,dp=()=>st.by==='car'?g()*st.b*LC:0;
 const sl=slider(row,'Car speed',0,0.95,0.005,st.b,x=>x.toFixed(3)+'c',x=>{st.b=x;txt()});sl.input.style.minWidth='280px';
 if(!o.clock){const fb=btn(row,'FIRED BY: '+st.by.toUpperCase(),'',()=>{st.by=st.by==='car'?'platform':'car';fb.textContent='FIRED BY: '+st.by.toUpperCase();txt()});if(o.lock)fb.disabled=true}
 const vb=btn(row,'VIEW FROM: PLATFORM','',()=>{st.view=st.view==='platform'?'car':'platform';vb.textContent='VIEW FROM: '+st.view.toUpperCase()});
 function txt(){rd.textContent='SPEED '+st.b.toFixed(3)+'c · γ '+g().toFixed(3)+(o.clock?' · MOVING CLOCK ×'+(1/g()).toFixed(3):' · CAR SAYS '+Math.round(dc())+' ns · PLATFORM SAYS '+Math.round(dp())+' ns')}
 S.loop(dt=>{st.tau+=dt*0.45;if(st.tau>1.6){st.tau=0}c.clearRect(0,0,900,420);const pv=st.view==='platform',L0=300,cx=450,Y=120;
  c.fillStyle='#2b2f3a';c.fillRect(0,Y+52,900,14);c.fillStyle='#8d93a3';for(let k=0;k<10;k++){const sp=pv?100:100/g(),x=((k*sp-(pv?0:st.tau*st.b*300))%1000+1000)%1000-50;c.fillRect(x,Y+30,6,22)}
  const Lc=pv?L0/g():L0,carX=cx-Lc/2+(pv?st.b*300*st.tau:0);c.fillStyle='#c9ced8';c.fillRect(carX,Y,Lc,40);c.fillStyle='#8a2a2a';c.fillRect(carX,Y+40,Lc,6);
  if(!o.clock&&st.by==='car'){const x0=cx,r=300*st.tau,rearX=carX,frontX=carX+Lc,hitR=pv?Lc/(600*(1+st.b)):0.5,hitF=pv?Lc/(600*(1-st.b)):0.5;
   c.strokeStyle='rgba(255,216,74,.85)';c.lineWidth=3;c.beginPath();c.moveTo(Math.max(rearX,x0-r),Y+20);c.lineTo(Math.min(frontX,x0+r),Y+20);c.stroke();
   [[rearX,st.tau>=hitR],[frontX,st.tau>=hitF]].forEach(([x,on])=>{c.fillStyle=on?'#ffd84a':'#5a5030';c.beginPath();c.arc(x,Y+20,12,0,7);c.fill()})}
  if(!o.clock&&st.by==='platform'){const on=st.tau>0.3&&st.tau<0.6;[cx-L0/2/(pv?g():1),cx+L0/2/(pv?g():1)].forEach(x=>{c.fillStyle=on?'#ffd84a':'#5a5030';c.beginPath();c.arc(x,Y+75,10,0,7);c.fill()})}
  c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.textAlign='center';c.fillText(pv?'seen from the PLATFORM: the car moves, contracted ×'+(1/g()).toFixed(2):'seen from the CAR: the platform moves past',450,30);
  if(o.clock){const H=150,x0=150,yb=390;c.fillStyle='#c9ced8';c.fillRect(x0-30,yb-H-6,60,6);c.fillRect(x0-30,yb,60,6);const ph=(st.tau*2)%1,yy=ph<.5?yb-H*ph*2:yb-H+H*(ph-.5)*2;c.fillStyle='#ffd84a';c.beginPath();c.arc(x0,yy,6,0,7);c.fill();
   c.fillText('car clock (rest)',x0,yb+24);const D=H*st.b*g()*2/ (1) ,tick=(st.tau*2/g())%1,X0=420;c.strokeStyle='#3be3ff';c.lineWidth=2;c.beginPath();for(let k=0;k<=40;k++){const f=k/40*tick,yy2=f<.5?yb-H*f*2:yb-H+H*(f-.5)*2;const xx=X0+Math.min(1,st.b)*f*260;k?c.lineTo(xx,yy2):c.moveTo(xx,yy2)}c.stroke();
   c.fillText('same clock riding the car, seen from the platform: longer zigzag, ×'+(1/g()).toFixed(2)+' rate',600,yb+24)}
  else{const y1=300,y2=350,sc=0.38;c.textAlign='left';c.fillText('CAR timeline',20,y1+5);c.fillText('PLATFORM timeline',20,y2+5);c.strokeStyle='#4a5878';c.beginPath();c.moveTo(180,y1);c.lineTo(880,y1);c.moveTo(180,y2);c.lineTo(880,y2);c.stroke();
   [[y1,dc()],[y2,dp()]].forEach(([y,d])=>{c.fillStyle='#ffd84a';c.beginPath();c.arc(260,y,7,0,7);c.fill();c.beginPath();c.arc(260+d*sc,y,7,0,7);c.fill();c.fillStyle='#e5ecf6';c.fillText(Math.round(d)+' ns apart',280+d*sc,y-10)});
   c.fillStyle='#9fb4dc';c.fillText('target ≥ 200 ns: |',260+200*sc-6,y2+28)}});
 txt();return {get:j=>j===0?String(st.b):'',set:x=>sl.set(x),readout:()=>({dc:dc(),dp:dp(),g:g()}),firedBy:x=>{st.by=x;txt()}}}
CH6.quiz('train-root',{hook:'PW_TRAIN',missions:[
 {n:'Crew Says Yes',t:'Flashes fired by the CAR’s midpoint light: the crew calls them simultaneous. Find the LOWEST speed at which the platform sees them at least 200 ns apart. Watch the light fronts: from the platform the rear end runs into its flash first.',sim:b=>train(b,{by:'car',lock:true}),f:[{l:'Speed',sim:true,a:()=>0.515,tol:0.012}],ok:'The crew says “together”. The platform says “rear first, by 200 ns”. Both are right.',v:'At walking speed the difference is a billionth of a billionth. Go faster. Much faster.'},
 {n:'Platform Says Yes',t:'Now two PLATFORM posts fire as the car’s ends pass: the platform calls it simultaneous. Lowest speed at which the car crew sees at least 200 ns between them?',sim:b=>train(b,{by:'platform',lock:true}),f:[{l:'Speed',sim:true,a:()=>0.6,tol:0.01}],ok:'Now the platform says “together” and the crew disagrees. Equal rights.',v:'Different formula this time: no γ.'},
 {n:'Half-Speed Clock',t:'A light clock rides on the car. Set the speed so the platform sees it tick at half rate. Then type: at what rate does the CREW see the platform’s clock tick?',sim:b=>train(b,{clock:true}),f:[{l:'Speed',sim:true,a:()=>0.866,tol:0.01},{l:'Crew sees platform clock at',u:'× normal',a:()=>0.5,tol:0.01}],ok:'Half speed, seen from the platform. And the crew sees YOUR clock at half speed too.',v:'Each side says the OTHER is slow. Both.'}],
 win:{msg:'CHRONO-SYNC Mk I ONLINE. Your clock, my clock, and the correction between them.',vera:'There is no master clock for the universe. You just proved it with lanterns.'}});
})();
