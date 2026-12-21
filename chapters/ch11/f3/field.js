/* 5.5.3 Field Test "Drone Pass Log" (script pack 3.4; CASE FILE). v_s = v(R − 1)/(R + 1), R = f_before/f_after.
   A (20 °C, 343 m/s): 470 → 412 Hz → 22.6 m/s, approaching first. B (0 °C, 331 m/s): 455 → 420 Hz → 13.2 m/s (343 m/s by mistake gives 13.7 m/s).
   C: 419 → 462 Hz, rises as it passes: corrupt, REJECT. Stars: speeds ±5% · directions right · C rejected and B within ±2% of the cold-hangar value. No multiple choice. Hook: window.PW_FT113. */
(function(){
 const L=CH11,{el,btn,ft,stars,fx,near,C,bg,txt,seg}=L,root=document.getElementById('ft-root');if(!root)return;
 const LOGS=[{id:'A',T:20,v:343,fb:470,fa:412},{id:'B',T:0,v:331,fb:455,fa:420},{id:'C',T:20,v:343,fb:419,fa:462,bad:1}];
 const sp=l=>{const R=l.fb/l.fa;return l.v*(R-1)/(R+1)};const st={a:LOGS.map(()=>({v:15,dir:'app',rej:'keep'})),best:0};
 const say=el('div',{class:'vsay'});root.appendChild(say);const S=t=>{say.innerHTML='<b>VERA</b>'+t};S('A clean pass goes high, then low. Anything else is suspect.');
 const ctrls=[];
 LOGS.forEach((l,i)=>{const box=el('div',{class:'box'});root.appendChild(box);box.appendChild(el('div',{class:'casefile'},'LOG '+l.id+' · hangar '+l.T+' °C · before pass '+l.fb+' Hz · after pass '+l.fa+' Hz'));
  const [cv,cx]=L.canvas(box,560,120);cv.setAttribute('aria-label','Pitch trace for drone '+l.id);bg(cx,560,120);const fy=f=>60-(f-440)*1.6;cx.strokeStyle='rgba(255,255,255,.15)';cx.beginPath();cx.moveTo(0,fy(440));cx.lineTo(560,fy(440));cx.stroke();
  cx.strokeStyle=l.bad?C.bad:C.amber;cx.lineWidth=2;cx.beginPath();for(let x=0;x<=560;x+=4){const u=x/560,s=1/(1+Math.exp(-(u-0.5)*40)),f=l.fb+(l.fa-l.fb)*s+(l.bad?Math.sin(x*0.9)*3:Math.sin(x*0.7)*0.6);x?cx.lineTo(x,fy(f)):cx.moveTo(x,fy(f))}cx.stroke();cx.lineWidth=1;
  txt(cx,l.fb+' Hz',8,fy(l.fb)-6,C.ink,'left','600 11px ui-monospace,Menlo,monospace');txt(cx,l.fa+' Hz',552,fy(l.fa)-6,C.ink,'right','600 11px ui-monospace,Menlo,monospace');
  const c=el('div',{class:'ctl'});box.appendChild(c);const s=L.fine(c,'SPEED '+l.id,0,40,0.1,15,v=>fx(v,1)+' m/s',v=>{st.a[i].v=v});
  const d=seg(c,'FIRST',[['app','APPROACHING'],['rec','RECEDING']],'app',v=>{st.a[i].dir=v});const r=seg(c,'LOG',[['keep','KEEP'],['reject','REJECT']],'keep',v=>{st.a[i].rej=v});ctrls.push({s,d,r})});
 const row=el('div',{class:'row'});root.appendChild(row);btn(row,'SUBMIT CASE FILE','primary',()=>submit());const out=el('div',{class:'out'});root.appendChild(out);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function submit(){const a=st.a,sA=near(a[0].v,sp(LOGS[0]),.05),sB=near(a[1].v,sp(LOGS[1]),.05),dirs=a[0].dir==='app'&&a[1].dir==='app',rej=a[2].rej==='reject'&&a[0].rej==='keep'&&a[1].rej==='keep',cold=near(a[1].v,sp(LOGS[1]),.02);
  const s=(sA&&sB?1:0)+(dirs?1:0)+(rej&&cold?1:0);
  if(!rej)S(a[2].rej!=='reject'?'Log C goes low, then high. A straight pass can’t do that. Something is wrong with that log.':'Logs A and B are clean. Keep them.');else if(sB&&!cold||near(a[1].v,LOGS[1].fb/LOGS[1].fa*0+343*(455/420-1)/(455/420+1),.01))S('That hangar was at 0 °C. Sound is slower there.');else if(!(sA&&sB))S('Ratio before over after, then v(R − 1)/(R + 1). Use the right sound speed for each hangar.');else if(!dirs)S('High first means it was coming toward you.');else S('Case closed. Drones logged.');
  out.innerHTML='A '+fx(sp(LOGS[0]),1)+'? · B '+(cold?'✓':'…')+' · C '+(a[2].rej==='reject'?'rejected':'kept');out.innerHTML=s===3?'<span class="ok">Case closed: A '+fx(a[0].v,1)+' m/s, B '+fx(a[1].v,1)+' m/s, C rejected.</span>':'<span class="bad">Case still open.</span>';
  if(s>st.best){st.best=s;ft(s)}sc.textContent='Field score: '+stars(st.best);return {stars:s}}
 sc.textContent='Field score: '+stars(0);
 window.PW_FT113={set(i,o){const c=ctrls[i];if(o.v!=null){c.s.set(o.v)}if(o.dir){c.d.set(o.dir);st.a[i].dir=o.dir}if(o.rej){c.r.set(o.rej);st.a[i].rej=o.rej}return st.a[i]},submit,answer:()=>LOGS.map(l=>({v:sp(l),bad:!!l.bad})),stars:()=>st.best};
})();
