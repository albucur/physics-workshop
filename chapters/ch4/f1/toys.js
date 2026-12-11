/* IV.1 toy "Find Absolute Zero". Fixed-volume gas P(T)=P0·(T+273.15)/273.15, P0=100 kPa (hidden), noise N(0,0.3 kPa), 3 readings per bulb.
   M1 Three Readings: player drags two handles to lay a line; LOCK passes within ±8 °C of −273. M2 Cold Mercury: 1000 g Hg at 10 °C + hot water at 80 °C,
   target 50 ± 2 °C (c_Hg = 0.033 BONUS DATA). M3 Melt Plateau (demo). Stars: 1 + (M1 within ±4) + (M1 and M2 each on the first attempt). Hook: window.PW_ZERO. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH4, root=document.getElementById('zero-root');
 const P0=100,TZ=273.15,W=900,H=420,SD=0.3;
 const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const st={bulb:1,dots:[],line:{T1:-300,P1:25,T2:100,P2:110},locks:0,m1:false,m1first:false,m1err:99,fails:0,m2:false,m2tries:0,m2first:false,m3:false,ghost:null,lastT:null};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const left=()=>3-st.dots.length;
 function readout(){rd.textContent=m.cur()===0?'READINGS LEFT '+left()+' · BULB #'+st.bulb:m.cur()===1?'1000 g MERCURY AT 10 °C · HOT WATER AT 80 °C · TARGET 50 °C':'BEAKER OF ICE · STEADY HEAT'}
 /* chart mapping */
 const X=T=>470+(T+320)/420*410, Y=P=>390-P/140*350, iX=x=>(x-470)/410*420-320, iY=y=>(390-y)/350*140;
 function zeroOf(l){if(Math.abs(l.P2-l.P1)<1e-9)return NaN;return l.T1-l.P1*(l.T2-l.T1)/(l.P2-l.P1)}
 function read(T){if(left()<=0)return null;const P=Math.round((P0*(T+TZ)/TZ+gauss()*SD)*10)/10;st.dots.push([T,P]);st.lastT=T;return P}
 function setLine(T1,P1,T2,P2){st.line={T1,P1,T2,P2};return zeroOf(st.line)}
 function fit(){const n=st.dots.length,mx=st.dots.reduce((a,d)=>a+d[0],0)/n,my=st.dots.reduce((a,d)=>a+d[1],0)/n;let sxy=0,sxx=0;st.dots.forEach(d=>{sxy+=(d[0]-mx)*(d[1]-my);sxx+=(d[0]-mx)**2});const b=sxx?sxy/sxx:0;return {a:my-b*mx,b}}
 function lock(){if(st.dots.length<3)return {T0:NaN,pass:false,need:true};const T0=zeroOf(st.line),err=Math.abs(T0+TZ),pass=err<=8;st.locks++;
  if(pass&&!st.m1){st.m1=true;st.m1first=st.locks===1;st.m1err=err;m.mark(0);check()}else if(pass)st.m1err=Math.min(st.m1err,err);
  if(!pass){st.fails++;const f=fit();st.ghost=f}return {T0,pass,err}}
 function newBulb(){st.bulb++;st.dots=[];st.ghost=null}
 function pour(g){const T=(g*1*80+1000*.033*10)/(g+33);st.m2tries++;const ok=T>=48&&T<=52;if(ok&&!st.m2){st.m2=true;st.m2first=st.m2tries===1;m.mark(1);check()}return Math.round(T*10)/10}
 function plateau(){if(!st.m3){st.m3=true;m.mark(2);check()}return true}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3&&!wonOnce){wonOnce=true;const s=1+(st.m1err<=4?1:0)+(st.m1first&&st.m2first?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>THERMAL SENSORS Mk I ONLINE.</b> Zero is a real place now. '+stars(s)+'</p>';vsay(b,'Minus 273. You found the bottom of the universe with a cheap gauge. Fine work.');root.appendChild(b)}}
 function drawM1(ctx){ctx.clearRect(0,0,W,H);ctx.textAlign='center';
  // bulb in bath on hot plate
  ctx.fillStyle='#1a2540';ctx.fillRect(60,250,240,110);ctx.fillStyle='rgba(59,140,255,.35)';ctx.fillRect(70,270,220,90);ctx.fillStyle='#552';ctx.fillRect(50,360,260,14);
  ctx.strokeStyle='#cfe9ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(180,300,38,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(180,262);ctx.lineTo(180,150);ctx.stroke();
  const T=tk?tk.get():0;ctx.fillStyle='rgba(255,'+Math.round(200-T*1.5)+',90,.5)';ctx.beginPath();ctx.arc(180,300,34,0,7);ctx.fill();
  // gauge
  const P=P0*(T+TZ)/TZ;ctx.strokeStyle='#567';ctx.lineWidth=8;ctx.beginPath();ctx.arc(180,110,52,Math.PI,2*Math.PI);ctx.stroke();ctx.lineWidth=3;
  const a=Math.PI+Math.min(1,P/150)*Math.PI+(Math.random()-.5)*.04;ctx.strokeStyle='#ffb84a';ctx.beginPath();ctx.moveTo(180,110);ctx.lineTo(180+46*Math.cos(a),110+46*Math.sin(a));ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText('bath '+T+' °C',180,240);ctx.font='12px sans-serif';ctx.fillText('pressure gauge (shaky)',180,132);
  // chart
  const full=st.dots.length>=3,Tmin=full?-320:-20;ctx.strokeStyle='#567';ctx.strokeRect(460,30,430,370);
  ctx.strokeStyle='#9fb4dc';ctx.beginPath();ctx.moveTo(470,Y(0));ctx.lineTo(880,Y(0));ctx.stroke();ctx.beginPath();ctx.moveTo(X(0),40);ctx.lineTo(X(0),390);ctx.stroke();
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';[-300,-200,-100,0,100].forEach(t=>{ctx.fillText(t+'°',X(t),Y(0)+16)});[50,100].forEach(p=>{ctx.fillText(p+' kPa',X(0)-30,Y(p)+4)});
  if(!full){ctx.fillStyle='rgba(6,11,24,.75)';ctx.fillRect(470,40,X(-20)-470,340);ctx.fillStyle='#9fb4dc';ctx.fillText('the cold side unfolds after 3 readings',(470+X(-20))/2,200)}
  if(st.ghost){const g=st.ghost;ctx.setLineDash([3,6]);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.moveTo(X(-320),Y(g.a+g.b*-320));ctx.lineTo(X(100),Y(g.a+g.b*100));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillText('best line',X(-150),Y(g.a+g.b*-150)-8)}
  st.dots.forEach(d=>{ctx.fillStyle='#3be3ff';ctx.beginPath();ctx.arc(X(d[0]),Y(d[1]),6,0,7);ctx.fill()});
  if(full){const l=st.line,T0=zeroOf(l);ctx.strokeStyle='#3be3ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X(l.T1),Y(l.P1));ctx.lineTo(X(l.T2),Y(l.P2));ctx.stroke();
   ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(X(l.T1),Y(l.P1));if(isFinite(T0))ctx.lineTo(X(Math.max(-320,Math.min(100,T0))),Y(0));ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;
   [[l.T1,l.P1],[l.T2,l.P2]].forEach(h=>{ctx.fillStyle='rgba(59,227,255,.25)';ctx.beginPath();ctx.arc(X(h[0]),Y(h[1]),22,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(X(h[0]),Y(h[1]),9,0,7);ctx.fill()});
   if(isFinite(T0)&&T0>=-320&&T0<=100){ctx.fillStyle='#ff5a5a';ctx.beginPath();ctx.moveTo(X(T0),Y(0)-12);ctx.lineTo(X(T0)-8,Y(0)-26);ctx.lineTo(X(T0)+8,Y(0)-26);ctx.fill();ctx.font='bold 13px sans-serif';ctx.fillText('zero: '+T0.toFixed(0)+' °C',X(T0),Y(0)-32)}}}
 let tk=null;
 const m=missions(root,['THREE READINGS','COLD MERCURY','MELT PLATEAU'],(i,body)=>{readout();
  if(i===0){const [cv,ctx]=canvas(body,W,H);cv.classList.add('drag');const red=()=>{readout();drawM1(ctx)};
   const r=el('div',{class:'row'});body.appendChild(r);tk=slider(r,'Bath temperature',0,100,5,0,v=>v+' °C',()=>{if(ctx)red()});
   const out=el('div',{class:'out'});
   btn(r,'READ','primary',()=>{const T=tk.get();if(st.dots.some(d=>d[0]===T)){out.innerHTML='<span class="bad">You already read that temperature.</span>';return}const P=read(T);
    if(P===null){out.innerHTML='<span class="bad">No readings left on this bulb. Lay your line, or take a NEW BULB.</span>';return}
    out.textContent='Reading: '+P.toFixed(1)+' kPa at '+T+' °C.';if(st.dots.length===3){const ts=st.dots.map(d=>d[0]),sp=Math.max(...ts)-Math.min(...ts);
     const f=fit();setLine(-300,Math.max(2,f.a+f.b*-300+18),100,f.a+f.b*100-6);out.textContent+=' The chart unfolds: drag the two white handles to lay your line through the dots, then LOCK.';if(sp<=10)vsay(body,'Three readings in a ten-degree huddle. That\u2019s a line drawn through a dot.')}red()});
   btn(r,'LOCK','',()=>{const res=lock();if(res.need){out.innerHTML='<span class="bad">Take three readings first.</span>';return}
    out.innerHTML=res.pass?'<span class="ok">Absolute zero: '+res.T0.toFixed(0)+' °C. The real number is −273.15. Three readings and a ruler got you there.</span>':'<span class="bad">Your line hits zero at '+(isFinite(res.T0)?res.T0.toFixed(0):'—')+' °C. Off by '+(isFinite(res.err)?res.err.toFixed(0):'a lot')+'°. Were your readings too close together?</span> The dotted line is the best line through your dots.';
    if(!res.pass&&st.fails>=2)vsay(body,'Spread them out. Far apart points, steady line.');red()});
   btn(r,'NEW BULB','',()=>{newBulb();out.textContent='Fresh bulb, fresh noise. Three readings.';red()});
   body.appendChild(out);
   let drag=null;const pos=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height,W/b.width]};
   cv.addEventListener('pointerdown',e=>{if(st.dots.length<3)return;const [x,y,s]=pos(e),l=st.line;const d1=Math.hypot(x-X(l.T1),y-Y(l.P1)),d2=Math.hypot(x-X(l.T2),y-Y(l.P2)),R=30*s;
    if(Math.min(d1,d2)<=Math.max(R,26)){drag=d1<=d2?1:2;cv.setPointerCapture(e.pointerId);e.preventDefault()}});
   cv.addEventListener('pointermove',e=>{if(!drag)return;const [x,y]=pos(e);const T=Math.max(-320,Math.min(100,iX(x))),P=Math.max(0,Math.min(140,iY(y)));if(drag===1){st.line.T1=T;st.line.P1=P}else{st.line.T2=T;st.line.P2=P}red()});
   ['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>{drag=null}));
   red()}
  else if(i===1){const [cv,ctx]=canvas(body,W,300);const r=el('div',{class:'row'});body.appendChild(r);let ms=null;ms=slider(r,'Hot water',0,200,1,0,v=>v+' g',()=>{if(ms)paint(null)});ms.input.style.minWidth='300px';
   const out=el('div',{class:'out'});let anim=null;
   function paint(T,frac){ctx.clearRect(0,0,W,300);ctx.textAlign='center';ctx.fillStyle='#8a94a6';ctx.fillRect(300,120,220,150);ctx.fillStyle='#c9ced8';ctx.fillRect(310,200,200,62);
    ctx.fillStyle='rgba(59,140,255,.6)';const g=ms.get();ctx.fillRect(310,200-g*.35,200,g*.35);ctx.fillStyle='#9fb4dc';ctx.fillRect(390,30,30,60);ctx.fillRect(400,90,10,24);
    ctx.fillStyle='#e5ecf6';ctx.font='12px sans-serif';ctx.fillText('mercury 1000 g · 10 °C',410,288);ctx.fillText('tap: 80 °C',405,22);
    const tt=T==null?10:10+(T-10)*(frac==null?1:frac);ctx.fillStyle='#333';ctx.fillRect(640,40,24,220);ctx.fillStyle='#ff5a5a';ctx.fillRect(644,260-tt*2.4,16,tt*2.4);
    ctx.strokeStyle='#5dffb0';ctx.beginPath();ctx.moveTo(630,260-50*2.4);ctx.lineTo(674,260-50*2.4);ctx.stroke();ctx.fillStyle='#5dffb0';ctx.fillText('50 °C',700,264-50*2.4);ctx.fillStyle='#e5ecf6';ctx.fillText(tt.toFixed(1)+' °C',652,284)}
   btn(r,'POUR','primary',()=>{const T=pour(ms.get());cancelAnimationFrame(anim);const t0=performance.now();const step=t=>{const f=Math.min(1,(t-t0)/2000);paint(T,1-Math.pow(1-f,3));if(f<1)anim=requestAnimationFrame(step);else{
      out.innerHTML='Landed at '+T.toFixed(1)+' °C. '+(T>=48&&T<=52?'<span class="ok">Fifty on the nose. Water holds about thirty times more heat per gram than mercury.</span>':T>52?'<span class="bad">Too much hot water. Mercury barely fights back.</span>':'<span class="bad">Not enough hot water.</span>');
      if(T>52)vsay(body,'Mercury is heavy, not thirsty.')}};anim=requestAnimationFrame(step)});
   body.appendChild(out);body.appendChild(el('p',{class:'small'},'Mercury holds 0.033 cal per gram per degree, water 1.00 <span class="badge-bonus">BONUS DATA</span> (the book only says water holds much more).'));paint(null)}
  else{const [cv,ctx]=canvas(body,W,300);const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   const Tof=t=>t<20?-20+t:t<60?0:Math.min(60,(t-60)*1.2);let t=0,raf=null;
   function paint(){ctx.clearRect(0,0,W,300);ctx.strokeStyle='#567';ctx.strokeRect(60,20,800,250);ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='left';ctx.fillText('temperature',66,36);ctx.fillText('time →',800,262);
    const y=T=>200-T*2.2;ctx.strokeStyle='#9fb4dc';ctx.beginPath();ctx.moveTo(60,y(0));ctx.lineTo(860,y(0));ctx.stroke();ctx.fillText('0 °C',20,y(0)+4);
    ctx.strokeStyle='#ffb84a';ctx.lineWidth=3;ctx.beginPath();for(let s=0;s<=t;s+=.5){const x=60+s*7;s?ctx.lineTo(x,y(Tof(s))):ctx.moveTo(x,y(Tof(s)))}ctx.stroke();ctx.lineWidth=1;
    ctx.fillStyle=t<60?'rgba(200,240,255,.8)':'rgba(59,140,255,.6)';ctx.fillRect(760,60,60,60*(t<20?1:t<60?1-(t-20)/40:0)+ (t>=20?0:0));}
   const run=()=>{t=Math.min(110,t+.25);paint();if(t<110)raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run);
   btn(r,'WHERE DID THE HEAT GO?','primary',()=>{if(t>=21&&t<=59){plateau();out.innerHTML='<span class="ok">Flat line. Heat going in, temperature not moving.</span> <span class="chip">Latent heat: melting eats heat without warming</span>'}else out.innerHTML='<span class="bad">Not there: the temperature is still moving. Tap while the line is flat.</span>'});
   btn(r,'REPLAY','',()=>{cancelAnimationFrame(raf);t=0;raf=requestAnimationFrame(run)});body.appendChild(out)}
  readout()});
 m.go(0);
 window.PW_ZERO={mission:()=>m,go:i=>m.go(i),read,setLine,lock,newBulb,pour,plateau,readings:()=>left(),won:()=>wonOnce,stars:()=>st.stars||0,state:st};
})();
