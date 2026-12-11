/* III.3 toy "Harbour Master". Toy tide model (a simplification; numbers labelled "toy model, BONUS"):
   h(d,t) = 1.00·cos(2π(t − tL(d))/12.42) + 0.46·cos(2π(t − 12)/12), tL(d) = 6.0 + 0.84·(d − 1) h. Day 1 neap (half moon), day ≈ 8.1 spring.
   Ship needs h ≥ 1.30 m (mouth 2.5 m deep, ship needs 3.8 m). Pilot slots 06–08, 11–13, 16–18.
   M1 Pick the Day and Minute (fee day per fail). M2 Best Margin: valid and h ≥ 1.42. M3 Next Time: next neap ≈ 15.3, next spring ≈ 22.4 (±1 day).
   Sandbox: drag the Moon, see bulges add or fight. Side game "Top and Planet" (unscored), duck easter egg.
   Stars: 1 + (M1 with ≤ 1 fee) + (M2 and M3 first try). Hook: window.PW_TIDE. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH3, root=document.getElementById('tide-root');
 const NEED=1.30,SLOTS=[[6,8],[11,13],[16,18]],W=900,H=520;
 const tL=d=>6+.84*(d-1);
 const h=(d,t)=>Math.cos(2*Math.PI*(t-tL(d))/12.42)+.46*Math.cos(2*Math.PI*(t-12)/12);
 const inSlot=t=>SLOTS.some(s=>t>=s[0]-1e-9&&t<=s[1]+1e-9);
 // neap/spring days from the model: lunar high water at 06/18 (neap) or 00/12 (spring)
 const NEXT_NEAP=1+12/.84, NEXT_SPRING=1+18/.84;
 const PH=d=>{const x=((d-1)/14.29*2+.5)%2;return x<.25||x>=1.75?'🌓':x<.75?'🌔':x<1.25?'🌕':x<1.75?'🌖':'🌗'};
 const st={d:1,min:720,fees:0,m1:false,m2:false,m3:false,m2tries:0,m3tries:0,scraped:false,neapSaid:false,neap:null,spring:null,mode:'neap'};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 function readout(){const H0=h(st.d,st.min/60);rd.textContent='DAY '+st.d+' · '+hm(st.min)+' · WATER AT MOUTH '+H0.toFixed(2)+' m · NEED 1.30 m · FEES '+st.fees}
 function draw(ctx,res){const d=st.d,t=st.min/60,hh=h(d,t);ctx.clearRect(0,0,W,H);
  // harbour section (top 250 px): mean sea level at y=150, 1 m = 40 px
  const MSL=150,M=40,wl=MSL-hh*M;ctx.fillStyle='#0d2a4a';ctx.fillRect(0,0,W,250);
  ctx.fillStyle='#1d6fa5';ctx.fillRect(0,wl,W,250-wl);ctx.strokeStyle='#7fd0ff';ctx.beginPath();ctx.moveTo(0,wl);ctx.lineTo(W,wl);ctx.stroke();
  ctx.fillStyle='#c9a86a';ctx.beginPath();ctx.moveTo(300,250);ctx.quadraticCurveTo(450,MSL+2.5*M-6,600,250);ctx.closePath();ctx.fill();ctx.fillRect(0,MSL+2.5*M,W,250-MSL-2.5*M);
  ctx.fillStyle='#9fb4dc';ctx.font='bold 12px sans-serif';ctx.textAlign='left';ctx.fillText('SANDBAR · 2.5 m below mean sea level',612,240);
  ctx.setLineDash([5,5]);ctx.strokeStyle='rgba(255,184,74,.8)';ctx.beginPath();ctx.moveTo(0,MSL-NEED*M);ctx.lineTo(W,MSL-NEED*M);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#ffb84a';ctx.fillText('NEED +1.30 m',8,MSL-NEED*M-6);
  const sx=res&&res.ok?560:330,keel=Math.min(wl+3.8*M,MSL+2.5*M-4+(res&&!res.ok?0:0));const top=keel-3.8*M-18;
  ctx.fillStyle='#b23a3a';ctx.beginPath();ctx.moveTo(sx-110,top);ctx.lineTo(sx+110,top);ctx.lineTo(sx+80,keel);ctx.lineTo(sx-80,keel);ctx.closePath();ctx.fill();
  ctx.fillStyle='#e5ecf6';ctx.fillRect(sx-40,top-30,70,30);ctx.fillStyle='#0b1220';ctx.fillRect(sx-30,top-22,12,10);ctx.fillRect(sx-10,top-22,12,10);
  if(res&&!res.ok&&res.scrape){ctx.fillStyle='#ffd24a';ctx.font='bold 18px sans-serif';ctx.textAlign='center';ctx.fillText('SCRAAAPE',sx,keel+22)}
  if(hh>1.0){ctx.font='28px sans-serif';ctx.textAlign='center';ctx.fillText('🦆',800,wl+4)}
  // tide curve (bottom): y0=490, 1 m = 60 px
  const x0=60,gw=800,y0=390,K=60;ctx.fillStyle='rgba(59,227,255,.10)';SLOTS.forEach(s=>ctx.fillRect(x0+s[0]/24*gw,y0-100,(s[1]-s[0])/24*gw,200));
  ctx.strokeStyle='#567';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+gw,y0);ctx.stroke();
  ctx.setLineDash([5,5]);ctx.strokeStyle='#ffb84a';ctx.beginPath();ctx.moveTo(x0,y0-NEED*K);ctx.lineTo(x0+gw,y0-NEED*K);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='#3be3ff';ctx.lineWidth=2;ctx.beginPath();for(let u=0;u<=24;u+=.1)ctx.lineTo(x0+u/24*gw,y0-h(d,u)*K);ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#5dffb0';ctx.beginPath();ctx.arc(x0+t/24*gw,y0-hh*K,6,0,7);ctx.fill();
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='center';for(let u=0;u<=24;u+=3)ctx.fillText(String(u).padStart(2,'0')+':00',x0+u/24*gw,y0+118);
  ctx.textAlign='left';ctx.fillText('Day '+d+' tide (toy model, BONUS) · shaded: pilot slots',x0,y0-106)}
 function sail(d,minutes){if(d!=null){st.d=d;st.min=minutes}const t=st.min/60,hh=h(st.d,t);let ok=false,scrape=false,msg;
  if(!inSlot(t)){st.fees++;msg=hh>=NEED?'<span class="bad">Water\u2019s fine, but the pilot is having lunch. Pick a slot.</span>':'<span class="bad">The pilot is off duty then, and the water\u2019s too low anyway. Pick a slot. Fee day.</span>'}
  else if(hh<NEED){st.fees++;scrape=true;msg='<span class="bad">SCRAAAPE. Only '+hh.toFixed(2)+' m of tide. The ship stays. Fee day.</span>'}
  else{ok=true;msg='<span class="ok">Out to sea with '+(hh-NEED).toFixed(2)+' m to spare. Sun and Moon lined up for you.</span>';if(!st.m1){st.m1=true;st.m1fees=st.fees;m.mark(0);check()}}
  return {ok,h:hh,scrape,msg}}
 function best(d,minutes){st.m2tries++;st.d=d;st.min=minutes;const t=minutes/60,hh=h(d,t);const ok=inSlot(t)&&hh>=1.42;if(ok&&!st.m2){st.m2=true;st.m2first=st.m2tries===1;m.mark(1);check()}return {ok,h:hh}}
 function mark(neap,spring){st.m3tries++;st.neap=neap;st.spring=spring;const ok=Math.abs(neap-NEXT_NEAP)<=1&&Math.abs(spring-NEXT_SPRING)<=1;if(ok&&!st.m3){st.m3=true;st.m3first=st.m3tries===1;m.mark(2);check()}return ok}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3&&!wonOnce){wonOnce=true;const s=1+((st.m1fees||0)<=1?1:0)+(st.m2first&&st.m3first?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>GYRO STABILIZER Mk I ONLINE. Case closed, harbour cleared.</b> '+stars(s)+'</p>';vsay(b,'You read the Moon to move a ship. Sailors did that for centuries. Without the hologram.');root.appendChild(b)}}
 function dayPicker(body,on){const r=el('div',{class:'row daypick'});for(let d=1;d<=14;d++){const b=btn(r,'<span class="ph">'+PH(d)+'</span>'+d,'day'+(d===st.d?' on':''),()=>{st.d=d;[...r.children].forEach((c,i)=>c.classList.toggle('on',i===d-1));on()});b.dataset.day=d}body.appendChild(r);return r}
 function gauge(body){const g=el('div',{class:'gauge'});g.innerHTML='<b>DAY 1 GAUGE</b> '+Array.from({length:24},(_,u)=>{const v=h(1,u);return '<span title="'+String(u).padStart(2,'0')+':00 '+v.toFixed(2)+' m" style="height:'+Math.round(30+v*20)+'px"></span>'}).join('')+'<small>hourly, 00:00 to 23:00 · peak near 06:00</small>';body.appendChild(g)}
 const m=missions(root,['PICK THE DAY AND MINUTE','BEST MARGIN','NEXT TIME'],(i,body)=>{readout();
  if(i<2){const [cv,ctx]=canvas(body,W,H);const red=res=>{readout();draw(ctx,res)};gauge(body);dayPicker(body,()=>red());
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   const tm=slider(r,'Time',0,1430,10,st.min,v=>hm(v),v=>{st.min=v;red()});tm.input.style.minWidth='300px';
   if(i===0)btn(r,'SAIL','primary',()=>{const res=sail();red(res);out.innerHTML=res.msg;
    if(!res.ok&&(st.d<=3||st.d>=13)&&!st.neapSaid){st.neapSaid=true;vsay(body,'Half moon. Sun and Moon are fighting. Nobody wins, especially not your ship.')}
    else if(res.scrape&&!st.scraped){st.scraped=true;vsay(body,'The gauge said what time the water peaks on day one. It\u2019s later every day.')}
    if(res.ok)vsay(body,'Now squeeze out the best margin. Mission 2.')});
   else{body.insertBefore(el('p',{class:'lead'},'Bonus margin: among the valid choices, pick the time with the most water under the keel. Pass at 1.42 m or more.'),cv);
    btn(r,'SAIL FOR MARGIN','primary',()=>{const res=best(st.d,st.min);red(res.ok?{ok:true}:null);out.innerHTML=res.ok?'<span class="ok">'+res.h.toFixed(2)+' m at the mouth: '+(res.h-NEED).toFixed(2)+' m under the keel. The pilot approves.</span>':'<span class="bad">'+res.h.toFixed(2)+' m. Not the best you can do'+(inSlot(st.min/60)?'':', and outside a slot')+'.</span>'})}
   body.appendChild(out);red()}
  else{body.appendChild(el('p',{class:'lead'},'A 30-day calendar. Mark the next NEAP tide after day 8, then the SPRING tide after that.'));
   const r=el('div',{class:'row'});body.appendChild(r);let mode='neap';const mb=btn(r,'MARKING: NEAP','',()=>{mode=mode==='neap'?'spring':'neap';mb.textContent='MARKING: '+mode.toUpperCase()});
   const cal=el('div',{class:'cal30'});body.appendChild(cal);const out=el('div',{class:'out'});
   const paint=()=>[...cal.children].forEach((c,j)=>{c.classList.toggle('neap',st.neap===j+1);c.classList.toggle('spring',st.spring===j+1)});
   for(let d=1;d<=30;d++){const c=el('button',{class:'cd','data-day':d},'<small>'+PH(d)+'</small>'+d);if(d===8)c.classList.add('ref');c.onclick=()=>{if(mode==='neap')st.neap=d;else st.spring=d;paint()};cal.appendChild(c)}
   const r2=el('div',{class:'row'});body.appendChild(r2);btn(r2,'CHECK','primary',()=>{if(st.neap==null||st.spring==null){out.innerHTML='Mark one NEAP day and one SPRING day.';return}
    const ok=mark(st.neap,st.spring);out.innerHTML=ok?'<span class="ok">Spring, neap, spring: twice a month, every month.</span>':'<span class="bad">Not quite. Lined up = spring, right angles = neap; they alternate about every 7 days.</span>'});
   body.appendChild(out);paint()}
 });
 m.go(0);
 /* sandbox: drag the Moon around the Earth */
 const sb=el('div',{class:'box'});root.appendChild(sb);sb.innerHTML='<h3 class="hd">Sandbox: bulges</h3><p class="small">Drag the Moon. The Sun is to the left. Lined up, the bulges add (spring); at right angles they fight (neap). No cost.</p>';
 const [sc,sx]=canvas(sb,440,300);sc.style.touchAction='none';let mth=0;
 function sbox(){sx.clearRect(0,0,440,300);const cx=240,cy=150;sx.fillStyle='#ffd24a';sx.beginPath();sx.arc(18,150,14,0,7);sx.fill();
  sx.fillStyle='rgba(59,227,255,.35)';sx.beginPath();for(let a=0;a<=6.3;a+=.05){const r=60+16*Math.cos(2*(a-mth))+7*Math.cos(2*a);sx.lineTo(cx+r*Math.cos(a),cy-r*Math.sin(a))}sx.fill();
  sx.fillStyle='#2a6fb0';sx.beginPath();sx.arc(cx,cy,50,0,7);sx.fill();const mx=cx+125*Math.cos(mth),my=cy-125*Math.sin(mth);sx.fillStyle='#e5ecf6';sx.beginPath();sx.arc(mx,my,13,0,7);sx.fill();
  const c=Math.abs(Math.cos(2*mth));sx.fillStyle=c>.7?'#5dffb0':c<.3?'#ffb84a':'#9fb4dc';sx.font='bold 14px sans-serif';sx.textAlign='left';sx.fillText(c>.7?'SPRING: bulges add':c<.3?'NEAP: bulges fight':'in between',300,28)}
 let sd=false;const sp=ev=>{const b=sc.getBoundingClientRect(),x=(ev.clientX-b.left)*440/b.width,y=(ev.clientY-b.top)*300/b.height;mth=Math.atan2(150-y,x-240);sbox()};
 sc.addEventListener('pointerdown',ev=>{sd=true;sc.setPointerCapture(ev.pointerId);sp(ev)});sc.addEventListener('pointermove',ev=>{if(sd)sp(ev)});sc.addEventListener('pointerup',()=>sd=false);sbox();
 /* side game: Top and Planet (unscored) */
 const tg=el('div',{class:'box'});root.appendChild(tg);tg.innerHTML='<h3 class="hd">Side game: Top and Planet</h3>';
 const [tc,tx]=canvas(tg,440,300);const tr=el('div',{class:'row'});tg.appendChild(tr);const tout=el('p',{class:'small'});tg.appendChild(tout);
 const top={tilt:20,spin:5,earth:false,phi:0,laps:0};
 slider(tr,'Tilt',5,45,1,top.tilt,v=>v+'°',v=>top.tilt=v);slider(tr,'Spin',1,10,.5,top.spin,v=>v.toFixed(1),v=>top.spin=v);
 const eb=btn(tr,'EARTH MODE','',()=>{top.earth=!top.earth;eb.classList.toggle('on',top.earth)});
 let last=performance.now();(function f(now){const dt=Math.min(.05,(now-last)/1000);last=now;const om=.6*Math.sin(top.tilt*Math.PI/180)/top.spin*6;top.phi+=om*dt;if(top.phi>2*Math.PI){top.phi-=2*Math.PI;top.laps++}
  tx.clearRect(0,0,440,300);const bx=220,by=250,L=170,a=top.tilt*Math.PI/180,ex=bx+L*Math.sin(a)*Math.cos(top.phi),ey=by-L*Math.cos(a)+L*Math.sin(a)*Math.sin(top.phi)*.25;
  tx.strokeStyle='rgba(159,180,220,.4)';tx.beginPath();tx.ellipse(bx,by-L*Math.cos(a),L*Math.sin(a),L*Math.sin(a)*.25,0,0,7);tx.stroke();
  if(top.earth){const mx=(bx+ex)/2,my=(by+ey)/2;tx.fillStyle='#2a6fb0';tx.beginPath();tx.arc(mx,my,62,0,7);tx.fill();tx.strokeStyle='#ffb84a';tx.lineWidth=6;tx.beginPath();tx.ellipse(mx,my,64,14,Math.atan2(ey-by,ex-bx)+Math.PI/2,0,7);tx.stroke();tx.lineWidth=1}
  else{tx.fillStyle='#c0392b';tx.beginPath();tx.moveTo(bx,by);tx.lineTo((bx+ex)/2+30,(by+ey)/2);tx.lineTo((bx+ex)/2-30,(by+ey)/2);tx.closePath();tx.fill()}
  tx.strokeStyle='#3be3ff';tx.lineWidth=3;tx.beginPath();tx.moveTo(bx,by);tx.lineTo(ex,ey);tx.stroke();tx.lineWidth=1;
  if(top.earth){tx.fillStyle='#ffb84a';tx.font='bold 14px sans-serif';tx.textAlign='center';tx.fillText('ONE LAP = 26,000 YEARS',220,24)}
  tout.textContent='Wobble '+om.toFixed(2)+' rad/s · laps '+top.laps+'. Faster spin, slower wobble. The Earth spins once a day and wobbles once in 26,000 years.';
  if(document.body.contains(tc))requestAnimationFrame(f)})(last);
 window.PW_TIDE={h,sail,best,mark,fees:()=>st.fees,won:()=>wonOnce,stars:()=>st.stars||0,top,setMoon:a=>{mth=a;sbox()},truth:{neap:NEXT_NEAP,spring:NEXT_SPRING},state:st};
})();
