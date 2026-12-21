/* 5.5.5 Field Test "Helmet Resonance Check" (script pack 5.4; TRIAGE / DEBUG). Closed pipe f_n = n·v/4L (odd n), v = 343 m/s, engine band 380–460 Hz.
   L = 0.200 m: f1 = 428.75 Hz (in band). Safe: L < 0.1864 m; 0.2257 < L < 0.559 m; L > 0.677 m. Examples 0.170 m → 504 Hz; 0.250 m → 343 / 1029 Hz.
   Stars: problem peak (429 Hz) identified ±2% · no resonance in 380–460 Hz · ≥ 10 Hz margin from both edges. No multiple choice. Hook: window.PW_FT115. */
(function(){
 const L=CH11,{el,btn,ft,stars,tele,bench,numUnit,fx,near,C,bg,txt}=L,root=document.getElementById('ft-root');if(!root)return;
 const VS=343,LO=380,HI=460,L0=0.200;const st={L:L0,id:false,best:0,last:null};var ready=false;
 const peaks=L2=>{const r=[];for(let n=1;n<16;n+=2){const f=n*VS/(4*L2);if(f<=1600)r.push(f)}return r};
 const say=el('div',{class:'vsay'});root.appendChild(say);const S=t=>{say.innerHTML='<b>VERA</b>'+t};S('Shorten or lengthen. Just don’t park a harmonic in the band.');
 const idr=el('div',{class:'row'});root.appendChild(idr);const q=numUnit(idr,'Problem peak at 0.200 m',['Hz','m','m/s']);btn(idr,'LOG PEAK','',()=>identify(q.get().v,q.get().u));
 const B=bench(root);const [cv,ctx]=L.canvas(B.L,560,260);cv.setAttribute('aria-label','Spectrum: engine band shaded, helmet resonance peaks marked');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);const ls=L.fine(ctl,'INSERT · EFFECTIVE L',0.12,0.70,0.001,st.L,v=>fx(v,3)+' m',v=>{st.L=v;draw()});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'RUN ENGINE SWEEP','primary',()=>run());
 const T=tele(B.R,[['f1','f1'],['f3','f3'],['in','IN BAND'],['mg','MARGIN']]);const out=el('div',{class:'out'});B.R.appendChild(out);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function margin(L2){const P=peaks(L2);let inb=P.filter(f=>f>=LO&&f<=HI);let mg=Infinity;P.forEach(f=>{if(f<LO)mg=Math.min(mg,LO-f);else if(f>HI)mg=Math.min(mg,f-HI);else mg=-1});return {P,inb,mg}}
 function draw(){if(!ready)return;bg(ctx,560,260);const X=f=>20+f/1600*520,base=220;ctx.fillStyle='rgba(255,107,122,.18)';ctx.fillRect(X(LO),20,X(HI)-X(LO),base-20);txt(ctx,'ENGINE 380–460 Hz',X(420),36,C.bad,'center','700 11px ui-monospace,Menlo,monospace');
  ctx.strokeStyle=C.line;ctx.beginPath();ctx.moveTo(20,base);ctx.lineTo(540,base);ctx.stroke();for(let f=0;f<=1600;f+=200){txt(ctx,String(f),X(f),base+16,C.dim,'center','600 10px ui-monospace,Menlo,monospace')}
  const r=margin(st.L);ctx.strokeStyle=C.cyan;ctx.lineWidth=2;ctx.beginPath();for(let f=0;f<=1600;f+=4){let a=0;r.P.forEach(p=>{a+=1/(1+((f-p)/12)**2)});const y=base-Math.min(1,a)*150;f?ctx.lineTo(X(f),y):ctx.moveTo(X(f),y)}ctx.stroke();ctx.lineWidth=1;
  r.P.forEach(p=>{txt(ctx,fx(p,0),X(p),base-156,p>=LO&&p<=HI?C.bad:C.ink,'center','700 11px ui-monospace,Menlo,monospace')});txt(ctx,'Hz',540,base+16,C.dim,'right','600 10px ui-monospace,Menlo,monospace');
  T.set('f1',fx(r.P[0],1)+' Hz');T.set('f3',fx(r.P[1]||NaN,0)+' Hz');T.set('in',r.inb.length?fx(r.inb[0],0)+' Hz':'none',r.inb.length?'bad':'ok');T.set('mg',r.mg<0?'—':fx(r.mg,0)+' Hz',r.mg>=10?'ok':'')}
 function identify(v,u){st.id=u==='Hz'&&near(v,VS/(4*L0),.02);S(st.id?'Logged: the fundamental, 429 Hz, right in the engine band. That’s the hum.':'At 0.200 m, f1 = v/4L. Work it out before you move anything.');score();return st.id}
 function run(){const r=margin(st.L);st.last=r;if(r.inb.length)S('A peak at '+fx(r.inb[0],0)+' Hz sits in the engine band.');else if(r.mg<10)S('Clear of the band, but only by '+fx(r.mg,0)+' Hz. Engines drift.');else S('Quiet sweep. Helmet cleared.');
  out.innerHTML=r.inb.length?'<span class="bad">Still humming.</span>':'<span class="ok">No resonance in the band. Margin '+fx(r.mg,0)+' Hz.</span>';score();return {inBand:r.inb.length>0,margin:r.mg,peaks:r.P}}
 function score(){const r=st.last;const s=(st.id?1:0)+(r&&!r.inb.length?1:0)+(r&&!r.inb.length&&r.mg>=10?1:0);if(s>st.best){st.best=s;ft(s)}sc.textContent='Field score: '+stars(st.best);return s}
 ready=true;draw();sc.textContent='Field score: '+stars(0);
 window.PW_FT115={setL(x){ls.set(x);return st.L},identify,run,peaks,stars:()=>st.best};
})();
