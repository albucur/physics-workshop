/* IV.5 toy "Spectrum Doctor". Line library (BONUS DATA, standard wavelengths in nm): Na 589 · K 766, 404 · Cu 510, 515, 522 · H 656, 486, 434 · Ca 423, 397, 393.
   Lithium (671, 610) is NOT in the library until flame D is tagged NOT IN LIBRARY. Wien with the book's numbers: λ_peak = 3.0×10⁶ nm·K / T. Stefan: L ∝ T⁴.
   M1 Four Flames: A Na, B Cu, C Na+K (mix), D Li (unknown). Tap library cards to overlay their lines, tag, CHECK (2 checks per flame; the answer is shown after 2 misses).
   M2 Read the Glow: 3000 K (1000 nm), 5000 K (600 nm), 7500 K (400 nm), ±5 %. M3 How Much Brighter: 6000 vs 3000 K → 16× (±10 %), 4500 vs 3000 K → 5.06× (±10 %).
   Stars: 1 + (D tagged NOT IN LIBRARY) + (A–C right on the first check and every M2 body within ±2 %). Hook: window.PW_SPEC. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH4, root=document.getElementById('spec-root');
 const LIB={Na:['SODIUM',[589]],K:['POTASSIUM',[766,404]],Cu:['COPPER',[510,515,522]],H:['HYDROGEN',[656,486,434]],Ca:['CALCIUM',[423,397,393]],Li:['LITHIUM',[671,610]]};
 const FL={A:{els:['Na'],col:'#ffd23a'},B:{els:['Cu'],col:'#3aff9a'},C:{els:['Na','K'],col:'#ffb07a'},D:{els:['Li'],col:'#ff3a5a'}};
 const BODIES=[3000,5000,7500];
 const st={fl:'A',sel:new Set(),checks:{A:0,B:0,C:0,D:0},ok:{A:false,B:false,C:false,D:false},first:{A:false,B:false,C:false,D:false},done:{A:false,B:false,C:false,D:false},liUnlocked:false,dBonus:false,
  T:4000,body:0,m2ok:[false,false,false],m2tight:[false,false,false],m3step:0,m1:false,m2:false,m3:false};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const X=(nm,x0,w)=>x0+(nm-350)/450*w;
 const wlc=nm=>{let r=0,g=0,b=0;if(nm<440){r=(440-nm)/90;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else r=1;const f=nm<420?.4+.6*(nm-380)/40:nm>700?.4+.6*(780-nm)/80:1;return 'rgb('+[r,g,b].map(c=>Math.round(255*Math.max(0,c)*Math.max(.3,f))).join(',')+')'};
 const planck=(nm,T)=>{const l=nm*1e-9;return 1/(Math.pow(l,5)*(Math.exp(0.0143877/(l*T))-1))};
 const peak=T=>3.0e6/T;
 function readout(){const i=m.cur();if(i===0)rd.textContent='FLAMES SOLVED '+['A','B','C'].filter(f=>st.done[f]).length+' / 3 · FLAME D: '+(st.done.D?(st.ok.D?'UNKNOWN, LOGGED':'CLOSED'):'OPEN');
  else if(i===1)rd.textContent='Model '+st.T+' K · peak '+Math.round(peak(st.T))+' nm · BODY '+(st.body+1)+' / 3';else rd.textContent='Brightness · STEP '+Math.min(2,st.m3step+1)+' / 2'}
 function tag(f,els){if(st.done[f])return {pass:st.ok[f],closed:true};const want=[...FL[f].els].sort().join('+'),got=[...new Set(els)].sort().join('+');
  const isNot=got==='NONE';let pass=f==='D'?isNot:got===want;st.checks[f]++;
  if(pass){st.ok[f]=true;st.done[f]=true;st.first[f]=st.checks[f]===1;if(f==='D'){st.dBonus=true;st.liUnlocked=true}}
  else if(st.checks[f]>=2)st.done[f]=true;
  if(!st.m1&&['A','B','C'].every(x=>st.done[x])){st.m1=true;m.mark(0);check()}
  return {pass,left:Math.max(0,2-st.checks[f]),closed:st.done[f]}}
 function setT(T){st.T=Math.max(1000,Math.min(10000,Math.round(T/50)*50));return {peak:peak(st.T)}}
 function checkBody(i){const tgt=BODIES[i],err=Math.abs(st.T-tgt)/tgt,pass=err<=.05+1e-9;if(pass){st.m2ok[i]=true;if(err<=.02+1e-9)st.m2tight[i]=true}
  if(st.m2ok.every(Boolean)&&!st.m2){st.m2=true;m.mark(1);check()}return {pass,err}}
 function ratio(v){const tgt=st.m3step===0?16:Math.pow(4500/3000,4),pass=Math.abs(v-tgt)/tgt<=.1+1e-9,lin=st.m3step===0?Math.abs(v-2)<.2:Math.abs(v-1.5)<.15;
  if(pass){st.m3step++;if(st.m3step>=2&&!st.m3){st.m3=true;m.mark(2);check()}}return {pass,lin,target:tgt}}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3&&!wonOnce){wonOnce=true;const s=1+(st.dBonus?1:0)+(['A','B','C'].every(f=>st.first[f])&&st.m2tight.every(Boolean)?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>SPECTRAL SCANNER Mk I ONLINE.</b> '+(PW_STORE.chapterDone(4)?'HEAT MANAGEMENT + SPECTRAL SCANNER: CHAPTER IV COMPLETE. ':'Finish the other Chapter IV files to complete the chapter. ')+stars(s)+'</p>';vsay(b,'You can read a star\u2019s temperature and shopping list from its light. Most people can\u2019t read a receipt.');root.appendChild(b)}}
 const m=missions(root,['FOUR FLAMES','READ THE GLOW','HOW MUCH BRIGHTER'],(i,body)=>{
  if(i===0){const [cv,ctx]=canvas(body,900,300);const out=el('div',{class:'out'});
   const paint=()=>{ctx.clearRect(0,0,900,300);const f=FL[st.fl];
    ctx.fillStyle='#3a4256';ctx.fillRect(70,230,20,50);const g=ctx.createRadialGradient(80,170,4,80,190,70);g.addColorStop(0,'#fff');g.addColorStop(.35,f.col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(80,180,34,62,0,0,7);ctx.fill();
    ctx.fillStyle='#e5ecf6';ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.fillText('FLAME '+st.fl,80,30);
    const x0=170,w=700;ctx.fillStyle='#02050c';ctx.fillRect(x0,90,w,80);
    f.els.forEach(e=>LIB[e][1].forEach(nm=>{const x=X(nm,x0,w);ctx.fillStyle=wlc(nm);ctx.fillRect(x-2,90,4,80);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x-5,90,10,80)}));
    [...st.sel].forEach(e=>LIB[e][1].forEach(nm=>{const x=X(nm,x0,w);const hit=f.els.some(q=>LIB[q][1].includes(nm));ctx.strokeStyle=hit?'#5dffb0':'rgba(255,90,90,.9)';ctx.setLineDash(hit?[]:[4,4]);ctx.lineWidth=2;ctx.strokeRect(x-6,84,12,92);ctx.setLineDash([]);ctx.lineWidth=1;
     ctx.fillStyle=hit?'#5dffb0':'#ff7a7a';ctx.font='bold 11px sans-serif';ctx.fillText(e,x,80)}));
    ctx.fillStyle='#9fb4dc';ctx.font='11px sans-serif';for(let nm=350;nm<=800;nm+=50){const x=X(nm,x0,w);ctx.fillRect(x,172,1,8);ctx.fillText(nm+' nm',x,194)}
    ctx.fillStyle='#e5ecf6';ctx.font='bold 13px sans-serif';ctx.fillText('emission lines of flame '+st.fl,x0+w/2,62);ctx.font='12px sans-serif';ctx.fillText(st.done[st.fl]?(st.ok[st.fl]?'✓ solved':'answer: '+(st.fl==='D'?'NOT IN LIBRARY (lithium)':FL[st.fl].els.map(e=>LIB[e][0]).join(' + '))):'checks left: '+(2-st.checks[st.fl]),x0+w/2,230)};
   const fr=el('div',{class:'flames'});body.appendChild(fr);const fbs={};
   const pick=f=>{st.fl=f;st.sel.clear();Object.entries(fbs).forEach(([k,b])=>{b.classList.toggle('on',k===f);b.classList.toggle('done',st.done[k])});lib();paint()};
   'ABCD'.split('').forEach(f=>fbs[f]=btn(fr,'FLAME '+f,'',()=>pick(f)));
   const lr=el('div',{class:'flames'});body.appendChild(lr);
   const lib=()=>{lr.innerHTML='';lr.appendChild(el('span',{class:'small'},'Library <span class="badge-bonus">BONUS DATA</span>:'));Object.keys(LIB).forEach(e=>{if(e==='Li'&&!st.liUnlocked)return;const c=el('button',{class:'libcard'+(st.sel.has(e)?' on':'')},LIB[e][0]);c.onclick=()=>{st.sel.has(e)?st.sel.delete(e):st.sel.add(e);lib();paint()};lr.appendChild(c)});
    const n=el('button',{class:'libcard'+(st.sel.has('NONE')?' on':'')},'NOT IN LIBRARY');n.onclick=()=>{st.sel.has('NONE')?st.sel.delete('NONE'):(st.sel.clear(),st.sel.add('NONE'));lib();paint()};lr.appendChild(n)};
   const r=el('div',{class:'row'});body.appendChild(r);
   btn(r,'CHECK TAGS','primary',()=>{const f=st.fl;if(st.done[f]){out.innerHTML='Flame '+f+' is closed. Pick another flame.';return}if(!st.sel.size){out.innerHTML='<span class="bad">Tap one or more library cards first.</span>';return}
    const els=[...st.sel].filter(e=>e!=='NONE');const res=tag(f,st.sel.has('NONE')?['NONE']:els);const names=st.sel.has('NONE')?'NOT IN LIBRARY':els.map(e=>LIB[e][0]).join(' + ');
    let t='Flame '+f+': '+names+' · ';
    if(res.pass)t+=f==='D'?'<span class="ok">No match in the library. Unknown isn\u2019t wrong: it\u2019s honest.</span> A LITHIUM card joins the library.':'<span class="ok">Lines match: '+names+'.</span>';
    else{t+='<span class="bad">'+(f==='D'?'Those lines aren\u2019t in the library.':'Some lines are unexplained. Is something else burning?')+'</span>'+(res.closed?' Answer shown on the strip.':' One more check.');
     if(f==='C'&&els.length===1&&els[0]==='Na')vsay(body,'Sodium explains the yellow. What explains the red?');else if(f==='D'&&els.length)vsay(body,'If the lines don\u2019t match, the lines win.')}
    out.innerHTML=t;pick(f);readout()});
   body.appendChild(out);pick(st.fl)}
  else if(i===1){const [cv,ctx]=canvas(body,900,320);const out=el('div',{class:'out'});let noise=[];
   const mkNoise=()=>{let s=17+st.body*31;noise=Array.from({length:91},()=>{s=(s*16807)%2147483647;return (s/2147483647-.5)*.08})};
   const paint=()=>{ctx.clearRect(0,0,900,320);const x0=60,w=800,y0=270,h=220,xs=nm=>x0+(nm-200)/1800*w,tgt=BODIES[st.body];
    const g=ctx.createLinearGradient(xs(380),0,xs(750),0);[380,440,490,530,580,620,700,750].forEach(nm=>g.addColorStop((nm-380)/370,wlc(nm)));ctx.fillStyle=g;ctx.globalAlpha=.35;ctx.fillRect(xs(380),y0-h,xs(750)-xs(380),h);ctx.globalAlpha=1;
    let md=0,mm=0;for(let nm=200;nm<=2000;nm+=20){md=Math.max(md,planck(nm,tgt));mm=Math.max(mm,planck(nm,st.T))}
    ctx.fillStyle='#ffb84a';for(let k=0;k<=90;k++){const nm=200+k*20,y=y0-h*(planck(nm,tgt)/md+noise[k]);ctx.beginPath();ctx.arc(xs(nm),y,3,0,7);ctx.fill()}
    ctx.strokeStyle='#3be3ff';ctx.lineWidth=2.5;ctx.beginPath();for(let nm=200;nm<=2000;nm+=10){const y=y0-h*planck(nm,st.T)/mm;nm===200?ctx.moveTo(xs(nm),y):ctx.lineTo(xs(nm),y)}ctx.stroke();ctx.lineWidth=1;
    const pk=peak(st.T);if(pk<=2000){ctx.strokeStyle='rgba(59,227,255,.6)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(xs(pk),y0);ctx.lineTo(xs(pk),y0-h);ctx.stroke();ctx.setLineDash([])}
    ctx.fillStyle='#9fb4dc';ctx.font='11px sans-serif';ctx.textAlign='center';for(let nm=200;nm<=2000;nm+=200){ctx.fillRect(xs(nm),y0,1,6);ctx.fillText(nm+' nm',xs(nm),y0+18)}
    ctx.fillStyle='#e5ecf6';ctx.font='bold 13px sans-serif';ctx.fillText('BODY '+(st.body+1)+' · measured glow (dots) vs your model (line) · visible band shaded',450,24);readout()};
   const br=el('div',{class:'flames'});body.appendChild(br);const bbs=BODIES.map((_,k)=>btn(br,'BODY '+(k+1),'',()=>{st.body=k;bbs.forEach((b,j)=>{b.classList.toggle('on',j===k);b.classList.toggle('done',st.m2ok[j])});mkNoise();paint()}));
   const r=el('div',{class:'row'});body.appendChild(r);const ts=slider(r,'Model temperature',1000,10000,50,st.T,v=>v+' K',v=>{setT(v);paint()});ts.input.style.minWidth='320px';
   const r2=el('div',{class:'row'});body.appendChild(r2);btn(r2,'−50 K','',()=>ts.set(st.T-50));btn(r2,'+50 K','',()=>ts.set(st.T+50));
   btn(r2,'MATCH','primary',()=>{const res=checkBody(st.body);out.innerHTML='Model '+st.T+' K · peak '+Math.round(peak(st.T))+' nm · '+(res.pass?'<span class="ok">Peak matched. That\u2019s '+st.T+' kelvins, read from colour alone.</span>':'<span class="bad">The peaks don\u2019t line up yet.</span>');bbs[st.body].classList.toggle('done',st.m2ok[st.body]);paint()});
   body.appendChild(out);body.appendChild(el('p',{class:'small'},'Book rule: peak wavelength = 3,000,000 nm·K ÷ T. Infrared (right of the band) is invisible but still measured.'));bbs[st.body].classList.add('on');mkNoise();paint()}
  else{const [cv,ctx]=canvas(body,900,260);const out=el('div',{class:'out'});
   const paint=()=>{ctx.clearRect(0,0,900,260);const pair=st.m3step===0?[6000,3000]:[4500,3000];
    pair.forEach((T,k)=>{const x=250+k*400,col=T>=5500?'#fff4dc':T>=4000?'#ffd08a':'#ff9a5a';const g=ctx.createRadialGradient(x,120,10,x,120,90);g.addColorStop(0,col);g.addColorStop(.6,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.globalAlpha=k===0?1:.7;ctx.beginPath();ctx.arc(x,120,90,0,7);ctx.fill();ctx.globalAlpha=1;
     ctx.fillStyle='#e5ecf6';ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.fillText(T+' K',x,240)});ctx.fillText(st.m3step>=2?'both ratios found':'same size · how many times brighter is the left one?',450,24);readout()};
   const r=el('div',{class:'row'});body.appendChild(r);r.appendChild(el('span',{class:'small'},'Brightness ×'));const inp=el('input',{type:'number',step:'any',min:'0',inputmode:'decimal'});r.appendChild(inp);
   btn(r,'CHECK','primary',()=>{const v=+inp.value;if(!(v>0)){out.innerHTML='<span class="bad">Type a ratio first.</span>';return}const was=st.m3step,res=ratio(v);
    out.innerHTML='Brightness ×'+v+' · '+(res.pass?'<span class="ok">'+(was===0?'Twice as hot, sixteen times brighter. Fourth power.':'1.5 to the fourth: about 5.06. Fourth power again.')+'</span>':'<span class="bad">Not quite.</span>');if(res.lin)vsay(body,'Not double. Fourth power. Multiply it four times.');if(res.pass)inp.value='';paint()});
   body.appendChild(out);paint()}
  readout()});
 m.go(0);
 window.PW_SPEC={mission:()=>m,go:i=>m.go(i),tag,setT,check:checkBody,ratio,won:()=>wonOnce,stars:()=>st.stars||0,state:st,peak};
})();
