/* 5.5.4 toy "Optical Bench" (script pack 4.2). Thin lens 1/f = 1/u + 1/v, m = −v/u. f = 10 cm: u 30 → v 15 (m −0.5); u 20 → v 20 (m −1); u 15 → v 30 (m −2); u 6 → v −15 (virtual).
   Lens fixed on the rail; object distance u and screen distance s set by sliders (touch fine-tune). Sharp when |s − v| ≤ 0.3 cm; blur grows with the error.
   M1 Sharp image (u = 30 cm) · M2 Hidden focal length (6–20 cm, 3 logged sharp pairs, f = uv/(u + v), ±3%) · M3 Set magnification −2 (±5%, u + v ≤ 60 cm, lenses 5/10/15 cm)
   Virtual check (object inside f, look through the lens; required) · OVERDRIVE Two lenses (telescope length f_o + f_e). Win M1+M2+M3+virtual. Stars: 1 + (M2 pairs spread ≥ 10 cm in u) + (M3 first try). Hook: window.PW_OPTICAL. */
(function(){
 const L=CH11,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,rnd}=L,root=document.getElementById('optical-root');if(!root)return;
 const XL=(window.PW_EXPERT_LABEL||'OVERDRIVE');
 const st={f:10,lens:'10',u:30,s:20,rays:true,hid:rnd(6,20,0.5),pairs:[],m1:false,m2:false,m2spread:false,m3:false,m3tries:0,virt:false,look:false,ex:false,won:false,stars:0,feF:[2,4,5][Math.floor(Math.random()*3)]};
 var ready=false;
 const fOf=()=>st.lens==='?'?st.hid:+st.lens;
 const img=()=>{const f=fOf(),u=st.u;if(Math.abs(u-f)<1e-9)return Infinity;return 1/(1/f-1/u)};
 const sharp=()=>{const v=img();return v>0&&isFinite(v)&&Math.abs(st.s-v)<=0.3};
 const m=missions(root,['SHARP IMAGE','HIDDEN FOCAL LENGTH','SET MAGNIFICATION','VIRTUAL CHECK',XL+' · TWO LENSES'],(i,body)=>{mpanel(i,body);draw()});
 const B=bench(root);const [cv,ctx]=L.canvas(B.L,560,300);cv.setAttribute('aria-label','Optical bench: lamp and arrow, lens, frosted screen on a steel rail');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const us=L.fine(ctl,'OBJECT u',2,45,0.5,st.u,v=>fx(v,1)+' cm',v=>{st.u=v;st.look=false;draw()});
 const ss=L.fine(ctl,'SCREEN s',1,60,0.1,st.s,v=>fx(v,1)+' cm',v=>{st.s=v;draw()});
 const ls=seg(ctl,'LENS',[['5','f 5 cm'],['10','f 10 cm'],['15','f 15 cm'],['?','f ?']],st.lens,v=>{st.lens=v;draw()});
 const rs=seg(ctl,'RAYS',[[true,'ON'],[false,'OFF']],true,v=>{st.rays=v;draw()});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'LOG PAIR','',()=>logPair());btn(row,'LOOK THROUGH LENS','',()=>look());
 const T=tele(B.R,[['u','OBJECT u'],['s','SCREEN s'],['sh','SHARPNESS'],['mg','MAGNIFICATION']]);
 const logb=el('div',{class:'log'});B.R.appendChild(logb);
 const say=el('div',{class:'vsay'});root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};V('Sharp means the rays meet on the screen.');
 function draw(){if(!ready)return;bg(ctx,560,300);const X0=250,PX=4,ay=150,f=fOf(),v=img(),hO=40;
  /* rail + scale */ctx.fillStyle='#2a3448';ctx.fillRect(10,250,540,14);ctx.strokeStyle=C.steel;ctx.strokeRect(10.5,250.5,540,14);for(let c=-60;c<=75;c+=1){const x=X0+c*PX;if(x<12||x>548)continue;ctx.strokeStyle=c%10?C.steelD:C.steel;ctx.beginPath();ctx.moveTo(x+.5,250);ctx.lineTo(x+.5,250+(c%10?4:9));ctx.stroke();if(c%10===0)txt(ctx,String(Math.abs(c)),x,282,C.dim,'center','600 10px ui-monospace,Menlo,monospace')}
  ctx.strokeStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.moveTo(10,ay);ctx.lineTo(550,ay);ctx.stroke();
  /* focal marks */if(st.lens!=='?')[-f,f].forEach(c=>{ctx.fillStyle=C.amber;ctx.beginPath();ctx.arc(X0+c*PX,ay,3,0,7);ctx.fill();txt(ctx,'F',X0+c*PX,ay+16,C.amber,'center','700 11px ui-monospace,Menlo,monospace')});
  /* lamp + object arrow */const ox=X0-st.u*PX;ctx.fillStyle='#3a4560';ctx.fillRect(ox-34,ay-20,24,60);ctx.fillStyle='rgba(255,184,74,.6)';ctx.beginPath();ctx.arc(ox-22,ay,7,0,7);ctx.fill();
  ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ox,ay);ctx.lineTo(ox,ay-hO);ctx.moveTo(ox-6,ay-hO+8);ctx.lineTo(ox,ay-hO);ctx.lineTo(ox+6,ay-hO+8);ctx.stroke();ctx.lineWidth=1;
  /* lens */ctx.strokeStyle=C.cyan;ctx.fillStyle='rgba(59,227,255,.12)';ctx.beginPath();ctx.ellipse(X0,ay,8,70,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=C.brass;ctx.fillRect(X0-10,236,20,14);
  /* screen */const sx=X0+st.s*PX;ctx.fillStyle='rgba(220,230,245,.18)';ctx.fillRect(sx-3,ay-80,6,160);ctx.strokeStyle=C.steel;ctx.strokeRect(sx-3+.5,ay-80+.5,6,160);ctx.fillStyle=C.brass;ctx.fillRect(sx-8,236,16,14);
  /* rays */const tipY=ay-hO;if(st.rays&&isFinite(v)){ctx.strokeStyle='rgba(59,227,255,.55)';ctx.lineWidth=1.5;const imX=X0+v*PX,imY=ay+hO*v/st.u;
   const ray=(pts)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()};
   const ext=(x1,y1,x2,y2,toX)=>[toX,y1+(y2-y1)*(toX-x1)/(x2-x1)];
   if(v>0){ray([[ox,tipY],[X0,tipY],ext(X0,tipY,imX,imY,550)]);ray([[ox,tipY],ext(ox,tipY,X0,ay,550)]);}
   else{ray([[ox,tipY],[X0,tipY],ext(X0,tipY,X0+f*PX,ay,550)]);ray([[ox,tipY],ext(ox,tipY,X0,ay,550)]);ctx.setLineDash([4,4]);ray([[X0,tipY],[imX,imY]]);ray([[ox,tipY],[imX,imY]]);ctx.setLineDash([])}ctx.lineWidth=1}
  /* image on screen (blurred) */if(isFinite(v)&&v>0){const hI=hO*v/st.u,err=Math.abs(st.s-v),bl=Math.min(30,err*4);ctx.save();ctx.globalAlpha=Math.max(0.15,1-err/6);ctx.strokeStyle=C.amber;ctx.lineWidth=3+bl;ctx.filter='blur('+(bl/2).toFixed(1)+'px)';const h=Math.min(78,hI*st.s/v);ctx.beginPath();ctx.moveTo(sx,ay);ctx.lineTo(sx,ay+h);ctx.stroke();ctx.restore()}
  if(st.look&&v<0){const ix=X0+v*PX,h=hO*(-v)/st.u;ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle=C.ok;ctx.lineWidth=3;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(ix,ay);ctx.lineTo(ix,ay-Math.min(120,h));ctx.stroke();ctx.restore();txt(ctx,'VIRTUAL · UPRIGHT',ix,ay-Math.min(120,h)-8,C.ok,'center','700 11px ui-monospace,Menlo,monospace')}
  T.set('u',fx(st.u,1)+' cm');T.set('s',fx(st.s,1)+' cm');const shp=isFinite(v)&&v>0?Math.max(0,100-Math.abs(st.s-v)*40):0;T.set('sh',(v<=0||!isFinite(v))?'NO IMAGE':fx(shp,0)+'%',sharp()?'ok':v<=0?'bad':'');T.set('mg',isFinite(v)&&v>0&&sharp()?fx(-v/st.u,2):'—');
  txt(ctx,'LENS '+(st.lens==='?'?'f ?':'f '+st.lens+' cm')+(v<0?' · object inside f':''),16,24,C.amber)}
 function logPair(){if(!sharp()){V(img()<0?'No screen position works. That’s not a broken bench; that’s a virtual image.':'Make it sharp first. A blurred pair is a guess.');return null}const p={u:st.u,v:+st.s.toFixed(1),lens:st.lens};st.pairs.push(p);
  logb.innerHTML=st.pairs.map((q,i)=>'<div>#'+(i+1)+' · f '+q.lens+' · u '+fx(q.u,1)+' cm · v '+fx(q.v,1)+' cm</div>').join('');return p}
 function look(){st.look=true;draw();if(img()<0||!isFinite(img())){if(img()<0&&!st.virt){st.virt=true;m.mark(3);V('Upright, bigger, and nowhere on the screen. A virtual image only lands in your eye.');check()}return {virtual:true,v:img()}}V('Rays meet on the far side here: that image is real. Catch it on the screen.');return {virtual:false}}
 function checkM1(){const ok=st.lens==='10'&&near(st.u,30,.001)&&sharp();if(ok&&!st.m1){st.m1=true;m.mark(0);V('Upside down and sharp. Fifteen centimetres, like the equation said.');check()}else if(!ok)V('Sharp means the rays meet on the screen. Slide it until the arrow is crisp.');return ok}
 function guessF(v,u){if(u!=='cm'){V('A focal length is a length. Centimetres.');return {pass:false}}const P=st.pairs.filter(p=>p.lens==='?');if(P.length<3){V('Three sharp pairs first. Log them.');return {pass:false}}
  const ok=near(v,st.hid,.03);if(ok&&!st.m2){st.m2=true;const us2=P.map(p=>p.u);st.m2spread=Math.max(...us2)-Math.min(...us2)>=10;m.mark(1);check()}V(ok?'Same f from every pair. One lens, one number.':'f = uv/(u + v). Average your three pairs.');return {pass:ok}}
 function checkM3(){st.m3tries++;const v=img(),mg=-v/st.u,ok=sharp()&&near(mg,-2,.05)&&st.u+st.s<=60;const o=root.querySelector('#op-m3');if(o)o.innerHTML='m = '+(sharp()?fx(mg,2):'—')+' · u + v = '+fx(st.u+st.s,1)+' cm '+(ok?'<span class="ok">done.</span>':'<span class="bad">need a sharp m = −2 inside 60 cm.</span>');
  if(ok&&!st.m3){st.m3=true;st.m3first=st.m3tries===1;m.mark(2);check()}V(ok?'Twice as big, upside down. Image distance twice the object distance.':'For m = −2, v must be twice u. Then 1/f = 1/u + 1/2u. Pick a lens that fits the rail.');return {pass:ok}}
 function overdrive(len){const fo=40,t=fo+st.feF,ok=near(len,t,.02);if(ok&&!st.ex){st.ex=true;L.ex(1)}V(ok?'Kepler’s telescope: two convex lenses, f_o + f_e apart. Magnifies '+fx(fo/st.feF,0)+' times, upside down.':'For distant objects the lenses sit their two focal lengths apart.');return {pass:ok,len:t}}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3&&st.virt))return;st.won=true;const s=1+(st.m2spread?1:0)+(st.m3first?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>ZOOM VISOR Mk II ONLINE. Sharp at two metres. Sharp everywhere.</b> '+stars(s)+'</p>';vsay(b,'Glass, bent light, and an upside-down arrow.');root.appendChild(b)}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);st.look=false;
  if(i===0){ls.set('10');st.lens='10';us.set(30);box.appendChild(el('p',{class:'lead'},'Lens f = 10 cm, object at <b>u = 30 cm</b>. Slide the screen until the arrow is sharp (±0.3 cm), then MARK SHARP.'));const r=el('div',{class:'row'});box.appendChild(r);btn(r,'MARK SHARP','primary',()=>checkM1())}
  if(i===1){ls.set('?');st.lens='?';box.appendChild(el('p',{class:'lead'},'Mystery lens. Make a sharp image at <b>three different object distances</b>, LOG PAIR each time, then work out f. Spread your distances out.'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Focal length',['cm','m','cm²','D']);btn(r,'CHECK','primary',()=>{const x=q.get();guessF(x.v,x.u)})}
  if(i===2){ls.set('5');st.lens='5';box.appendChild(el('p',{class:'lead'},'Make a sharp image with magnification <b>−2</b> (±5%): twice as big, upside down, with object and screen both inside <b>60 cm</b> of rail. Three lenses to choose from.'));const r=el('div',{class:'row'});box.appendChild(r);btn(r,'CHECK','primary',()=>checkM3());box.appendChild(el('div',{class:'out',id:'op-m3'}))}
  if(i===3){ls.set('10');st.lens='10';box.appendChild(el('p',{class:'lead'},'Move the object <b>inside the focal length</b>. Try to find a sharp screen position. Then LOOK THROUGH LENS.'))}
  if(i===4){box.classList.add('ovd');box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> Objective lens f = <b>40 cm</b>, eyepiece f = <b>'+st.feF+' cm</b>. How far apart must they sit to view a distant target?'));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Tube length',['cm']);btn(r,'CHECK','primary',()=>overdrive(q.get().v))}
  draw()}
 ready=true;m.go(0);
 window.PW_OPTICAL={mission:()=>m.cur(),go:i=>m.go(i),setU(cm){us.set(cm);return st.u},setScreen(cm){ss.set(cm);return st.s},setLens(l){ls.set(String(l));st.lens=String(l);draw();return fOf()},sharp,v:()=>img(),
  logPair,look,checkM1,guessF,checkM3,overdrive,hidden:()=>st.hid,feF:()=>st.feF,state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,virt:st.virt,won:st.won}),stars:()=>st.stars};
})();
