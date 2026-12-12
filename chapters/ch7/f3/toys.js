/* VII.3 toy "Gold Foil Gallery" (v24 canvas sim). Fog 20×20 cells; hidden core (cx, cy, R); shot at height h: b=|h−cy|; b<R bounces back, else θ = 2·atan(1.5/b). Seeded (PW_FOIL.seed). Hook PW_FOIL. */
(function(){const {el,btn,slider,stage}=CH7;let seed=Date.now()%9973;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed%10000)/10000};
function round(box,o){const S=stage(box,900,420),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const N=()=>({cx:6+rnd()*8,cy:5+rnd()*10,R:o.rmin+rnd()*(o.rmax-o.rmin)});let core=N();const st={h:10,shots:[],left:o.shots,mark:null,r:1.5};
 const G=16,X0=260,Y0=50,cell=x=>X0+x*G,celly=y=>Y0+y*G;
 const sh=slider(row,'Launcher height',0,20,0.1,10,x=>x.toFixed(1),x=>st.h=x);btn(row,'FIRE','primary',()=>fire(st.h));
 if(o.radius){const sr=slider(row,'Marked radius',0.5,4,0.05,1.5,x=>x.toFixed(2)+' cells',x=>st.r=x)}
 function fire(h){if(st.left<=0){rd.textContent='FOIL USED UP. New round.';core=N();st.left=o.shots;st.shots=[];return null}st.left--;const b=Math.abs(h-core.cy);const back=b<core.R;const th=back?180-rnd()*15:2*Math.atan(1.5/b)*180/Math.PI;st.shots.push({h,th,back,side:h<core.cy?1:-1});return {theta:th,back}}
 S.cv.addEventListener('pointerdown',e=>{const p=S.P(e);if(p.x>=X0&&p.x<=X0+20*G&&p.y>=Y0&&p.y<=Y0+20*G)st.mark={x:(p.x-X0)/G,y:(p.y-Y0)/G}});
 S.loop(()=>{c.clearRect(0,0,900,420);c.fillStyle='#3c4558';c.fillRect(X0,Y0,20*G,20*G);c.strokeStyle='rgba(255,255,255,.08)';for(let i=0;i<=20;i++){c.beginPath();c.moveTo(cell(i),Y0);c.lineTo(cell(i),Y0+320);c.stroke();c.beginPath();c.moveTo(X0,celly(i));c.lineTo(X0+320,celly(i));c.stroke()}
  c.strokeStyle='#7ff0ff';c.lineWidth=3;c.beginPath();c.moveTo(220,Y0);c.lineTo(220,Y0+320);c.stroke();c.fillStyle='#ffb84a';c.beginPath();c.arc(220,celly(st.h),9,0,7);c.fill();
  const cx=cell(10),cy=celly(10);c.strokeStyle='rgba(127,240,255,.35)';c.beginPath();c.arc(cx,cy,230,0,7);c.stroke();
  st.shots.forEach(s=>{const a=Math.PI-s.side*0-0;const ang=(s.back?Math.PI:s.th*Math.PI/180*s.side);const x=cx+230*Math.cos(ang*(s.back?1:-1)),y=cy-230*Math.sin(s.back?0:ang);c.fillStyle=s.back?'#ff6b7a':s.th>20?'#ffb84a':'#5dffb0';c.beginPath();c.arc(s.back?cell(0)-30:x,s.back?celly(s.h):y,6,0,7);c.fill();
   c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1;c.beginPath();c.moveTo(220,celly(s.h));c.lineTo(s.back?cell(core.cx)-core.R*G:cell(10),celly(s.h));c.stroke()});
  if(st.mark){c.strokeStyle='#5dffb0';c.lineWidth=2;c.beginPath();c.arc(cell(st.mark.x),celly(st.mark.y),o.radius?st.r*G:6,0,7);c.stroke();c.beginPath();c.moveTo(cell(st.mark.x)-8,celly(st.mark.y));c.lineTo(cell(st.mark.x)+8,celly(st.mark.y));c.moveTo(cell(st.mark.x),celly(st.mark.y)-8);c.lineTo(cell(st.mark.x),celly(st.mark.y)+8);c.stroke()}
  c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.fillText('tap the fog to mark the core',X0,Y0+345);c.fillText('red = bounced back · amber = hard swerve · green = sailed through',X0-150,Y0+368);
  const L=st.shots[st.shots.length-1];rd.textContent='SHOTS LEFT '+st.left+'/'+o.shots+(L?' · LAST: '+(L.back?'BOUNCED BACK. Something small and heavy is right there.':L.th.toFixed(1)+'°'):'')});
 const api={get:j=>{if(!st.mark)return 'x';const d=Math.hypot(st.mark.x-core.cx,st.mark.y-core.cy);return j===0?String(d):String(st.r/core.R)},fire,core:()=>core,mark:(x,y)=>st.mark={x,y},radius:r=>st.r=r,state:()=>st};return api}
window.PW_FOIL_SEED=n=>{seed=n};
CH7.quiz('foil-root',{hook:'PW_FOIL',missions:[
 {n:'Find the Core',t:'Fire alphas from the rail at any height (drag the slider, then FIRE). Then tap where the core is (±0.5 cell). 60 shots.',sim:b=>round(b,{shots:60,rmin:1,rmax:3}),f:[{l:'',sim:1,a:()=>0,chk:x=>x<=0.5}],ok:'Core found.',v:'Most go through. That’s not nothing; that’s a clue.'},
 {n:'Size It',t:'New round. Mark the centre AND set the radius (±10%): the edge between “bounced back” and “swerved hard”.',sim:b=>round(b,{shots:60,rmin:1,rmax:3,radius:1}),f:[{l:'',sim:1,a:()=>0,chk:x=>x<=0.5},{l:'',sim:1,a:()=>1,chk:x=>Math.abs(x-1)<=0.1}],ok:'Radius found: the atom is mostly empty.',v:'Bracket the bounces: lowest and highest bounce heights.'},
 {n:'Tougher Foil',t:'Smaller core (R 1.0–1.5), only 30 shots. Centre ±0.5 and radius ±15%.',sim:b=>round(b,{shots:30,rmin:1,rmax:1.5,radius:1}),f:[{l:'',sim:1,a:()=>0,chk:x=>x<=0.5},{l:'',sim:1,a:()=>1,chk:x=>Math.abs(x-1)<=0.15}],ok:'Small core, found and sized.',v:'Geiger and Marsden got more alphas. They didn’t get more patience.'}],
 win:{msg:'SCATTER RADAR Mk I ONLINE. You found something you never saw.',vera:'Bounces at the right heights. That’s Rutherford’s whole trick.'}})})();
