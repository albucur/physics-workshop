/* IV.4 Field Test "Corridor Sniffer" (FORECAST). Steps N = (d/ℓ)², time per step ℓ/v → t = d²/(ℓ·v) = d²/0.5 s (d in cm; ℓ = 0.00001 cm, v = 50,000 cm/s).
   8 h shift = 28,800 s → d_max = 120 cm. Heavy gas (4× mass, same T) → half the speed → t doubles → d_max ≈ 85 cm (same step length assumed: simplification).
   Stars: first whiff inside the shift · light gas at 108–120 cm · heavy gas at 77–85 cm (inside the shift). Hook: window.PW_FT44. */
(function(){
 const {el,btn,slider,ft,stars,canvas}=CH4, root=document.getElementById('ft-root');
 const st={d:60,fc:null,heavy:false,s:[false,false,false],best:0,runs:0};
 const tH=(d,heavy)=>d*d/(heavy?.25:.5)/3600;
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Twice as far is four times as long. Don\u2019t let that surprise you twice.';
 const gasRd=el('p',{class:'readout'});root.appendChild(gasRd);
 const [cv,ctx]=canvas(root,900,200);
 const paint=(prog,whiff)=>{ctx.clearRect(0,0,900,200);ctx.fillStyle='#0b1428';ctx.fillRect(20,50,860,100);const x=40+st.d/500*820;
  ctx.fillStyle='#ff8a5a';ctx.fillRect(28,70,12,60);ctx.fillStyle='#e5ecf6';ctx.font='bold 13px sans-serif';ctx.textAlign='left';ctx.fillText('leak',24,44);
  if(prog>0){const r=Math.min(prog,1)*(x-40);const g=ctx.createLinearGradient(40,0,40+Math.max(r,1),0);g.addColorStop(0,st.heavy?'rgba(200,120,255,.6)':'rgba(93,255,176,.6)');g.addColorStop(1,'rgba(93,255,176,0)');ctx.fillStyle=g;ctx.fillRect(40,55,Math.max(r,1),90)}
  ctx.fillStyle=whiff?'#5dffb0':'#3be3ff';ctx.beginPath();ctx.arc(x,100,12,0,7);ctx.fill();ctx.textAlign='center';ctx.fillStyle='#e5ecf6';ctx.fillText('drone · '+st.d+' cm',x,178);
  for(let c=0;c<=500;c+=100){const xx=40+c/500*820;ctx.fillStyle='#567';ctx.fillRect(xx,150,1,8);ctx.fillStyle='#9fb4dc';ctx.font='11px sans-serif';ctx.fillText(c+' cm',xx,170)}};
 const r=el('div',{class:'row'});root.appendChild(r);const ds=slider(r,'Drone distance from the leak',10,500,1,st.d,v=>v+' cm',v=>{st.d=v;paint(0,false)});ds.input.style.minWidth='300px';
 const r2=el('div',{class:'row'});root.appendChild(r2);r2.appendChild(el('span',{class:'small'},'Your forecast: first whiff after'));const fi=el('input',{type:'number',step:'any',min:'0',inputmode:'decimal'});r2.appendChild(fi);r2.appendChild(el('span',{class:'small'},'hours'));
 const fcp=el('div',{class:'notebook'});root.appendChild(fcp);const out=el('div',{class:'out'});
 fi.addEventListener('input',()=>{const v=+fi.value;st.fc=v>0?v:null;fcp.innerHTML='<b>FORECAST PANEL</b><br>'+(st.fc?'Drone at '+st.d+' cm: you forecast '+st.fc+' h · shift is 8 h':'type your formula\u2019s result for the chosen distance')});
 const r3=el('div',{class:'row'});root.appendChild(r3);btn(r3,'DEPLOY','primary',()=>deploy());const hb=btn(r3,'SECOND LEAK: HEAVY GAS (4× the mass)','',()=>gas(!st.heavy));hb.disabled=true;
 root.appendChild(out);root.appendChild(say);const sc=el('p',{class:'readout'});root.appendChild(sc);
 root.appendChild(el('p',{class:'small'},'Assumes the heavy gas keeps the same step length (a simplification). Ventilation off: the gas spreads only by random walk.'));
 function place(cm){st.d=Math.max(10,Math.min(500,Math.round(cm)));ds.set(st.d);return st.d}
 function forecast(h){st.fc=h;fi.value=h;fi.dispatchEvent(new Event('input'));return h}
 function gas(heavy){st.heavy=!!heavy;hb.textContent=st.heavy?'BACK TO THE FIRST GAS':'SECOND LEAK: HEAVY GAS (4× the mass)';gasRd.textContent=st.heavy?'GAS 2 · 4× HEAVIER · SAME TEMPERATURE':'GAS 1 · STEP 0.00001 cm · SPEED 50,000 cm/s';
  if(st.heavy)say.innerHTML='<b>VERA</b>Heavier molecule, same temperature. Slower. How much slower?';paint(0,false);return st.heavy}
 function deploy(){const d=st.d,t=tH(d,st.heavy),ok=t<=8+1e-9;st.runs++;let v;
  if(!ok)v='Shift ended with no reading. Too far.';else if((!st.heavy&&d<108)||(st.heavy&&d<77))v='Safe reading, but you were standing close. Could you back off?';else v='Inside the shift.';
  if(ok&&!st.heavy){st.s[0]=true;if(d>=108&&d<=120)st.s[1]=true;hb.disabled=false}
  if(ok&&st.heavy&&d>=77&&d<=85)st.s[2]=true;
  out.innerHTML='Drone at '+d+' cm. First whiff after '+(ok?t.toFixed(1):'>8')+' h'+(ok?'':' (would be '+t.toFixed(1)+' h)')+'. <span class="'+(ok?'ok':'bad')+'">'+v+'</span>'+(st.fc?' Your forecast: '+st.fc+' h ('+(Math.abs(st.fc-t)<=t*.1?'on the money':'off by '+Math.abs(st.fc-t).toFixed(1)+' h')+').':' (No forecast typed.)');
  let p=0;const anim=()=>{p+=.04;paint(Math.min(p,ok?1:.9),ok&&p>=1);if(p<1)requestAnimationFrame(anim)};anim();
  const s=st.s.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>You read a gas leak like a bus timetable. Useful.';sc.textContent='Field score: '+stars(st.best);return {t,ok}}
 gas(false);sc.textContent='Field score: '+stars(0);
 window.PW_FT44={place,forecast,deploy,gas,stars:()=>st.best,tH};
})();
