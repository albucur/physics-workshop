/* V.5 Field Test "Moon Ping" (FORECAST). Moon ≈ 60 Earth radii (Chapter III) = 384,400 km (BONUS DATA: average distance); c = 299,792 km/s (the book's 3×10¹⁰ cm/s, refined; BONUS DATA).
   Echo t = 2·384,400/299,792 = 2.564 s. Mystery pulses (one-way distance, round trip): (a) mountain 15 km, 100.0 µs → 300,000 km/s: radio / light; (b) 15 km, 88.0 s → 0.341 km/s: sound (Chapter IV);
   (c) cable 15 km, 150 µs → 200,000 km/s: an electromagnetic wave slowed by the cable (BONUS, NOT IN THE BOOK).
   Stars: forecast within ±0.03 s · echo caught with a gate ≤ 0.10 s wide · all three speeds within ±3 %. Hook: window.PW_FT55. */
(function(){
 const {el,btn,slider,ft,stars}=CH5, root=document.getElementById('ft-root');
 const ECHO=2*384400/299792, P={a:{d:15,t:'100.0 µs',v:300000},b:{d:15,t:'88.0 s',v:15*2/88},c:{d:15,t:'150 µs',v:200000}};
 const st={fc:null,a:2.0,w:0.5,got:[false,false,false],sp:{},best:0,pings:0};
 const box=el('div',{class:'box'});root.appendChild(box);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>There and back. Don\u2019t forget the back.';
 box.appendChild(el('p',{class:'small'},'<b>STEP 1 · FORECAST.</b> The Moon is about 60 Earth radii away: 384,400 km <span class="badge-bonus">BONUS DATA</span>. Radio travels at the speed Maxwell predicted, 299,792 km/s <span class="badge-bonus">BONUS DATA</span>. When does the echo come back?'));
 const r1=el('div',{class:'fcrow'});box.appendChild(r1);const fi=el('input',{class:'fc',type:'text',inputmode:'decimal',placeholder:'s','aria-label':'echo forecast in seconds'});r1.appendChild(el('span',null,'Echo after'));r1.appendChild(fi);r1.appendChild(el('span',null,'s'));
 btn(r1,'LOG FORECAST','primary',()=>forecast(parseFloat(fi.value.replace(',','.'))));const fo=el('span',{class:'small'});r1.appendChild(fo);
 box.appendChild(el('p',{class:'small'},'<b>STEP 2 · LISTEN.</b> Drag the gate on the trace (or use the sliders). A narrow gate at the right time beats the noise.'));
 const [cv,ctx]=CH5.canvas(box,900,200);cv.classList.add('drag','nosel');
 const X=t=>40+t*205,T=x=>(x-40)/205;let noise=Array.from({length:410},()=>Math.random());let echoShow=false;
 function draw(){ctx.clearRect(0,0,900,200);ctx.strokeStyle='#33476e';ctx.beginPath();for(let s=0;s<=4;s++){ctx.moveTo(X(s),20);ctx.lineTo(X(s),170)}ctx.stroke();
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='center';for(let s=0;s<=4;s++)ctx.fillText(s+' s',X(s),188);
  ctx.fillStyle='rgba(255,184,74,.25)';ctx.fillRect(X(st.a),20,Math.max(3,st.w*205),150);ctx.strokeStyle='#ffb84a';ctx.lineWidth=2;ctx.strokeRect(X(st.a),20,Math.max(3,st.w*205),150);ctx.lineWidth=1;
  ctx.fillStyle='#ffb84a';ctx.fillText('gate '+st.a.toFixed(2)+'–'+(st.a+st.w).toFixed(2)+' s',X(st.a)+st.w*102,16);
  ctx.strokeStyle='#5dc8ff';ctx.beginPath();noise.forEach((n,i)=>{const t=i/100;let y=120-n*40;if(echoShow&&Math.abs(t-ECHO)<0.015)y=40;i?ctx.lineTo(X(t),y):ctx.moveTo(X(t),y)});ctx.stroke()}
 const r2=el('div',{class:'row'});box.appendChild(r2);const ga=slider(r2,'Gate start',0,4,0.01,2,v=>v.toFixed(2)+' s',v=>{st.a=v;draw()});const gw=slider(r2,'Width',0.01,1,0.01,0.5,v=>v.toFixed(2)+' s',v=>{st.w=v;draw()});
 const r3=el('div',{class:'row'});box.appendChild(r3);btn(r3,'PING','primary',()=>ping());const po=el('div',{class:'out'});box.appendChild(po);
 let dg=null;cv.addEventListener('pointerdown',e=>{const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*900/b.width;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}dg={id:e.pointerId,off:T(x)-st.a};if(dg.off<0||dg.off>st.w)dg.off=st.w/2;gate(T(x)-dg.off,st.w)});
 cv.addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*900/b.width;gate(T(x)-dg.off,st.w)});
 const up=e=>{if(dg&&e.pointerId===dg.id)dg=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 box.appendChild(el('p',{class:'small'},'<b>STEP 3 · IDENTIFY.</b> Three mystery pulses, each sent 15 km and back. Work out each speed in km/s; the lab labels it from your number.'));
 const rows={};Object.keys(P).forEach(k=>{const r=el('div',{class:'fcrow'});box.appendChild(r);r.appendChild(el('b',null,'Pulse '+k+':'));r.appendChild(el('span',{class:'small'},(k==='a'?'radar off a mountain':k==='b'?'a pulse to a hillside':'down a cable and back')+', 15 km away, back after '+P[k].t+' →'));
  const i=el('input',{class:'fc',type:'text',inputmode:'decimal',placeholder:'km/s','aria-label':'pulse '+k+' speed in km/s'});r.appendChild(i);btn(r,'LABEL','',()=>speed(k,parseFloat(i.value.replace(/[ ,]/g,''))));const o=el('span',{class:'small'});r.appendChild(o);rows[k]=o});
 box.appendChild(say);const sc=el('p',{class:'readout'});root.appendChild(sc);
 function forecast(s){if(!isFinite(s))return null;st.fc=s;const ok=Math.abs(s-ECHO)<=0.03;fo.innerHTML=' Logged: '+s.toFixed(3)+' s. '+(ok?'<span class="ok">Good. Now set the gate.</span>':'<span class="warn">Logged. We\u2019ll see.</span>');if(ok){st.got[0]=true;score()}return {ok}}
 function gate(a,w){st.w=Math.max(0.01,Math.min(1,Math.round(w*100)/100));st.a=Math.max(0,Math.min(4-st.w,Math.round(a*100)/100));ga.set(st.a);gw.set(st.w);draw();return {a:st.a,w:st.w}}
 function ping(){st.pings++;noise=Array.from({length:410},()=>Math.random());echoShow=true;const caught=ECHO>=st.a&&ECHO<=st.a+st.w;
  const v=!caught?'<span class="bad">Missed: you were listening at the wrong time.</span>':st.w>0.10?'<span class="warn">Caught, but your gate is so wide you heard everything.</span>':'<span class="ok">Caught it. Hello, Moon.</span>';
  po.innerHTML='Echo at '+ECHO.toFixed(3)+' s. Gate '+st.a.toFixed(2)+'–'+(st.a+st.w).toFixed(2)+' s. '+v;if(caught&&st.w<=0.10){st.got[1]=true;score()}draw();return {t:Math.round(ECHO*1000)/1000,caught,narrow:caught&&st.w<=0.10}}
 function label(v){if(v>=250000&&v<=350000)return 'radio / light';if(v>=150000&&v<250000)return 'an electromagnetic wave slowed by the cable <span class="badge-bonus">BONUS, NOT IN THE BOOK</span>';if(v>=0.2&&v<=2)return 'sound';return 'nothing we know travels at that speed'}
 function speed(k,v){if(!P[k]||!isFinite(v))return null;const ok=Math.abs(v-P[k].v)/P[k].v<=0.03;st.sp[k]=ok;const lb=label(v);rows[k].innerHTML=' Pulse '+k+': '+v+' km/s → '+lb+(ok?' <span class="ok">✓</span>':' <span class="bad">✗</span>');
  if(k==='b'&&ok)say.innerHTML='<b>VERA</b>That one\u2019s slow. You\u2019ve met it before, in a hot hangar.';if(['a','b','c'].every(x=>st.sp[x])){st.got[2]=true;score()}return {label:lb.replace(/ <span.*$/,''),ok}}
 function score(){const s=st.got.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}sc.textContent='Field score: '+stars(st.best);if(st.got.every(Boolean))say.innerHTML='<b>VERA</b>You pinged the Moon and caught the reply. Two and a half seconds. Light\u2019s quick, but space is big.'}
 draw();sc.textContent='Field score: '+stars(0);
 window.PW_FT55={forecast,gate,ping,speed,stars:()=>st.best,echo:ECHO,state:st};
})();
