/* 3.5.4 Field Test "Mid-Air Turn" (script pack 4.4; CASE FILE / FORECAST). Wheel I_w = 0.020 kg·m². Earlier log: wheel 200 rad/s turned the suit at 0.50 rad/s → I_s = 0.020 × 200 / 0.50 = 8.0 kg·m².
   Turn 60° in 4.0 s → 0.262 rad/s → wheel spin ω_w = I_s·ω_s / I_w = 104.7 rad/s; then the wheel brakes and the turn stops.
   Stars: suit inertia within ±5% · forecast wheel spin within ±5% · the suit ends facing the hatch within ±3° and stops there. No multiple choice. Hook: window.PW_FT104. */
(function(){
 const L=CH10,{el,btn,ft,stars,tele,bench,numUnit,near,fx,C,bg,txt,stage}=L,root=document.getElementById('ft-root');if(!root)return;
 const IW=0.020,IS=8.0,ANG=60,TT=4.0;
 const st={w:0,s:[false,false,false],best:0,run:null,ang:0};
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>The log is a case file. Read the earlier entry before you touch the slider.';root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 const cf=el('div',{class:'casefile'});cf.textContent='SPIN LOG · REACTION WHEEL Mk I\n#014  wheel I_w = 0.020 kg·m² (spec sheet)\n#022  free-fall test: wheel spun to 200 rad/s → suit turned the other way at 0.50 rad/s\n#031  TODAY: suit faces 60° away from the hatch. Turn it in 4.0 s, then brake the wheel.';root.appendChild(cf);
 const B=bench(root);const sg=stage(B.L,560,420),ctx=sg.ctx;sg.cv.setAttribute('aria-label','Attitude dial: suit heading and hatch direction');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const r1=el('div',{class:'row'});ctl.appendChild(r1);const qi=numUnit(r1,'Suit inertia I_s',['kg·m²','kg','rad/s']);btn(r1,'FILE IT','',()=>{const x=qi.get();inertia(x.v,x.u)});
 const r2=el('div',{class:'row'});ctl.appendChild(r2);const qf=numUnit(r2,'Forecast wheel spin',['rad/s','rad','kg·m²']);btn(r2,'FILE FORECAST','',()=>{const x=qf.get();forecast(x.v,x.u)});
 const ws=L.fine(ctl,'WHEEL SPIN',0,300,1,0,v=>v+' rad/s',v=>{st.w=v});
 const r3=el('div',{class:'row'});ctl.appendChild(r3);btn(r3,'RUN (4.0 s, then brake)','primary',()=>run());
 const T=tele(B.R,[['wi','WHEEL I_w'],['ws','SUIT TURN RATE'],['h','HEADING'],['err','OFF THE HATCH']]);
 const out=el('div',{class:'out'});B.R.appendChild(out);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function upd(){const n=st.s.filter(Boolean).length;if(n>st.best){st.best=n;ft(n)}sc.textContent='Field score: '+stars(st.best);T.set('wi','0.020 kg·m²');T.set('ws',st.run?fx(st.run.ws,3)+' rad/s':'—');T.set('h',fx(st.ang,1)+'°');T.set('err',fx(ANG-st.ang,1)+'°',Math.abs(ANG-st.ang)<=3?'ok':'amber')}
 function inertia(v,u){const ok=u==='kg·m²'&&near(v,IS,.05);if(ok)st.s[0]=true;out.innerHTML=ok?'<span class="ok">Suit inertia on file: '+fx(v,2)+' kg·m².</span>':'<span class="bad">Check entry #022: the spins are shared, so I_s × 0.50 = I_w × 200.</span>';upd();return {pass:ok}}
 function forecast(v,u){const need=IS*(ANG*Math.PI/180/TT)/IW,ok=u==='rad/s'&&near(v,need,.05);if(ok)st.s[1]=true;out.innerHTML=ok?'<span class="ok">Forecast filed: '+fx(v,1)+' rad/s.</span>':'<span class="bad">Turn rate first: 60° in 4.0 s, in rad/s. Then share the spin.</span>';upd();return {pass:ok,need}}
 function run(){if(st.run&&!st.run.done)return null;const ws=IW*st.w/IS;st.ang=0;st.run={t:0,ws,done:false};return {final:ws*TT*180/Math.PI}}
 sg.loop(dt=>{if(st.run&&!st.run.done){const r=st.run;r.t=Math.min(TT,r.t+dt*1.5);st.ang=r.ws*r.t*180/Math.PI;if(r.t>=TT){r.done=true;const e=st.ang-ANG,ok=Math.abs(e)<=3;if(ok)st.s[2]=true;
   out.innerHTML=ok?'<span class="ok">Facing the hatch ('+fx(st.ang,1)+'°) and stopped.</span>':e>0?'<span class="bad">Turned to '+fx(st.ang,1)+'°: past the hatch.</span>':'<span class="bad">Stopped at '+fx(st.ang,1)+'°: short of the hatch.</span>';
   V(ok?'Turned on nothing. Euler would file that.':e>0?'Too much wheel. You turned past the hatch and kept going.':'Not enough wheel. The suit only turns as much as the wheel lends it.');upd()}}
  bg(ctx,560,420);const cx0=210,cy0=210,R=160;ctx.strokeStyle=C.line;ctx.beginPath();ctx.arc(cx0,cy0,R,0,7);ctx.stroke();
  for(let a=0;a<360;a+=10){const rr=a*Math.PI/180;ctx.strokeStyle=a%30?C.steelD:C.steel;ctx.beginPath();ctx.moveTo(cx0+Math.sin(rr)*(R-(a%30?6:12)),cy0-Math.cos(rr)*(R-(a%30?6:12)));ctx.lineTo(cx0+Math.sin(rr)*R,cy0-Math.cos(rr)*R);ctx.stroke()}
  const hz=ANG*Math.PI/180;ctx.fillStyle=C.amber;ctx.fillRect(cx0+Math.sin(hz)*(R+10)-12,cy0-Math.cos(hz)*(R+10)-12,24,24);txt(ctx,'HATCH',cx0+Math.sin(hz)*(R+40),cy0-Math.cos(hz)*(R+40)+4,C.amber,'center');
  const h=st.ang*Math.PI/180;ctx.save();ctx.translate(cx0,cy0);ctx.rotate(h);ctx.fillStyle='#b5262e';ctx.fillRect(-22,-50,44,80);ctx.fillStyle=C.steel;ctx.fillRect(-15,-72,30,22);ctx.strokeStyle=C.cyan;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-80);ctx.lineTo(0,-R+16);ctx.stroke();ctx.restore();ctx.lineWidth=1;
  const wa=(st.run?-(st.run.t*st.w*0.2):0);ctx.strokeStyle=C.cyan;ctx.beginPath();ctx.arc(470,90,40,wa,wa+5);ctx.stroke();txt(ctx,'WHEEL',470,150,C.dim,'center','600 11px ui-monospace,Menlo,monospace');txt(ctx,st.w+' rad/s',470,170,C.cyan,'center');
  upd()});
 upd();
 window.PW_FT104={inertia,forecast,setW(w){ws.set(w);return st.w},run,done:()=>!st.run||st.run.done,heading:()=>st.ang,stars:()=>st.best};
})();
