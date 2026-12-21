/* 5.5.5 toy "Chladni Plate & Pipe Bench" (script pack 5.2). Plate resonances 320, 540, 870, 1250 Hz (sand on node lines within ±5 Hz).
   Pipe closed by a piston: resonances at L = λ/4, 3λ/4, 5λ/4 (no end correction). v = 343 m/s; 1000 Hz → λ = 0.343 m, spacing λ/2 = 0.1715 m, first at 0.0858 m.
   M1 Find a pattern · M2 Speed of sound (mark resonance lengths at 1000 Hz, v = f·2·spacing, ±3%) · M3 Target note (512 Hz: L = v/4f = 0.1675 m ±2 mm, 3 sweeps)
   OVERDRIVE Open pipe (shortest open length at 1000 Hz = λ/2). Win M1+M2+M3. Stars: 1 + (M2 from three resonances) + (M3 first sweep). Hook: window.PW_CHLADNI. */
(function(){
 const L=CH11,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt}=L,root=document.getElementById('chladni-root');if(!root)return;
 const VS=343,MODES=[[320,1,2],[540,1,3],[870,2,3],[1250,1,4]],XL=(window.PW_EXPERT_LABEL||'OVERDRIVE');
 const st={stn:'plate',f:200,Lp:0.10,marks:[],m1:false,m2:false,m2three:false,m3:false,m3sweeps:0,m3first:false,ex:false,won:false,stars:0,sand:null,mode:null};
 var ready=false;
 const mode=()=>{const r=MODES.find(q=>Math.abs(st.f-q[0])<=5);return r||null};
 const loud=()=>{const lam=VS/st.f;let b=0;for(let n=1;n<12;n+=2){const Ln=n*lam/4;b=Math.max(b,Math.exp(-(((st.Lp-Ln)/0.0035)**2)))}return b};
 const m=missions(root,['FIND A PATTERN','SPEED OF SOUND','TARGET NOTE',XL+' · OPEN PIPE'],(i,body)=>{mpanel(i,body);draw()});
 const B=bench(root);const [cv,ctx]=L.canvas(B.L,560,360);cv.setAttribute('aria-label','Brass Chladni plate with sand, or a clear tube with a piston');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const sw=seg(ctl,'STATION',[['plate','PLATE'],['pipe','PIPE']],st.stn,v=>{st.stn=v;draw()});
 const fs=L.fine(ctl,'FREQUENCY',100,1500,1,st.f,v=>v+' Hz',v=>{st.f=v;onF()});
 const ps=L.fine(ctl,'PISTON L',0.02,0.60,0.0005,st.Lp,v=>fx(v*1000,1)+' mm',v=>{st.Lp=v;draw()});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'SPRINKLE','',()=>{st.sand=null;st.mode=null;draw()});btn(row,'MARK LOUD','',()=>mark());
 const T=tele(B.R,[['f','GENERATOR'],['st','STATUS'],['ld','LOUDNESS'],['lam','λ at f']]);
 const [sc,sx]=L.canvas(B.R,480,220);sc.setAttribute('aria-label','Oscilloscope trace and loudness meter');const logb=el('div',{class:'log'});B.R.appendChild(logb);
 const say=el('div',{class:'vsay'});root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};V('Sweep slowly. Resonances are narrow.');
 function sandFor(q){const pts=[];let tries=0;const Z=(x,y)=>Math.cos(q[1]*Math.PI*x)*Math.cos(q[2]*Math.PI*y)-Math.cos(q[2]*Math.PI*x)*Math.cos(q[1]*Math.PI*y);
  while(pts.length<1400&&tries<60000){tries++;const x=Math.random(),y=Math.random();if(Math.abs(Z(x,y))<0.06)pts.push([x,y])}return pts}
 function scatter(){const pts=[];for(let i=0;i<900;i++)pts.push([Math.random(),Math.random()]);return pts}
 function onF(){if(!ready)return;const q=mode();if(q&&st.mode!==q){st.mode=q;st.sand=sandFor(q);if(st.stn==='plate'&&m.cur()===0&&!st.m1){st.m1=true;m.mark(0);V('The sand sits where nothing moves. Lazy, but useful.');check()}}else if(!q){st.mode=null}draw()}
 function draw(){if(!ready)return;bg(ctx,560,360);const q=mode(),ld=loud();
  if(st.stn==='plate'){const x0=150,y0=40,s=260;ctx.fillStyle='#8f6a22';ctx.fillRect(x0-6,y0-6,s+12,s+12);ctx.fillStyle='#c9a24a';ctx.fillRect(x0,y0,s,s);ctx.strokeStyle=C.brassD;ctx.strokeRect(x0+.5,y0+.5,s,s);
   ctx.fillStyle='#3a4560';ctx.fillRect(x0+s/2-12,y0+s+6,24,40);txt(ctx,'SHAKER',x0+s/2,y0+s+62,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
   if(!st.sand)st.sand=q?sandFor(q):scatter();const jit=q?0:3;ctx.fillStyle='#f4ead2';const pts=q&&st.mode===q?st.sand:(st.sand.length>1000?scatter():st.sand);pts.forEach(p=>{ctx.fillRect(x0+p[0]*s+(Math.random()-.5)*jit,y0+p[1]*s+(Math.random()-.5)*jit,2,2)});
   txt(ctx,q?'PATTERN · '+q[0]+' Hz':'sand jumping…',16,24,q?C.ok:C.amber)}
  else{const x0=40,y0=150,w=480,h=56,PX=w/0.62;ctx.fillStyle='rgba(190,220,255,.08)';ctx.fillRect(x0,y0,w,h);ctx.strokeStyle='rgba(200,230,255,.7)';ctx.strokeRect(x0+.5,y0+.5,w,h);
   const px=x0+st.Lp*PX;ctx.fillStyle=C.steel;ctx.fillRect(px,y0+4,10,h-8);ctx.fillRect(px+10,y0+h/2-3,w-(px-x0),6);
   ctx.fillStyle='#3a4560';ctx.fillRect(x0-30,y0+6,26,h-12);txt(ctx,'SPEAKER',x0-17,y0+h+20,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
   const lam=VS/st.f,k=2*Math.PI/lam;ctx.strokeStyle='rgba(59,227,255,'+(0.25+0.75*ld)+')';ctx.lineWidth=2;[1,-1].forEach(sg=>{ctx.beginPath();for(let x=0;x<=st.Lp;x+=0.002){const a=Math.abs(Math.sin(k*(st.Lp-x)));const yy=y0+h/2+sg*a*(h/2-6)*(0.3+0.7*ld);x?ctx.lineTo(x0+x*PX,yy):ctx.moveTo(x0+x*PX,yy)}ctx.stroke()});ctx.lineWidth=1;
   for(let c=0;c<=60;c+=1){const x=x0+c/100*PX;ctx.strokeStyle=c%10?C.steelD:C.steel;ctx.beginPath();ctx.moveTo(x+.5,y0+h);ctx.lineTo(x+.5,y0+h+(c%10?4:9));ctx.stroke();if(c%10===0)txt(ctx,c+' cm',x,y0+h+24,C.dim,'center','600 10px ui-monospace,Menlo,monospace')}
   st.marks.forEach(L2=>{const x=x0+L2*PX;ctx.strokeStyle=C.amber;ctx.beginPath();ctx.moveTo(x,y0-14);ctx.lineTo(x,y0);ctx.stroke()});
   txt(ctx,'PIPE · closed by piston at '+fx(st.Lp*1000,1)+' mm',16,24,C.amber)}
  bg(sx,480,220);sx.strokeStyle=C.cyan;sx.lineWidth=2;sx.beginPath();const amp=st.stn==='pipe'?ld:(q?1:0.2);for(let x=0;x<=300;x+=2){const yy=90+amp*60*Math.sin(x/300*2*Math.PI*st.f/120);x?sx.lineTo(10+x,yy):sx.moveTo(10+x,yy)}sx.stroke();sx.lineWidth=1;
  sx.strokeStyle=C.line;sx.strokeRect(340.5,20.5,40,160);const lh=(st.stn==='pipe'?ld:(q?1:0.15))*160;sx.fillStyle=ld>0.8||(st.stn==='plate'&&q)?C.ok:C.amber;sx.fillRect(342,180-lh,37,lh);txt(sx,'LOUD',360,200,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  T.set('f',st.f+' Hz','amber');T.set('st',st.stn==='plate'?(q?'PATTERN':'jumping'):(ld>0.8?'RESONANCE':'quiet'),(st.stn==='plate'?q:ld>0.8)?'ok':'');T.set('ld',fx(ld*100,0)+'%');T.set('lam',fx(VS/st.f*1000,1)+' mm')}
 function mark(){if(st.stn!=='pipe'){V('Marks are for the tube. Switch to PIPE.');return null}if(loud()<0.8){V('Quiet there. Move the piston until it gets loud.');return null}const L2=+st.Lp.toFixed(4);if(!st.marks.some(x=>Math.abs(x-L2)<0.01))st.marks.push(L2);st.marks.sort((a,b)=>a-b);
  logb.innerHTML=st.marks.map((x,i)=>'<div>#'+(i+1)+' · L = '+fx(x*1000,1)+' mm'+(i?' · gap '+fx((x-st.marks[i-1])*1000,1)+' mm':'')+'</div>').join('');draw();return st.marks.slice()}
 function guessV(v,u){if(u!=='m/s'){V('A speed. Metres per second.');return {pass:false}}if(st.marks.length<2){V('Mark at least two loud lengths first. Three is better.');return {pass:false}}const ok=near(v,VS,.03);
  if(ok&&!st.m2){st.m2=true;st.m2three=st.marks.length>=3;m.mark(1);check()}V(ok?'Spacing, doubled, times frequency. The speed of sound, from a tube and a dial.':'Spacing is half a wavelength. Don’t halve it twice.');return {pass:ok}}
 function sweep(){if(st.m3sweeps>=3){V('Three sweeps, as briefed. Go again from the mission tab.');return {pass:false}}st.m3sweeps++;const ok=st.f===512&&Math.abs(st.Lp-VS/(4*512))<=0.002;const o=root.querySelector('#ch-m3');if(o)o.innerHTML='Sweep '+st.m3sweeps+' of 3 · L '+fx(st.Lp*1000,1)+' mm · '+(ok?'<span class="ok">sings at 512 Hz.</span>':'<span class="bad">quiet at 512 Hz.</span>');
  if(ok&&!st.m3){st.m3=true;st.m3first=st.m3sweeps===1;m.mark(2);check()}V(ok?'Tuned by length alone. Organ builders knew.':'Closed pipe: the shortest loud length is a quarter wavelength, v/4f.');return {pass:ok}}
 function overdrive(Lm){const ok=near(Lm,VS/1000/2,.02);if(ok&&!st.ex){st.ex=true;L.ex(1)}V(ok?'Open both ends: antinodes at both, half a wavelength. Twice the closed pipe.':'Open at both ends means antinodes at both ends: the shortest fit is half a wavelength.');return {pass:ok}}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3))return;st.won=true;const s=1+(st.m2three?1:0)+(st.m3first?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>RESONANCE MAPPER Mk I ONLINE. COMMS &amp; OPTICS complete.</b> '+stars(s)+'</p>';vsay(b,'Sound you can see, and measure.');root.appendChild(b)}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);
  if(i===0){sw.set('plate');st.stn='plate';box.appendChild(el('p',{class:'lead'},'Sweep the frequency slowly until the sand jumps into a clear pattern.'))}
  if(i===1){sw.set('pipe');st.stn='pipe';fs.set(1000);st.marks=[];logb.innerHTML='';box.appendChild(el('p',{class:'lead'},'Generator at <b>1000 Hz</b>. Slide the piston and MARK LOUD at each resonance length (three if you can). The gap between neighbours is half a wavelength. Find the speed of sound.'));
   const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Speed of sound',['m/s','Hz','m','s']);btn(r,'CHECK','primary',()=>{const x=q.get();guessV(x.v,x.u)})}
  if(i===2){sw.set('pipe');st.stn='pipe';fs.set(512);st.m3sweeps=0;box.appendChild(el('p',{class:'lead'},'Tune the pipe to sing at <b>512 Hz</b> on its fundamental. Set the piston length, then SWEEP to test it. <b>3 sweeps</b> allowed.'));
   const r=el('div',{class:'row'});box.appendChild(r);btn(r,'SWEEP','primary',()=>sweep());box.appendChild(el('div',{class:'out',id:'ch-m3'}))}
  if(i===3){box.classList.add('ovd');box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> Pull the piston out and open both ends. At <b>1000 Hz</b>, what is the shortest open pipe that resonates?'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Length',['m']);btn(r,'CHECK','primary',()=>overdrive(q.get().v))}
  draw()}
 ready=true;m.go(0);
 window.PW_CHLADNI={mission:()=>m.cur(),go:i=>m.go(i),station:()=>st.stn,setStation(s){sw.set(s);st.stn=s;draw();return s},setF(hz){fs.set(hz);return st.f},pattern:()=>mode()?mode()[0]:null,setL(mm){ps.set(mm);return st.Lp},loud,mark,guessV,sweep,overdrive,
  state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,won:st.won}),stars:()=>st.stars};
})();
