/* VI.3 toy "Speed Adder" (v23 sims). Stages of 0.6c combine by V = (v₁+v₂)/(1+v₁v₂): 0.6 → 0.8824 → 0.9692 → 0.9923 → 0.9981 → 0.9995. Grey ghost = Galilean naive sum.
   Suit m₀ = 200 kg: m = γm₀ (459 kg at 0.9c), energy bar (γ−1)m₀c². Two-ships view for 0.75c ⊕ 0.75c = 0.96c. Hook: window.PW_ADDER (+ .sim()). */
(function(){const {el,btn,slider,stage}=CH6,M0=200;
function adder(box,o){const S=stage(box),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={n:0,real:0,naive:0,show:0,b:o.b0||0,flash:0,t:0};const add=(a,b)=>(a+b)/(1+a*b);let sl=null;
 if(o.mode==='stack'){btn(row,'🔥 FIRE STAGE (+0.6c)','primary',()=>stage1());btn(row,'RESET','',()=>reset())}
 if(o.mode==='mass')sl=slider(row,'Suit speed',0,0.995,0.005,0,x=>x.toFixed(3)+'c',x=>{st.b=x;txt()});
 function stage1(){st.n++;st.naive=+(st.naive+0.6).toFixed(1);st.real=add(st.real,0.6);st.flash=1;txt();return st.real}
 function reset(){st.n=0;st.naive=0;st.real=0;st.show=0;txt()}
 function gam(b){return 1/Math.sqrt(1-b*b)}function sp(){return o.mode==='mass'?st.b:st.real}
 function txt(){const b=sp();rd.textContent=o.mode==='ships'?'EACH SHIP 0.75c (station view) · NAIVE CLOSING 1.50c · PILOT MEASURES '+add(.75,.75).toFixed(2)+'c':'STAGES '+st.n+' · NAIVE '+st.naive.toFixed(1)+'c · REAL '+(o.mode==='mass'?st.b.toFixed(3):st.real.toFixed(4))+'c · SUIT '+Math.round(M0*gam(b))+' kg'}
 const X=b=>60+b*640;
 S.loop(dt=>{st.t+=dt;st.show+=(sp()-st.show)*Math.min(1,dt*4);st.flash=Math.max(0,st.flash-dt*2);c.clearRect(0,0,900,420);c.font='14px sans-serif';c.textAlign='center';
  if(o.mode==='ships'){const u=(st.t%4)/4,x1=80+300*u,x2=820-300*u;c.fillStyle='#e5ecf6';c.fillText('station',450,370);c.fillStyle='#8d93a3';c.fillRect(430,330,40,20);
   [[x1,1,'#ff5a5a'],[x2,-1,'#5dffb0']].forEach(([x,d,col])=>{c.save();c.translate(x,200);c.scale(d,1);c.fillStyle=col;c.beginPath();c.moveTo(30,0);c.lineTo(-20,-14);c.lineTo(-20,14);c.fill();c.fillStyle='rgba(255,140,58,.8)';c.fillRect(-34,-5,14,10);c.restore()});
   c.fillStyle='#9fb4dc';c.fillText('0.75c →',x1,170);c.fillText('← 0.75c',x2,170);c.font='bold 20px sans-serif';c.fillStyle='#8d93a3';c.fillText('Galileo: 0.75 + 0.75 = 1.50c',450,80);c.fillStyle='#3be3ff';c.fillText('Einstein: (0.75 + 0.75) ÷ (1 + 0.5625) = 0.96c',450,110);return}
  c.strokeStyle='#4a5878';c.lineWidth=3;c.beginPath();c.moveTo(60,120);c.lineTo(700,120);c.stroke();c.fillStyle='rgba(255,90,90,'+(0.5+0.3*Math.sin(st.t*4))+')';c.fillRect(698,60,10,120);c.fillStyle='#ffb0b0';c.fillText('LIGHT SPEED: 1c',703,50);
  for(let k=0;k<=10;k++){c.fillStyle='#9fb4dc';c.fillText((k/10).toFixed(1),X(k/10),150)}
  if(o.mode==='stack'){const gx=st.naive<=1?X(st.naive):870;c.fillStyle='rgba(141,147,163,.8)';c.beginPath();c.arc(gx,95,10,0,7);c.fill();c.fillText(st.naive>1?'naive '+st.naive.toFixed(1)+'c →':'naive',gx,78)}
  c.fillStyle='#3be3ff';c.beginPath();c.arc(X(st.show),120,12+st.flash*8,0,7);c.fill();c.fillStyle='#e5ecf6';c.fillText(st.show.toFixed(4)+'c',X(st.show),180);
  const g=gam(sp()),m=M0*g;c.fillStyle='#c9ced8';c.fillRect(760,330,110,10);c.fillStyle='#c8323a';c.fillRect(795,250,40,70);c.fillStyle='#c9ced8';c.fillRect(800,228,30,22);c.fillRect(788,252,7,50);c.fillRect(835,252,7,50);c.fillRect(800,320,12,10);c.fillRect(818,320,12,10);
  c.fillStyle='#e5ecf6';c.font='bold 18px sans-serif';c.fillText(Math.round(m)+' kg',815,370);c.font='13px sans-serif';c.fillText('suit on the scale',815,390);
  c.strokeStyle='#3be3ff';c.lineWidth=2;c.beginPath();for(let k=0;k<=99;k++){const b=k/100,y=400-Math.min(170,(gam(b)-1)*30);k?c.lineTo(60+b*560,y):c.moveTo(60,y)}c.stroke();
  c.fillStyle='#ffd84a';c.beginPath();c.arc(60+sp()*560,400-Math.min(170,(g-1)*30),7,0,7);c.fill();c.fillStyle='#9fb4dc';c.textAlign='left';c.fillText('energy needed (γ − 1)·m₀c² climbs to infinity at c',70,230)});
 txt();return {get:j=>j===0?String(st.b):'',stage:stage1,reset,real:()=>st.real,set:x=>sl&&sl.set(x),mass:()=>M0*gam(sp())}}
CH6.quiz('adder-root',{hook:'PW_ADDER',missions:[
 {n:'Beat Light',t:'Each stage boosts you 0.6c relative to where you just were. Fire 5 stages: the grey ghost (Galileo) runs off past 3c. What is your REAL speed?',sim:b=>adder(b,{mode:'stack'}),f:[{l:'Real speed',u:'× c',a:()=>0.9981,tol:0.001}],ok:'You did the arithmetic for 3c. The universe gave you 0.9981c.',v:'That’s the grey line. Look at the cyan one.'},
 {n:'Two Ships',t:'Two ships head toward each other at 0.75c each (station view). How fast does one measure the other closing?',sim:b=>adder(b,{mode:'ships'}),f:[{l:'Closing speed',u:'× c',a:()=>0.96,tol:0.005}],ok:'0.75 + 0.75 = 0.96. In this universe.',v:'Divide by one plus the product. Light speed counts as 1.'},
 {n:'Weigh the Suit',t:'The suit has 200 kg rest mass. Slide the speed until the scale reads 459 kg. Then: what does it read at 0.99c?',sim:b=>adder(b,{mode:'mass'}),f:[{l:'Speed',sim:true,a:()=>0.9,tol:0.005},{l:'Mass at 0.99c',u:'kg',a:()=>1418,rel:0.02}],ok:'MASS-ENERGY METER reads true. γ(0.9c) = 2.294, γ(0.99c) = 7.09.',v:'459 ÷ 200 = γ. Which speed gives that γ?'}],
 win:{msg:'MASS-ENERGY METER ONLINE. You’re heavy and still slower than light.',vera:'Avram, thirteen. Physics, everything.'}});
})();
