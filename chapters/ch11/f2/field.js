/* 5.5.2 Field Test "Bus Fault Hunt" (script pack 2.4; DEBUG / TRIAGE). 12 V → 2 Ω line → left 6 Ω ∥ right branch; one branch partly shorted (1.5–3 Ω).
   Healthy: 3 Ω parallel, 5 Ω total, 2.4 A, 7.2 V across the branches. Script case (right = 2 Ω): 3.43 A, 5.14 V, left 0.86 A, right 2.57 A.
   Up to 4 probes (ammeter or voltmeter points). Answer: branch dial + resistance slider. Stars: right branch · R ±5% · ≤3 probes. No multiple choice. Hook: window.PW_FT112. */
(function(){
 const L=CH11,{el,btn,ft,stars,tele,bench,seg,fx,near,C,bg,txt}=L,root=document.getElementById('ft-root');if(!root)return;
 const E=12,RL=2;const st={bad:Math.random()<.6?'right':'left',Rf:[1.5,2,2.5,3][Math.floor(Math.random()*4)],probes:[],br:'left',R:6,best:0};
 if(window.PW_FT112_FIX){st.bad='right';st.Rf=2}
 const say=el('div',{class:'vsay'});root.appendChild(say);const S=t=>{say.innerHTML='<b>VERA</b>'+t};S('Four probes. Spend them where the junction rule pays off.');
 const B=bench(root);const [cv,ctx]=L.canvas(B.L,560,340);cv.setAttribute('aria-label','Leg bus: battery, line resistor and two leg branches with probe points');
 const prow=el('div',{class:'seg'});prow.appendChild(el('span',{class:'sl'},'PROBE'));B.L.appendChild(prow);
 const PR=[['I','A · TOTAL'],['VL','V · LINE'],['Vp','V · BRANCHES'],['IL','A · LEFT LEG'],['IR','A · RIGHT LEG']];PR.forEach(p=>btn(prow,p[1],'sb',()=>probe(p[0])));
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const bs=seg(ctl,'FAULTY BRANCH',[['left','LEFT LEG'],['right','RIGHT LEG']],st.br,v=>{st.br=v});
 const rs=L.fine(ctl,'ITS RESISTANCE',0.5,12,0.1,st.R,v=>fx(v,1)+' Ω',v=>{st.R=v});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'SUBMIT','primary',()=>submit());btn(row,'NEW HUNT','',()=>reset());
 const T=tele(B.R,[['left','PROBES LEFT'],['last','LAST READING']]);const logb=el('div',{class:'log'});B.R.appendChild(logb);const out=el('div',{class:'out'});B.R.appendChild(out);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function circuit(){const Rl=st.bad==='left'?st.Rf:6,Rr=st.bad==='right'?st.Rf:6,Rp=1/(1/Rl+1/Rr),I=E/(RL+Rp),Vp=I*Rp;return {I,VL:I*RL,Vp,IL:Vp/Rl,IR:Vp/Rr}}
 function draw(){bg(ctx,560,340);ctx.strokeStyle=C.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(60,60);ctx.lineTo(180,60);ctx.moveTo(260,60);ctx.lineTo(480,60);ctx.moveTo(340,60);ctx.lineTo(340,120);ctx.moveTo(480,60);ctx.lineTo(480,120);
  ctx.moveTo(340,220);ctx.lineTo(340,290);ctx.lineTo(480,290);ctx.lineTo(480,220);ctx.moveTo(340,290);ctx.lineTo(60,290);ctx.lineTo(60,220);ctx.moveTo(60,130);ctx.lineTo(60,60);ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#24324f';ctx.fillRect(35,130,50,90);ctx.strokeStyle=C.steel;ctx.strokeRect(35.5,130.5,50,90);txt(ctx,'12 V',60,180,C.amber,'center','700 14px ui-monospace,Menlo,monospace');
  const res=(x,y,w,h,l)=>{ctx.fillStyle='#d9cfb8';ctx.fillRect(x,y,w,h);ctx.strokeStyle=C.brassD;ctx.strokeRect(x+.5,y+.5,w,h);txt(ctx,l,x+w/2,y+(w>h?h+16:h/2+4)+(w>h?0:0),C.ink,w>h?'center':'left','700 12px ui-monospace,Menlo,monospace')};
  res(180,48,80,24,'');txt(ctx,'LINE 2 Ω',220,95,C.ink,'center','700 12px ui-monospace,Menlo,monospace');
  ctx.fillStyle='#d9cfb8';ctx.fillRect(326,120,28,100);ctx.fillRect(466,120,28,100);ctx.strokeStyle=C.brassD;ctx.strokeRect(326.5,120.5,28,100);ctx.strokeRect(466.5,120.5,28,100);
  txt(ctx,'LEFT LEG',340,312,C.ink,'center','700 12px ui-monospace,Menlo,monospace');txt(ctx,'6 Ω?',340,328,C.dim,'center','600 12px ui-monospace,Menlo,monospace');txt(ctx,'RIGHT LEG',480,312,C.ink,'center','700 12px ui-monospace,Menlo,monospace');txt(ctx,'6 Ω?',480,328,C.dim,'center','600 12px ui-monospace,Menlo,monospace');
  /* probe markers */const P={I:[120,60],VL:[220,30],Vp:[410,175],IL:[340,100],IR:[480,100]};st.probes.forEach(p=>{const q=P[p.k];ctx.fillStyle=C.cyan;ctx.beginPath();ctx.arc(q[0],q[1],7,0,7);ctx.fill();txt(ctx,fx(p.v,2)+(p.k[0]==='I'?' A':' V'),q[0],q[1]-12,C.cyan,'center','700 12px ui-monospace,Menlo,monospace')});
  const c=circuit();const lit=x=>'rgba(255,184,74,'+Math.max(.1,Math.min(1,x/1.4))+')';ctx.fillStyle=lit(c.Vp/6*1.2*(st.bad==='left'?1:1));ctx.beginPath();ctx.arc(300,175,10,0,7);ctx.fill();ctx.beginPath();ctx.arc(520,175,10,0,7);ctx.fill();
  if(c.I>3)txt(ctx,'WARM',220,20,C.bad,'center','700 12px ui-monospace,Menlo,monospace')}
 function upd(){T.set('left',String(4-st.probes.length),st.probes.length>=4?'bad':'');sc.textContent='Field score: '+stars(st.best)}
 function probe(k){if(st.probes.length>=4){S('Four probes, as briefed. Decide, or start a new hunt.');return null}const v=circuit()[k];st.probes.push({k,v});T.set('last',fx(v,3)+(k[0]==='I'?' A':' V'),'cyan');
  logb.innerHTML=st.probes.map((p,i)=>'<div>#'+(i+1)+' · '+PR.find(q=>q[0]===p.k)[1]+' = '+fx(p.v,3)+(p.k[0]==='I'?' A':' V')+'</div>').join('');draw();upd();return v}
 function submit(){let s=0;const okB=st.br===st.bad,okR=okB&&near(st.R,st.Rf,.05);if(okB)s=1;if(okR)s=2;if(okR&&st.probes.length<=3)s=3;
  if(!okB)S('That branch reads normal. Follow the current that doesn’t add up.');else if(!okR)S('Right branch, wrong value. Voltage across it divided by the current through it.');else S(s===3?'Fault found, value pinned. Triage done.':'Fault found and pinned, but one probe more than you needed.');
  out.innerHTML=okR?'<span class="ok">'+(st.bad==='left'?'Left':'Right')+' leg shorted to '+fx(st.Rf,1)+' Ω.</span>':'<span class="bad">Not yet.</span>';if(s>st.best){st.best=s;ft(s)}upd();return {stars:s}}
 function reset(){st.probes=[];logb.innerHTML='';out.innerHTML='';T.set('last','—');draw();upd()}
 draw();upd();
 window.PW_FT112={probe,setBranch(b){bs.set(b);st.br=b;return b},setR(r){rs.set(r);return st.R},submit,reset,circuit,answer:()=>({branch:st.bad,R:st.Rf}),stars:()=>st.best};
})();
