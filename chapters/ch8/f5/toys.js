/* VIII.5 toy "Hold the Line" (v25). k = 2.5 f; N = N₀kⁿ; live hold 60 s within 0.98–1.02, SCRAM if k > 1.05 for 2 s (calm, no explosion graphics). Seeded drift. Hook PW_CHAIN. */
(function(){const {el,btn,slider,stage}=CH8;let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function bank(box,live,st){const S=stage(box,900,340),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);let rods=50,drift=0,N=1000,hold=0,over=0,scram=0,hist=[];
 const f=()=>Math.max(0,Math.min(0.6,0.6-rods*0.004+drift));const sl=slider(row,'Rods in',0,100,0.5,rods,x=>x.toFixed(1)+'%',x=>rods=x);[-0.5,0.5].forEach(d=>btn(row,(d>0?'+':'−')+'0.5%','',()=>sl.set(Math.max(0,Math.min(100,rods+d)))));
 let hidden=false;document.addEventListener('visibilitychange',()=>hidden=document.hidden);
 S.loop(dt=>{if(hidden)return;const k=2.5*f();if(live&&!st.held){if(scram>0){scram-=dt;N=Math.max(50,N*0.97);if(scram<=0){drift=0;hold=0;sl.set(50)}}else{drift+=(rnd()-0.5)*dt*0.02;N=Math.max(1,Math.min(1e7,N*Math.pow(k,dt*5)));
   if(k>1.05){over+=dt;if(over>2){scram=3;over=0;sl.set(100)}}else over=0;if(k>=0.98&&k<=1.02){hold+=dt;if(hold>=60)st.held=true}else hold=0}}
  hist.push(Math.log10(N));if(hist.length>420)hist.shift();c.clearRect(0,0,900,340);for(let i=0;i<8;i++){c.fillStyle='#c9ced8';c.fillRect(40+i*36,30,16,rods*2.6)}
  c.strokeStyle='#4a5a70';c.strokeRect(360,20,520,300);c.fillStyle='rgba(93,255,176,.12)';c.fillRect(360,140,520,40);c.strokeStyle='#7ff0ff';c.lineWidth=2;c.beginPath();hist.forEach((v,i)=>{const x=360+i*1.23,y=320-v*42;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();c.lineWidth=1;
  c.fillStyle='#e5ecf6';c.font='15px sans-serif';if(scram>0)c.fillText('SCRAM: rods in. Count dropping. Try again.',380,50);if(live)c.fillText('HELD '+hold.toFixed(1)+' / 60 s',380,80);
  rd.textContent='RODS '+rods.toFixed(1)+'% · f '+f().toFixed(3)+' · k '+k.toFixed(3)+' · NEUTRONS '+Math.round(N)});
 return {get:()=>live?(st.held?'held':'not yet'):f().toFixed(3),rods:x=>sl.set(x),k:()=>2.5*f(),hold:()=>hold}}
const H={};
CH8.quiz('chain-root',{hook:'PW_CHAIN',missions:[
 {n:'Critical',t:'Each fission makes 2.5 neutrons; f is the share that cause another fission. Set the rods so <b>k = 1</b>.',sim:b=>bank(b,false,H),f:[{l:'',sim:1,a:()=>0.4,tol:0.005}],ok:'k = 1.000. Critical: steady, not dangerous. Just right.',v:'k = 2.5 × f. Solve for f.'},
 {n:'Slightly Over',t:'Start with 100 neutrons. After 100 generations at <b>k = 1.01</b>, how many? And at <b>k = 0.99</b>?',f:[{l:'k = 1.01',a:()=>270,chk:x=>x>=250&&x<=290},{l:'k = 0.99',a:()=>37,chk:x=>x>=33&&x<=40}],ok:'One percent over, a hundred steps: nearly three times as many.',v:'It’s multiplied, not added. Powers.'},
 {n:'Hold It',t:'Live: the core drifts. Keep k between <b>0.98 and 1.02</b> for 60 seconds.',sim:b=>bank(b,true,H),f:[{l:'',sim:1,a:()=>'held'}],chk:v=>v[0]==='held',ok:'Held for a minute. In 1942 they held it for minutes, then dropped the rods back in.',v:'That’s what the axe was for.'}],
 win:{msg:'ROD CONTROLLER ONLINE. CORE 5/7.',vera:'Critical means balanced. People use it to mean panic. Physicists don’t.'}});})();