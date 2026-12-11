/* III.2 toy "Newton's Mountain". Earth R = 6371 km, launch r0 = 6671 km (a 300 km mountain), GM = 398600 km³/s².
   Horizontal launch speed v. Path: velocity Verlet, dt = 10 s simulated, fixed steps independent of frame rate; drawn quickly (≤ 6 s, SKIP).
   Scoring from orbit elements: ε = v²/2 − GM/r0, a = −GM/(2ε), e = |r0·v²/GM − 1|.
   M1 Skim the Peaks: e ≤ 0.02 and no ground hit. M2 Ellipse on Order: apogee 13,000 ± 300 km. 8 launches shared; reload resets (star lost).
   M3 Paper Planet: the toy's drift model is a simplification, drift(t) = k·m·sin(2π·t/30 + θ), truth m = 1.7, θ = 140°; pass RMS ≤ 12% of amplitude.
   Stars: 1 + (M1+M2 in ≤ 5 launches, no reload) + (M3 RMS ≤ 6%). Hook: window.PW_MOUNT. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH3, root=document.getElementById('mount-root');
 const GM=398600,RE=6371,R0=6671,VC=Math.sqrt(GM/R0),VESC=Math.sqrt(2*GM/R0);
 const W=900,H=620,CX=450,CY=310,S=150/RE;           // px per km
 const TRUE_M=1.7,TRUE_TH=140,K=1;
 const st={runs:8,used:0,reloaded:false,v:7.0,m1:false,m2:false,m3:false,m3best:null,crashSaid:false,escSaid:false,th:60,mass:1,told:false,last:null};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 function elements(v){const eps=v*v/2-GM/R0;const e=Math.abs(R0*v*v/GM-1);let apo,peri;
  if(eps>=0){apo=Infinity;peri=R0}else{const a=-GM/(2*eps);if(v<VC){apo=R0;peri=2*a-R0}else{peri=R0;apo=2*a-R0}}
  return {eps,e,apo,peri,hit:peri<RE,escape:eps>=0}}
 function path(v){let x=0,y=R0,vx=v,vy=0;const dt=10,pts=[[x,y]];let ang=0,prev=Math.PI/2,hit=false,down=0;
  const acc=(x,y)=>{const r=Math.hypot(x,y),f=-GM/(r*r*r);return [f*x,f*y]};let [ax,ay]=acc(x,y);
  for(let i=0;i<40000;i++){x+=vx*dt+.5*ax*dt*dt;y+=vy*dt+.5*ay*dt*dt;const [nx,ny]=acc(x,y);vx+=.5*(ax+nx)*dt;vy+=.5*(ay+ny)*dt;ax=nx;ay=ny;
   const r=Math.hypot(x,y),a=Math.atan2(y,x);let d=prev-a;if(d<-Math.PI)d+=2*Math.PI;if(d>Math.PI)d-=2*Math.PI;ang+=d;prev=a;
   if(i%3===0)pts.push([x,y]);if(r<RE){hit=true;down=ang*RE;pts.push([x,y]);break}
   if(ang>4*Math.PI||r>60000)break}
  return {pts,hit,down}}
 function evaluate(v){const o=elements(v),p=path(v);o.hit=p.hit;o.down=p.down;o.pts=p.pts;return o}
 function drawWorld(ctx,showRing){ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#e8f6ff';for(let i=0;i<60;i++){ctx.globalAlpha=.25+.5*((i*37)%10)/10;ctx.fillRect((i*149)%W,(i*83)%H,2,2)}ctx.globalAlpha=1;
  if(showRing){ctx.strokeStyle='#ffb84a';ctx.setLineDash([8,6]);ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,13000*S,0,7);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;
   ctx.strokeStyle='rgba(255,184,74,.35)';ctx.lineWidth=14;ctx.beginPath();ctx.arc(CX,CY,13000*S,Math.PI/2-.12,Math.PI/2+.12);ctx.stroke();ctx.lineWidth=1;
   ctx.fillStyle='#ffb84a';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('TARGET 13,000 km',CX,CY+13000*S+20)}
  const g=ctx.createRadialGradient(CX-40,CY-40,20,CX,CY,RE*S);g.addColorStop(0,'#4fa3e0');g.addColorStop(1,'#1d4f8a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(CX,CY,RE*S,0,7);ctx.fill();
  ctx.fillStyle='#3f8f5a';ctx.beginPath();ctx.arc(CX+30,CY+20,50,0,7);ctx.fill();
  ctx.fillStyle='#8b7355';ctx.beginPath();ctx.moveTo(CX-10,CY-RE*S+4);ctx.lineTo(CX,CY-R0*S);ctx.lineTo(CX+10,CY-RE*S+4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#c0c6d0';ctx.fillRect(CX-6,CY-R0*S-6,14,6)}
 const toPx=p=>[CX+p[0]*S,CY-p[1]*S];
 function drawPath(ctx,pts,n){ctx.strokeStyle='#3be3ff';ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<n&&i<pts.length;i++){const q=toPx(pts[i]);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}ctx.stroke();ctx.lineWidth=1;
  const q=toPx(pts[Math.min(n,pts.length)-1]);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(q[0],q[1],5,0,7);ctx.fill()}
 let animId=0;
 function animate(ctx,ring,o,done){const id=++animId;const N=o.pts.length,T=Math.min(6000,Math.max(1200,N*4));const t0=performance.now();
  (function f(){if(id!==animId)return;const t=Math.min(1,(performance.now()-t0)/T);drawWorld(ctx,ring);drawPath(ctx,o.pts,Math.max(2,Math.round(N*t)));
   if(t<1)requestAnimationFrame(f);else done&&done()})();return ()=>{if(id!==animId)return;animId++;drawWorld(ctx,ring);drawPath(ctx,o.pts,N);done&&done()}}
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 function readout(){rd.textContent=m.cur()<2?'LAUNCHES LEFT '+st.runs+' · SPEED '+st.v.toFixed(2)+' km/s':'PAPER PLANET · UNLIMITED TRIES'}
 function verdict(o){
  if(o.escape)return {t:'<span class="bad">It\u2019s not coming back. That\u2019s escape speed. Mission failed, technically.</span>',v:st.escSaid?null:(st.escSaid=true,'Congratulations. You\u2019ve lost the cannonball forever.')};
  if(o.hit)return {t:'<span class="bad">Landed '+Math.round(o.down).toLocaleString('en-US')+' km downrange. Faster.</span>',v:st.crashSaid?null:(st.crashSaid=true,'Faster. The Earth has to curve away before the ball lands.')};
  const parts=[];
  if(o.e<=.02)parts.push('<span class="ok">Circular. The ground falls away exactly as fast as the shot falls. You built a satellite in 1687.</span>');
  if(Math.abs(o.apo-13000)<=300)parts.push('<span class="ok">Apogee '+Math.round(o.apo).toLocaleString('en-US')+' km. Ordered and delivered.</span>');
  if(!parts.length){if(o.e>.02&&st.v>VC)parts.push('That\u2019s an ellipse: too fast for a circle. Ease off. Apogee <b>'+Math.round(o.apo).toLocaleString('en-US')+' km</b>.');else parts.push('Low loop: perigee <b>'+Math.round(o.peri).toLocaleString('en-US')+' km</b> from the centre. A touch faster.')}
  return {t:parts.join(' ')}}
 function fire(v){if(v!=null){st.v=+v;if(spd)spd.set(st.v)}
  if(st.runs<=0)return {blocked:true};st.runs--;st.used++;const o=evaluate(st.v);st.last=o;
  if(!o.hit&&!o.escape&&o.e<=.02&&!st.m1){st.m1=true;m.mark(0)}
  if(!o.hit&&!o.escape&&Math.abs(o.apo-13000)<=300&&!st.m2){st.m2=true;m.mark(1)}
  readout();check();return {hit:o.hit,e:o.e,apogee:o.apo,escape:o.escape,down:o.down}}
 function reload(){st.runs=8;st.reloaded=true;readout()}
 /* M3 drift model (toy simplification, see header) */
 const YRS=[];for(let t=0;t<=40;t+=1)YRS.push(t);
 const drift=(t,m,th)=>K*m*Math.sin(2*Math.PI*t/30+th*Math.PI/180);
 const DATA=YRS.map(t=>drift(t,TRUE_M,TRUE_TH));const AMP=K*TRUE_M;
 function rms(th,mm){let s=0;YRS.forEach((t,i)=>{const d=drift(t,mm,th)-DATA[i];s+=d*d});return Math.sqrt(s/YRS.length)/AMP}
 function try3(){const r=rms(st.th,st.mass);if(st.m3best===null||r<st.m3best)st.m3best=r;if(r<=.12&&!st.m3){st.m3=true;m.mark(2);check()}return r}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3&&!wonOnce){wonOnce=true;const s=1+((st.used<=5&&!st.reloaded)?1:0)+((st.m3best!==null&&st.m3best<=.06)?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>ORBITAL GUIDANCE Mk I ONLINE.</b> '+stars(s)+'</p>';vsay(b,'Apple, Moon, cannon, Neptune. Same rule every time.');root.appendChild(b)}}
 let spd=null;
 const m=missions(root,['SKIM THE PEAKS','ELLIPSE ON ORDER','PAPER PLANET'],(i,body)=>{animId++;spd=null;
  if(i<2){const [cv,ctx]=canvas(body,W,H);const ring=i===1;drawWorld(ctx,ring);if(st.last&&!st.last.escape)drawPath(ctx,st.last.pts,st.last.pts.length);
   body.appendChild(el('p',{class:'lead'},i===0?'Fire sideways from the peak. Find the speed where the shot falls all the way round and never lands: a near-perfect circle.':'Deliver the shot to the dashed amber ring: apogee 13,000 km from Earth\u2019s centre, give or take 300.'));
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   const nud=d=>{spd.set(Math.max(0,Math.min(11,Math.round((spd.get()+d)*100)/100)))};
   btn(r,'◀','',()=>nud(-.05));spd=slider(r,'Speed',0,11,.05,st.v,v=>v.toFixed(2)+' km/s',v=>{st.v=v;readout()});spd.input.style.minWidth='260px';btn(r,'▶','',()=>nud(.05));
   let skip=null;
   btn(r,'FIRE','primary',()=>{const res=fire();if(res.blocked){out.innerHTML='<span class="bad">Out of shots. Tap RELOAD: the mountain crew brings eight more (the speed star is lost).</span>';return}
    const o=st.last,vd=verdict(o);out.innerHTML='…';skip=animate(ctx,ring,o,()=>{out.innerHTML=vd.t;if(vd.v)vsay(body,vd.v)})});
   btn(r,'SKIP','',()=>skip&&skip());btn(r,'RELOAD','',reload);body.appendChild(out)}
  else{const [cv,ctx]=canvas(body,W,440);const OX=230,OY=220,OR=160;
   body.insertBefore(el('p',{class:'lead'},'Uranus keeps running ahead of schedule, then behind (dots). Drag the ghost planet around the outer ring and set its mass until your drift line matches the dots.'),cv);
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});let shown=false,pend=false;
   function plot(){pend=false;ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(OX,OY,12,0,7);ctx.fill();
    ctx.strokeStyle='#567';ctx.beginPath();ctx.arc(OX,OY,95,0,7);ctx.stroke();ctx.fillStyle='#7dd3fc';ctx.beginPath();ctx.arc(OX+95,OY,7,0,7);ctx.fill();
    ctx.fillStyle='#9fb4dc';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('URANUS',OX+95,OY+22);
    ctx.strokeStyle='rgba(255,184,74,.6)';ctx.setLineDash([6,6]);ctx.beginPath();ctx.arc(OX,OY,OR,0,7);ctx.stroke();ctx.setLineDash([]);
    const a=st.th*Math.PI/180,gx=OX+OR*Math.cos(a),gy=OY-OR*Math.sin(a);ctx.globalAlpha=.75;ctx.fillStyle='#3be3ff';ctx.beginPath();ctx.arc(gx,gy,8+4*st.mass,0,7);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle='#3be3ff';ctx.fillText('GHOST',gx,gy-18-4*st.mass);
    if(shown){const b=TRUE_TH*Math.PI/180,tx=OX+OR*Math.cos(b),ty=OY-OR*Math.sin(b);ctx.fillStyle='#5b8cff';ctx.beginPath();ctx.arc(tx,ty,13,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillText('NEPTUNE',tx,ty+30)}
    const x0=470,y0=360,gw=400,gh=260,ym=y0-gh/2,sc=gh/2/3.2;ctx.strokeStyle='#567';ctx.strokeRect(x0,y0-gh,gw,gh);ctx.beginPath();ctx.moveTo(x0,ym);ctx.lineTo(x0+gw,ym);ctx.stroke();
    ctx.fillStyle='#9fb4dc';ctx.textAlign='left';ctx.fillText('drift: ahead (+) / behind (−) · 40 years',x0,y0-gh-8);ctx.fillText('0 yr',x0,y0+16);ctx.textAlign='right';ctx.fillText('40 yr',x0+gw,y0+16);
    ctx.fillStyle='#ffb84a';YRS.forEach((t,i)=>{ctx.beginPath();ctx.arc(x0+t/40*gw,ym-DATA[i]*sc,3.5,0,7);ctx.fill()});
    ctx.strokeStyle='#3be3ff';ctx.lineWidth=2;ctx.beginPath();for(let t=0;t<=40;t+=.25)ctx.lineTo(x0+t/40*gw,ym-drift(t,st.mass,st.th)*sc);ctx.stroke();ctx.lineWidth=1;
    const e=try3();out.innerHTML='Fit error <b>'+(e*100).toFixed(0)+'%</b> of the wobble'+(st.m3?' · <span class="ok">Planet found on paper. Le Verrier and Adams, 1846. You, just now.</span>':' · aim for 12% or less');
    const ang=Math.abs(((st.th-TRUE_TH)%360+540)%360-180);if(!st.m3&&!st.told&&ang<=12&&Math.abs(st.mass-TRUE_M)>.35){st.told=true;vsay(body,'Your ghost is in the right sky, wrong weight.')}}
   const req=()=>{if(!pend){pend=true;requestAnimationFrame(plot)}};
   let drag=false;const setA=ev=>{const b=cv.getBoundingClientRect(),x=(ev.clientX-b.left)*W/b.width,y=(ev.clientY-b.top)*H/b.height;st.th=((Math.atan2(OY-y,x-OX)*180/Math.PI)+360)%360;req()};
   cv.style.touchAction='none';cv.addEventListener('pointerdown',ev=>{const b=cv.getBoundingClientRect(),x=(ev.clientX-b.left)*W/b.width;if(x<460){drag=true;cv.setPointerCapture(ev.pointerId);setA(ev)}});
   cv.addEventListener('pointermove',ev=>{if(drag)setA(ev)});cv.addEventListener('pointerup',()=>drag=false);
   slider(r,'Ghost mass',.5,3,.05,st.mass,v=>v.toFixed(2)+'×',v=>{st.mass=v;req()});
   slider(r,'Angle',0,359,1,Math.round(st.th),v=>v+'°',v=>{st.th=v;req()});
   btn(r,'POINT TELESCOPE','primary',()=>{if(!st.m3){out.innerHTML+=' · <span class="bad">Match the dots first.</span>';return}shown=true;plot()});
   body.appendChild(out);plot()}
  readout()});
 m.go(0);
 window.PW_MOUNT={fire,launches:()=>st.runs,drift:(theta,mm)=>{st.th=theta;st.mass=mm;const r=try3();if(m.cur()===2)m.go(2);return r},won:()=>wonOnce,stars:()=>st.stars||0,state:st,VC,VESC};
})();
