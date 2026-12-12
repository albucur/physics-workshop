/* VII.4 toy "Photoelectric Gate" (v24 canvas sim). E = 1240/λ eV (BONUS form); sodium W = 2.36 eV (BONUS); I = bright%/100 × 1.6 nA if E > W. Hook PW_GATE. */
(function(){const {el,btn,slider,stage}=CH7,W=2.36;
const col=l=>l<380?'#b46cff':l<450?'#8a5cff':l<495?'#4aa8ff':l<570?'#4cff7a':l<590?'#ffe04a':l<620?'#ffa04a':'#ff4a4a';
function rig(box,o){const S=stage(box,900,380),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={l:700,b:50,gate:0,dots:[],maxb:0};
 const sl=slider(row,'Colour λ',250,700,5,700,x=>x+' nm',x=>st.l=x);[-5,5].forEach(d=>btn(row,(d>0?'+':'−')+'5 nm','',()=>sl.set(Math.max(250,Math.min(700,st.l+d)))));
 const sb=slider(row,'Brightness',0,100,1,50,x=>x+'%',x=>{st.b=x;st.maxb=Math.max(st.maxb,x)});
 const E=()=>1240/st.l,K=()=>Math.max(0,E()-W),I=()=>E()>W?st.b/100*1.6:0;
 S.loop(dt=>{const i=I();st.gate+=((i>=1?1:0)-st.gate)*Math.min(1,dt*2);if(i>0&&Math.random()<i*dt*20)st.dots.push({x:300,y:150+Math.random()*80});st.dots.forEach(d=>d.x+=dt*(60+K()*300));st.dots=st.dots.filter(d=>d.x<600);
  c.clearRect(0,0,900,380);c.strokeStyle='#8fd9b0';c.lineWidth=3;c.strokeRect(200,90,440,200);c.fillStyle='#c9ced8';c.fillRect(290,120,14,140);c.fillRect(600,120,14,140);
  const lc=col(st.l);c.globalAlpha=0.2+0.8*st.b/100;c.fillStyle=lc;if(st.l<380){c.save();c.setLineDash([6,6]);c.strokeStyle=lc;c.lineWidth=12;c.beginPath();c.moveTo(60,190);c.lineTo(290,190);c.stroke();c.restore()}else c.fillRect(60,180,230,20);c.globalAlpha=1;
  c.fillStyle='#ffd84a';c.beginPath();c.arc(50,190,22,0,7);c.fill();c.fillStyle='#7ff0ff';st.dots.forEach(d=>{c.beginPath();c.arc(d.x,d.y,4,0,7);c.fill()});
  c.fillStyle='#3a4256';c.fillRect(720,80-st.gate*0,30,220*(1-st.gate)+0);c.strokeStyle='#ffb84a';c.strokeRect(720,80,30,220);
  c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.fillText('lamp',35,235);c.fillText('sodium plate',250,310);c.fillText('collector',580,310);c.fillText(st.gate>0.9?'GATE OPEN':'gate',712,320);
  rd.textContent='λ '+st.l+' nm · PACKET '+E().toFixed(2)+' eV · EXIT FEE 2.36 eV · CURRENT '+I().toFixed(2)+' nA · KICK '+K().toFixed(2)+' eV'+(st.l>=650&&st.b>=100?' · Brightest red there is. Zero electrons. Every packet is too small.':'')});
 return {get:()=>String(o.m===1?I():K()),colour:x=>sl.set(x),bright:x=>sb.set(x),read:()=>({I:I(),K:K(),E:E()}),state:()=>st}}
CH7.quiz('gate-root',{hook:'PW_GATE',missions:[
 {n:'Open the Gate',t:'The gate needs <b>≥ 1.0 nA</b>. Start on red. Try full brightness first, then think about colour.',sim:b=>rig(b,{m:1}),f:[{l:'',sim:1,a:()=>1.2,chk:x=>x>=1}],ok:'Gate open. More light = more electrons, not faster ones.',v:'Brighter won’t help. Bigger packets will.'},
 {n:'Exact Kick',t:'Make electrons of exactly <b>0.74 ± 0.05 eV</b> (the stopping dial reads the kick).',sim:b=>rig(b,{m:2}),f:[{l:'',sim:1,a:()=>0.74,tol:0.05}],ok:'Kick 0.74 eV. Colour sets the kick.',v:'Brightness changes how many, not how hard.'},
 {n:'Find the Edge',t:'Slide the colour until emission just stops. Type the edge wavelength λ₀.',sim:b=>rig(b,{m:3}),f:[{l:'λ₀ =',u:'nm',a:()=>525,tol:10}],ok:'Edge at 525 nm. Below this colour, nothing, ever.',v:'Find where the current first goes to zero.'}],
 stars:st=>1+(st.wrong===0?1:0)+(st.wrong<2?1:0),
 win:{msg:'PHOTOCELL SKIN Mk I ONLINE. Einstein’s other 1905 paper, installed on your arms.',vera:'Classical physics said brightness. The meter said colour. The meter wins.'}})})();
