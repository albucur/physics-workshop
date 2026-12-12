/* VI.5 toy "Curved Table" (v23 sims). Rubber-sheet billiard table: toy bend α = K/(b·v²), K = 5; the pocket gate accepts 0.35–0.50 rad.
   M2: a hidden dip under a 9×5 peg grid. Tap three pegs to stretch a string triangle; its angle sum reads 180° on flat cloth and p.s (186–199°) when the dip is inside. Mark the dip (within one peg).
   M3: eclipse inset, bend 1.75″ × (R☉ / miss distance). Hook: window.PW_GEO (+ .sim()). */
(function(){const {el,btn,slider,stage}=CH6;
function table(box){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={b:3,v:3,t:-1,res:''},A=()=>5/(st.b*st.v*st.v);
 const sb=slider(row,'Miss distance b',1,6,0.1,3,x=>x.toFixed(1),x=>{st.b=x;st.t=-1;txt()}),sv=slider(row,'Speed v',1,4,0.1,3,x=>x.toFixed(1),x=>{st.v=x;st.t=-1;txt()});
 btn(row,'🎱 ROLL','primary',()=>{st.t=0;st.res=''});
 function txt(){const a=A();rd.textContent='BEND '+a.toFixed(3)+' rad · POCKET NEEDS 0.35–0.50 · '+(st.res||'press ROLL')}
 const DX=450,DY=230,path=()=>{const a=A(),y0=DY-st.b*30,pts=[];for(let k=0;k<=120;k++){const x=40+k*7,u=(x-DX)/60,f=0.5+Math.atan(u)/Math.PI;pts.push([x,y0+Math.tan(a)*(x-DX)*f*(x>DX?1:0.15)+ (x>DX?0:0)])}return pts};
 S.loop(dt=>{c.clearRect(0,0,900,420);c.fillStyle='#0f4a35';c.fillRect(20,20,860,380);c.strokeStyle='#5a3a1c';c.lineWidth=14;c.strokeRect(20,20,860,380);
  for(let r=20;r<200;r+=22){c.strokeStyle='rgba(0,0,0,'+(0.32-r/700)+')';c.lineWidth=2;c.beginPath();c.ellipse(DX,DY,r,r*0.8,0,0,7);c.stroke()}
  c.fillStyle='#e5ecf6';c.font='13px sans-serif';c.textAlign='center';c.fillText('heavy ball sits here: the cloth dips',DX,DY+8);
  const a5=Math.tan(0.35),b5=Math.tan(0.5),gx=860,y0=DY-st.b*30,pa=y0+a5*(gx-DX)*0.85,pb=y0+b5*(gx-DX)*0.85;c.fillStyle='#000';c.fillRect(856,Math.min(395,DY+ (Math.tan(.35)*(410)*0.85)-st.b*0)-0,1,1);
  const gy1=DY-90+Math.tan(.35)*350*.85,gy2=DY-90+Math.tan(.5)*350*.85;c.fillStyle='#111';c.beginPath();c.arc(866,(gy1+gy2)/2,26,0,7);c.fill();c.fillStyle='#ffd84a';c.fillText('POCKET',820,(gy1+gy2)/2-32);
  const P=path();c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([5,6]);c.lineWidth=2;c.beginPath();P.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.setLineDash([]);
  if(st.t>=0){st.t+=dt*0.6;const k=Math.min(P.length-1,Math.floor(st.t*P.length));c.fillStyle='#fff';c.beginPath();c.arc(P[k][0],P[k][1],11,0,7);c.fill();
   if(k===P.length-1&&!st.res){const a=A();st.res=a>=0.35&&a<=0.5?'POCKETED!':a<0.35?'too straight: missed above':'bent too far: missed below';txt()}}
  else{c.fillStyle='#fff';c.beginPath();c.arc(P[0][0],P[0][1],11,0,7);c.fill()}
  c.font='bold 16px sans-serif';c.fillStyle=st.res==='POCKETED!'?'#5dffb0':'#ffd84a';if(st.res)c.fillText(st.res,450,50)});
 txt();return {get:j=>String(j===0?st.b:st.v),set:(b,v)=>{sb.set(b);sv.set(v)},roll:()=>{st.t=0;st.res=''},bend:A}}
const GX=9,GY=5,gpx=(i)=>110+i*85,gpy=(j)=>70+j*72;
function pegs(box,p){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={sel:[],tris:[],mark:null,mode:'tri'};const dip=[gpx(p.x)+42,gpy(p.y)+36];
 const mb=btn(row,'MODE: STRING TRIANGLE','',()=>{st.mode=st.mode==='tri'?'mark':'tri';mb.textContent=st.mode==='tri'?'MODE: STRING TRIANGLE':'MODE: MARK THE DIP'});btn(row,'CLEAR STRINGS','',()=>{st.tris=[];st.sel=[];txt()});
 const inside=(t,q)=>{const s=(a,b,c2)=>(b[0]-a[0])*(c2[1]-a[1])-(b[1]-a[1])*(c2[0]-a[0]);const d1=s(t[0],t[1],q),d2=s(t[1],t[2],q),d3=s(t[2],t[0],q);return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
 const sum=t=>inside(t,dip)?p.s:180;
 function tap(x,y){if(st.mode==='mark'){const i=Math.round((x-110-42)/85),j=Math.round((y-70-36)/72);st.mark=[Math.max(0,Math.min(GX-2,i)),Math.max(0,Math.min(GY-2,j))];txt();return}
  let best=null,bd=40;for(let i=0;i<GX;i++)for(let j=0;j<GY;j++){const d=Math.hypot(gpx(i)-x,gpy(j)-y);if(d<bd){bd=d;best=[gpx(i),gpy(j)]}}if(!best)return;st.sel.push(best);if(st.sel.length===3){const a=st.sel[0],b=st.sel[1],cc=st.sel[2];if(Math.abs((b[0]-a[0])*(cc[1]-a[1])-(b[1]-a[1])*(cc[0]-a[0]))>1)st.tris.push(st.sel);st.sel=[]}txt()}
 S.cv.addEventListener('pointerdown',e=>{const q=S.P(e);tap(q.x,q.y)});
 function txt(){rd.textContent='TRIANGLES '+st.tris.length+(st.tris.length?' · LAST SUM '+sum(st.tris[st.tris.length-1])+'°':'')+' · '+(st.mark?'DIP MARKED IN SQUARE '+(st.mark[0]+1)+','+(st.mark[1]+1):'tap three pegs to string a triangle')}
 S.loop(()=>{c.clearRect(0,0,900,420);c.fillStyle='#0f4a35';c.fillRect(20,20,860,380);c.strokeStyle='#5a3a1c';c.lineWidth=14;c.strokeRect(20,20,860,380);
  st.tris.forEach(t=>{const bulge=inside(t,dip),cx=(t[0][0]+t[1][0]+t[2][0])/3,cy=(t[0][1]+t[1][1]+t[2][1])/3;c.strokeStyle=bulge?'#ffd84a':'#e5ecf6';c.lineWidth=3;c.beginPath();c.moveTo(t[0][0],t[0][1]);
   for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,f=bulge?0.25:0;c.quadraticCurveTo(mx+(mx-cx)*f,my+(my-cy)*f,b[0],b[1])}c.stroke();
   c.fillStyle=bulge?'#ffd84a':'#e5ecf6';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText(sum(t)+'°',cx,cy+5)});
  for(let i=0;i<GX;i++)for(let j=0;j<GY;j++){const on=st.sel.some(q=>q[0]===gpx(i)&&q[1]===gpy(j));c.fillStyle=on?'#ffd84a':'#c9ced8';c.beginPath();c.arc(gpx(i),gpy(j),on?10:7,0,7);c.fill()}
  if(st.mark){c.strokeStyle='#ff5a5a';c.lineWidth=4;const x=gpx(st.mark[0])+42,y=gpy(st.mark[1])+36;c.beginPath();c.moveTo(x-14,y-14);c.lineTo(x+14,y+14);c.moveTo(x+14,y-14);c.lineTo(x-14,y+14);c.stroke()}});
 txt();return {get:()=>st.mark?st.mark.join(','):'',tri:(a,b,cc)=>{st.mode='tri';[a,b,cc].forEach(q=>tap(gpx(q[0]),gpy(q[1])));return st.tris.length?sum(st.tris[st.tris.length-1]):null},mark:(i,j)=>{st.mark=[i,j];txt()}}}
function eclipse(box){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);const st={r:1};
 slider(row,'Miss distance (solar radii)',1,4,0.05,1,x=>x.toFixed(2),x=>{st.r=x;rd.textContent=st.r===1?'GRAZING THE EDGE: BEND 1.75″':'MISS DISTANCE '+st.r.toFixed(2)+' R☉: work out the bend'});rd.textContent='GRAZING THE EDGE: BEND 1.75″';
 S.loop((dt,t)=>{c.clearRect(0,0,900,420);c.fillStyle='#050812';c.fillRect(0,0,900,420);const sx=450,sy=300,R=60;c.fillStyle='#000';c.beginPath();c.arc(sx,sy,R,0,7);c.fill();c.strokeStyle='rgba(255,240,200,.8)';c.lineWidth=6;c.stroke();
  const y=sy-R*st.r,bend=0.5/st.r;c.strokeStyle='#ffd84a';c.lineWidth=2;c.beginPath();c.moveTo(20,y-40*bend);c.quadraticCurveTo(sx,y-10,880,y+ (sx-880)*bend*0+120*bend);c.stroke();
  c.setLineDash([5,5]);c.strokeStyle='rgba(255,216,74,.4)';c.beginPath();c.moveTo(880,y+120*bend);c.lineTo(20,y+120*bend-(860)*bend*0.3);c.stroke();c.setLineDash([]);
  c.fillStyle='#fff';c.beginPath();c.arc(20,y-40*bend,5,0,7);c.fill();c.fillStyle='#9fb4dc';c.font='13px sans-serif';c.textAlign='center';c.fillText('star (real place)',70,y-40*bend-12);c.fillText('telescope',850,y+120*bend+22);c.fillText('eclipsed Sun',sx,sy+R+22);c.fillText('dashed: where the star seems to be',450,40)});
 return {get:()=>String(st.r)}}
CH6.quiz('geo-root',{hook:'PW_GEO',missions:[
 {n:'Bank Around the Dip',t:'A heavy ball sits in the middle of the cloth. Toy bend α = K/(b·v²) with K = 5. The pocket needs a bend between 0.35 and 0.50 rad. Set the miss distance b and the speed v, then ROLL.',sim:b=>table(b),f:[{l:'Miss distance b',sim:true,a:()=>3},{l:'Speed v',sim:true,a:()=>2}],chk:(v)=>{const b=parseFloat(v[0]),s=parseFloat(v[1]);const a=5/(b*s*s);return b>0&&s>0&&a>=0.35&&a<=0.5},ok:'Pocketed. Slower bends more; closer bends more.',v:'Slower bends more. Closer bends more. Pick one.'},
 {n:'Find the Hidden Dip',gen:()=>({x:Math.floor(Math.random()*(GX-1)),y:Math.floor(Math.random()*(GY-1)),s:186+Math.floor(Math.random()*14)}),t:()=>'A dip is hidden somewhere under the pegs. String triangles by tapping three pegs: on flat cloth the angles add to 180°. Find a triangle that adds to MORE, narrow it down, then switch to MARK and tap the square where the dip hides.',sim:(b,p)=>pegs(b,p),f:[{l:'Dip square',sim:true,a:()=>0}],chk:(v,p)=>{const m=String(v[0]).split(',').map(Number);return m.length===2&&Math.abs(m[0]-p.x)<=1&&Math.abs(m[1]-p.y)<=1},ok:'Found it. Nobody saw the dip; the angles did.',v:'Every triangle that reads 180° has flat cloth inside it.'},
 {n:'Starlight',t:'Light grazing the Sun’s edge bends 1.75″, and the bend falls as 1/(miss distance). How much does a star’s light bend passing at 2 solar radii?',sim:b=>eclipse(b),f:[{l:'Bend',u:'″',a:()=>0.875,tol:0.05}],ok:'Twice as far, half the bend.',v:'That’s at the edge. You’re twice as far out.'}],
 win:{msg:'GRAVITY-AWARE NAV ONLINE. The suit now flies the straightest lines in a curved world.',vera:'Two cold cases reviewed, one closed. Not bad for a billiard table.'}});
(function(){const h=window.PW_GEO;if(!h)return;const s=h.solve;h.solve=i=>{if(i!==1)return s(i);const p=h.params(1);return h.answer(1,[p.x+','+p.y])}})();
})();
