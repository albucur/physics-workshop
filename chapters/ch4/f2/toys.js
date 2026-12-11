/* IV.2 toy "Paddle Wheel Rig". Work per drop W = w·h (ft·lb); ΔT(°F) = W·(1 − f)/(772·m) with friction f ~ U(0, 4%) per drop; thermometer noise N(0, 0.02 °F).
   M1 Find the Rate: 1 lb water, 10 lb × 7 ft, 40 drops; pass 734–811. M2 Exactly Five: 2 lb water, one RUN, 5.0 ± 0.2 °F.
   M3 Blunt vs Sharp: 50 kg bronze +40 °C (753 kJ; c 0.09 cal/g·°C, 1 cal = 4.186 J, horse 750 W: BONUS DATA), blunt 95 % / sharp 70 %, 20-min shift.
   Stars: 1 + (M2 on the first run) + (M3 with one horse). Hook: window.PW_JOULE. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH4, root=document.getElementById('joule-root');
 const J=772,W=900,H=380,NEED=50000*.09*4.186*40,HP=750;
 const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const st={T:0,work:0,left:40,log:[],m1:false,rateGuess:null,m2:false,runs:0,m2first:false,plan:{w:10,h:7,n:1},m3:false,m3one:false,heatOut:0};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const reading=()=>Math.round((st.T+gauss()*.02)*100)/100;
 function readout(){rd.textContent=m.cur()===0?'DROPS LEFT '+st.left+' · WATER +'+(st.log.length?st.log[st.log.length-1][1].toFixed(2):'0.00')+' °F':m.cur()===1?'2 lb WATER · ONE RUN · TARGET +5.0 °F'+(st.rateGuess?' · YOUR RATE '+st.rateGuess:''):'50 kg BRONZE · +40 °C BEFORE THE SHIFT ENDS (20 min)'}
 function drop(n){n=Math.min(n||1,st.left);for(let i=0;i<n;i++){const w=70;st.work+=w;st.T+=w*(1-Math.random()*.04)/(J*1)}st.left-=n;const r=reading();if(n>0)st.log.push([st.work,r]);return r}
 function rate(v){const ok=v>=734&&v<=811;st.rateGuess=v;if(ok&&!st.m1){st.m1=true;m.mark(0);check()}return {pass:ok,off:Math.abs(v-J)/J*100}}
 function plan(w,h,n){st.plan={w,h,n};return st.plan}
 function run(){const {w,h,n}=st.plan;let T=0;for(let i=0;i<n;i++)T+=w*h*(1-Math.random()*.04)/(J*2);st.runs++;const ok=Math.abs(T-5)<=.2;if(ok&&!st.m2){st.m2=true;st.m2first=st.runs===1;m.mark(1);check()}return Math.round(T*100)/100}
 function bore(type,horses){const eff=type==='blunt'?.95:.70,sec=NEED/(HP*horses*eff),min=sec/60,pass=min<=20;if(pass&&horses===1)st.m3one=true;if(pass&&!st.m3){st.m3=true;m.mark(2);check()}return {min:Math.round(min*10)/10,pass}}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3&&!wonOnce){wonOnce=true;const s=1+(st.m2first?1:0)+(st.m3one?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>ENERGY LEDGER Mk I ONLINE.</b> Every joule in, every joule out. '+stars(s)+'</p>';vsay(b,'You converted falling lead into hot water at a fixed price. That\u2019s the first law, with plumbing.');root.appendChild(b)}}
 function rig(ctx,wy,T,lab){ctx.clearRect(0,0,W,H);ctx.textAlign='center';
  ctx.fillStyle='#b87333';ctx.fillRect(160,170,220,170);ctx.fillStyle='rgba(59,140,255,.45)';ctx.fillRect(170,190,200,140);
  ctx.strokeStyle='#e5ecf6';ctx.lineWidth=3;const a=wy/20;for(let i=0;i<6;i++){const t=a+i*Math.PI/3;ctx.beginPath();ctx.moveTo(270,260);ctx.lineTo(270+60*Math.cos(t),260+40*Math.sin(t));ctx.stroke()}
  ctx.beginPath();ctx.moveTo(270,260);ctx.lineTo(270,60);ctx.lineTo(470,60);ctx.lineTo(470,80+wy);ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#9fb4dc';ctx.beginPath();ctx.arc(470,60,14,0,7);ctx.fill();
  ctx.fillStyle='#777';ctx.fillRect(450,80+wy,40,40);ctx.fillStyle='#fff';ctx.font='bold 12px sans-serif';ctx.fillText('LEAD',470,104+wy);
  ctx.fillStyle='#333';ctx.fillRect(390,120,16,220);ctx.fillStyle='#ff5a5a';const hh=Math.min(210,40+T*30);ctx.fillRect(393,340-hh,10,hh);
  ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText(lab,600,330);ctx.font='12px sans-serif';ctx.fillText('thermometer (0.01 °F)',398,358)}
 const m=missions(root,['FIND THE RATE','EXACTLY FIVE','BLUNT VS SHARP'],(i,body)=>{readout();
  if(i===0){const [cv,ctx]=canvas(body,W,H);const nb=el('div',{class:'notebook'});const out=el('div',{class:'out'});let anim=null;
   const paint=(wy)=>rig(ctx,wy||0,st.T,'work so far '+st.work+' ft·lb');
   const log=()=>{nb.innerHTML='<b>NOTEBOOK</b> total work (ft·lb) → thermometer (°F above start)<br>'+(st.log.map(l=>l[0]+' → +'+l[1].toFixed(2)).join('<br>')||'—');nb.scrollTop=1e5};
   const go=n=>{if(st.left<=0){out.innerHTML='<span class="bad">Out of drops. NEW WATER resets the rig.</span>';return}const r=drop(n);out.textContent='Thermometer: +'+r.toFixed(2)+' °F after '+st.work+' ft·lb.';log();readout();
    cancelAnimationFrame(anim);const t0=performance.now();const s=t=>{const f=Math.min(1,(t-t0)/600);paint(f*200);if(f<1)anim=requestAnimationFrame(s);else paint(0)};anim=requestAnimationFrame(s)};
   const r=el('div',{class:'row'});body.appendChild(r);btn(r,'DROP','primary',()=>go(1));btn(r,'WIND ×5','',()=>go(5));btn(r,'NEW WATER','',()=>{st.T=0;st.work=0;st.left=40;st.log=[];log();readout();paint();out.textContent='Fresh water, 40 drops.'});
   body.appendChild(nb);const r2=el('div',{class:'row'});body.appendChild(r2);const rs=slider(r2,'Exchange rate',500,1000,1,650,v=>v+' ft·lb per lb·°F');rs.input.style.minWidth='300px';
   btn(r2,'CHECK RATE','primary',()=>{const drops=40-st.left;const res=rate(rs.get());
    out.innerHTML=res.pass?'<span class="ok">Your rate: '+rs.get()+'. Joule\u2019s: 772. You just measured the price of heat.</span>':'<span class="bad">Off by '+res.off.toFixed(0)+'%. Few drops, noisy thermometer. More data, steadier answer.</span>';
    if(drops<10)vsay(body,'Two data points and a hunch. Joule would be embarrassed for you.')});
   body.appendChild(out);log();paint()}
  else if(i===1){const [cv,ctx]=canvas(body,W,H);const out=el('div',{class:'out'});const r=el('div',{class:'row pick'});body.appendChild(r);r.appendChild(el('span',{class:'small'},'Weight'));
   [10,20,50].forEach(w=>{const b=btn(r,w+' lb',st.plan.w===w?'on':'',()=>{st.plan.w=w;[...r.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b));show()});b.dataset.v=w});
   const r2=el('div',{class:'row'});body.appendChild(r2);let hs=null,ns=null;
   const show=()=>{if(!hs||!ns)return;st.plan.h=hs.get();st.plan.n=ns.get();rig(ctx,0,0,'planned: '+st.plan.w+' lb × '+st.plan.h+' ft × '+st.plan.n+' drops = '+(st.plan.w*st.plan.h*st.plan.n)+' ft·lb')};
   hs=slider(r2,'Height',1,7,.5,7,v=>v+' ft',show);ns=slider(r2,'Drops',1,30,1,1,v=>v+'',show);
   btn(r2,'RUN','primary',()=>{const T=run();rig(ctx,0,T,'rise +'+T.toFixed(2)+' °F');out.innerHTML='Rise: '+T.toFixed(2)+' °F. '+(Math.abs(T-5)<=.2?'<span class="ok">Five degrees, one shot, no peeking.</span>':'<span class="bad">'+T.toFixed(2)+' °F. Check your rate and the friction.</span>');if(Math.abs(T-5)>.2)vsay(body,'Your exchange rate came from somewhere. Go check where.')});
   body.appendChild(out);show()}
  else{const [cv,ctx]=canvas(body,W,H);const out=el('div',{class:'out'});let type='blunt',horses=1,raf=null;
   const r=el('div',{class:'row pick'});body.appendChild(r);r.appendChild(el('span',{class:'small'},'Borer'));
   [['blunt','BLUNT · 95% stays in the metal'],['sharp','SHARP · 70% (rest leaves in hot chips)']].forEach(([k,t])=>{const b=btn(r,t,k===type?'on':'',()=>{type=k;[...r.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b))});b.dataset.v=k});
   const r2=el('div',{class:'row pick'});body.appendChild(r2);r2.appendChild(el('span',{class:'small'},'Horses'));
   [1,2,3].forEach(h=>{const b=btn(r2,'×'+h,h===horses?'on':'',()=>{horses=h;[...r2.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b))});b.dataset.v=h});
   const paint=(min,dT,ho)=>{ctx.clearRect(0,0,W,H);ctx.textAlign='center';ctx.strokeStyle='#567';ctx.beginPath();ctx.ellipse(200,250,140,50,0,0,7);ctx.stroke();
    const a=min*2;for(let k=0;k<horses;k++){const t=a+k*2*Math.PI/horses;ctx.fillStyle='#8b5a2b';ctx.beginPath();ctx.ellipse(200+140*Math.cos(t),250+50*Math.sin(t),22,12,0,0,7);ctx.fill()}
    const g=Math.min(1,dT/40);ctx.fillStyle='rgb('+Math.round(120+135*g)+','+Math.round(90+40*g)+',60)';ctx.fillRect(420,220,300,60);ctx.fillStyle='#ccc';ctx.fillRect(380,243,40,14);
    ctx.fillStyle='#e5ecf6';ctx.font='bold 16px sans-serif';ctx.fillText('Block +'+dT.toFixed(1)+' °C · shift '+Math.max(0,20-min).toFixed(1)+' min left',570,200);
    ctx.font='bold 14px sans-serif';ctx.fillStyle='#ffb84a';ctx.fillText('HEAT OUT SO FAR: '+Math.round(ho/1000)+' kJ',570,330);ctx.font='12px sans-serif';ctx.fillStyle='#9fb4dc';ctx.fillText('(no upper limit: the horse keeps walking, the heat keeps coming)',570,350);
    ctx.strokeStyle='#3be3ff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(800,90,40,-Math.PI/2,-Math.PI/2+Math.min(1,min/20)*2*Math.PI);ctx.stroke();ctx.lineWidth=1;ctx.fillText('clock ×60',800,150)};
   btn(body.appendChild(el('div',{class:'row'})),'BORE','primary',()=>{const res=bore(type,horses),eff=type==='blunt'?.95:.70;cancelAnimationFrame(raf);const t0=performance.now();
    const step=t=>{const min=Math.min(20,(t-t0)/1000),dT=Math.min(40,min*60*HP*horses*eff/NEED*40);st.heatOut+=HP*horses*60*.016*eff;paint(min,dT,st.heatOut);
     if(min<Math.min(20,res.min))raf=requestAnimationFrame(step);else{paint(Math.min(20,res.min),res.pass?40:dT,st.heatOut);out.innerHTML=res.pass?'<span class="ok">Bored and boiling in '+res.min+' min. The horse is still walking and the heat is still coming.</span>':'<span class="bad">Shift\u2019s over. Sharp borers cut fast but carry heat away in the chips. (Needed '+res.min+' min.)</span>';
      if(!res.pass&&type==='sharp')vsay(body,'The chips are leaving with your heat.')}};raf=requestAnimationFrame(step)});
   body.appendChild(out);body.appendChild(el('p',{class:'small'},'Horse about 750 W (one horsepower), 1 cal = 4.186 J, bronze 0.09 cal/g·°C <span class="badge-bonus">BONUS DATA</span>'));paint(0,0,st.heatOut)}
  readout()});
 m.go(0);
 window.PW_JOULE={mission:()=>m,go:i=>m.go(i),drop,rate,plan,run,bore,drops:()=>st.left,won:()=>wonOnce,stars:()=>st.stars||0,state:st};
})();
