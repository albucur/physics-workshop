/* VI.4 toy "Cone Dispatcher" (v23 sims). Spacetime map: time up (hours), distance sideways (light-hours), c = 1, cone lines at 45°.
   M1: drag eight event tokens into FUTURE / PAST / ELSEWHERE bins (pointer events, 44 px targets). M2: observer speed tilts the Minkowski axes; Δt′ = γ(Δt − βΔx); lunch→party flips above β = 3/5.33.
   M3: pick a pair, sweep the slider, type the flip speed (Δt/Δx) or 0 if it never flips. Hook: window.PW_CONE (+ .sim()). */
(function(){const {el,btn,slider,stage}=CH6,O=['future','past','elsewhere'];
const EV=[['A',2,1,'future'],['B',-3,1,'past'],['C',1,4,'elsewhere'],['D',5,5,'future'],['E',-2,-6,'elsewhere'],['F',-4,-2,'past'],['G',0.5,-3,'elsewhere'],['H',6,-2,'future']];
const OX=270,OY=220,SC=30,PX=x=>OX+x*SC,PY=t=>OY-t*SC;
function axes(c,b){c.strokeStyle='#4a5878';c.lineWidth=1;for(let k=-8;k<=8;k++){c.beginPath();c.moveTo(PX(k),20);c.lineTo(PX(k),410);c.stroke()}for(let k=-6;k<=6;k++){c.beginPath();c.moveTo(20,PY(k));c.lineTo(520,PY(k));c.stroke()}
 c.fillStyle='rgba(59,227,255,.10)';c.beginPath();c.moveTo(OX,OY);c.lineTo(OX-200,OY-200);c.lineTo(OX+200,OY-200);c.fill();c.beginPath();c.moveTo(OX,OY);c.lineTo(OX-200,OY+200);c.lineTo(OX+200,OY+200);c.fill();
 c.strokeStyle='#ffd84a';c.lineWidth=2;c.beginPath();c.moveTo(OX-200,OY-200);c.lineTo(OX+200,OY+200);c.moveTo(OX+200,OY-200);c.lineTo(OX-200,OY+200);c.stroke();
 c.strokeStyle='#e5ecf6';c.lineWidth=2;c.beginPath();c.moveTo(OX,410);c.lineTo(OX,20);c.moveTo(20,OY);c.lineTo(520,OY);c.stroke();
 if(b){c.strokeStyle='#5dffb0';c.setLineDash([8,6]);c.beginPath();c.moveTo(OX-190*b,OY+190);c.lineTo(OX+190*b,OY-190);c.moveTo(OX-240,OY+240*b);c.lineTo(OX+240,OY-240*b);c.stroke();c.setLineDash([])}
 c.fillStyle='#e5ecf6';c.font='13px sans-serif';c.textAlign='center';c.fillText('time ↑ (h)',OX,16);c.fillText('distance → (light-h)',470,OY+16);c.fillText('HERE-NOW',OX+38,OY-6);c.fillStyle='#ffd84a';c.fillText('light',OX+215,OY-205)}
function sorter(box){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);
 const B=[['future',560,30],['past',560,150],['elsewhere',560,270]],tok=EV.map((e,i)=>({id:e[0],x:560+(i%8)*40,y:400,bin:''}));let drag=null;tok.forEach((t,i)=>{t.x=560+16+(i%4)*80;t.y=i<4?390:390});
 tok.forEach((t,i)=>{t.home=[580+(i%4)*76,i<4?396-0:396];t.x=t.home[0];t.y=t.home[1]-(i<4?0:0)});
 // tray: two rows under the bins? use a strip at the very bottom of the bins column
 tok.forEach((t,i)=>{t.home=[580+(i%4)*76,i<4?380:410-0];});
 tok.forEach((t,i)=>{t.home=[575+(i%8)*40,400];t.x=t.home[0];t.y=t.home[1]});
 const binOf=(x,y)=>{for(const [n,bx,by] of B)if(x>=bx&&x<=bx+320&&y>=by&&y<=by+110)return n;return ''};
 function layout(){B.forEach(([n,bx,by])=>{const ins=tok.filter(t=>t.bin===n);ins.forEach((t,k)=>{if(t!==drag){t.x=bx+36+(k%6)*48;t.y=by+62+Math.floor(k/6)*36}})});tok.filter(t=>!t.bin&&t!==drag).forEach(t=>{t.x=t.home[0];t.y=t.home[1]})}
 S.cv.addEventListener('pointerdown',e=>{const p=S.P(e);drag=tok.find(t=>Math.hypot(t.x-p.x,t.y-p.y)<24)||null;if(drag){S.cv.setPointerCapture(e.pointerId)}});
 S.cv.addEventListener('pointermove',e=>{if(!drag)return;const p=S.P(e);drag.x=p.x;drag.y=p.y});
 S.cv.addEventListener('pointerup',e=>{if(!drag)return;drag.bin=binOf(drag.x,drag.y);drag=null;layout();txt()});
 function txt(){rd.textContent='SORTED '+tok.filter(t=>t.bin).length+'/8 · drag each lettered token into a bin'}
 S.loop(()=>{c.clearRect(0,0,900,420);axes(c,0);EV.forEach(e=>{c.fillStyle='#ff9a5a';c.beginPath();c.arc(PX(e[2]),PY(e[1]),7,0,7);c.fill();c.fillStyle='#fff';c.font='bold 13px sans-serif';c.fillText(e[0],PX(e[2])+12,PY(e[1])-8)});
  B.forEach(([n,bx,by])=>{c.strokeStyle=n==='future'?'#3be3ff':n==='past'?'#ffb84a':'#b48cff';c.lineWidth=2;c.strokeRect(bx,by,320,110);c.fillStyle=c.strokeStyle;c.font='bold 15px sans-serif';c.textAlign='left';c.fillText(n.toUpperCase(),bx+10,by+22);c.textAlign='center'});
  tok.forEach(t=>{c.fillStyle=t===drag?'#ffd84a':'#1d3463';c.strokeStyle='#e5ecf6';c.beginPath();c.arc(t.x,t.y,18,0,7);c.fill();c.stroke();c.fillStyle=t===drag?'#021a22':'#fff';c.font='bold 15px sans-serif';c.fillText(t.id,t.x,t.y+5)})});
 layout();txt();return {get:j=>tok[j].bin,drop(id,b){const t=tok.find(x=>x.id===id);t.bin=b;layout();txt()}}}
function flipper(box,o){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const P=o.pairs,st={b:0,j:0};const sl=slider(row,'Observer speed',0,0.99,0.005,0,x=>x.toFixed(3)+'c',x=>{st.b=x;txt()});sl.input.style.minWidth='280px';
 if(P.length>1)P.forEach((p,j)=>btn(row,'PAIR '+p[0],'',()=>{st.j=j;txt()}));
 const dtp=()=>{const p=P[st.j],g=1/Math.sqrt(1-st.b*st.b);return g*(p[1]-st.b*p[2])};
 function txt(){const p=P[st.j],d=dtp();rd.textContent=(P.length>1?'PAIR '+p[0]+': Δt '+p[1]+' h, Δx '+p[2]+' light-h · ':'LUNCH→PARTY ')+'OBSERVER '+st.b.toFixed(3)+'c · Δt′ '+d.toFixed(2)+' h · '+(Math.abs(d)<0.02?'same moment':d>0?(P.length>1?'order kept':'lunch first'):(P.length>1?'ORDER FLIPPED':'party first'))}
 S.loop(()=>{c.clearRect(0,0,900,420);axes(c,st.b);const p=P[st.j],x2=PX(Math.min(8,p[2])),y2=PY(Math.min(6.5,p[1]*(p[2]>8?8/p[2]:1)));
  c.fillStyle='#ff9a5a';c.beginPath();c.arc(OX,OY,8,0,7);c.fill();c.beginPath();c.arc(x2,y2,8,0,7);c.fill();c.strokeStyle='rgba(255,154,90,.6)';c.setLineDash([4,4]);c.beginPath();c.moveTo(OX,OY);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);
  c.fillStyle='#e5ecf6';c.font='13px sans-serif';c.fillText(o.names[0],OX-30,OY+18);c.fillText(o.names[1],x2+10,y2-12);
  const d=dtp();c.font='bold 22px sans-serif';c.textAlign='left';c.fillStyle=d<0?'#ff5a5a':'#5dffb0';c.fillText('Δt′ = '+d.toFixed(2)+' h',580,120);c.font='14px sans-serif';c.fillStyle='#9fb4dc';
  c.fillText('green dashes: the moving observer’s',580,160);c.fillText('time and space axes (they tilt',580,180);c.fillText('toward the light line as β grows)',580,200);c.textAlign='center'});
 txt();return {get:j=>String(st.b),set:x=>sl.set(x),pair:j=>{st.j=j;txt()},dtp}}
