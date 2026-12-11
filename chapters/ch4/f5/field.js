/* IV.5 Field Test "Alien Star Survey" (CASE FILE). Dark-line (absorption) spectra of three same-size stars (SIMULATED STARS):
   A 4000 K (peak 750 nm) H + Na · B 6000 K (500 nm) H + K · C 7500 K (400 nm) H + Ca. Power vs the 4000 K reference = (T/4000)⁴: A 1.0, B 5.06, C 12.4 → only C gives ≥ 10×.
   The player sets each temperature (50 K steps), tags two gases per star, then docks. Scored at each dock (best kept): ★ all temperatures within ±8 % · ★ all six gases · ★ dock at C. Hook: window.PW_FT45. */
(function(){
 const {el,btn,slider,ft,stars,canvas}=CH4, root=document.getElementById('ft-root');
 const LIB={H:['HYDROGEN',[656,486,434]],Na:['SODIUM',[589]],K:['POTASSIUM',[766,404]],Ca:['CALCIUM',[423,397,393]],Cu:['COPPER',[510,515,522]]};
 const S={A:{T:4000,g:['H','Na']},B:{T:6000,g:['H','K']},C:{T:7500,g:['H','Ca']}};
 const st={cur:'A',T:{A:null,B:null,C:null},tags:{A:[],B:[],C:[]},best:0,docked:null};
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Dark lines now, not bright. Same fingerprints, in negative.';
 root.appendChild(el('p',{class:'readout'},'SIMULATED STARS · REFERENCE: A 4000 K STAR OF THE SAME SIZE = ×1 · PANELS NEED ×10'));
 const sr=el('div',{class:'flames'});root.appendChild(sr);const sbs={};
 const [cv,ctx]=canvas(root,900,230);
 const X=nm=>60+(nm-350)/450*800;
 const wlc=nm=>{let r=0,g=0,b=0;if(nm<440){r=(440-nm)/90;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else r=1;return [r,g,b]};
 const planck=(nm,T)=>{const l=nm*1e-9;return 1/(Math.pow(l,5)*(Math.exp(0.0143877/(l*T))-1))};
 const paint=()=>{ctx.clearRect(0,0,900,230);const s=S[st.cur];let mx=0;for(let nm=350;nm<=800;nm+=5)mx=Math.max(mx,planck(nm,s.T));
  for(let nm=350;nm<800;nm+=1){const c=wlc(nm),k=.25+.75*planck(nm,s.T)/mx;ctx.fillStyle='rgb('+c.map(v=>Math.round(255*v*k)).join(',')+')';ctx.fillRect(X(nm),60,800/450+.5,80)}
  s.g.forEach(e=>LIB[e][1].forEach(nm=>{ctx.fillStyle='#000';ctx.fillRect(X(nm)-1.5,60,3,80)}));
  ctx.strokeStyle='#3be3ff';ctx.lineWidth=2;ctx.beginPath();for(let nm=350;nm<=800;nm+=5){const y=56-40*planck(nm,s.T)/mx;nm===350?ctx.moveTo(X(nm),y):ctx.lineTo(X(nm),y)}ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#9fb4dc';ctx.font='11px sans-serif';ctx.textAlign='center';for(let nm=350;nm<=800;nm+=50){ctx.fillRect(X(nm),142,1,8);ctx.fillText(nm+' nm',X(nm),164)}
  ctx.fillStyle='#e5ecf6';ctx.font='bold 13px sans-serif';ctx.fillText('STAR '+st.cur+' · absorption spectrum · line above: brightness across the visible band (peak may sit outside it)',450,196);
  const line=['A','B','C'].map(k=>'Star '+k+': '+(st.T[k]?st.T[k]+' K':'? K')+' · '+(st.tags[k].map(e=>LIB[e][0].toLowerCase()).join(', ')||'?')+(st.T[k]?' · power ×'+pw(st.T[k]).toFixed(1):'')).join('   ');ctx.font='12px sans-serif';ctx.fillText(line,450,220)};
let ready=false;
 const pw=T=>Math.pow(T/4000,4);
 const tr=el('div',{class:'row'});root.appendChild(tr);const ts=slider(tr,'Star temperature',2000,10000,50,5000,v=>v+' K',v=>{if(ready)setT(st.cur,v,true)});ts.input.style.minWidth='300px';
 const gr=el('div',{class:'flames'});root.appendChild(gr);
 const lib=()=>{gr.innerHTML='';gr.appendChild(el('span',{class:'small'},'Two gases:'));Object.keys(LIB).forEach(e=>{const c=el('button',{class:'libcard'+(st.tags[st.cur].includes(e)?' on':'')},LIB[e][0]);c.onclick=()=>{const t=st.tags[st.cur];if(t.includes(e))t.splice(t.indexOf(e),1);else{if(t.length>=2)t.shift();t.push(e)}lib();paint()};gr.appendChild(c)})};
 const dr=el('div',{class:'row'});root.appendChild(dr);const out=el('div',{class:'out'});const sc=el('p',{class:'readout'});
 ['A','B','C'].forEach(k=>{sbs[k]=btn(sr,'STAR '+k,'',()=>pick(k));btn(dr,'DOCK AT '+k,k==='A'?'primary':'',()=>dock(k))});
 root.appendChild(out);root.appendChild(say);root.appendChild(sc);
 function pick(k){st.cur=k;Object.entries(sbs).forEach(([q,b])=>b.classList.toggle('on',q===k));ready=false;ts.set(st.T[k]||5000);ready=true;if(!st.T[k])st.T[k]=null;lib();paint()}
 function setT(k,T,ui){st.T[k]=Math.max(2000,Math.min(10000,Math.round(T/50)*50));if(!ui&&k===st.cur){ready=false;ts.set(st.T[k]);ready=true}paint();return st.T[k]}
 function tag(k,gs){st.tags[k]=[...new Set(gs)].slice(0,2);if(k===st.cur)lib();paint();return st.tags[k]}
 function dock(k){if(!['A','B','C'].every(q=>st.T[q])){out.innerHTML='<span class="bad">Set all three temperatures first: the power estimate needs them.</span>';return {p:null,ok:false}}
  const p=pw(S[k].T),ok=p>=10;st.docked=k;
  const t1=['A','B','C'].every(q=>Math.abs(st.T[q]-S[q].T)/S[q].T<=.08+1e-9),t2=['A','B','C'].every(q=>[...st.tags[q]].sort().join()===[...S[q].g].sort().join()),t3=k==='C';const s=(t1?1:0)+(t2?1:0)+(t3?1:0);
  out.innerHTML='Recharging at '+k+'. Panel input ×'+p.toFixed(1)+'. <span class="'+(ok?'ok':'bad')+'">'+(ok?'Full charge.':'Underpowered: brighter is hotter, and hotter is much more.')+'</span> (temperatures '+(t1?'✓':'✗')+' · gases '+(t2?'✓':'✗')+')';
  if(k==='B')say.innerHTML='<b>VERA</b>Hotter, yes. Fourth-power hotter, no.';
  if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>You navigated by chemistry. Fraunhofer would be thrilled. I\u2019m adequately impressed.';sc.textContent='Field score: '+stars(st.best);return {p,ok}}
 pick('A');st.T.A=null;paint();sc.textContent='Field score: '+stars(0);
 window.PW_FT45={setT:(k,T)=>setT(k,T),tag,dock,stars:()=>st.best,state:st};
})();
