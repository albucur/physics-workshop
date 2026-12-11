/* III.4 Field Test "Dive Dart" (BUDGET BUILD). depth = length × (rod density ÷ water density); Al 2.7, steel 7.8, lead 11.3 g/cm³ (BONUS DATA);
   fresh 1.00, sea 1.03. Mass = ρ × 0.785 cm² × length. Rounds: 2.2–2.6 m ≤ 500 g · 3.3–3.6 m ≤ 300 g · SEA 5.3–5.6 m.
   One star per round on the first shot; retries allowed. Hook: window.PW_FT34={pick(mat,len),fire(),round(),stars}. */
(function(){
 const {el,btn,ft,stars}=CH3, root=document.getElementById('ft-root');
 const MAT={al:['ALUMINIUM',2.7],steel:['STEEL',7.8],lead:['LEAD',11.3]},LEN=[.2,.3,.5];
 const R=[{lo:2.2,hi:2.6,max:500,w:1.00},{lo:3.3,hi:3.6,max:300,w:1.00},{lo:5.3,hi:5.6,max:1e9,w:1.03}];
 const st={r:0,mat:null,len:null,shots:[0,0,0],first:[false,false,false],done:[false,false,false],best:0};
 const box=el('div',{class:'box'});root.appendChild(box);const head=el('p',{class:'readout'});box.appendChild(head);
 const grid=el('div',{class:'tiles'});box.appendChild(grid);
 Object.keys(MAT).forEach(k=>LEN.forEach(L=>{const mass=MAT[k][1]*Math.PI/4*L*100;const b=el('button',{class:'tile','data-k':k+L},'<b>'+MAT[k][0]+'</b><span>'+L+' m · '+Math.round(mass)+' g</span>');b.onclick=()=>pick(k,L);grid.appendChild(b)}));
 const r=el('div',{class:'row'});box.appendChild(r);btn(r,'FIRE','primary',()=>fire());const out=el('div',{class:'out'});box.appendChild(out);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Speed doesn\u2019t matter here, as long as it\u2019s fast. Length and density do.';box.appendChild(say);
 const hint=el('p',{class:'small'});hint.innerHTML='Densities: aluminium 2.7, steel 7.8, lead 11.3 g/cm³ <span class="badge-bonus">BONUS DATA</span>';box.appendChild(hint);
 const sc=el('p',{class:'readout'});root.appendChild(sc);
 function head1(){const q=R[st.r];head.textContent='ROUND '+(st.r+1)+' / 3 · '+(q.w>1?'SEA WATER · ':'FRESH WATER · ')+'WINDOW '+q.lo+'–'+q.hi+' m'+(q.max<1e8?' · MASS LIMIT '+q.max+' g':'');
  [...grid.children].forEach(b=>b.classList.toggle('on',b.dataset.k===st.mat+st.len))}
 function pick(k,L){st.mat=k;st.len=L;head1()}
 function fire(){if(!st.mat)return {ok:false};const q=R[st.r],i=st.r,rho=MAT[st.mat][1],mass=rho*Math.PI/4*st.len*100,d=st.len*rho/q.w;st.shots[i]++;let ok=false,t;
  if(mass>q.max)t='<span class="bad">Over the mass limit: the launcher won\u2019t take it.</span>';
  else{t='Stuck at '+d.toFixed(2)+' m. Window '+q.lo+'–'+q.hi+'. ';if(d<q.lo)t+='<span class="bad">Too shallow: denser or longer.</span>';else if(d>q.hi)t+='<span class="bad">Too deep: it\u2019s past the silt.</span>';else{ok=true;t+='<span class="ok">Marker set.</span>'}}
  if(ok&&!st.done[i]){st.done[i]=true;st.first[i]=st.shots[i]===1;if(i<2){st.r++;t+=' Next round.'+(st.r===2?' Sea water is a little denser. The same dart stops a little sooner.':'')}}
  out.innerHTML=t;const s=st.first.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>Newton\u2019s rule, three darts, zero guesswork.';
  sc.textContent='Field score: '+stars(st.best);head1();return {depth:d,ok,mass}}
 head1();sc.textContent='Field score: '+stars(0);
 window.PW_FT34={pick,fire,round:()=>st.r+1,stars:()=>st.best};
})();