CH6.quiz('cone-root',{hook:'PW_CONE',missions:[
 {n:'Sort the Map',t:'Eight events on the map (relative to HERE-NOW). Can a signal from here reach it (FUTURE), could it have reached you (PAST), or neither (ELSEWHERE)? A light signal exactly on the cone counts as reachable. Drag each token into its bin.',sim:b=>sorter(b),f:EV.map(e=>({l:e[0],sim:true,opts:O,ans:e[3]})),ok:'8/8. Inside the cone order is fixed; outside it, it’s negotiable.',v:'Further than light could get by then: elsewhere.'},
 {n:'Flip the Party',t:'Lunch on Mercury, party on Pluto: Δt = 3.0 h, Δx = 5.33 light-h. Slide the observer speed until the party comes first; the CHECK reads your slider at the flip.',sim:b=>flipper(b,{pairs:[['P',3,5.33]],names:['lunch','party']}),f:[{l:'Flip speed',sim:true,a:()=>0.563,tol:0.02}],ok:'Party first, for a fast enough observer. Lunch and party never touched each other.',v:'Find where Δt′ hits zero.'},
 {n:'Flip Hunt',t:'Six pairs. Pick each pair, sweep the slider, then type the speed where the order reverses, or 0 if it NEVER flips (check to at least 0.95c first).',sim:b=>flipper(b,{pairs:[['A',2,9],['B',4,5],['C',5,4],['D',3,3],['E',5.5,5.33],['F',7,8]],names:['event 1','event 2']}),f:[['A',0.222],['B',0.8],['C',0],['D',0],['E',0],['F',0.875]].map(x=>({l:x[0],u:'c',a:()=>x[1],tol:0.02})),ok:'Causes stay first. The universe is strict about that one.',v:'Far apart and close in time: negotiable. A ray of light is the one thing everyone agrees on.'}],
 win:{msg:'SPACETIME MAP ONLINE. Cause always comes before effect. Everything else is negotiable.',vera:'You can now argue about ‘when’ with physics on your side.'}});
})();
