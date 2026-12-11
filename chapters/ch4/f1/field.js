/* IV.1 Field Test "Coolant Swap" (BUDGET BUILD). 2 kg steel panel at 300 °C (c 0.11 → 220 cal/°C, BONUS DATA); ice 80 cal/g to melt (BONUS DATA), oil c 0.5.
   220(300 − T) = m_i(80 + T) + m_w(T − 20) + 0.5·m_o(T − 20). Stock: ice ≤ 300 g, water ≤ 1000 g, oil ≤ 1000 g. Reference: 300 / 1000 / 120 → 40.0 °C.
   Stars: final T 38.5–41.5 · forecast within ±2 °C before a dunk · first dunk in the window. 3 dunks per run. Hook: window.PW_FT41. */
(function(){
 const {el,btn,slider,ft,stars}=CH4, root=document.getElementById('ft-root');
 const CAP={ice:300,water:1000,oil:1000};
 const st={ice:0,water:0,oil:0,fc:null,dunks:0,total:0,got:[false,false,false],best:0,iceSaid:false};
 const box=el('div',{class:'box'});root.appendChild(box);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Water alone won\u2019t cut it. Check the shelf.';
 const rows=el('div');box.appendChild(rows);const sl={};
 [['ice','Crushed ice · 0 °C'],['water','Water · 20 °C'],['oil','Coolant oil · 20 °C']].forEach(([k,lab])=>{const r=el('div',{class:'row'});rows.appendChild(r);
  sl[k]=slider(r,lab,0,CAP[k],10,0,v=>v+' g / '+CAP[k],v=>{st[k]=v;if(k==='ice'&&v>0&&!st.iceSaid){st.iceSaid=true;say.innerHTML='<b>VERA</b>Ice pays twice. Once to melt, once to warm up.'}});sl[k].input.style.minWidth='260px'});
 const fr=el('div',{class:'row'});box.appendChild(fr);fr.appendChild(el('span',{class:'small'},'FORECAST: final panel temperature'));
 const fi=el('input',{class:'fc',type:'text',inputmode:'decimal',placeholder:'°C','aria-label':'forecast in degrees Celsius'});fr.appendChild(fi);fi.addEventListener('input',()=>{const v=parseFloat(fi.value.replace(',','.'));st.fc=isFinite(v)?v:null});
 const r2=el('div',{class:'row'});box.appendChild(r2);btn(r2,'DUNK','primary',()=>dunk());btn(r2,'NEW RUN','',()=>{st.dunks=0;out.textContent='Panel reheated to 300 °C. 3 dunks.';head()});
 const hd=el('p',{class:'readout'});box.appendChild(hd);const out=el('div',{class:'out'});box.appendChild(out);box.appendChild(say);
 box.appendChild(el('p',{class:'small'},'Steel 0.11 cal/g·°C; ice needs 80 cal/g to melt; oil 0.5 cal/g·°C <span class="badge-bonus">BONUS DATA</span>. One sealed, pressurised tank: nothing boils off.'));
 const sc=el('p',{class:'readout'});root.appendChild(sc);
 function head(){hd.textContent='PANEL 2 kg STEEL · 300 °C · TARGET 40 °C (±1.5) · DUNKS LEFT '+(3-st.dunks)}
 function temp(i,w,o){let T=(66000-80*i+20*w+10*o)/(220+i+w+.5*o);if(T<0)T=0;return T}
 function set(i,w,o){sl.ice.set(Math.min(CAP.ice,i));sl.water.set(Math.min(CAP.water,w));sl.oil.set(Math.min(CAP.oil,o));return [st.ice,st.water,st.oil]}
 function forecast(T){fi.value=T;st.fc=T}
 function dunk(){if(st.dunks>=3){out.innerHTML='<span class="bad">Three dunks used. NEW RUN reheats the panel.</span>';return {T:null,ok:false}}
  st.dunks++;st.total++;const T=temp(st.ice,st.water,st.oil),ok=T>=38.5&&T<=41.5;
  const v=ok?'<span class="ok">Bolt it on.</span>':T>41.5?'<span class="bad">Still too hot to touch: more coolant or more ice.</span>':'<span class="bad">Overcooled: condensation in the joints.</span>';
  let t='Panel at '+T.toFixed(1)+' °C. '+v;if(st.fc!=null){const d=Math.abs(st.fc-T);t+=' Forecast '+st.fc+' °C: '+(d<=2?'<span class="ok">within 2°.</span>':'off by '+d.toFixed(1)+'°.');if(d<=2)st.got[1]=true}
  if(ok)st.got[0]=true;if(ok&&st.total===1)st.got[2]=true;out.innerHTML=t;
  const s=st.got.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>Forty degrees. The forearm thanks you. So does the hangar\u2019s water budget.';
  sc.textContent='Field score: '+stars(st.best);head();return {T:Math.round(T*10)/10,ok}}
 head();sc.textContent='Field score: '+stars(0);
 window.PW_FT41={set,forecast,dunk,temp,stars:()=>st.best};
})();
