/* 3.5.2 Field Test "Banked Curve Survey" (script pack 2.4; FORECAST). Moon rover track, 0.17 g (g = 1.67 m/s²), no friction on the survey run.
   Survey the bank with the clinometer dial, forecast the speed with v = √(r·g·tan θ), then RUN. Round 1: r 20 m, bank 25° → 3.95 m/s. Round 2: r 30 m, bank 20° → 4.27 m/s.
   Stars: forecast within ±5% · the rover holds the curve at the forecast speed · round 2 forecast within ±5%. No multiple choice. Hook: window.PW_FT102. */
(function(){
 const L=CH10,{el,btn,ft,stars,tele,bench,numUnit,near,fx,C,bg,txt,stage}=L,root=document.getElementById('ft-root');if(!root)return;
 const gM=1.67,RND=[{r:20,th:25},{r:30,th:20}];
 const st={round:0,dial:10,surveyed:false,fc:null,stars:[false,false,false],best:0,run:null};
 const vOf=k=>Math.sqrt(RND[k].r*gM*Math.tan(RND[k].th*Math.PI/180));
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>On the Moon the same bank allows a slower safe speed. Gravity is 0.17 g.';root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 const B=bench(root);const sg=stage(B.L,560,420),ctx=sg.ctx;sg.cv.setAttribute('aria-label','Track cross-section with clinometer, and the rover run from above');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const info=el('div',{class:'readout',id:'ft102-round'});ctl.appendChild(info);
 const dl=L.fine(ctl,'CLINOMETER',5,40,0.5,st.dial,v=>v.toFixed(1)+'°',v=>{st.dial=v});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'READ BANK','',()=>survey());
 const row2=el('div',{class:'row'});ctl.appendChild(row2);const fq=numUnit(row2,'Forecast speed',['m/s','m/s²','km','s']);btn(row2,'FILE FORECAST','primary',()=>{const x=fq.get();forecast(x.v,x.u)});
 const row3=el('div',{class:'row'});ctl.appendChild(row3);btn(row3,'RUN THE ROVER','primary',()=>run());btn(row3,'NEXT CURVE ▶','',()=>next());
 const T=tele(B.R,[['r','RADIUS'],['g','MOON g'],['bank','BANK (SURVEYED)'],['fc','FORECAST']]);
 const out=el('div',{class:'out'});B.R.appendChild(out);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 B.R.appendChild(el('p',{class:'lead'},'No friction on the survey run: the only inward pull is the tilted track’s push. Tilt the clinometer until its bubble line matches the track, read the bank, then forecast. The tan button explains tan θ.'));
 function upd(){const k=st.round;info.textContent='CURVE '+(k+1)+' OF 2 · r = '+RND[k].r+' m';T.set('r',RND[k].r+' m');T.set('g','0.17 g = 1.67 m/s²');T.set('bank',st.surveyed?RND[k].th.toFixed(1)+'°':'— (survey it)',st.surveyed?'ok':'amber');T.set('fc',st.fc!=null?fx(st.fc,2)+' m/s':'—');
  const n=st.stars.filter(Boolean).length;if(n>st.best){st.best=n;ft(n)}sc.textContent='Field score: '+stars(st.best)}
 sg.loop(dt=>{bg(ctx,560,420);const k=st.round,th=RND[k].th*Math.PI/180,cx0=170,cy0=200;
  /* cross-section of the bank */ctx.strokeStyle=C.steel;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx0-130*Math.cos(th),cy0+130*Math.sin(th));ctx.lineTo(cx0+130*Math.cos(th),cy0-130*Math.sin(th));ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#2b3140';ctx.beginPath();ctx.moveTo(cx0-130*Math.cos(th),cy0+130*Math.sin(th));ctx.lineTo(cx0+130*Math.cos(th),cy0-130*Math.sin(th));ctx.lineTo(cx0+130*Math.cos(th),cy0+120);ctx.lineTo(cx0-130*Math.cos(th),cy0+120);ctx.fill();
  txt(ctx,'INSIDE',cx0-150,cy0+150,C.dim);txt(ctx,'OUTSIDE',cx0+70,cy0+150,C.dim);
  /* clinometer bar */const d=st.dial*Math.PI/180;ctx.strokeStyle=Math.abs(st.dial-RND[k].th)<=0.5?C.ok:C.amber;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx0-90*Math.cos(d),cy0-28+90*Math.sin(d));ctx.lineTo(cx0+90*Math.cos(d),cy0-28-90*Math.sin(d));ctx.stroke();ctx.lineWidth=1;
  txt(ctx,'CLINOMETER '+st.dial.toFixed(1)+'°',20,30,C.amber);txt(ctx,'CROSS-SECTION',20,50,C.dim,'left','600 11px ui-monospace,Menlo,monospace');
  /* top view with rover run */const tx0=440,ty0=210,R=90;ctx.strokeStyle='rgba(59,227,255,.4)';ctx.beginPath();ctx.arc(tx0,ty0,R,Math.PI*0.9,Math.PI*2.1);ctx.stroke();txt(ctx,'TOP VIEW',tx0,ty0+R+28,C.dim,'center','600 11px ui-monospace,Menlo,monospace');
  if(st.run){const r=st.run;r.t+=dt;const u=Math.min(1,r.t/2.6),a=Math.PI*0.9+u*Math.PI*1.2;let rr=R;if(r.res==='slow')rr=R-Math.min(60,u*u*120);if(r.res==='fast')rr=R+Math.min(80,u*u*160);
   ctx.fillStyle=r.res==='hold'?C.ok:C.bad;ctx.beginPath();ctx.arc(tx0+rr*Math.cos(a),ty0+rr*Math.sin(a),8,0,7);ctx.fill();
   if(u>=1&&!r.done){r.done=true;out.innerHTML=r.res==='hold'?'<span class="ok">Held the curve at '+fx(r.v,2)+' m/s.</span>':r.res==='fast'?'<span class="bad">Climbed the bank and off the top.</span>':'<span class="bad">Slid down the bank toward the inside.</span>'}}});
 function survey(){const k=st.round;if(Math.abs(st.dial-RND[k].th)<=0.5){st.surveyed=true;V('Bank read: '+RND[k].th+'°. Now the forecast, before any run.')}else V('The clinometer line does not match the track yet. Tilt it until it lies along the surface.');upd();return {ok:st.surveyed,bank:st.surveyed?RND[k].th:null}}
 function forecast(v,u){const k=st.round;if(!st.surveyed){V('Survey the bank first.');return {pass:false}}if(u!=='m/s'){V('A speed needs a speed unit.');return {pass:false}}st.fc=v;const ok=near(v,vOf(k),.05);
  if(ok){if(k===0)st.stars[0]=true;else st.stars[2]=true}out.innerHTML=ok?'<span class="ok">Forecast filed: '+fx(v,2)+' m/s.</span>':'<span class="bad">Forecast filed: '+fx(v,2)+' m/s. Run it and see.</span>';upd();return {pass:ok}}
 function run(){const k=st.round;if(st.fc==null){V('Forecast first, then run. That’s a survey.');return null}const v0=vOf(k),v=st.fc;const res=Math.abs(v-v0)<=v0*0.05?'hold':v>v0?'fast':'slow';st.run={t:0,res,v,done:false};
  if(res==='hold'){if(k===0)st.stars[1]=true;V('Forecast first, then run. That’s a survey.')}else if(res==='fast')V('Climbed the bank and off the top. Less speed, or more bank.');else V('Too slow: with no friction it slides down the bank.');upd();return {res}}
 function next(){if(!st.stars[0]){V('Get the first curve right before the second.');return false}st.round=1;st.surveyed=false;st.fc=null;st.run=null;out.innerHTML='';dl.set(10);upd();return true}
 upd();
 window.PW_FT102={setDial(d){dl.set(d);return st.dial},survey,forecast,run,next,answer:k=>vOf(k==null?st.round:k),round:()=>st.round,stars:()=>st.best};
})();
