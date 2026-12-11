const XL=(window.PW_EXPERT_LABEL||'EXPERT');
/* III.6 toy "Two-Hole Screen" (STRETCH). I(y) = cos²(π·d·y/(λ·L)); Δy = λL/d. Sensor at y = 3.00 mm is DARK if I ≤ 0.05; readable only if Δy ≥ 0.3 mm.
   Rounds: 1 colour locked (yellow), 2 distance locked (1.00 m), 3 gap locked (1.00 mm). Screen and graph live; sensor only on MEASURE.
   Stars: 1 + (each round within 2 measures) + (round 3 on the first measure). Win sets subs[6].
   M4 EXPERT "Mystery Lamp" (optional; BONUS, NOT IN THE BOOK; our design): gap 0.50 mm, distance free, hidden colour 610 nm.
   MEASURE shows the band spacing; dial in the wavelength. ✦ within ±10 nm · ✦✦ also with ≤ 2 measures and ≤ 2 answers. Saved in ch[3].ex[6] (never gates progress).
   Hook: window.PW_YOUNG. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH3, root=document.getElementById('young-root');
 const COL={650:['RED','#ff3b30'],580:['YELLOW','#ffd60a'],530:['GREEN','#34c759'],470:['BLUE','#2f6bff'],420:['VIOLET','#8e44ff']},LAMS=[650,580,530,470,420];
 const LOCK=[{k:'lambda',v:580,t:'COLOUR (yellow)'},{k:'L',v:1.00,t:'DISTANCE (1.00 m)'},{k:'d',v:1.00,t:'GAP (1.00 mm)'}];
 const st={r:0,d:1.00,L:1.00,lambda:580,meas:[0,0,0],done:[false,false,false],last:null,said:[false,false,false],ex:{L:1.0,lam:500,meas:0,ans:0,ok:false},exLevel:0};
 const W=900,H=480,MYST=610,EXD=.50;
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const sp=(d,L,lam)=>lam*1e-6*L*1000/d;                                     // band spacing in mm: λ (nm→mm) × L (m→mm) ÷ d (mm)
 const Iy=(y,d,L,lam)=>Math.pow(Math.cos(Math.PI*y/sp(d,L,lam)),2);
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 function readout(){if(m.cur()<3){const s=sp(st.d,st.L,st.lambda);rd.textContent='ROUND '+(st.r+1)+' · LOCKED: '+LOCK[st.r].t+' 🔒 · BAND SPACING '+s.toFixed(2)+' mm · SENSOR '+(st.last==null?'–':Math.round(st.last*100)+'%')}
  else rd.textContent=XL+' · MYSTERY LAMP · GAP 0.50 mm · BONUS, NOT IN THE BOOK'}
 function screen(ctx,d,L,lam,hide){ctx.clearRect(0,0,W,H);const s=sp(d,L,lam),c=COL[lam]?COL[lam][1]:'#ff9f0a',rgb=[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
  ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(60,240,22,0,7);ctx.fill();ctx.fillStyle=c;ctx.fillRect(100,210,14,60);
  ctx.fillStyle='#8b95a5';ctx.fillRect(170,120,10,240);ctx.fillStyle='#03060d';const gpx=Math.max(8,d*40);ctx.fillRect(170,240-gpx/2-3,10,6);ctx.fillRect(170,240+gpx/2-3,10,6);
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText('gap '+d.toFixed(2)+' mm (drawn bigger)',175,385);
  ctx.strokeStyle='#567';ctx.beginPath();ctx.moveTo(180,420);ctx.lineTo(560,420);ctx.stroke();ctx.fillText('distance '+L.toFixed(2)+' m',370,440);
  // screen strip: y from −6 mm to +6 mm over 440 px
  const X=600,SW=70,top=20,hh=440,mm=hh/12,img=ctx.createImageData(SW,hh);
  for(let j=0;j<hh;j++){const y=6-j/mm,v=s<.3?.5:Iy(y,d,L,lam);for(let i=0;i<SW;i++){const o=(j*SW+i)*4;img.data[o]=rgb[0]*v;img.data[o+1]=rgb[1]*v;img.data[o+2]=rgb[2]*v;img.data[o+3]=255}}
  ctx.putImageData(img,X,top);ctx.strokeStyle='#e5ecf6';ctx.strokeRect(X,top,SW,hh);
  const ys=top+(6-3)*mm;ctx.strokeStyle='#5dffb0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X-12,ys-8);ctx.lineTo(X-4,ys-8);ctx.lineTo(X-4,ys+8);ctx.lineTo(X-12,ys+8);ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#5dffb0';ctx.textAlign='right';ctx.fillText('SENSOR +3 mm',X-16,ys+4);ctx.fillStyle='#9fb4dc';ctx.fillText('centre',X-16,top+6*mm+4);
  if(!hide){ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();for(let j=0;j<=hh;j+=2){const y=6-j/mm,v=s<.3?.5:Iy(y,d,L,lam);ctx.lineTo(X+SW+20+v*150,top+j)}ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#9fb4dc';ctx.textAlign='left';ctx.fillText('brightness',X+SW+20,top+hh+16)}
  if(s<.3){ctx.fillStyle='#ffb84a';ctx.textAlign='center';ctx.font='bold 14px sans-serif';ctx.fillText('TOO FINE TO SEE',X+SW/2,top+hh/2)}}
 function set(o){LOCK.forEach((lk,i)=>{if(i===st.r&&o&&lk.k in o)delete o[lk.k]});Object.assign(st,o||{});if(ui)ui();return {d:st.d,L:st.L,lambda:st.lambda}}
 function measure(){const i=st.r,s=sp(st.d,st.L,st.lambda),v=Iy(3,st.d,st.L,st.lambda);st.last=v;st.meas[i]++;const ok=s>=.3&&v<=.05;let msg;
  if(s<.3)msg='<span class="bad">Bands closer than 0.3 mm: nobody can see that. Bigger distance, smaller gap, or redder light.</span>';
  else if(ok)msg='<span class="ok">Dark. Two lights, one darkness. Young, 1800.</span>';else msg='<span class="bad">Sensor is in a bright band. Shift the pattern by half a band.</span>';
  if(ok&&!st.done[i]){st.done[i]=true;st.first=st.first||[];st.first[i]=st.meas[i];m.mark(i);if(i<2){st.r=i+1;Object.assign(st,{[LOCK[st.r].k]:LOCK[st.r].v});st.last=null}check()}
  readout();return {I:v,spacing:s,ok,msg}}
 /* Expert */
 function exMeasure(){st.ex.meas++;return sp(EXD,st.ex.L,MYST)}
 function exAnswer(nm){st.ex.ans++;const ok=Math.abs(nm-MYST)<=10;if(ok&&!st.ex.ok){st.ex.ok=true;const n=1+((st.ex.meas<=2&&st.ex.ans<=2)?1:0);if(n>st.exLevel){st.exLevel=n;PW_STORE.best(3,'ex',6,n);window.dispatchEvent(new CustomEvent('pw-ft'))}}return {ok,level:st.exLevel}}
 let wonOnce=false;
 function check(){if(st.done.every(Boolean)&&!wonOnce){wonOnce=true;const f=st.first||[];const s=1+(f.every(x=>x<=2)?1:0)+(f[2]===1?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>ANTI-GLARE COAT + POLARIZER Mk I ONLINE. Chapter III complete when every file is done.</b> '+stars(s)+'</p>';vsay(b,'Light cancelled light. Newton would have hated this. Rightly impressed, too.');root.appendChild(b)}}
 let ui=null;
 const m=missions(root,['ROUND 1','ROUND 2','ROUND 3',XL+' · MYSTERY LAMP'],(i,body)=>{ui=null;
  if(i<3){if(i>st.r&&!st.done[i-1]){body.appendChild(el('p',{class:'lead'},'Finish round '+(st.r+1)+' first.'));readout();return}
   st.r=i;Object.assign(st,{[LOCK[i].k]:LOCK[i].v});st.last=null;
   const [cv,ctx]=canvas(body,W,H);const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   const lk=k=>LOCK[i].k===k;let pend=false;const req=()=>{if(!pend){pend=true;requestAnimationFrame(()=>{pend=false;screen(ctx,st.d,st.L,st.lambda);readout()})}};
   const ds=slider(r,'Gap'+(lk('d')?' 🔒':''),.2,2,.01,st.d,v=>v.toFixed(2)+' mm',v=>{st.d=v;req()});const Ls=slider(r,'Distance'+(lk('L')?' 🔒':''),.5,3,.01,st.L,v=>v.toFixed(2)+' m',v=>{st.L=v;req()});
   if(lk('d'))ds.input.disabled=true;if(lk('L'))Ls.input.disabled=true;
   const cr=el('div',{class:'row'});body.appendChild(cr);cr.appendChild(el('span',{class:'small'},'Colour'+(lk('lambda')?' 🔒':'')));
   LAMS.forEach(l=>{const b=btn(cr,COL[l][0]+' '+l,'col'+(st.lambda===l?' on':''),()=>{if(lk('lambda'))return;st.lambda=l;[...cr.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b));req()});b.style.borderColor=COL[l][1];if(lk('lambda'))b.disabled=true});
   btn(r,'MEASURE','primary',()=>{const res=measure();out.innerHTML=res.msg;
    if(i===0&&!res.ok&&!st.said[0]){st.said[0]=true;vsay(body,'Farther screen, wider bands. Count how many fit in 3 mm.')}
    if(res.ok&&i<2)setTimeout(()=>m.go(i+1),900)});
   if(i===2&&!st.said[2]){st.said[2]=true;vsay(body,'Gap locked. Colour is now a dial.')}
   ui=()=>{ds.set(st.d);Ls.set(st.L);[...cr.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x.textContent.endsWith(' '+st.lambda)));req()};
   body.appendChild(out);screen(ctx,st.d,st.L,st.lambda)}
  else{body.appendChild(el('p',{class:'lead'},'<span class="badge-bonus">'+XL+' · OPTIONAL · BONUS, NOT IN THE BOOK</span> A lamp with no label. The gap is fixed at 0.50 mm. Move the screen, MEASURE the band spacing, then work out the colour\u2019s wavelength. Two measures and two answers for the full ring.'));
   const [cv,ctx]=canvas(body,W,H);const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});const sc=el('p',{class:'readout'});
   const paint=()=>{screen(ctx,EXD,st.ex.L,MYST,true);sc.textContent=XL+': measures '+st.ex.meas+' · answers '+st.ex.ans+'  '+'✦'.repeat(st.exLevel)};
   slider(r,'Distance',.5,3,.01,st.ex.L,v=>v.toFixed(2)+' m',v=>{st.ex.L=v;if(sc.isConnected)paint()});
   btn(r,'MEASURE','primary',()=>{const s=exMeasure();out.innerHTML='Band spacing <b>'+s.toFixed(2)+' mm</b> at '+st.ex.L.toFixed(2)+' m.';paint()});
   const r2=el('div',{class:'row'});body.appendChild(r2);const ws=slider(r2,'Wavelength',400,700,1,st.ex.lam,v=>v+' nm',v=>st.ex.lam=v);
   btn(r2,'ANSWER','',()=>{const a=exAnswer(ws.get());out.innerHTML=a.ok?'<span class="ok">'+MYST+' nm: orange. You measured a colour with a ruler. Young did it first.</span>':'<span class="bad">Not that colour. Spacing = wavelength × distance ÷ gap.</span>';paint()});
   body.appendChild(out);body.appendChild(sc);paint()}
  readout()});
 m.go(0);
 window.PW_YOUNG={round:()=>st.r+1,set,measure,go:i=>m.go(i-1),exMeasure,exAnswer,ex:()=>st.exLevel,won:()=>wonOnce,stars:()=>st.stars||0,state:st};
})();
