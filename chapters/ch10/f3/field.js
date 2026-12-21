/* 3.5.3 Field Test "Suspension Tuning" (script pack 3.4; BUDGET BUILD / DEBUG). Stride every 0.625 s; 60 kg per leg; target bounce period 0.45 s (keep it under 0.50 s);
   elastic limit 0.20 m of standing stretch. k = 4π²m/T² = 11,700 N/m; standing stretch m·g/k = 0.050 m; softest allowed by the limit: m·g/0.20 = 2,940 N/m.
   Stars: period within ±5% of 0.45 s · standing stretch inside the limit (on a passing spring) · retune for the loaded suit, 90 kg per leg (k ≈ 17,550 N/m).
   No multiple choice: a continuous stiffness dial. Hook: window.PW_FT103. */
(function(){
 const L=CH10,{el,btn,ft,stars,tele,bench,seg,fx,C,bg,txt,dial,stage}=L,root=document.getElementById('ft-root');if(!root)return;
 const g=9.81,TT=0.45,STRIDE=0.625,LIM=0.20,TAU=2*Math.PI;
 const st={k:6000,load:60,res:null,s:[false,false,false],best:0,osc:null,trace:[]};
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Match the stride and the camera shakes in rhythm. Move away from it.';root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 const B=bench(root);const sg=stage(B.L,560,400),ctx=sg.ctx;sg.cv.setAttribute('aria-label','Leg spring trace against the stride beat');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const kd=L.fine(ctl,'STIFFNESS',2000,30000,50,st.k,v=>v.toLocaleString('en-US')+' N/m',v=>{st.k=v});
 const ld=seg(ctl,'LOAD PER LEG',[[60,'60 kg (suit)'],[90,'90 kg (loaded suit)']],st.load,v=>{st.load=v;st.osc=null;st.trace=[]});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'RELEASE','primary',()=>release());
 const T=tele(B.R,[['T','BOUNCE PERIOD'],['stride','STRIDE'],['x','STANDING STRETCH'],['load','LOAD']]);
 const [gc,gx]=L.canvas(B.R,480,240);gc.setAttribute('aria-label','Standing-stretch gauge with the 0.20 m limit');
 const out=el('div',{class:'out'});B.R.appendChild(out);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function calc(k,m){return {T:TAU*Math.sqrt(m/k),x:m*g/k}}
 function release(){const r=calc(st.k,st.load);st.res=r;st.osc={t:0,T:r.T};st.trace=[];const within=Math.abs(r.T-TT)<=TT*0.05,under=r.x<=LIM;
  if(st.load===60){if(within)st.s[0]=true;if(within&&under)st.s[1]=true}else if(st.load===90&&within&&under)st.s[2]=true;
  if(!under)V('Past the elastic limit under standing load. That spring is now a bent coat hanger.');else if(within)V(st.load===90?'Heavier suit, stiffer springs, same rhythm. Walk on.':'Steady picture. Walk on.');
  else if(Math.abs(r.T-STRIDE)<0.08)V('That bounces right on your stride. Milkshake camera.');else if(r.T>=0.5)V('Too slow: keep the bounce period under 0.50 s, away from the stride.');else V('Away from the stride, but not on the 0.45 s spec. Tune it.');
  out.innerHTML='Period <b>'+fx(r.T,3)+' s</b> · standing stretch <b>'+fx(r.x,3)+' m</b> '+(under?'':'<span class="bad">past the 0.20 m limit</span>')+(within&&under?' <span class="ok">On spec.</span>':'');
  const n=st.s.filter(Boolean).length;if(n>st.best){st.best=n;ft(n)}upd();return {T:r.T,x:r.x,pass:within&&under}}
 function upd(){const r=st.res;T.set('T',r?fx(r.T,3)+' s':'—',r?(Math.abs(r.T-TT)<=TT*0.05?'ok':'amber'):'');T.set('stride',STRIDE+' s');T.set('x',r?fx(r.x,3)+' m':'—',r?(r.x<=LIM?'ok':'bad'):'');T.set('load',st.load+' kg per leg');sc.textContent='Field score: '+stars(st.best)
  bg(gx,480,240);const x=r?r.x:0;dial(gx,130,120,90,Math.min(x,0.3),0.30,'STANDING STRETCH',(r?fx(x,3):'0.000')+' m',LIM);dial(gx,350,120,90,r?Math.min(r.T,1.2):0,1.2,'BOUNCE PERIOD',(r?fx(r.T,3):'0.000')+' s',null);
  txt(gx,'limit 0.20 m',130,228,C.bad,'center','600 12px ui-monospace,Menlo,monospace');txt(gx,'target 0.45 s',350,228,C.ok,'center','600 12px ui-monospace,Menlo,monospace')}
 sg.loop(dt=>{bg(ctx,560,400);const y0=200;ctx.strokeStyle='rgba(120,160,230,.25)';ctx.beginPath();ctx.moveTo(20,y0+.5);ctx.lineTo(540,y0+.5);ctx.stroke();
  /* stride beats (amber) every 0.625 s across a 3 s window */for(let t=0;t<=3;t+=STRIDE){const x=20+t/3*520;ctx.strokeStyle='rgba(255,184,74,.55)';ctx.beginPath();ctx.moveTo(x+.5,60);ctx.lineTo(x+.5,340);ctx.stroke()}
  txt(ctx,'STRIDE BEAT 0.625 s',20,40,C.amber);txt(ctx,'LEG BOUNCE',20,375,C.cyan);
  if(st.osc){const o=st.osc;o.t=Math.min(3,o.t+dt);ctx.strokeStyle=C.cyan;ctx.lineWidth=2;ctx.beginPath();for(let t=0;t<=o.t;t+=0.005){const x=20+t/3*520,y=y0-110*Math.cos(TAU*t/o.T)*Math.exp(-t*0.4);t?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.lineWidth=1}});
 upd();
 window.PW_FT103={setK(k){kd.set(k);return st.k},setLoad(m){ld.set(m);st.load=m;return m},release,calc,stars:()=>st.best};
})();
