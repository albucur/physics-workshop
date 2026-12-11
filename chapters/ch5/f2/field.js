/* V.2 Field Test "Brown-Out Triage" (TRIAGE). 12 V battery, three 4 Ω limbs needing ≥ 2.85 A. Wire there and back: arms 3 m, legs 5 m. I=12/(4+0.017·L/A).
   Copper budget 3.6 m·mm² (L·A summed). Minimum: arms 0.242 mm², legs 0.404 mm² → 3.47. Start: left 0.10 (HOT), right 0.70, legs 0.24 (DIM). HOT if I²·R_wire > 2 W.
   Stars: all ≥ 2.85 A within budget · legs forecast within ±0.03 A · solved within 2 tests. 3 tests per run. Hook: window.PW_FT52. */
(function(){
 const {el,btn,slider,ft,stars}=CH5, root=document.getElementById('ft-root');
 const L={left:3,right:3,legs:5},NAMES={left:'Left arm',right:'Right arm',legs:'Legs'},BUD=3.6;
 const st={A:{left:0.10,right:0.70,legs:0.24},fc:null,tests:0,total:0,got:[false,false,false],best:0};
 const I=k=>12/(4+0.017*L[k]/st.A[k]),heat=k=>I(k)*I(k)*0.017*L[k]/st.A[k],used=()=>Object.keys(L).reduce((s,k)=>s+L[k]*st.A[k],0);
 const box=el('div',{class:'box'});root.appendChild(box);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>The right arm is hoarding copper. Redistribute the wealth.';
 const bar=el('div',{class:'row'});box.appendChild(bar);const bl=el('span',{class:'readout'});bar.appendChild(bl);
 const sl={};
 Object.keys(L).forEach(k=>{const r=el('div',{class:'row'});box.appendChild(r);sl[k]=slider(r,NAMES[k]+' wire ('+L[k]+' m)',0.05,1.5,0.01,st.A[k],v=>v.toFixed(2)+' mm²',v=>{
   const other=used()-L[k]*st.A[k];const max=Math.floor((BUD-other)/L[k]*100+1e-6)/100;let capped=false;if(v>max){v=max;capped=true;if(sl[k]){sl[k].input.value=v;const sp=sl[k].input.parentNode.querySelector('.val');if(sp)sp.textContent=v.toFixed(2)+' mm²'}}st.A[k]=v;head(capped);const o=box.querySelector('.out');if(o&&o.innerHTML)o.style.opacity='.5'});sl[k].input.style.minWidth='240px'});
 const fr=el('div',{class:'row'});box.appendChild(fr);fr.appendChild(el('span',{class:'small'},'FORECAST: legs current'));
 const fi=el('input',{class:'fc',type:'text',inputmode:'decimal',placeholder:'A','aria-label':'forecast legs current in amps'});fr.appendChild(fi);fi.addEventListener('input',()=>{const v=parseFloat(fi.value.replace(',','.'));st.fc=isFinite(v)?v:null});
 const r2=el('div',{class:'row'});box.appendChild(r2);btn(r2,'TEST','primary',()=>test());btn(r2,'NEW RUN','',()=>{st.tests=0;out.textContent='Harness reset. 3 tests.';head()});
 const out=el('div',{class:'out'});box.appendChild(out);box.appendChild(say);
 box.appendChild(el('p',{class:'small'},'Copper 0.017 Ω per metre for 1 mm²; the harness numbers are invented for the game <span class="badge-bonus">BONUS DATA</span>. Copper used = length × thickness (m·mm²).'));
 const sc=el('p',{class:'readout'});root.appendChild(sc);
 function head(capped){bl.textContent='COPPER '+used().toFixed(2)+' / '+BUD+' m·mm² · TESTS LEFT '+(3-st.tests)+(capped?' · BUDGET FULL: slider stopped':'')}
 function set(limb,A){sl[limb].set(A);return st.A[limb]}
 function forecast(v){fi.value=v;st.fc=v}
 function test(){if(st.tests>=3){out.innerHTML='<span class="bad">Three tests used. NEW RUN.</span>';return {ok:false}}st.tests++;st.total++;out.style.opacity='';
  const cur={left:I('left'),right:I('right'),legs:I('legs')},hot=Object.keys(L).filter(k=>heat(k)>2),dim=Object.keys(L).filter(k=>cur[k]<2.85),over=used()>BUD+1e-9;
  const ok=!dim.length&&!hot.length&&!over;
  const v=ok?'<span class="ok">All limbs holding.</span>':over?'<span class="bad">Over budget.</span>':'<span class="bad">'+dim.map(k=>NAMES[k]+' DIM.').concat(hot.map(k=>NAMES[k]+' wire HOT.')).join(' ')+'</span>';
  let t='Left '+cur.left.toFixed(2)+' A · Right '+cur.right.toFixed(2)+' A · Legs '+cur.legs.toFixed(2)+' A · copper '+used().toFixed(2)+'/3.6 · '+v;
  if(st.fc!=null){const d=Math.abs(st.fc-cur.legs);t+=' Forecast '+st.fc+' A: '+(d<=0.03?'<span class="ok">spot on.</span>':'off by '+d.toFixed(2)+' A.');if(d<=0.03)st.got[1]=true}
  if(ok){st.got[0]=true;if(st.total<=2)st.got[2]=true}
  if(dim.includes('legs'))say.innerHTML='<b>VERA</b>Longer wire, needs to be thicker. Work out how much thicker.';
  out.innerHTML=t;const s=st.got.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>Three limbs, one budget, no fires. That\u2019s triage.';
  sc.textContent='Field score: '+stars(st.best);head();return {I:[cur.left,cur.right,cur.legs].map(x=>Math.round(x*1000)/1000),hot,ok}}
 head();sc.textContent='Field score: '+stars(0);
 window.PW_FT52={set,forecast,test,stars:()=>st.best,used};
})();
