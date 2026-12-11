/* II.2 Field Test "Cliff Rescue" (CASE FILE). Part A: rock clacks at n drips (n ∈ {2.6,3.2,3.8}); h = 1.226·n² m; rope OK if h ≤ rope ≤ h+1.5.
   Part B: 60 kg sled, rises 2.6 / 5.0 / 7.1 m per 10 m; counterweight C = 60·rise/10 → 15.6, 30.0, 42.6 kg (±1 kg). Hook: window.PW_FT22. */
(function(){
 const {el,slider,btn,ft,stars}=CH2, root=document.getElementById('ft-root');
 const NS=[2.6,3.2,3.8];let n=NS[Math.floor(Math.random()*3)],drops=0,ptsA=0,cuts=0;const held=[0,0,0],tries=[0,0,0];
 const a=el('div',{class:'box'});root.appendChild(a);a.innerHTML='<h3>Part A · How high?</h3><p>Drop a rock. The water clock drips every half-second. Then cut the rope (you have 20 m).</p>';
 const strip=el('canvas',{class:'cv',width:520,height:70});a.appendChild(strip);const sx=strip.getContext('2d');
 const ra=el('div',{class:'row'});a.appendChild(ra);const oa=el('div',{class:'out'});
 btn(ra,'DROP A ROCK','',()=>{const k=dropN();if(k==null){oa.textContent='Three rocks is all you get.';return}sx.fillStyle='#ffb84a';sx.fillRect(30+k*100,18,3,40)});
 const rope=slider(ra,'Cut rope at',0,20,0.1,10,v=>v.toFixed(1)+' m');
 btn(ra,'CUT','primary',()=>{const r=cut(rope.get());oa.innerHTML=r.ok?'<span class="ok">The rope reaches the rover. Height '+r.h.toFixed(1)+' m.</span>':'<span class="bad">'+(r.short?'Too short: it dangles above the rover.':'Too long: it tangles in the wheels.')+'</span>'});
 a.appendChild(oa);
 function drawStrip(){sx.clearRect(0,0,520,70);sx.strokeStyle='#9fb4dc';for(let i=0;i<=5;i++){sx.beginPath();sx.moveTo(30+i*100,30);sx.lineTo(30+i*100,46);sx.stroke()}sx.fillStyle='#3be3ff';sx.fillText('drip 0',22,64)}drawStrip();
 function dropN(){if(drops>=3)return null;drops++;return n+(Math.random()-.5)*.1}
 function cut(m){const h=1.226*n*n,ok=m>=h&&m<=h+1.5;cuts++;const pts=!ok?0:(cuts>1?1:(m<=h+0.5?2:1));ptsA=Math.max(ptsA,pts);score();return {ok,h,short:m<h,pts}}
 const b=el('div',{class:'box'});root.appendChild(b);b.innerHTML='<h3>Part B · Hold the sled</h3><p>Sled 60 kg. Load the hanger with chips (each once) so the sled holds still on each slope.</p>';
 const RISE=[2.6,5.0,7.1],CH=[20,10,10,5,2,2,1];let slope=0,sel=new Set();
 const info=el('div');b.appendChild(info);const chips=el('div',{class:'row chips'});b.appendChild(chips);const ob=el('div',{class:'out'});
 const cbs=CH.map((c,i)=>{const x=btn(chips,c+' kg','',()=>{sel.has(i)?sel.delete(i):sel.add(i);x.classList.toggle('on',sel.has(i));tot()});return x});
 const tl=el('span',{class:'val'});chips.appendChild(tl);function cur(){let s=0;sel.forEach(i=>s+=CH[i]);return s}function tot(){tl.textContent='= '+cur()+' kg'}
 const rb=el('div',{class:'row'});b.appendChild(rb);btn(rb,'TEST','primary',()=>{const r=test(slope,cur());ob.innerHTML=r==='held'?'<span class="ok">Held.</span>':'<span class="bad">The sled slides '+(r==='down'?'down (too light)':'up (too heavy)')+'.</span>'});
 btn(rb,'NEXT SLOPE','',()=>{slope=(slope+1)%3;sel.clear();cbs.forEach(x=>x.classList.remove('on'));tot();show();ob.innerHTML=''});b.appendChild(ob);
 function show(){info.innerHTML='Slope '+(slope+1)+' of 3: rises <b>'+RISE[slope]+' m</b> per 10 m of track.'}show();tot();
 function test(s,kg){const C=60*RISE[s]/10;tries[s]++;const r=Math.abs(kg-C)<=1?'held':kg<C?'down':'up';if(r==='held'&&tries[s]<=2)held[s]=1;score();return r}
 const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function total(){return Math.round((ptsA+held.reduce((x,y)=>x+y,0))*3/5)}
 function score(){const s=total();sc.textContent='Field score: '+stars(s);ft(s);return s}
 window.PW_FT22={dropN:()=>n,cut,load(s,arr){return arr.reduce((x,y)=>x+y,0)},test(s,kg){return test(s,Array.isArray(kg)?kg.reduce((x,y)=>x+y,0):kg)},stars:total};
})();
