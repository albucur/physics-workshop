/* VII.7 toy "Track Reader" (v24 canvas sim). Field into the screen; entering from the bottom: negative curls right, positive left; proton barely curls. Pairs: a V of opposite curls. Hook PW_TRACK. */
(function(){const {el,btn,stage}=CH7;
function photo(box,tracks,o){const S=stage(box,900,420),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const st={sel:-1,taps:[],found:new Set(),false:0};
 const pts=t=>{const a=[];let x=t.x,y=t.y,ang=t.up?-Math.PI/2:Math.PI/2,k=t.curl;for(let i=0;i<120;i++){a.push([x,y]);ang+=k;x+=3*Math.cos(ang);y+=3*Math.sin(ang)}return a};
 const P=tracks.map(pts);
 S.cv.addEventListener('pointerdown',e=>{const p=S.P(e);if(o.pairs){const k=o.pairs.findIndex((v,i)=>Math.hypot(v[0]-p.x,v[1]-p.y)<30);if(k>=0)st.found.add(k);else st.false++;return}let best=-1,bd=30;P.forEach((a,i)=>a.forEach(q=>{const d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<bd){bd=d;best=i}}));st.sel=best});
 S.loop(()=>{c.fillStyle='#05070d';c.fillRect(0,0,900,420);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<40;i++)c.fillRect((i*197)%900,(i*331)%420,2,2);
  P.forEach((a,i)=>{c.strokeStyle=i===st.sel?'#5dffb0':'rgba(240,244,255,.85)';c.lineWidth=i===st.sel?3:1.6;c.beginPath();a.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.fillStyle='#ffb84a';c.font='bold 14px sans-serif';if(!o.pairs)c.fillText(String(i+1),a[0][0]+6,a[0][1]-(tracks[i].up?6:-16))});
  if(o.pairs){o.dash&&o.pairs.forEach(v=>{c.setLineDash([5,6]);c.strokeStyle='rgba(255,216,74,.35)';c.beginPath();c.moveTo(v[0],420);c.lineTo(v[0],v[1]);c.stroke();c.setLineDash([])});st.found.forEach(k=>{c.strokeStyle='#5dffb0';c.beginPath();c.arc(o.pairs[k][0],o.pairs[k][1],16,0,7);c.stroke()})}
  c.fillStyle='#e5ecf6';c.font='13px sans-serif';c.fillText('⊗ magnetic field into the screen · calibration: an electron entering from the bottom curls RIGHT',20,20);
  rd.textContent=o.pairs?'PAIRS FOUND '+st.found.size+'/'+o.pairs.length+' · FALSE TAPS '+st.false:'Tap a track to highlight it'+(st.sel>=0?' · track '+(st.sel+1):'')});
 return {get:()=>o.pairs?String(st.found.size-st.false):'',vertex:(x,y)=>{const k=o.pairs.findIndex(v=>Math.hypot(v[0]-x,v[1]-y)<30);if(k>=0)st.found.add(k);else st.false++;return {ok:k>=0}},state:()=>st}}
const K=['ELECTRON','POSITRON','PROTON'],sel=(n,ans)=>({l:'Track '+n,opts:['—',...K],ans});
const M1=[{x:150,y:400,up:1,curl:0.03},{x:330,y:400,up:1,curl:-0.03},{x:500,y:400,up:1,curl:0.002},{x:650,y:400,up:1,curl:-0.045},{x:800,y:400,up:1,curl:0.045}];
const V=[[200,260],[420,200],[620,300],[780,180]],M2=[];V.forEach(v=>{M2.push({x:v[0],y:v[1],up:1,curl:0.035},{x:v[0],y:v[1],up:1,curl:-0.035})});M2.push({x:100,y:400,up:1,curl:0.01},{x:520,y:400,up:1,curl:-0.006});
CH7.quiz('track-root',{hook:'PW_TRACK',missions:[
 {n:'Label the Tracks',t:'Every track enters from the bottom. Tap a track to highlight it, then label all five.',sim:b=>photo(b,M1,{}),f:[sel(1,'ELECTRON'),sel(2,'POSITRON'),sel(3,'PROTON'),sel(4,'POSITRON'),sel(5,'ELECTRON')],ok:'Correct: right-curlers are negative, left-curlers positive, the stiff one is heavy.',v:'Calibration first: an electron from the bottom curls right.'},
 {n:'Find the Pairs',t:'Four pair events hide among the tracks: light (no track) turned into an electron + positron. Tap each V vertex (at most one false tap).',sim:b=>photo(b,M2,{pairs:V}),f:[{l:'',sim:1,a:()=>4,chk:x=>x>=3}],chk:null,ok:'Pairs found: light → electron + positron.',v:'Look for two tracks born at one point, curling opposite ways.'},
 {n:'Which Way In?',t:'This track enters from the <b>TOP</b> and curls to its own right (your left as you look). Label it.',sim:b=>photo(b,[{x:450,y:20,up:0,curl:0.035}],{}),f:[sel(1,'POSITRON')],ok:'Direction matters: the same curl means the opposite charge if it’s coming the other way.',v:'Which end did it start from? The drops are thicker where it slowed.'}],
 win:{msg:'TRACK CAMERA Mk I ONLINE.',vera:'You just discovered antimatter. Again. Still counts.'}})})();
