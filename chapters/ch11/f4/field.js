/* 5.5.4 Field Test "Visor Focus Repair" (script pack 4.4; DEBUG / FORECAST). One lens f = 5.0 cm, sensor behind it; far away: lens 5.00 cm from the sensor.
   u = 30 cm → v = 6.00 cm (move 1.00 cm away from the sensor); u = 60 cm → v = 5.455 cm (move 0.455 cm). 4.0 cm object at 60 cm: m = −0.0909 → 0.364 cm, inverted.
   Lens slider 0.01 cm resolution; sharp when within ±0.02 cm. Stars: sharp at 30 · sharp at 60 · forecast ±5% and inverted. No multiple choice. Hook: window.PW_FT114. */
(function(){
 const L=CH11,{el,btn,ft,stars,tele,bench,seg,numUnit,fx,near,C,bg,txt}=L,root=document.getElementById('ft-root');if(!root)return;
 const F=5;const st={d:5,u:30,ok:{30:false,60:false},fc:false,best:0};var ready=false;
 const vOf=u=>1/(1/F-1/u);
 const say=el('div',{class:'vsay'});root.appendChild(say);const S=t=>{say.innerHTML='<b>VERA</b>'+t};S('Close objects focus further back. Which way does the lens move?');
 const B=bench(root);const [cv,ctx]=L.canvas(B.L,560,260);cv.setAttribute('aria-label','Visor tube: lens and sensor, with a sharpness meter');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const ds=L.fine(ctl,'LENS TO SENSOR',4.5,7,0.01,st.d,v=>fx(v,2)+' cm',v=>{st.d=v;draw()});
 const us=seg(ctl,'TARGET',[[30,'30 cm'],[60,'60 cm']],st.u,v=>{st.u=v;draw()});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'LOCK FOCUS','primary',()=>lock());
 const fr=el('div',{class:'row'});ctl.appendChild(fr);const q=numUnit(fr,'Image size of 4.0 cm object at 60 cm',['cm','mm','m']);const ori=seg(ctl,'ORIENTATION',[['up','UPRIGHT'],['inv','INVERTED']],null,null);
 const r2=el('div',{class:'row'});ctl.appendChild(r2);btn(r2,'SUBMIT','primary',()=>submit());
 const T=tele(B.R,[['d','LENS SHIFT'],['sh','SHARPNESS'],['30','30 cm'],['60','60 cm']]);const out=el('div',{class:'out'});B.R.appendChild(out);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function sharpness(){return Math.max(0,100-Math.abs(st.d-vOf(st.u))*400)}
 function draw(){if(!ready)return;bg(ctx,560,260);const sx=470,PX=60,ay=120;
  ctx.strokeStyle=C.steel;ctx.strokeRect(40.5,60.5,450,120);ctx.fillStyle='#14203a';ctx.fillRect(sx,70,12,100);ctx.strokeStyle=C.cyan;ctx.strokeRect(sx+.5,70.5,12,100);txt(ctx,'SENSOR',sx+6,200,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  const lx=sx-st.d*PX;ctx.strokeStyle=C.cyan;ctx.fillStyle='rgba(59,227,255,.15)';ctx.beginPath();ctx.ellipse(lx,ay,7,54,0,0,7);ctx.fill();ctx.stroke();
  const ix=sx-5*PX;ctx.strokeStyle='rgba(255,184,74,.5)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(ix,64);ctx.lineTo(ix,176);ctx.stroke();ctx.setLineDash([]);txt(ctx,'far-focus 5.00',ix,56,C.amber,'center','600 10px ui-monospace,Menlo,monospace');
  const v=vOf(st.u),fx2=lx+v*PX;ctx.strokeStyle='rgba(59,227,255,.6)';[[-40],[40]].forEach(([h])=>{ctx.beginPath();ctx.moveTo(40,ay+h*0.3);ctx.lineTo(lx,ay+h);ctx.lineTo(fx2,ay);ctx.lineTo(sx+20,ay-(h)*(sx+20-fx2)/(fx2-lx));ctx.stroke()});
  const shp=sharpness();ctx.fillStyle=shp>92?C.ok:shp>50?C.amber:C.bad;ctx.fillRect(40,220,shp*4.5,14);ctx.strokeStyle=C.line;ctx.strokeRect(40.5,220.5,450,14);txt(ctx,'SHARPNESS '+fx(shp,0)+'%',40,214,C.ink,'left','700 12px ui-monospace,Menlo,monospace');
  txt(ctx,'TARGET '+st.u+' cm',16,24,C.amber);T.set('d',(st.d>=5?'+':'')+fx(st.d-5,2)+' cm');T.set('sh',fx(shp,0)+'%',shp>92?'ok':'');T.set('30',st.ok[30]?'SHARP':'—',st.ok[30]?'ok':'');T.set('60',st.ok[60]?'SHARP':'—',st.ok[60]?'ok':'')}
 function lock(){const v=vOf(st.u),ok=Math.abs(st.d-v)<=0.02;if(ok){st.ok[st.u]=true;S('Sharp at '+st.u+' cm. Lens '+fx(st.d-5,2)+' cm further from the sensor than for far away.')}else if(st.d<5)S('You moved it toward the sensor. Close objects need more room.');else S('Still soft. 1/v = 1/f − 1/u gives the spacing.');draw();return {sharp:ok,v}}
 function submit(){const x=q.get(),cm=x.u==='mm'?x.v/10:x.u==='m'?x.v*100:x.v,size=4*vOf(60)/60;st.fc=near(cm,size,.05)&&ori.get()==='inv';const s=(st.ok[30]?1:0)+(st.ok[60]?1:0)+(st.fc?1:0);
  if(s===3)S('Sharp at both distances, size called in advance.');else if(!st.fc)S('Image size = object size × v/u. And a single lens’s real image is upside down.');out.innerHTML=s===3?'<span class="ok">Visor repaired. Forecast 0.364 cm, inverted.</span>':'<span class="bad">'+s+' of 3 checks passed.</span>';
  if(s>st.best){st.best=s;ft(s)}sc.textContent='Field score: '+stars(st.best);return {stars:s}}
 ready=true;draw();sc.textContent='Field score: '+stars(0);
 window.PW_FT114={setD(d){ds.set(d);return st.d},setTarget(u){us.set(u);st.u=u;draw();return u},lock,forecast(v,u,o){q.set(v,u);ori.set(o||'inv');return true},submit,vOf,stars:()=>st.best};
})();
