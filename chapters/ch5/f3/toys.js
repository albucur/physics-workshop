/* V.3 toy "Motor Rhythm". You are the commutator: flip the current every half-turn when the coil lines up with the field (rotor at 90° and 270°).
   Tap within ±60 ms of the flip point: full torque for the next half-turn; ±60–150 ms: half torque; a missing flip: the torque reverses and brakes.
   dω/dt = 0.8·(1.15·target·f − ω) (friction ∝ speed). Three missed flips in a row: STALL (free restart, hold timer resets).
   L1 60 rpm (marker shown, hold ≥ 55 for 15 s) · L2 120 rpm (marker, ≥ 110 for 15 s) · L3 180 rpm dark (no marker, ≥ 165 for 10 s).
   Win: L1+L2+L3. Stars: 1 + (L3 with no stall) + (≥ 85 % on beat across all levels). Timing uses performance.now(). Sound off by default; every sound has a visual twin.
   Hook: window.PW_MOTOR. */
(function(){
 const {el,btn,canvas,missions,win,stars}=CH5, root=document.getElementById('motor-root');
 const W=900,H=420,LV=[{t:60,hold:55,dur:15,mark:true},{t:120,hold:110,dur:15,mark:true},{t:180,hold:165,dur:10,mark:false}];
 const FULL=60,HALF=150;
 const st={l:0,run:false,phi:0,w:0,f:0,flip:0,tapped:{},pend:null,miss:0,hold:0,stalled:false,stallL:[0,0,0],passed:[false,false,false],on:0,graded:0,early:0,flash:'',flashT:0,brushT:0,stars:0,sound:false,last:0,saidEarly:false,saidStall:false};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const rpm=()=>st.w/6, acc=()=>st.graded?Math.round(st.on/st.graded*100):0, L=()=>LV[st.l];
 function readout(){rd.textContent=Math.round(rpm())+' rpm · ON BEAT '+acc()+'% · HOLD '+st.hold.toFixed(1)+'s / '+L().dur+'s'+(st.stalled?' · STALL':'')}
 let ac=null;function click(hi){if(!st.sound)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=hi?2200:900;g.gain.value=hi?0.12:0.05;g.gain.exponentialRampToValueAtTime(0.0001,ac.currentTime+0.05);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+0.06)}catch(_){}}
 function start(i){if(i!=null)st.l=i;st.run=true;st.stalled=false;st.phi=0;st.w=0.6*L().t*6;st.f=0.6;st.flip=0;st.tapped={};st.pend=null;st.miss=0;st.hold=0;st.last=performance.now();return true}
 /* flip j sits at angle 90+180j */
 const fa=j=>90+180*j;
 function nextFlipIn(){if(!st.run||st.w<=0)return Infinity;let j=st.flip;while(fa(j)<=st.phi)j++;return (fa(j)-st.phi)/st.w*1000}
 function tap(){const now=performance.now();if(!st.run||st.stalled)return {grade:'idle',dt:null};
  step(now);let j=st.flip;while(fa(j)<=st.phi)j++;const tNext=(fa(j)-st.phi)/st.w*1000,tPrev=(st.phi-fa(j-1))/st.w*1000;
  let k=null,dt=null;if(j-1>=0&&!st.tapped[j-1]&&tPrev<=HALF&&tPrev<=tNext){k=j-1;dt=tPrev}else if(!st.tapped[j]&&tNext<=HALF){k=j;dt=-tNext}
  if(k==null){st.graded++;st.flash='OFF';st.flashT=now;return {grade:'off',dt:null}}
  const grade=Math.abs(dt)<=FULL?'on':dt<0?'early':'late';st.tapped[k]=grade;
  if(grade==='early')st.early++;
  if(k<j&&st.pend===k){st.f=grade==='on'?1:0.5;st.pend=null;st.miss=0;st.graded++;if(grade==='on')st.on++}
  st.flash=grade==='on'?'ON BEAT':grade.toUpperCase();st.flashT=now;if(grade==='on')click(true);
  return {grade,dt:Math.round(dt)}}
 function step(now){const dt=Math.min(0.05,(now-st.last)/1000);st.last=now;if(!st.run||st.stalled)return;
  const tgt=L().t*6;st.w+=0.8*(1.15*tgt*st.f-st.w)*dt;st.w=Math.max(0.3*tgt,st.w);const old=st.phi;st.phi+=st.w*dt;
  /* crossing a flip point: open its grading window */
  while(fa(st.flip)<=st.phi){const j=st.flip;st.brushT=now;click(false);
   if(st.tapped[j]){const g=st.tapped[j];st.f=g==='on'?1:0.5;st.miss=0;st.graded++;if(g==='on')st.on++}else{st.pend=j;st.f=0}st.flip++}
  /* window closed with no tap: the half-turn brakes */
  if(st.pend!=null&&(st.phi-fa(st.pend))/st.w*1000>HALF){st.pend=null;st.f=-0.6;st.miss++;st.graded++;st.flash='MISS';st.flashT=now;
   if(st.miss>=3){st.stalled=true;st.stallL[st.l]++;st.w=0;st.hold=0;st.flash='STALL';onStall&&onStall()}}
  if(!st.stalled){if(rpm()>=L().hold)st.hold+=dt;else st.hold=0;
   if(st.hold>=L().dur&&!st.passed[st.l]){st.passed[st.l]=true;m.mark(st.l);onPass&&onPass();check()}}}
 let wonOnce=false,onStall=null,onPass=null;
 function check(){if(st.passed.every(Boolean)&&!wonOnce){wonOnce=true;const s=1+(st.stallL[2]===0?1:0)+(acc()>=85?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>COIL DRIVE Mk I ONLINE.</b> Joints powered. Every motor in the suit is keeping time. '+stars(s)+'</p>';vsay(b,'One hundred eighty rpm, in the dark. Fine. You can keep time.');root.appendChild(b)}}
 function draw(ctx,now){ctx.clearRect(0,0,W,H);const cx=330,cy=210;ctx.textAlign='center';
  /* magnets */
  ctx.fillStyle='#c8323a';ctx.beginPath();ctx.arc(cx,cy,175,Math.PI*0.75,Math.PI*1.25);ctx.arc(cx,cy,140,Math.PI*1.25,Math.PI*0.75,true);ctx.fill();
  ctx.fillStyle='#c9ced8';ctx.beginPath();ctx.arc(cx,cy,175,-Math.PI*0.25,Math.PI*0.25);ctx.arc(cx,cy,140,Math.PI*0.25,-Math.PI*0.25,true);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='bold 16px sans-serif';ctx.fillText('N',cx-158,cy+6);ctx.fillStyle='#223';ctx.fillText('S',cx+158,cy+6);
  /* flip markers at 90° and 270° (top and bottom) */
  if(L().mark){[[cx,cy-128],[cx,cy+128]].forEach(([x,y])=>{ctx.fillStyle='rgba(93,255,176,.85)';ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill()});ctx.fillStyle='#9ff7c8';ctx.font='12px sans-serif';ctx.fillText('flip here',cx,cy-145)}
  /* rotor coil */
  const a=(st.phi-90)*Math.PI/180;ctx.save();ctx.translate(cx,cy);ctx.rotate(a);ctx.strokeStyle='#c87533';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,-118);ctx.lineTo(0,118);ctx.stroke();
  ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.arc(0,-118,12,0,7);ctx.fill();ctx.restore();
  /* split ring + brushes, brush spark = visual twin of the click */
  ctx.strokeStyle='#c9a227';ctx.lineWidth=6;ctx.beginPath();ctx.arc(cx,cy,26,a+0.2,a+Math.PI-0.2);ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,26,a+Math.PI+0.2,a+2*Math.PI-0.2);ctx.stroke();ctx.lineWidth=1;
  const sp=now-st.brushT<90;ctx.fillStyle=sp?'#fff6c0':'#555';ctx.fillRect(cx-46,cy-6,14,12);ctx.fillRect(cx+32,cy-6,14,12);
  /* speed gauge */
  const gx=720,gy=230,R=110,mx=L().t*1.4;ctx.strokeStyle='#2a3d66';ctx.lineWidth=14;ctx.beginPath();ctx.arc(gx,gy,R,Math.PI,2*Math.PI);ctx.stroke();
  const ha=Math.PI+Math.min(1,L().hold/mx)*Math.PI;ctx.strokeStyle='#5dffb0';ctx.beginPath();ctx.arc(gx,gy,R,ha,2*Math.PI);ctx.stroke();ctx.lineWidth=4;
  const na=Math.PI+Math.min(1,rpm()/mx)*Math.PI;ctx.strokeStyle='#ffb84a';ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+(R-8)*Math.cos(na),gy+(R-8)*Math.sin(na));ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#e5ecf6';ctx.font='bold 22px sans-serif';ctx.fillText(Math.round(rpm())+' rpm',gx,gy+34);ctx.font='12px sans-serif';ctx.fillStyle='#9fb4dc';ctx.fillText('green zone ≥ '+L().hold+' rpm',gx,gy+54);
  /* hold bar */
  ctx.strokeStyle='#567';ctx.strokeRect(610,320,220,16);ctx.fillStyle='#5dffb0';ctx.fillRect(610,320,220*Math.min(1,st.hold/L().dur),16);ctx.fillStyle='#9fb4dc';ctx.fillText('hold '+st.hold.toFixed(1)+' / '+L().dur+' s',720,352);
  /* flash */
  if(now-st.flashT<350&&st.flash){ctx.fillStyle=st.flash==='ON BEAT'?'#5dffb0':st.flash==='STALL'||st.flash==='MISS'?'#ff5a5a':'#ffb84a';ctx.font='bold 26px sans-serif';ctx.fillText(st.flash,cx,40)}
  if(st.stalled){ctx.fillStyle='rgba(6,11,24,.7)';ctx.fillRect(140,180,380,60);ctx.fillStyle='#ff5a5a';ctx.font='bold 15px sans-serif';ctx.fillText('STALL: three flips missed. The coil caught the magnet.',cx,215)}}
 let raf=null,kick=null;
 const m=missions(root,['60 RPM','120 RPM','180 RPM, DARK'],(i,body)=>{st.l=i;st.run=false;st.hold=0;cancelAnimationFrame(raf);
  const [cv,ctx]=canvas(body,W,H);cv.classList.add('nosel');
  const out=el('div',{class:'out'});
  const zone=el('button',{class:'tapzone',type:'button','aria-label':'Flip the current'},'TAP TO FLIP');body.appendChild(zone);
  const r=el('div',{class:'row'});body.appendChild(r);
  btn(r,st.passed[i]?'REPLAY':'START','primary',()=>{start(i);out.textContent=i===2?'No marker. Listen to it (or watch the brushes spark).':'Tap when the orange tip hits a green marker.';if(i===2)vsay(body,'No marker. Listen to it.');loop()});
  const sb=btn(r,'SOUND: OFF','',()=>{st.sound=!st.sound;sb.textContent='SOUND: '+(st.sound?'ON':'OFF')});if(st.sound)sb.textContent='SOUND: ON';
  body.appendChild(out);body.appendChild(el('p',{class:'small'},'A real motor flips its current with a split ring and two brushes (the commutator). Here you are the split ring. Space bar works too.'));
  onStall=()=>{out.innerHTML='<span class="bad">STALL: three flips missed. The coil caught the magnet.</span> START again (free).';if(!st.saidStall&&st.l===0){st.saidStall=true;vsay(body,'Flip when the coil lines up. Not when you feel like it.')}};
  onPass=()=>{out.innerHTML='<span class="ok">Tempo held. That\u2019s a motor.</span>'+(st.l<2?' Next tempo: M'+(st.l+2)+'.':'')};
  const hit=e=>{e.preventDefault();const res=tap();if(st.early>=6&&!st.saidEarly&&st.early>st.on/2){st.saidEarly=true;vsay(body,'You\u2019re rushing. Classic drummer.')}};
  zone.addEventListener('pointerdown',hit);
  function loop(){cancelAnimationFrame(raf);const fr=t=>{step(performance.now());draw(ctx,performance.now());readout();if(st.run&&!st.stalled&&m.cur()===i)raf=requestAnimationFrame(fr);else draw(ctx,performance.now())};raf=requestAnimationFrame(fr)}
  kick=loop;draw(ctx,performance.now());readout()});
 document.addEventListener('keydown',e=>{if(e.code==='Space'&&document.getElementById('s-toy')&&!document.getElementById('s-toy').hidden&&st.run){e.preventDefault();tap()}});
 m.go(0);
 window.PW_MOTOR={level:()=>st.l,go:i=>m.go(i),start:i=>{if(i!=null&&m.cur()!==i)m.go(i);const r=start(i);kick&&kick();return r},tap,rpm,stalled:()=>st.stalled,accuracy:acc,nextFlipIn,hold:()=>st.hold,passed:()=>st.passed.slice(),won:()=>wonOnce,stars:()=>st.stars,state:st};
})();
