/* V.4 Field Test "Plating Shop" (CASE FILE). Three baths in series share one current, so the same charge passes through each.
   Mass plated = atomic weight ÷ charge per ion (× the same charge). Logbook: 1 A for 26.8 h (BONUS DATA: = 96,500 C) plates 108 g silver (108/1), 31.7 g copper (63.5/2), 9 g aluminium (27/3).
   Metal X: atomic weight 58.7, plated 29.35 g → charge 2. Metal Y: 52.0, 17.3 g → charge 3. Part: 2.0 g of X at 2 A → t = (2.0/29.35)·26.8 h / 2 = 54.8 min (±5 %: 52–58).
   Stars: X's charge · Y's charge · timer in spec. Hook: window.PW_FT54. */
(function(){
 const {el,btn,slider,ft,stars}=CH5, root=document.getElementById('ft-root');
 const M={X:{aw:58.7,m:29.35,n:2},Y:{aw:52.0,m:17.3,n:3}};
 const st={n:{X:1,Y:1},min:30,got:[false,false,false],best:0,plated:null};
 const box=el('div',{class:'box'});root.appendChild(box);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Same current, same time, different metals. The masses tell you the charges.';
 box.appendChild(el('div',{class:'small'},'<b>LOGBOOK · one run, three baths in series, a steady 1 A for 26.8 h</b> <span class="badge-bonus">BONUS DATA: 26.8 A·h = 96,500 coulombs</span>'));
 const tb=el('table',{class:'logt'});tb.innerHTML='<tr><th>Bath</th><th>Atomic weight</th><th>Charge per ion</th><th>Plated</th></tr><tr><td>Silver</td><td>108</td><td>1</td><td>108 g</td></tr><tr><td>Copper</td><td>63.5</td><td>2</td><td>31.7 g</td></tr><tr><td>Aluminium</td><td>27</td><td>3</td><td>9 g</td></tr><tr><td>Metal X (new)</td><td>58.7</td><td>?</td><td>29.35 g</td></tr><tr><td>Metal Y (new)</td><td>52.0</td><td>?</td><td>17.3 g</td></tr>';box.appendChild(tb);
 const outs={};
 ['X','Y'].forEach(k=>{const r=el('div',{class:'row'});box.appendChild(r);r.appendChild(el('b',null,'Metal '+k+' charge per ion: '));const v=el('span',{class:'val'},'1');
  btn(r,'−','',()=>{valence(k,Math.max(1,st.n[k]-1))});r.appendChild(v);btn(r,'+','',()=>{valence(k,Math.min(4,st.n[k]+1))});btn(r,'CHECK '+k,'primary',()=>check(k));outs[k]={v,o:el('span',{class:'small'})};r.appendChild(outs[k].o)});
 function valence(k,n){if(!M[k])return null;n=Math.max(1,Math.min(4,Math.round(n)));st.n[k]=n;outs[k].v.textContent=n;outs[k].o.textContent='';return check(k)}
 function check(k){const ok=st.n[k]===M[k].n;outs[k].o.innerHTML=' Bath '+k+': charge per ion '+st.n[k]+'. '+(ok?'<span class="ok">Matches the scale.</span>':'<span class="bad">The scale disagrees: check the atomic weight against the mass plated.</span>');
  if(ok){st.got[k==='X'?0:1]=true;score()}return {ok,n:st.n[k]}}
 box.appendChild(el('p',{class:'small'},'<b>The job:</b> plate 2.0 g of metal X onto a knee joint at <b>2 A</b>. Set the timer, then PLATE.'));
 const r2=el('div',{class:'row'});box.appendChild(r2);const ts=slider(r2,'Timer',1,180,1,30,v=>v+' min',v=>{st.min=v});
 btn(r2,'−1','',()=>timer(st.min-1));btn(r2,'+1','',()=>timer(st.min+1));btn(r2,'PLATE','primary',()=>plate());
 function timer(min){st.min=Math.max(1,Math.min(180,Math.round(min)));ts.set(st.min);return st.min}
 const out=el('div',{class:'out'});box.appendChild(out);box.appendChild(say);
 const sc=el('p',{class:'readout'});root.appendChild(sc);
 function plate(){const g=Math.round(2*(st.min/60)/26.8*M.X.m*100)/100;const ok=Math.abs(st.min-54.8)/54.8<=0.05;st.plated=g;
  out.innerHTML='Plated '+g.toFixed(2)+' g. Spec 2.0 g. '+(ok?'<span class="ok">In spec.</span>':g<2?'<span class="bad">Too thin.</span>':'<span class="bad">Too thick: wasted metal and time.</span>');
  if(Math.abs(st.min/54.8-2)<0.12)say.innerHTML='<b>VERA</b>Two amps, not one. Half the time.';
  if(ok){st.got[2]=true;score()}return {g,ok}}
 function score(){const s=st.got.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}sc.textContent='Field score: '+stars(st.best);
  if(st.best===3)say.innerHTML='<b>VERA</b>You identified two metals with a scale and a clock. Faraday did it with less. So did you, technically. <span class="small">(X is nickel, Y is chromium. <span class="badge-bonus">BONUS DATA</span>)</span>'}
 sc.textContent='Field score: '+stars(0);
 window.PW_FT54={valence,timer,plate,stars:()=>st.best,state:st};
})();
