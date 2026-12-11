/* IV.2 Field Test "Brake Heat" (FORECAST). E = m·g·h = 120 × 9.81 × 20 = 23,544 J per landing, three landings 70,632 J; ΔT = E/(m_r·c).
   Water c 4186, oil c 2000 J/kg·°C (BONUS DATA). Start 30 °C, seals fail above 90 °C. Lightest safe: water 0.5 kg (63.7 °C), oil 0.75 kg (77.1 °C).
   Stars: forecast (first try) within ±2 °C of 63.7 · first water choice 0.5 kg · first oil choice 0.75 kg. Hook: window.PW_FT42. */
(function(){
 const {el,btn,ft,stars}=CH4, root=document.getElementById('ft-root');
 const E=120*9.81*20*3,C={water:4186,oil:2000},SIZES=[.1,.25,.5,.75,1.0],BEST={water:.5,oil:.75};
 const st={step:1,fcTries:0,got:[false,false,false],best:0,first:{water:null,oil:null},pick:null};
 const box=el('div',{class:'box'});root.appendChild(box);const hd=el('p',{class:'readout'});box.appendChild(hd);const body=el('div');box.appendChild(body);
 const out=el('div',{class:'out'});box.appendChild(out);const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Height times weight times gravity. Then pay it in degrees.';box.appendChild(say);
 box.appendChild(el('p',{class:'small'},'Water 4186, oil 2000 J per kg per °C <span class="badge-bonus">BONUS DATA</span>. g = 9.81 m/s².'));
 const sc=el('p',{class:'readout'});root.appendChild(sc);
 const fin=(fl,kg)=>30+E/(kg*C[fl]);
 function score(){const s=st.got.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>Three landings, no cooked boots. I\u2019ll allow it.';sc.textContent='Field score: '+stars(st.best)}
 function forecast(T){if(st.step!==1)return null;st.fcTries++;const act=fin('water',.5),ok=Math.abs(T-act)<=2;if(st.fcTries===1&&ok)st.got[0]=true;
  out.innerHTML='After 3 landings: '+act.toFixed(1)+' °C. Your forecast: '+T+' °C. '+(ok?'<span class="ok">Within 2°.</span>':'<span class="bad">Off by '+Math.abs(T-act).toFixed(1)+'°.</span>');st.step=2;score();render();return {act:Math.round(act*10)/10,ok}}
 function test(kg){const fl=st.step===2?'water':'oil';if(st.step<2||st.step>3)return null;const T=fin(fl,kg),safe=T<=90;if(st.first[fl]===null){st.first[fl]=kg;if(kg===BEST[fl])st.got[fl==='water'?1:2]=true}
  out.innerHTML='After 3 landings: '+T.toFixed(1)+' °C. '+(!safe?'<span class="bad">SEALS COOKED: reservoir boiled.</span>':kg>BEST[fl]?'<span class="ok">Seals fine.</span> <span class="bad">Safe but heavy: could you go lighter?</span>':'<span class="ok">Seals fine.</span>');
  if(safe&&kg===BEST[fl]||safe&&st.first[fl]!==kg){}if(safe){st.step++;if(st.step===3)say.innerHTML='<b>VERA</b>Oil is cheaper per kilo. It also holds half as much heat. Nothing is free.'}score();render();return {T:Math.round(T*10)/10,safe}}
 function render(){body.innerHTML='';hd.textContent='SUIT + PILOT 120 kg · 3 LANDINGS FROM 20 m · RESERVOIR STARTS 30 °C · SEALS FAIL ABOVE 90 °C · STEP '+Math.min(st.step,3)+' / 3';
  if(st.step===1){body.appendChild(el('p',{class:'lead'},'<b>Step 1 · FORECAST.</b> With a 0.5 kg <b>water</b> reservoir, what temperature after three landings?'));const r=el('div',{class:'row'});body.appendChild(r);
   const fi=el('input',{class:'fc',type:'text',inputmode:'decimal',placeholder:'°C'});r.appendChild(fi);btn(r,'LOCK FORECAST','primary',()=>{const v=parseFloat(fi.value.replace(',','.'));if(!isFinite(v)){out.innerHTML='<span class="bad">Type a number.</span>';return}forecast(v)})}
  else if(st.step<=3){const fl=st.step===2?'water':'oil';body.appendChild(el('p',{class:'lead'},'<b>Step '+st.step+' · CHOOSE.</b> '+(fl==='water'?'Pick the <b>lightest</b> water reservoir that keeps the seals safe.':'The supplier switches to <b>oil</b>. Pick the lightest safe oil reservoir.')+' Your first test drop is your answer; you can keep testing to move on.'));
   const r=el('div',{class:'row pick'});body.appendChild(r);SIZES.forEach(k=>{const b=btn(r,k+' kg',st.pick===k?'on':'',()=>{st.pick=k;[...r.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b))});b.dataset.v=k});
   btn(body.appendChild(el('div',{class:'row'})),'TEST DROP','primary',()=>{if(st.pick==null){out.innerHTML='<span class="bad">Pick a size first.</span>';return}test(st.pick)})}
  else body.appendChild(el('p',{class:'lead'},'<b>Done.</b> Both reservoirs specified.'))}
 render();sc.textContent='Field score: '+stars(0);
 window.PW_FT42={forecast,test,step:()=>st.step,stars:()=>st.best};
})();
