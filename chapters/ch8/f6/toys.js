/* VIII.6 toy "Magnetic Bottle" (v25). r = mv/(qB); deuteron v ≈ 1.1×10⁶ m/s (BONUS) → 2.3 cm at 1 T; 2.3 T for r < 1 cm. Live hold 30 s with coil + twist. Hook PW_BOTTLE. */
(function(){const {el,btn,slider,stage}=CH8;let seed=5;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function torus(box,live,st){const S=stage(box,900,360),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);let B=1,tw=0,x=0,y=0,vx=0,vy=0,t=0,hold=0,cool=0,minGap=1;
 slider(row,'Coil',0.5,4,0.05,B,v=>v.toFixed(2)+' T',v=>B=v);const tws=slider(row,'Twist',-1,1,0.02,0,v=>v.toFixed(2),v=>tw=v);
 S.loop(dt=>{t+=dt;const r=2.3/B;if(live&&!st.held){if(cool>0){cool-=dt;x*=0.9;y*=0.9}else{vx+=(rnd()-0.5)*dt*3+0.4*dt*Math.sin(t*0.7);vy+=(rnd()-0.5)*dt*3-tw*dt*1.2+0.5*dt*Math.cos(t*0.5);vx*=0.98;vy*=0.98;x+=vx*dt*20/B;y+=vy*dt*20/B;
   const g=1-Math.hypot(x,y)/100;minGap=Math.min(minGap,g);if(g<=0){cool=2;x=y=vx=vy=0;hold=0}else{hold+=dt;if(hold>=30)st.held=true}}}
  c.clearRect(0,0,900,360);c.strokeStyle='#c9ced8';c.lineWidth=6;c.beginPath();c.arc(250,180,140,0,7);c.stroke();c.lineWidth=1;c.fillStyle='rgba(255,184,74,.25)';c.beginPath();c.arc(250+x*1.4,180+y*1.4,30,0,7);c.fill();
  for(let i=0;i<10;i++){const a=t*8+i;c.fillStyle='#7ff0ff';c.beginPath();c.arc(250+x*1.4+Math.cos(a)*Math.min(40,r*12)+Math.sin(i)*10,180+y*1.4+Math.sin(a)*Math.min(40,r*12)+Math.cos(i)*10,3,0,7);c.fill()}
  const gap=Math.max(0,1-Math.hypot(x,y)/100);c.fillStyle='#18263a';c.fillRect(520,160,340,24);c.fillStyle=gap>0.2?'#5dffb0':'#ffb84a';c.fillRect(520,160,340*gap,24);c.fillStyle='#e5ecf6';c.font='15px sans-serif';c.fillText('wall gap',520,150);if(cool>0)c.fillText('Touched the wall: plasma cooled. Reheating…',520,220);if(live)c.fillText('HELD '+hold.toFixed(1)+' / 30 s',520,250);
  rd.textContent='B '+B.toFixed(2)+' T · RADIUS '+r.toFixed(2)+' cm · WALL GAP '+Math.round(gap*100)+'%'});
 return {get:()=>live?(st.held?'held':'not yet'):String(B),state:()=>({x,y,hold})}}
const H={};
CH8.quiz('bottle-root',{hook:'PW_BOTTLE',missions:[
 {n:'Circle Size',t:'A deuteron (m = 3.34×10⁻²⁷ kg, q = 1.6×10⁻¹⁹ C) at 10⁸ K moves at about 1.1×10⁶ m/s. In B = 1 T, what is its circle radius?',sim:b=>torus(b,false,H),f:[{l:'r =',u:'cm',a:()=>2.3,tol:0.2}],ok:'2.3 cm circles. A magnetic leash.',v:'r = mv ÷ qB. Then metres → cm.'},
 {n:'Tight Enough',t:'The chamber needs r below 1 cm. Minimum field? Then: an electron at the same temperature circles…',f:[{l:'B =',u:'T',a:()=>2.3,tol:0.1},{l:'Electron circle',opts:['—','bigger','smaller'],ans:'smaller'}],ok:'2.3 tesla: under a centimetre. The wall stays cold.',v:'Lighter means a tighter circle. Look at the m.'},
 {n:'Hold It',t:'Live: the plasma drifts and kinks. Use coil and twist to keep it off the wall for 30 seconds.',sim:b=>torus(b,true,H),f:[{l:'',sim:1,a:()=>'held'}],chk:v=>v[0]==='held',ok:'Held for 30 seconds. The real ones aim for much longer.',v:'It wriggles. Every plasma does. That’s why it’s hard.'}],
 win:{msg:'STAR CORE ONLINE. CORE 6/7.',vera:'The Sun uses gravity for a bottle. You get magnets.'}});})();