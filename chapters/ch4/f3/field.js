/* IV.3 Field Test "Investor Pitch Audit" (AUDIT). Player sets the maximum efficiency the laws allow for each pitch.
   1 HillFlow: 3 m dam, 9 m climb → 3/(3+9) = 25 % (±1). 2 Ice Liner: 15 °C sea, no colder reservoir → 0 % (exact). 3 Bird Pump: 300 K body, head ~3 K cooler → 1 % (±0.3).
   Probe tools reveal only the numbers the player taps. One retry per pitch. One star per pitch approved. Hook: window.PW_FT43. */
(function(){
 const {el,btn,slider,ft,stars}=CH4, root=document.getElementById('ft-root');
 const P=[{name:'HillFlow',claim:40,truth:25,tol:1,law:'hill-pump limit (falling pays for climbing)',img:'../../../assets/art/ch4/p20.jpg',
   pitch:'A creek with a dam drives a wheel that pumps water up to a station on the hill. <i>\u201c40% of the creek delivered uphill!\u201d</i>',probes:[['DAM','dam drop: 3 m'],['STATION','station: 9 m above the dam']]},
  {name:'Ice Liner',claim:30,truth:0,tol:0,law:'second law (no cold side)',img:'../../../assets/art/ch4/p25.jpg',
   pitch:'A ship pulls in seawater, runs its engines on the water\u2019s heat and drops the ice off the stern. <i>\u201c30% efficiency, no fuel!\u201d</i>',probes:[['SEA','seawater: 15 °C (288 K)'],['ENGINE','engine exhaust: into the same sea, 15 °C'],['STERN','ice blocks: made from the seawater']]},
  {name:'Bird Pump',claim:15,truth:1,tol:.3,law:'Carnot ceiling',img:'../../../assets/art/ch4/p24.jpg',
   pitch:'A field of dunking ducks pumps water uphill all day. <i>\u201c15% of the evaporation heat turned into pumping!\u201d</i>',probes:[['BODY','duck body: 300 K (room)'],['HEAD','wet head: about 297 K (3 K cooler)']]}];
 const st={i:0,tries:[0,0,0],ok:[false,false,false],best:0,seen:[[],[],[]]};
 const box=el('div',{class:'box'});root.appendChild(box);const body=el('div');box.appendChild(body);const out=el('div',{class:'out'});box.appendChild(out);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Every pitch is a perpetual motion machine with good fonts.';box.appendChild(say);
 const sc=el('p',{class:'readout'});root.appendChild(sc);let sl=null;
 function audit(x){const i=st.i;if(i>2)return null;const p=P[i];st.tries[i]++;const ok=p.tol===0?x===0:Math.abs(x-p.truth)<=p.tol+1e-9;let t='Pitch '+(i+1)+': claimed '+p.claim+'% · your max '+x+'% · ';
  if(ok){st.ok[i]=true;t+='<span class="ok">APPROVED AT '+x+'%. CLAIM REJECTED: breaks the '+p.law+'.</span>'}
  else if(st.tries[i]===1){t+='<span class="bad">RE-CHECK. Your number\u2019s off. Which law is this?</span> One retry.';if(i===1)say.innerHTML='<b>VERA</b>Where is the cold side? Point to it.'}
  else t+='<span class="bad">Audit failed. The real limit is '+p.truth+'%.</span>';
  if(ok||st.tries[i]>=2){if(i===2)t+='<div class="box small">Footnote: Gamow\u2019s own back-of-envelope guess: with about 1% efficiency, the work from evaporating one gram could lift a gram of seawater roughly 2 km. A crude estimate, his words, not a spec.</div>';st.i++}
  out.innerHTML=t;const s=st.ok.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>Three decks, three rejections. You\u2019d be a terrible investor and a great auditor.';
  sc.textContent='Field score: '+stars(st.best);render();return {ok,next:st.i}}
 function probe(k){const i=st.i;if(i>2)return null;const pr=P[i].probes.find(p=>p[0]===k);if(pr&&!st.seen[i].includes(pr[1]))st.seen[i].push(pr[1]);render();return pr?pr[1]:null}
 function render(){body.innerHTML='';if(st.i>2){body.appendChild(el('p',{class:'lead'},'<b>Audit complete.</b> '+st.ok.filter(Boolean).length+' of 3 decks stamped.'));return}
  const p=P[st.i];const w=el('div',{class:'pitch'});w.innerHTML='<img src="'+p.img+'" alt="brochure photo for '+p.name+'"><div><p class="readout">PITCH '+(st.i+1)+' / 3 · '+p.name.toUpperCase()+' · CLAIM '+p.claim+'%</p><p class="lead">'+p.pitch+'</p></div>';body.appendChild(w);
  const pr=el('div',{class:'row pick'});body.appendChild(pr);pr.appendChild(el('span',{class:'small'},'PROBE'));p.probes.forEach(q=>btn(pr,q[0],'',()=>probe(q[0])));
  body.appendChild(el('div',{class:'notebook'},'<b>WORKSPACE</b><br>'+(st.seen[st.i].join('<br>')||'tap a probe to measure')));
  const r=el('div',{class:'row'});body.appendChild(r);sl=slider(r,'Maximum the laws allow',0,50,.1,10,v=>v.toFixed(1)+'%');sl.input.style.minWidth='300px';btn(r,'STAMP','primary',()=>audit(Math.round(sl.get()*10)/10))}
 render();sc.textContent='Field score: '+stars(0);
 window.PW_FT43={probe,audit,pitch:()=>st.i+1,stars:()=>st.best};
})();
