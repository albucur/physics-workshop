/* VI.1 toy "River Launch Race" (v23 sims). Top-down river: leg L = 100 m, boat 5 m/s in the water, river v. t_up = 40/(1−v²/25) s, t_across = 40/√(1−v²/25) s; v ≥ 5: LOST.
   Race clock runs 10× real time. Cogwheel: 500 teeth, wheels 10 km apart, offset half a tooth: light passes at odd multiples of 1,800 rpm (±60 rpm glow), c = 2·N·D·f.
   Pass/star logic: CH6.quiz (ch6lib.js). Hook: window.PW_RIVER (+ .sim() for the live sim). */
(function(){const {el,btn,slider,stage}=CH6,V=5,LEG=100;
const tu=v=>v>=V?Infinity:40/(1-v*v/25),tc=v=>v>=V?Infinity:40/Math.sqrt(1-v*v/25);
function river(box,o){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={v:o.v,t:0,run:false,races:0,res:null,flow:0};let dial=null;
 if(o.dial)dial=slider(row,o.dial,0,6,0.1,o.d0==null?2:o.d0,x=>x.toFixed(1)+' m/s',x=>{if(!o.hidden){st.v=x;st.run=false;st.res=null;st.t=0;txt()}});
 const rb=btn(row,'▶ RACE','primary',()=>race());
 function txt(){const r=st.res;if(o.hidden){rd.textContent='RACES LEFT '+(o.max-st.races)+(r&&!st.run?' · DIFFERENCE '+(isFinite(r.diff)?r.diff.toFixed(2)+' s':'LOST'):'')+(dial?' · YOUR DIAL '+dial.get().toFixed(1)+' m/s':'');return}
  rd.textContent='RIVER '+st.v.toFixed(1)+' m/s · UP '+(r?(isFinite(r.tu)?r.tu.toFixed(1)+' s':'LOST'):'?')+' · ACROSS '+(r?(isFinite(r.tc)?r.tc.toFixed(1)+' s':'LOST'):'?')}
 function race(){if(o.max&&st.races>=o.max){rd.textContent='No races left. Michelson didn’t get unlimited races either. Set the dial.';return null}
  st.races++;st.t=0;st.run=true;st.res={tu:tu(st.v),tc:tc(st.v)};st.res.diff=st.res.tu-st.res.tc;txt();return st.res}
 const DX=640,BY=330,TY=130,PX=2.5,PY=2;
 function upPos(t){const v=st.v;if(v>=V)return {x:DX-(V-v)*t*PX,done:false,lost:true};const t1=LEG/(V-v),t2=t1+LEG/(V+v);
  if(t<t1)return {x:DX-(V-v)*t*PX};if(t<t2)return {x:DX-250+(V+v)*(t-t1)*PX};return {x:DX,done:true}}
 function acPos(t){const v=st.v;if(v>=V)return {y:BY,lost:true};const u=Math.sqrt(V*V-v*v),leg=LEG/u;if(t<leg)return {y:BY-u*t*PY,a:1};if(t<2*leg)return {y:TY+u*(t-leg)*PY,a:-1};return {y:BY,done:true}}
 function boat(x,y,ang,col){c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=col;c.beginPath();c.moveTo(16,0);c.lineTo(-12,-8);c.lineTo(-12,8);c.closePath();c.fill();c.restore()}
 S.loop((dt)=>{st.flow+=dt*st.v*PX*(o.hidden?1:1);if(st.run){st.t+=dt*10;const m=Math.max(isFinite(st.res.tu)?st.res.tu:60,isFinite(st.res.tc)?st.res.tc:60);if(st.t>m+1){st.run=false;txt();o.onDone&&o.onDone(st.res)}}
  c.clearRect(0,0,900,420);c.fillStyle='#2f5a3a';c.fillRect(0,0,900,TY-8);c.fillRect(0,BY+8,900,420-BY-8);c.fillStyle='#0f3d6e';c.fillRect(0,TY-8,900,BY-TY+16);
  c.strokeStyle='rgba(160,220,255,.45)';c.lineWidth=2;for(let k=0;k<7;k++)for(let j=0;j<9;j++){const x=((j*110+st.flow*4)%990)-60,y=TY+12+k*30;c.beginPath();c.moveTo(x,y);c.lineTo(x+18+st.v*4,y);c.lineTo(x+12+st.v*4,y-4);c.stroke()}
  c.fillStyle='#ffb84a';c.beginPath();c.arc(DX-250,BY-40,9,0,7);c.fill();c.fillStyle='#c9ced8';c.fillRect(DX-8,BY+8,40,18);c.fillRect(760,BY+8,40,18);c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.textAlign='center';
  c.fillText('buoy (100 m upstream)',DX-250,BY-58);c.fillText('dock',DX+12,BY+44);c.fillText('far bank',780,TY-16);c.fillText('current →'+(o.hidden?' (hidden speed)':''),120,TY-16);
  const t=st.run||st.res?st.t:0,up=st.res?upPos(t):{x:DX},ac=st.res?acPos(t):{y:BY};
  boat(Math.max(-20,Math.min(920,up.x)),BY-40,up.x<DX-1&&st.res&&t<LEG/(V-st.v)?Math.PI:0,'#ff5a5a');
  const drift=st.v<V?Math.atan2(st.v,Math.sqrt(V*V-st.v*st.v)):0;boat(780,ac.y,(ac.a===-1?Math.PI/2:-Math.PI/2)+(ac.a===-1?drift:-drift),'#5dffb0');
  const tt=x=>isFinite(x)?Math.min(st.t,x).toFixed(1)+' s':'LOST';c.textAlign='left';c.font='bold 16px sans-serif';
  c.fillStyle='#ff9a9a';c.fillText('UPSTREAM & BACK '+(st.res?(o.hidden&&st.run?'…':tt(st.res.tu)):'—'),20,400);c.fillStyle='#9fffd0';c.fillText('ACROSS & BACK '+(st.res?(o.hidden&&st.run?'…':tt(st.res.tc)):'—'),480,400);
  if(up.lost&&st.res){c.fillStyle='#ff5a5a';c.font='bold 22px sans-serif';c.fillText('LOST: the upstream boat is going backwards.',220,70)}});
 txt();return {get:j=>String(dial?dial.get():st.v),race,set(v){if(dial)dial.set(v)},state:()=>st}}
function wheel(box){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={rpm:0,ang:0,first:null};const lit=r=>{let b=0;for(let k=1;k<12;k+=2)b=Math.max(b,1-Math.abs(r-1800*k)/60);return Math.max(0,b)};
 const sl=slider(row,'Wheel speed',0,10000,10,0,x=>x.toLocaleString('en-US')+' rpm',x=>{st.rpm=x;if(lit(x)>0.5&&st.first==null)st.first=x;rd.textContent=x.toLocaleString('en-US')+' rpm · '+(lit(x)>0.5?'LIGHT GETS THROUGH':lit(x)>0?'flicker…':'blocked by a tooth')});sl.input.style.minWidth='300px';
 [-100,-10,10,100].forEach(d=>btn(row,(d>0?'+':'−')+Math.abs(d),'',()=>sl.set(Math.max(0,Math.min(10000,st.rpm+d)))));
 function gear(x,y,a,blur){c.save();c.translate(x,y);c.strokeStyle='#c9ced8';c.fillStyle='#3a4256';c.beginPath();c.arc(0,0,92,0,7);c.fill();
  if(blur>0.6){c.fillStyle='rgba(201,206,216,.45)';c.beginPath();c.arc(0,0,110,0,7);c.arc(0,0,92,0,7,true);c.fill()}else{c.rotate(a);c.fillStyle='#c9ced8';for(let k=0;k<48;k++){c.rotate(Math.PI*2/48);c.fillRect(92,-4,18,8)}}c.restore()}
 S.loop(dt=>{st.ang+=st.rpm/60*2*Math.PI*dt;const b=lit(st.rpm);c.clearRect(0,0,900,420);
  c.fillStyle='#ffd84a';c.fillRect(30,160,40,40);c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.textAlign='center';c.fillText('lamp',50,225);
  c.strokeStyle='rgba(255,216,74,.9)';c.lineWidth=6;c.beginPath();c.moveTo(70,180);c.lineTo(250,180);c.stroke();
  c.strokeStyle='rgba(255,216,74,'+(0.08+0.9*b)+')';c.beginPath();c.moveTo(250,180);c.lineTo(650,180);c.stroke();
  gear(250,270,st.ang,st.rpm>300?1:0);gear(650,270,st.ang+Math.PI/48,st.rpm>300?1:0);c.strokeStyle='#8d93a3';c.lineWidth=4;c.beginPath();c.moveTo(250,270);c.lineTo(420,270);c.moveTo(480,270);c.lineTo(650,270);c.stroke();
  c.fillStyle='#e5ecf6';c.fillText('≈ 10 km shaft (break)',450,300);c.font='bold 22px sans-serif';c.fillText('⫽',450,278);
  c.fillStyle='rgba(93,255,176,'+(0.15+0.85*b)+')';c.beginPath();c.arc(800,180,30,0,7);c.fill();c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.fillText('detector',800,232);
  c.fillText('teeth offset half a tooth on the second wheel; fast spin drawn as a blur (no strobe)',450,400)});
 sl.set(0);return {get:j=>j===0?String(st.rpm):'',set:x=>sl.set(x),lit:()=>lit(st.rpm)}}
CH6.quiz('river-root',{hook:'PW_RIVER',missions:[
 {n:'Call the Race',t:'Leg 100 m, each launch does 5 m/s through the water, river 3 m/s. Still water: 40 s each. Predict both return times, then press RACE to watch.',sim:(b)=>river(b,{v:3}),f:[{l:'Upstream and back',u:'s',a:()=>62.5,tol:2},{l:'Across and back',u:'s',a:()=>50,tol:2}],ok:'Across wins by 12.5 s. Fighting the current costs more than riding it pays back.',v:'Upstream costs more than downstream gives. Check it.'},
 {n:'Feel the Current',gen:()=>({v:Math.round((1.5+Math.random()*2.5)*10)/10}),t:'The river speed is hidden. Run up to 3 races: you only see the TIME DIFFERENCE between the boats. Set the dial to the current. (This is the Michelson–Morley question, with boats.)',sim:(b,p)=>river(b,{v:p.v,hidden:true,max:3,dial:'Your river-speed dial'}),f:[{l:'River speed',sim:true,a:p=>p.v,tol:0.1}],ok:'You felt the river with two stopwatches.',v:'Try a speed in your head, compute both times, compare the difference.'},
 {n:'Point of No Return',t:'Find the lowest river speed at which the upstream boat never comes back. Race at different speeds.',sim:(b)=>river(b,{v:2,dial:'River speed',d0:2}),f:[{l:'River speed',sim:true,a:()=>5,tol:0.05}],ok:'LOST at 5.0 m/s: the boat just treads water. For light, the “river” would have to flow at light speed.',v:'When can the boat no longer gain ground against the water?'},
 {n:'Cogwheel Chopper',t:'Two 500-tooth wheels on one shaft, 10.0 km apart, offset half a tooth (Gamow’s version). Spin up until the detector lights: find the LOWEST pass speed, then type the speed of light from c = 2·N·D·f.',sim:(b)=>wheel(b),f:[{l:'Lowest pass speed',sim:true,a:()=>1800,tol:30},{l:'Speed of light',u:'km/s',a:()=>300000,rel:0.03}],ok:'Light gets through at 1,800 rpm. That makes c ≈ 300,000 km/s.',v:'5,400 works too, but it’s not the first one. Slow down.'}],
 win:{msg:'LIGHT RANGER Mk I ONLINE. Ping, wait, halve, multiply.',vera:'You measured light with a toothed wheel. Fizeau did it with a hill and a lot of patience.'}});
})();
