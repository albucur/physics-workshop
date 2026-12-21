/* 3.5.1 Field Test "Landing Gear Audit" (script pack 1.4; AUDIT / BUDGET BUILD). Suit + Avi 120 kg dropped from a 1.50 m tower onto spring legs.
   E = m·g·h; Earth 1,766 J, Mars 671 J. Compression x = √(2E/k); peak spring force F = k·x = √(2Ek). Travel 0.25 m; knee crush above 18,000 N.
   One spring must pass both pads: Earth window 56,500–91,700 N/m. Stars: Earth pass · Mars pass with the same spring · both inside 4 drops with peak force ≥ 10% under the crush line.
   No multiple choice: stiffness slider + pad toggle only. Hook: window.PW_FT101. */
(function(){
 const L=CH10,{el,btn,ft,stars,tele,bench,seg,fx,C,bg,txt,dial,stage}=L,root=document.getElementById('ft-root');if(!root)return;
 const M=120,H=1.5,TRAVEL=0.25,CRUSH=18000,G={earth:9.81,mars:3.73};
 const st={k:30000,pad:'earth',left:4,res:{},best:0,runs:[],anim:false,show:null};
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Soft springs are gentle and run out of leg. Stiff springs stop early and hit hard. Find the gap.';root.appendChild(say);
 const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 const B=bench(root);const sg=stage(B.L,560,460),ctx=sg.ctx;sg.cv.setAttribute('aria-label','Drop tower, suit and spring legs');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const ks=L.fine(ctl,'SPRING STIFFNESS',10000,150000,500,st.k,v=>v.toLocaleString('en-US')+' N/m',v=>{st.k=v;if(!st.anim)draw(0)});
 const pad=seg(ctl,'PAD',[['earth','EARTH 1.00 g'],['mars','MARS 0.38 g']],st.pad,v=>{st.pad=v;if(!st.anim)draw(0)});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'DROP','primary',()=>drop());btn(row,'NEW AUDIT (4 drops)','',()=>reset());
 const T=tele(B.R,[['left','DROPS LEFT'],['E','DROP ENERGY'],['x','COMPRESSION'],['F','PEAK FORCE']]);
 const [gc,gx]=L.canvas(B.R,480,250);gc.setAttribute('aria-label','Compression and peak-force gauges');
 const out=el('div',{class:'out'});B.R.appendChild(out);const logb=el('div',{class:'log'});B.R.appendChild(logb);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function calc(k,p){const E=M*G[p]*H,x=Math.sqrt(2*E/k),F=k*x;return {E,x,F,bottom:x>TRAVEL,crush:F>CRUSH}}
 function gauges(r){bg(gx,480,250);const x=r?Math.min(r.x,TRAVEL*1.1):0,F=r?r.F:0;
  dial(gx,120,125,90,x,0.30,'COMPRESSION',(r?fx(r.x,3):'0.000')+' m',TRAVEL);dial(gx,360,125,90,F,24000,'PEAK FORCE',(r?Math.round(F).toLocaleString('en-US'):'0')+' N',CRUSH);
  txt(gx,'travel 0.25 m',120,232,C.bad,'center','600 12px ui-monospace,Menlo,monospace');txt(gx,'crush 18,000 N',360,232,C.bad,'center','600 12px ui-monospace,Menlo,monospace')}
 function draw(u,r){bg(ctx,560,460);const gy=420,top=60,legL=110;
  ctx.fillStyle=st.pad==='earth'?'#2c3b55':'#5a3326';ctx.fillRect(0,gy,560,40);txt(ctx,st.pad==='earth'?'EARTH PAD · 1.00 g':'MARS PAD · 0.38 g',16,gy+26,C.ink);
  ctx.strokeStyle=C.steelD;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(430,gy);ctx.lineTo(430,top);ctx.lineTo(330,top);ctx.stroke();ctx.lineWidth=1;txt(ctx,'1.50 m',440,top+20,C.brass);
  const comp=r?Math.min(r.x,TRAVEL):0,cpx=comp/TRAVEL*55*(u>1?Math.max(0,1-(u-1)*0.6):1);
  const fallY=u<=1?(top+30)+(gy-legL-90-(top+30))*u*u:(gy-legL-90)+cpx;const by=fallY;
  /* suit block: helmet, torso, legs with spring stacks (plain, no logos) */ctx.fillStyle='#b5262e';ctx.fillRect(250,by,60,80);ctx.fillStyle=C.steel;ctx.fillRect(262,by-24,36,24);ctx.fillStyle='#0c1a33';ctx.fillRect(268,by-18,24,8);
  const legTop=by+80,legBot=u>=1?gy:legTop+legL;const L2=legBot-legTop;[262,298].forEach(x=>{ctx.strokeStyle=C.steel;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,legTop);ctx.lineTo(x,legTop+12);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#e0414a';ctx.beginPath();const n=8;for(let i=0;i<=n;i++){ctx.lineTo(x+(i%2?7:-7),legTop+12+(L2-24)*i/n)}ctx.stroke();ctx.strokeStyle=C.steel;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,legBot-12);ctx.lineTo(x,legBot);ctx.stroke();ctx.lineWidth=1});
  if(r&&u>=1){txt(ctx,r.bottom?'BOTTOMED OUT':r.crush?'KNEES CRUSHED':'ABSORBED',280,40,r.bottom||r.crush?C.bad:C.ok,'center','700 18px ui-monospace,Menlo,monospace')}
  txt(ctx,'k = '+st.k.toLocaleString('en-US')+' N/m',16,28,C.amber)}
 function upd(){T.set('left',String(st.left),st.left?'':'bad');sc.textContent='Field score: '+stars(st.best)}
 function drop(){if(st.anim)return null;if(st.left<=0){V('Four drops, as briefed. Start a new audit to try again.');return null}st.left--;const r=calc(st.k,st.pad);st.runs.push({k:st.k,pad:st.pad,r});
  T.set('E',Math.round(r.E).toLocaleString('en-US')+' J');T.set('x',fx(r.x,3)+' m',r.bottom?'bad':'ok');T.set('F',Math.round(r.F).toLocaleString('en-US')+' N',r.crush?'bad':'ok');
  out.innerHTML=r.bottom?'<span class="bad">The spring ran out of travel at '+fx(Math.min(r.x,TRAVEL),2)+' m and the leg hit the stop.</span>':r.crush?'<span class="bad">Peak force '+Math.round(r.F).toLocaleString('en-US')+' N: above the 18,000 N crush line.</span>':'<span class="ok">Absorbed in '+fx(r.x,3)+' m, peak '+Math.round(r.F).toLocaleString('en-US')+' N. Audit passed.</span>';
  const pass=!r.bottom&&!r.crush;if(pass)st.res[st.pad]={k:st.k,F:r.F};
  logb.innerHTML=st.runs.map((q,i)=>'<div>#'+(i+1)+' · '+q.pad.toUpperCase()+' · k '+q.k.toLocaleString('en-US')+' · x '+fx(q.r.x,3)+' m · F '+Math.round(q.r.F).toLocaleString('en-US')+' N · '+(q.r.bottom?'BOTTOMED':q.r.crush?'CRUSHED':'PASS')+'</div>').join('');
  if(st.pad==='earth'&&!pass&&calc(st.k,'mars').x<=TRAVEL&&r.bottom)V('That spring was fine on Mars. Earth weighs 1.00 g, Mars 0.38 g. Same drop, more energy.');
  score();st.anim=true;const t0=performance.now();(function f(){const u=(performance.now()-t0)/600;draw(Math.min(u,1.8),r);gauges(u>=1?r:null);if(u<1.8)requestAnimationFrame(f);else st.anim=false})();upd();
  return {x:r.x,F:r.F,E:r.E,pass}}
 function score(){const e=st.res.earth,m=st.res.mars;let s=0;if(e)s=1;if(e&&m&&e.k===m.k)s=2;
  if(s===2){const ok=st.runs.length<=4&&e.F<=CRUSH*0.9&&m.F<=CRUSH*0.9;if(ok)s=3}
  if(s>st.best){st.best=s;ft(s)}if(s===3)V('Passed on both pads, with margin. The auditors look almost disappointed.');upd();return s}
 function reset(){st.left=4;st.res={};st.runs=[];out.innerHTML='';logb.innerHTML='';upd();draw(0);gauges(null)}
 draw(0);gauges(null);upd();T.set('E','—');
 window.PW_FT101={setK(k){ks.set(k);return st.k},setPad(p){pad.set(p);st.pad=p;draw(0);return p},drop,reset,calc,left:()=>st.left,busy:()=>st.anim,stars:()=>st.best};
})();
