/* 3.5.1 toy "Clay Drop Bench" (script pack 1.2). v² = 2gh, g = 9.81 m/s². Soft clay resists with a constant force R = 40 N, so the dent depth d = m·g·h / R.
   Reading noise ±0.15 mm. Reference: 100 g from 40 cm → PE 0.392 J → 9.8 mm; 100 g from 10 cm → 2.45 mm; 200 g from 40 cm → 19.6 mm.
   M1 Chart the dents (≥4 drops of 100 g, heights spread ≥ 40 cm, pick the straight depth–height fit) · M2 Hidden ball (75–160 g, from 50 cm, m = 100 g × d/d100, ±5%)
   M3 Call it first (announced ball + height, 3 check drops, prediction ±8%) · OVERDRIVE Twice the speed (×4 height, ×4 dent). Win M1+M2+M3.
   Stars: 1 + (M1 on the first fit with 4 well-spread heights) + (M3 on the first prediction). Hook: window.PW_CLAY. */
(function(){
 const L=CH10,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,bars,stage,rnd}=L,root=document.getElementById('clay-root');if(!root)return;
 const g=9.81,R=40,XL=(window.PW_EXPERT_LABEL||'OVERDRIVE');
 const st={h:40,ball:100,hid:rnd(75,160,5),logs:[],last:null,fit:null,m1:false,m1star:false,m1tries:0,m2:false,m3:false,m3star:false,m3tries:0,checks:3,
  tgt:{m:Math.random()<.5?50:200,h:rnd(25,85,5)},ex:false,ov:{h0:rnd(10,20,5)},anim:null,won:false,stars:0};
 if(st.tgt.h===40)st.tgt.h=45;
 const Y0=490,PXCM=3.9,TX=170; /* clay surface y, px per cm, tower x */
 let E={pe:0,ke:0,tot:0,dent:0,y:0,dShow:0};
 const massOf=b=>b==='?'?st.hid:b;
 const dent=(m,h)=>m/1000*g*(h/100)/R*1000; /* mm */
 const noise=()=>(Math.random()*2-1)*0.15;
 /* ---- layout ---- */
 const m=missions(root,['CHART THE DENTS','HIDDEN BALL','CALL IT FIRST',XL+' · TWICE THE SPEED'],(i,body)=>{mpanel(i,body);draw();chart()});
 const B=bench(root);
 const sg=stage(B.L,560,560),cv=sg.cv,ctx=sg.ctx;cv.setAttribute('aria-label','Drop tower over a clay tray');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const hs=L.fine(ctl,'HEIGHT',5,100,1,st.h,v=>v+' cm',v=>{st.h=v;if(!st.anim)draw()});
 const balls=seg(ctl,'BALL',[[50,'50 g'],[100,'100 g'],[200,'200 g'],['?','? (hidden)']],st.ball,v=>{st.ball=v;if(!st.anim)draw()});
 const row=el('div',{class:'row'});ctl.appendChild(row);
 const dropB=btn(row,'DROP','primary',()=>drop()),logB=btn(row,'LOG','',()=>log());
 const T=tele(B.R,[['drop','DROP'],['d','DENT (CALIPERS)'],['pe','PE AT TOP'],['v','IMPACT SPEED']]);
 const [cc,cx]=L.canvas(B.R,480,470);cc.setAttribute('aria-label','Energy bars and dent-versus-height chart');
 cc.addEventListener('pointerdown',e=>{const r=cc.getBoundingClientRect(),x=(e.clientX-r.left)*cc.width/r.width,y=(e.clientY-r.top)*cc.height/r.height;let best=null,bd=400;
  st.logs.forEach(p=>{const q=pt(p);const dd=(q[0]-x)**2+(q[1]-y)**2;if(dd<bd){bd=dd;best=p}});if(best)T.set('drop','LOG: '+(best.b==='?'?'? ':best.b+' g')+' · '+best.h+' cm','cyan'),T.set('d',fx(best.d,1)+' mm','cyan')});
 const logBox=el('div',{class:'log',id:'clay-log'});B.R.appendChild(logBox);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Clay remembers. That’s its one talent.';root.appendChild(say);
 const V=t=>{say.innerHTML='<b>VERA</b>'+t};
 /* ---- drawing ---- */
 function draw(){bg(ctx,560,560);
  /* tower */ctx.strokeStyle=C.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(TX-60,Y0-2);ctx.lineTo(TX-60,Y0-100*PXCM-30);ctx.moveTo(TX+60,Y0-2);ctx.lineTo(TX+60,Y0-100*PXCM-30);ctx.moveTo(TX-70,Y0-100*PXCM-30);ctx.lineTo(TX+70,Y0-100*PXCM-30);ctx.stroke();ctx.lineWidth=1;
  /* engraved scale */for(let c=0;c<=100;c+=5){const y=Y0-c*PXCM;ctx.strokeStyle=c%10?C.brassD:C.brass;ctx.beginPath();ctx.moveTo(TX+60,y+.5);ctx.lineTo(TX+60+(c%10?7:13),y+.5);ctx.stroke();if(c%20===0)txt(ctx,c+' cm',TX+78,y+5,C.brass,'left','600 13px ui-monospace,Menlo,monospace')}
  /* electromagnet at release height */const hy=Y0-st.h*PXCM;ctx.fillStyle='#3a4560';ctx.fillRect(TX-26,hy-34,52,18);ctx.strokeStyle=C.steel;ctx.strokeRect(TX-26+.5,hy-34+.5,52,18);ctx.strokeStyle=C.amber;ctx.beginPath();ctx.moveTo(TX-60,hy+.5);ctx.lineTo(TX+60,hy+.5);ctx.setLineDash([4,4]);ctx.stroke();ctx.setLineDash([]);
  /* clay tray */ctx.fillStyle='#2b3140';ctx.fillRect(TX-130,Y0,260,46);ctx.fillStyle=C.clay;ctx.fillRect(TX-124,Y0,248,38);
  const dpx=Math.min(36,E.dShow*1.6);if(dpx>0){ctx.fillStyle='#5d636d';ctx.beginPath();ctx.ellipse(TX,Y0,ballR()+4,dpx,0,0,Math.PI);ctx.fill()}
  /* duck: small plain prop on the tray edge */ctx.fillStyle='#e8c547';ctx.beginPath();ctx.ellipse(TX+108,Y0-7,9,6,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(TX+101,Y0-15,4.5,0,7);ctx.fill();ctx.fillStyle='#d9822b';ctx.fillRect(TX+94,Y0-16,4,2);
  /* ball */const yb=st.anim?E.y:(st.last&&st.last.h===st.h&&st.last.b===st.ball?Y0-ballR()+Math.min(dpx,ballR()):hy-16+ballR());
  ctx.fillStyle=C.brass;ctx.beginPath();ctx.arc(TX,yb,ballR(),0,7);ctx.fill();ctx.strokeStyle=C.brassD;ctx.stroke();
  /* calipers cross-section */const cxp=420,cyp=Y0-150;ctx.strokeStyle=C.steel;ctx.strokeRect(cxp-80+.5,cyp-60+.5,160,120);txt(ctx,'CALIPERS · SECTION',cxp,cyp-68,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  ctx.fillStyle=C.clay;ctx.fillRect(cxp-70,cyp,140,50);const dd=Math.min(48,E.dShow*1.2);if(dd>0){ctx.fillStyle=C.navy;ctx.beginPath();ctx.ellipse(cxp,cyp,22,dd,0,0,Math.PI);ctx.fill()}
  ctx.strokeStyle=C.cyan;ctx.beginPath();ctx.moveTo(cxp+40,cyp-30);ctx.lineTo(cxp+40,cyp+dd);ctx.moveTo(cxp+30,cyp+dd+.5);ctx.lineTo(cxp+50,cyp+dd+.5);ctx.stroke();
  txt(ctx,(E.dShow?fx(E.dShow,1):'0.0')+' mm',cxp,cyp+80,C.cyan,'center','700 16px ui-monospace,Menlo,monospace');
  txt(ctx,(st.ball==='?'?'BALL ?':'BALL '+st.ball+' g')+' · '+st.h+' cm',20,28,C.ink)}
 function ballR(){const b=st.ball;return b===50?9:b===100?11:b===200?14:12}
 function pt(p){return [60+p.h*3.9,440-Math.min(50,p.d)*4.4]}
 function chart(){const w=480,h=470;bg(cx,w,h);
  bars(cx,20,30,140,110,[['PE',E.pe,C.amber],['KE',E.ke,C.cyan],['TOTAL',E.tot,'#ffffff',1]],Math.max(0.05,E.tot*1.15||0.05));
  txt(cx,'ENERGY · J',20,20,C.dim,'left','700 11px ui-monospace,Menlo,monospace');txt(cx,'PE '+fx(E.pe,3)+'  KE '+fx(E.ke,3),180,60,C.ink,'left','600 13px ui-monospace,Menlo,monospace');
  txt(cx,'TOTAL '+fx(E.tot,3)+' J',180,82,C.ink,'left','600 13px ui-monospace,Menlo,monospace');
  /* chart axes: dent (mm, 0–50) against height (cm, 0–100) */cx.strokeStyle=C.line;cx.beginPath();cx.moveTo(60,214);cx.lineTo(60,440.5);cx.lineTo(460,440.5);cx.stroke();
  for(let c=0;c<=100;c+=20){const x=60+c*3.9;txt(cx,String(c),x,458,C.dim,'center','600 11px ui-monospace,Menlo,monospace')}for(let d=0;d<=50;d+=10){const y=440-d*4.4;txt(cx,String(d),52,y+4,C.dim,'right','600 11px ui-monospace,Menlo,monospace')}
  txt(cx,'DENT mm',64,208,C.dim,'left','700 11px ui-monospace,Menlo,monospace');txt(cx,'HEIGHT cm',458,432,C.dim,'right','700 11px ui-monospace,Menlo,monospace');
  const col={50:'#9fd0ff',100:C.amber,200:'#ff9f6b','?':C.ok};st.logs.forEach(p=>{const q=pt(p);cx.fillStyle=col[p.b];cx.beginPath();cx.arc(q[0],q[1],5,0,7);cx.fill()});
  if(st.fit){const P=st.logs.filter(p=>p.b===100);if(P.length){cx.strokeStyle=st.fit==='h'?C.ok:C.bad;cx.lineWidth=2;cx.beginPath();
   if(st.fit==='h'){const a=P.reduce((s,p)=>s+p.h*p.d,0)/P.reduce((s,p)=>s+p.h*p.h,0);for(let c=0;c<=100;c+=2){const q=pt({h:c,d:a*c});c?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])}}
   else{const b=P.reduce((s,p)=>s+Math.sqrt(p.h)*p.d,0)/P.reduce((s,p)=>s+p.h,0);for(let c=0;c<=100;c+=2){const q=pt({h:c,d:b*Math.sqrt(c)});c?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])}}
   cx.stroke();cx.lineWidth=1}}}
 function showE(m,h,u){/* u: 0 top .. 1 impact; >1 draining into dent */const tot=m/1000*g*h/100;E.tot=tot;if(u<=1){E.pe=tot*(1-u);E.ke=tot*u}else{const k=Math.min(1,u-1);E.pe=0;E.ke=tot*(1-k);E.tot=tot*(1-k)}}
 /* ---- actions ---- */
 function drop(forced){if(st.anim)return null;const b=forced?forced.b:st.ball,h=forced?forced.h:st.h,mm=massOf(b);
  if(m.cur()===2&&!forced){if(st.checks<=0){V('Three check drops are spent. Call it.');return null}st.checks--;upd()}
  const dTrue=dent(mm,h),d=Math.max(0,dTrue+noise()),v=Math.sqrt(2*g*h/100);st.last={b,h,d,dTrue,logged:false};
  const prevB=st.ball,prevH=st.h;if(forced){st.ball=b;st.h=h}
  const tf=Math.max(.45,Math.sqrt(2*h/100/g)*2.6),t0=performance.now(),top=Y0-h*PXCM-16+ballR();st.anim=true;E.dShow=0;
  (function f(){const t=(performance.now()-t0)/1000,u=Math.min(1,(t/tf)**2);E.y=top+(Y0-ballR()-top)*u;showE(mm,h,t<tf?u:1+(t-tf)/.45);if(t>=tf)E.dShow=Math.min(d,d*(t-tf)/.45);draw();chart();
   if(t<tf+.45)requestAnimationFrame(f);else{st.anim=null;E.dShow=d;showE(mm,h,2);E.tot=mm/1000*g*h/100;E.pe=0;E.ke=0;draw();chart();if(forced){st.ball=prevB;st.h=prevH}}})();
  T.set('drop',(b==='?'?'? ':b+' g')+' · '+h+' cm');T.set('d',fx(d,1)+' mm','amber');T.set('pe',fx(mm/1000*g*h/100,2)+' J');T.set('v',fx(v,2)+' m/s');
  return {d:+d.toFixed(2),pe:mm/1000*g*h/100,v}}
 function log(){if(!st.last){V('Drop first, then log.');return st.logs.slice()}if(!st.last.logged){st.last.logged=true;st.logs.push({b:st.last.b,h:st.last.h,d:+st.last.d.toFixed(2)})}
  logBox.innerHTML=st.logs.map((p,i)=>'<div class="pt">#'+(i+1)+' · '+(p.b==='?'?'? ball':p.b+' g')+' · '+p.h+' cm · '+fx(p.d,1)+' mm</div>').join('');logBox.scrollTop=1e5;chart();return st.logs.slice()}
 function fit(ch){st.fit=ch;chart();const P=st.logs.filter(p=>p.b===100),hs2=P.map(p=>p.h),span=hs2.length?Math.max(...hs2)-Math.min(...hs2):0;st.m1tries++;
  if(P.length<4){V('Log at least four drops of the 100 g ball first.');return {pass:false,why:'points'}}
  if(span<40){V('Three drops from nearly the same height fit any curve. Spread out.');return {pass:false,why:'bunched'}}
  if(ch!=='h'){V('That curve bends away from your points. Look again: does the dent double when the height doubles?');return {pass:false,why:'fit'}}
  if(!st.m1){st.m1=true;st.m1star=st.m1tries===1&&span>=50;m.mark(0);V('Straight line against height. Depth follows v², not v.');check()}return {pass:true}}
 function guessMass(v,u){const x=u==='kg'?v*1000:v;if(u!=='g'&&u!=='kg'){V('A mass needs a mass unit. Grams or kilograms.');return {pass:false}}
  const ok=near(x,st.hid,.05);if(ok&&!st.m2){st.m2=true;m.mark(1);check()}V(ok?'Same height, same speed. A deeper dent means a heavier ball. Weighed with clay.':'Same height, same speed. A deeper dent means a heavier ball. Compare the two dents at 50 cm.');return {pass:ok}}
 function predict(mm){const d=dent(st.tgt.m,st.tgt.h);st.m3tries++;const ok=near(mm,d,.08);const r=drop({b:st.tgt.m,h:st.tgt.h});
  const out=root.querySelector('#clay-m3out');if(out)out.innerHTML='Predicted <b>'+fx(mm,1)+' mm</b> · measured <b>'+fx(r?r.d:d,1)+' mm</b>. '+(ok?'<span class="ok">Called it.</span>':'<span class="bad">Close. Energy follows the height, and height follows speed squared.</span>');
  if(ok&&!st.m3){st.m3=true;st.m3star=st.m3tries===1;m.mark(2);check()}V(ok?'Called it before the clay did. ’s Gravesande would sign that.':'Twice the speed is four times the dent. ’s Gravesande counted.');return {pass:ok,d}}
 function overdrive(hcm,dmm){const h4=st.ov.h0*4,d4=dent(100,st.ov.h0)*4;const ok=near(hcm,h4,.03)&&near(dmm,d4,.08);if(ok){drop({b:100,h:Math.min(100,h4)});if(!st.ex){st.ex=true;L.ex(1)}}
  V(ok?'Four times the height, twice the speed, four times the dent. Leibniz says hello.':'Doubling the speed needs more than double the height. Speed grows with the square root of the height.');return {pass:ok}}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3))return;st.won=true;const s=1+(st.m1star?1:0)+(st.m3star?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>SUSPENSION LEGS Mk I ONLINE. Landings now go into springs, not knees.</b> '+stars(s)+'</p>';vsay(b,'Momentum tells you what hits you. Energy tells you how deep the dent.');root.appendChild(b)}
 function upd(){const c=root.querySelector('#clay-checks');if(c)c.textContent='CHECK DROPS LEFT '+st.checks}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);
  if(i===0){box.appendChild(el('p',{class:'lead'},'Drop the <b>100 g</b> ball from at least four <b>spread-out</b> heights (try 10, 30, 60, 90 cm). LOG each dent. Then choose how the dent grows.'));
   const r=el('div',{class:'row'});box.appendChild(r);btn(r,'DEPTH GROWS WITH HEIGHT (straight line)','',()=>fit('h'));btn(r,'DEPTH GROWS WITH SPEED','',()=>fit('v'))}
  if(i===1){box.appendChild(el('p',{class:'lead'},'A fourth ball, mass unknown. Drop it from <b>50 cm</b> and log the dent. Drop the 100 g ball from 50 cm too. Same height, same speed: the dents compare the masses.'));
   const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Hidden ball mass',['g','kg','mm','J']);btn(r,'WEIGH IT','primary',()=>{const x=q.get();guessMass(x.v,x.u)});balls.set('?');st.ball='?';hs.set(50)}
  if(i===2){box.appendChild(el('p',{class:'lead'},'Announced run: the <b>'+st.tgt.m+' g</b> ball from <b>'+st.tgt.h+' cm</b>. Type your predicted dent first. You get <b>3</b> check drops of anything you like before you call it.'));
   box.appendChild(el('div',{class:'readout',id:'clay-checks'},''));upd();const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Predicted dent',['mm']);btn(r,'CALL IT · DROP','primary',()=>{const x=q.get();if(!isFinite(x.v)){V('A number first. Then the clay.');return}predict(x.v)});
   box.appendChild(el('div',{class:'out',id:'clay-m3out'}))}
  if(i===3){box.classList.add('ovd');const d0=dent(100,st.ov.h0);box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> The 100 g ball from <b>'+st.ov.h0+' cm</b> left a <b>'+fx(d0,1)+' mm</b> dent. From what height does it hit the clay at <b>twice the speed</b>, and how deep is that dent? Predict both, then drop once.'));
   const r=el('div',{class:'row'});box.appendChild(r);const qh=numUnit(r,'Height',['cm']),qd=numUnit(r,'Dent',['mm']);btn(r,'PREDICT · DROP ONCE','primary',()=>overdrive(qh.get().v,qd.get().v))}}
 m.go(0);draw();chart();
 window.PW_CLAY={mission:()=>m.cur(),go:i=>m.go(i),setH(cm){hs.set(cm);return st.h},setBall(b){balls.set(b);st.ball=b;draw();return b},drop:()=>drop(),log,fit,guessMass,predict,overdrive,
  target:()=>Object.assign({d:dent(st.tgt.m,st.tgt.h)},st.tgt),hidden:()=>st.hid,dentOf:dent,ov:()=>({h0:st.ov.h0,h:st.ov.h0*4,d:dent(100,st.ov.h0)*4}),checks:()=>st.checks,busy:()=>!!st.anim,state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,won:st.won}),stars:()=>st.stars};
})();
