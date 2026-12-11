/* III.1 toy "Ice Rink Recoil". Momentum mA·vA = mB·vB; spring energy E = ½kx² (k = 2000 N/m) shared between the carts.
   M1 No Scale: suit cart 60 kg, crate from {15,24,40} kg, x = 0.20 m; guess mC = 60·dA/dC (±5%).
   M2 Payload Launch: payload 10 kg, choose mA 20–80 kg and x 0.05–0.40 m; vB = 3.0 ± 0.15 and vA ≤ 1.0 (wall).
   M3 Fuel Share (BONUS rocket equation): v = 2.5·ln((1 + 1.1F)/(1 + 0.1F)) km/s, payload 1 t, tank = 10% of fuel.
   RUNS LEFT 6 shared by M1+M2; refill resets both. Hook: window.PW_ICE. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH3, root=document.getElementById('ice-root');
 const K=2000, W=900, H=300, PX=100;           // 1 m = 100 px
 const CRATES=[15,24,40];
 const st={m:0,runs:6,refilled:false,crate:CRATES[Math.floor(Math.random()*3)],m1:false,m2:false,m3:[false,false,false],m1first:null,m1tries:0,
  mA:50,x:0.2,fuel:0,used:0,missed:false,last:null};
 function speeds(mA,mB,x){const E=.5*K*x*x;const vB=Math.sqrt(2*E/(mB*(1+mB/mA)));return {vA:mB*vB/mA,vB,E}}
 function rocket(F){return 2.5*Math.log((1+1.1*F)/(1+.1*F))}
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 function draw(ctx,mA,mB,label,res,wall){ctx.clearRect(0,0,W,H);
  const g=ctx.createLinearGradient(0,150,0,260);g.addColorStop(0,'#cfefff');g.addColorStop(1,'#7fb7d6');ctx.fillStyle=g;ctx.fillRect(0,170,W,90);
  ctx.strokeStyle='rgba(255,255,255,.5)';for(let i=0;i<W;i+=10){ctx.beginPath();ctx.moveTo(i,250);ctx.lineTo(i,i%100?256:262);ctx.stroke()}
  if(wall){ctx.fillStyle=res&&res.wallHit?'#ff5a5a':'#6b7280';ctx.fillRect(150,90,18,170);ctx.fillStyle='#fde047';for(let y=95;y<255;y+=24)ctx.fillRect(150,y,18,10)}
  const cart=(x,m,col,ghost,txt,side)=>{const w=40+m*.5;ctx.globalAlpha=ghost?.45:1;ctx.fillStyle=ghost?'#3be3ff':col;ctx.fillRect(x-w/2,170-50,w,48);ctx.fillStyle=ghost?'#3be3ff':'#c0c6d0';ctx.fillRect(x-w/2,166-50,w,6);
   ctx.fillStyle='#0b1220';ctx.beginPath();ctx.arc(x-w/3,172,7,0,7);ctx.arc(x+w/3,172,7,0,7);ctx.fill();ctx.globalAlpha=1;
   if(txt){ctx.fillStyle='#fff';ctx.font='bold 14px sans-serif';if(side){ctx.textAlign='center';ctx.fillText(txt,x+side*18,108)}else{ctx.textAlign='center';ctx.fillText(txt,x,150)}}};
  const A0=400,B0=500;
  if(!res){ctx.strokeStyle='#ffd24a';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=10;i++)ctx.lineTo(A0+25+i*5,i%2?135:155);ctx.stroke();ctx.lineWidth=1}
  cart(A0,mA,'#c0392b',false,'SUIT '+mA+' kg',-1);cart(B0,mB,'#8b95a5',false,label,1);
  if(res){const a=A0-res.vA*PX,b=B0+res.vB*PX;cart(a,mA,0,true,'1 s');cart(b,mB,0,true,'1 s');
   ctx.strokeStyle='#5dffb0';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(A0,105);ctx.lineTo(a,105);ctx.moveTo(B0,105);ctx.lineTo(b,105);ctx.stroke();ctx.setLineDash([])}}
 /* carts slide for exactly 1 s, then the 1 s ghosts and markers appear */
 function anim(ctx,mA,mB,label,res,wall,done){const t0=performance.now();(function f(){const t=Math.min(1,(performance.now()-t0)/1000);
  draw(ctx,mA,mB,label,null,wall);ctx.clearRect(0,100,W,80);ctx.fillStyle='#cfefff';const sh={vA:res.vA*t,vB:res.vB*t};draw(ctx,mA,mB,label,Object.assign({},res,sh),wall);
  if(t<1)requestAnimationFrame(f);else{draw(ctx,mA,mB,label,res,wall);done&&done()}})()}
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 function readout(){rd.textContent='MISSION '+(m.cur()+1)+' · RUNS LEFT '+st.runs}
 function spend(out){if(st.runs<=0){out.innerHTML='<span class="bad">No runs left. Tap REFILL to start M1 and M2 again with new draws.</span>';return false}st.runs--;st.used++;readout();return true}
 function refill(){st.runs=6;st.refilled=true;st.m1=false;st.m2=false;st.crate=CRATES[Math.floor(Math.random()*3)];st.m1first=null;st.m1tries=0;readout();m.go(m.cur())}
 function release1(){const r=speeds(60,st.crate,.2);st.last=r;return {dA:r.vA,dB:r.vB,vA:r.vA,vB:r.vB}}
 function guess(kg){st.m1tries++;const p=Math.abs(kg-st.crate)/st.crate*100;if(st.m1first===null)st.m1first=p;const ok=p<=5;if(ok&&!st.m1){st.m1=true;m.mark(0);check()}return {ok,p,crate:ok?st.crate:null}}
 function release2(){const r=speeds(st.mA,10,st.x);const wallHit=r.vA>1.0;const ok=!wallHit&&Math.abs(r.vB-3)<=.15;if(ok&&!st.m2){st.m2=true;m.mark(1);check()}return {dA:r.vA,dB:r.vB,vA:r.vA,vB:r.vB,wallHit,ok}}
 function fuel(F){st.fuel=F;const v=rocket(F),share=F/(1+1.1*F)*100;
  if(Math.abs(v-2.5)<=.1)st.m3[0]=true;if(Math.abs(v-5)<=.1&&st.m3[0])st.m3[1]=true;if(F>=200&&st.m3[1])st.m3[2]=true;
  if(st.m3.every(Boolean)&&!st.m3done){st.m3done=true;m.mark(2);check()}return {v,share}}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3done){const s=1+((st.used<=4&&!st.refilled)?1:0)+((st.m1first!==null&&st.m1first<=2)?1:0);win(s);
  if(!wonOnce){wonOnce=true;const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>THRUSTERS Mk I ONLINE. Throw stuff backwards, go forwards.</b> '+stars(s)+'</p>';vsay(b,'Three laws, one ice rink. Newton would take the credit and sue someone.');root.appendChild(b)}}}
 const m=missions(root,['NO SCALE','PAYLOAD LAUNCH','FUEL SHARE'],(i,body)=>{readout();
  if(i===0){const [cv,ctx]=canvas(body,W,H);draw(ctx,60,40,'CRATE ? kg');
   body.appendChild(el('p',{class:'lead'},'Spring squeezed 0.20 m. Release, then read the ghosts: where each cart is after exactly 1 second.'));
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   btn(r,'RELEASE','primary',()=>{if(!spend(out))return;const res=release1();out.innerHTML='…';anim(ctx,60,40,'CRATE ? kg',res,false,()=>out.innerHTML='Suit cart slid <b>'+res.dA.toFixed(2)+' m</b> left. Crate slid <b>'+res.dB.toFixed(2)+' m</b> right.')});
   const dial=slider(r,'Crate mass',5,100,.5,50,v=>v.toFixed(1)+' kg');
   btn(r,'WEIGH IT','',()=>{const g=guess(dial.get());if(g.ok){out.innerHTML='<span class="ok">Crate: '+st.crate+' kg. You weighed it with a spring and a ruler. No scale needed.</span>'}
    else{out.innerHTML='<span class="bad">Off by '+g.p.toFixed(0)+'%. Who slid further? The lighter one. By how much?</span>';if(st.m1tries===1)vsay(body,'Lighter slides further. Twice as far means half the mass.')}});
   body.appendChild(out)}
  if(i===1){const [cv,ctx]=canvas(body,W,H);const redraw=res=>draw(ctx,st.mA,10,'PAYLOAD 10 kg',res,true);redraw();
   body.appendChild(el('p',{class:'lead'},'Get the 10 kg payload going at 3.0 m/s. The wall is 2 m behind the suit cart: hit it faster than 1.0 m/s and it breaks.'));
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   slider(r,'Suit cart (plates)',20,80,10,st.mA,v=>v+' kg',v=>{st.mA=v;redraw()});slider(r,'Spring squeeze',.05,.40,.01,st.x,v=>v.toFixed(2)+' m',v=>{st.x=v});
   btn(r,'RELEASE','primary',()=>{if(!spend(out))return;const res=release2();out.innerHTML='…';anim(ctx,st.mA,10,'PAYLOAD 10 kg',res,true,()=>{
    if(res.wallHit){out.innerHTML='<span class="bad">WALL HIT: the suit cart recoiled at '+res.vA.toFixed(2)+' m/s. Heavier cart, or less spring.</span>';vsay(body,'The wall is not a spring. Neither am I.')}
    else if(res.ok)out.innerHTML='<span class="ok">Payload away at '+res.vB.toFixed(2)+' m/s, wall safe ('+res.vA.toFixed(2)+' m/s). Every push got its push back.</span>';
    else out.innerHTML='Payload at <b>'+res.vB.toFixed(2)+' m/s</b>. Target 3.0.'})});
   btn(r,'REFILL','',refill);body.appendChild(out)}
  if(i===2){const [cv,ctx]=canvas(body,W,H);const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   body.insertBefore(el('p',{class:'lead'},'Payload 1 tonne. The tank weighs 10% of the fuel it holds. Exhaust leaves at 2.5 km/s. Hit 2.5 km/s, then 5.0, then try for 7.5. <span class="badge-bonus">BONUS, NOT IN THE BOOK</span> the rocket equation; Gamow gives only the rule.'),cv);
   const goals=el('div',{class:'readout'});body.appendChild(goals);
   function plot(F){ctx.clearRect(0,0,W,H);const x0=470,y0=270,gw=400,gh=230;
    ctx.fillStyle='#8b95a5';ctx.fillRect(120,260-0,60,10);const share=F/(1+1.1*F);ctx.fillStyle='#c0c6d0';ctx.beginPath();ctx.moveTo(150,30);ctx.lineTo(185,80);ctx.lineTo(185,260);ctx.lineTo(115,260);ctx.lineTo(115,80);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffb84a';ctx.fillRect(125,260-170*share,50,170*share);ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('FUEL '+(share*100).toFixed(0)+'%',150,285);
    ctx.strokeStyle='#567';ctx.strokeRect(x0,y0-gh,gw,gh);ctx.fillStyle='#9fb4dc';ctx.textAlign='left';ctx.fillText('burnout speed vs fuel share',x0,y0-gh-8);
    [2.5,5,7.5].forEach(v=>{const y=y0-v/8*gh;ctx.strokeStyle='rgba(255,184,74,.5)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x0+gw,y);ctx.stroke();ctx.setLineDash([]);ctx.fillText(v+' km/s',x0+gw+6,y+4)});
    ctx.strokeStyle='#3be3ff';ctx.lineWidth=2;ctx.beginPath();for(let s=0;s<=.905;s+=.005){const Fs=s/(1-1.1*s);const v=rocket(Fs);ctx.lineTo(x0+s/.91*gw,y0-v/8*gh)}ctx.stroke();ctx.lineWidth=1;
    const v=rocket(F);ctx.fillStyle='#5dffb0';ctx.beginPath();ctx.arc(x0+share/.91*gw,y0-v/8*gh,6,0,7);ctx.fill()}
   const sl=slider(r,'Fuel',0,200,.1,st.fuel,v=>v.toFixed(1)+' t',F=>{const f=fuel(F);plot(F);
    let t='Fuel share '+f.share.toFixed(0)+'% · burnout '+f.v.toFixed(2)+' km/s';
    if(F>=200){t+=' · <span class="bad">MAX 5.99 km/s · NOT ENOUGH, EVER. One stage can’t do it. (Later rockets drop empty stages.)</span>';vsay(body,'More fuel means more tank to carry. That’s the trap.')}
    if(st.m3done)t+=' · <span class="ok">You just met the reason rockets are mostly fuel.</span>';out.innerHTML=t;
    goals.textContent='TARGETS: 2.5 km/s '+(st.m3[0]?'✓':'·')+'  5.0 km/s '+(st.m3[1]?'✓':'·')+'  7.5 km/s '+(st.m3[2]?'✗ impossible, seen':'·')});
   sl.input.style.minWidth='320px';body.appendChild(out)}
 });
 m.go(0);
 window.PW_ICE={mission:()=>m.cur()+1,crate:()=>st.crate,release:()=>m.cur()===1?release2():release1(),guess,setA(kg){st.mA=kg},setX(x){st.x=x},fuel,runs:()=>st.runs,state:st};
})();
