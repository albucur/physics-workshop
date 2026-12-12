/* VII.2 toy "Crystal Shot" (v24 canvas sim). Bragg 2d·sinθ = nλ (BONUS formula). d = 0.282 nm; λ1 = 0.154 nm (15.8°, 33.1°, 55.0°); λ2 = 0.100 nm (10.2°, 20.8°, 32.1°). Hook PW_CRYSTAL. */
(function(){const {el,btn,slider,stage}=CH7,D=0.282,R=Math.PI/180;
const peaks=l=>[1,2,3].map(n=>Math.asin(n*l/2/D)/R);
function table(box,lam,shots){const S=stage(box,900,380),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={a:20,left:shots,found:new Set(),last:null,busy:false};const P=peaks(lam);
 const sl=slider(row,'Crystal angle',2,60,0.1,20,x=>x.toFixed(1)+'°',x=>st.a=x);[-1,-0.1,0.1,1].forEach(d=>btn(row,(d>0?'+':'−')+Math.abs(d)+'°','',()=>sl.set(Math.max(2,Math.min(60,+(st.a+d).toFixed(1))))));
 btn(row,'⚡ SHOOT','primary',()=>shoot(st.a));
 function shoot(a){if(st.busy)return null;if(st.left<=0){rd.textContent='No shots left. RESET to try again.';return null}st.busy=true;setTimeout(()=>st.busy=false,250);st.left--;const path=2*D*Math.sin(a*R)/lam;const k=P.findIndex(p=>Math.abs(p-a)<=1);if(k>=0)st.found.add(k);st.last={a,path,bright:k>=0};return st.last}
 btn(row,'RESET','',()=>{st.left=shots;st.found.clear();st.last=null});
 S.loop(()=>{c.clearRect(0,0,900,380);const cx=450,cy=230;c.fillStyle='#3a4256';c.fillRect(40,cy-20,90,40);c.strokeStyle='rgba(127,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(130,cy);c.lineTo(cx,cy);c.stroke();
  c.save();c.translate(cx,cy);c.rotate(-st.a*R);c.fillStyle='#7ff0ff';for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){c.beginPath();c.arc(i*12,j*10,3,0,7);c.fill()}c.restore();
  const b=st.last&&st.last.bright?1:0.25;c.strokeStyle='rgba(255,216,74,'+b+')';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+300*Math.cos(2*st.a*R),cy-300*Math.sin(2*st.a*R));c.stroke();
  c.fillStyle='#c9ced8';c.beginPath();c.arc(cx+300*Math.cos(2*st.a*R),cy-300*Math.sin(2*st.a*R),14,0,7);c.fill();
  c.fillStyle='#e5ecf6';c.font='15px sans-serif';c.fillText('X-ray tube',40,cy+44);c.fillText('detector at 2θ',cx+60,40);
  const path=2*D*Math.sin(st.a*R)/lam;c.fillText('PATH DIAL: '+path.toFixed(2)+' waves',40,40);c.fillText('Bright angles found: '+st.found.size+'/3',40,64)});
 const upd=()=>{const L=st.last;rd.textContent='ANGLE '+st.a.toFixed(1)+'° · SHOTS LEFT '+st.left+(L?' · LAST '+L.a.toFixed(1)+'°: '+(L.bright?'Bright: the layers agree.':'Dim: '+L.path.toFixed(2)+' waves. Halfway between agreements.'):'')};setInterval(upd,200);
 return {get:()=>String(st.found.size),shoot,state:()=>st,set:a=>sl.set(a)}}
function screen(box){const [cv,c]=CH7.canvas(box,900,300);c.fillStyle='#050a16';c.fillRect(0,0,900,300);c.lineWidth=2;
 const curve=(k,col)=>{c.strokeStyle=col;c.beginPath();for(let x=0;x<=380;x+=5){const y=260-k*x*x/1000;x?c.lineTo(60+x,y):c.moveTo(60,y)}c.stroke()};
 [3.0,2.84].forEach(k=>curve(k,'#7ff0ff'));for(let i=0;i<8;i++){c.save();c.translate(420,0);curve(1.1-i*0.03,'#ffb84a');c.restore()}
 c.fillStyle='#e5ecf6';c.font='15px sans-serif';c.fillText('element A (cyan)',80,30);c.fillText('element B (amber)',520,30);c.fillText('heavier = less bent',360,290)}
CH7.quiz('crystal-root',{hook:'PW_CRYSTAL',missions:[
 {n:'Three Bright Angles',t:'Beam 1 (λ = 0.154 nm). Six shots: find all three bright angles (±1°). The path dial shows extra path in wavelengths: whole numbers are bright.',sim:b=>table(b,0.154,6),f:[{l:'',sim:1,a:()=>3,tol:0}],ok:'Three bright angles: the layers agree at 1, 2 and 3 waves extra.',v:'Read the dial. Whole numbers are bright.'},
 {n:'Shorter Waves',t:'Beam 2: λ = 0.100 nm. First <b>predict</b> the first bright angle, then find all three (6 shots).',sim:b=>table(b,0.100,6),f:[{l:'Predicted first angle',u:'°',a:()=>10.2,tol:1},{l:'',sim:1,a:()=>3,tol:0}],ok:'Shorter waves, smaller angles.',v:'Shorter waves need less extra path. Smaller angle.'},
 {n:'Read the Screen',t:'A parabola screen with two elements. Count the isotopes of each. (Heavier isotopes bend less.)',svg:()=>'',sim:b=>{screen(b);return null},f:[{l:'Element A isotopes',a:()=>2,tol:0},{l:'Element B isotopes',a:()=>8,tol:0},{l:'A’s less-bent curve has mass',opts:['35','37'],ans:'37'}],ok:'Chlorine: two weights, one element. Cadmium: eight.',v:'Count the curves. The less-bent one is heavier.'}],
 win:{msg:'X-RAY IMAGER Mk I ONLINE. A crystal is a ruler; the X-rays are what it measures.',vera:'Six shots. Laue had to wait twelve years for his first.'}})})();
