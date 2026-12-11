/* III.6 Field Test "Null the Glint" (DEBUG). Glint G = sin²(2π·t/λ) for an air gap t (nm).
   A: yellow 580 nm ≤ 5%. B: predict blue 470 nm at that gap, ±15 points (prediction locked in before the test). C: one gap ≥ 100 nm with both ≤ 10% (≈1,151–1,189 or 1,421–1,434 nm).
   One star per part. Hook: window.PW_FT36={gap(nm),predict(pct),test(colour),stars}. */
(function(){
 const {el,slider,btn,ft,stars}=CH3, root=document.getElementById('ft-root');
 const G=(t,l)=>Math.pow(Math.sin(2*Math.PI*t/l),2);
 const st={t:600,p:50,part:0,aGap:null,okA:false,okB:false,okC:false,best:0,predicted:false};
 const box=el('div',{class:'box'});root.appendChild(box);const head=el('p',{class:'readout'});box.appendChild(head);
 const cv=el('canvas',{class:'cv',width:900,height:220});box.appendChild(cv);const ctx=cv.getContext('2d');
 const r=el('div',{class:'row'});box.appendChild(r);const gs=slider(r,'Air gap',0,1500,1,st.t,v=>v+' nm',v=>{st.t=v;draw()});gs.input.style.minWidth='360px';
 const r2=el('div',{class:'row'});box.appendChild(r2);const ps=slider(r2,'Your blue prediction',0,100,1,st.p,v=>v+'%',v=>st.p=v);
 const r3=el('div',{class:'row'});box.appendChild(r3);btn(r3,'TEST YELLOW','primary',()=>show(test('yellow')));btn(r3,'LOCK PREDICTION + TEST BLUE','',()=>show(test('blue')));btn(r3,'TEST BOTH','',()=>show(test('both')));
 const out=el('div',{class:'out'}),say=el('div',{class:'vsay'}),sc=el('p',{class:'readout'});box.appendChild(out);box.appendChild(say);root.appendChild(sc);
 say.innerHTML='<b>VERA</b>Kill the yellow glint first. Then guess what blue does at the same gap, before you look.';
 function draw(){ctx.clearRect(0,0,900,220);ctx.fillStyle='#9fd8ff';ctx.globalAlpha=.35;ctx.fillRect(40,40,820,40);ctx.fillRect(40,40+40+Math.max(2,st.t/1500*80),820,40);ctx.globalAlpha=1;
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='left';ctx.fillText('glass',46,64);ctx.fillText('air gap '+st.t+' nm (drawn bigger)',46,96+st.t/1500*40);ctx.fillText('glass',46,140+st.t/1500*80-20)}
 function heading(){head.textContent=['PART A · kill the yellow glint','PART B · predict blue at your gap','PART C · one gap for both','ALL PARTS DONE'][st.part]+(st.aGap!=null?' · your Part A gap '+st.aGap+' nm':'')}
 function gap(nm){gs.set(nm);return st.t}
 function predict(p){ps.set(p);return st.p}
 function test(colour){const y=G(st.t,580),b=G(st.t,470);let t='Yellow glint '+Math.round(y*100)+'% · Blue glint '+Math.round(b*100)+'%. ';
  if(colour==='yellow'){t='Yellow glint '+Math.round(y*100)+'%. ';if(y<=.05&&st.t>=100){t+='<span class="ok">Yellow dead.</span>';if(!st.okA){st.okA=true;st.aGap=st.t;st.part=1}}else t+='<span class="bad">Still glinting.'+(st.t<100?' (Gaps under 100 nm don\u2019t count.)':'')+'</span>'}
  else if(colour==='blue'){if(st.aGap==null)t='<span class="bad">Do Part A first.</span>';else{const bb=G(st.aGap,470);t='You predicted '+st.p+'%, blue shows '+Math.round(bb*100)+'% at '+st.aGap+' nm. ';
    if(Math.abs(st.p-bb*100)<=15){t+='<span class="ok">Good call.</span>';if(!st.okB){st.okB=true;st.part=2}}else{t+='<span class="bad">Off.</span>';say.innerHTML='<b>VERA</b>Blue waves are shorter. Same gap, different count of half-waves.'}}}
  else if(!st.okB)t='<span class="bad">Finish Part B first: predict blue before you see it.</span>';
  else{if(st.t>=100&&y<=.10&&b<=.10){t+='<span class="ok">Both dead at '+st.t+' nm. Two wavelengths, one gap.</span>';st.okC=true;if(st.okA&&st.okB)st.part=3}else t+='<span class="bad">One of them still glints.</span>'}
  const s=(st.okA?1:0)+(st.okB?1:0)+(st.okC?1:0);if(s>st.best){st.best=s;ft(s)}
  if(st.best===3)say.innerHTML='<b>VERA</b>That\u2019s how anti-glare coatings work in real life. <span class="badge-bonus">BONUS</span> real coatings use thin solid films, not air.';
  sc.textContent='Field score: '+stars(st.best);heading();return {g:Math.round((colour==='blue'&&st.aGap!=null?G(st.aGap,470):colour==='blue'?b:y)*100),yellow:y,blue:b,stars:st.best,html:t}}
 function show(r){out.innerHTML=r.html}
 draw();heading();sc.textContent='Field score: '+stars(0);
 window.PW_FT36={gap,predict,test,stars:()=>st.best};
})();
