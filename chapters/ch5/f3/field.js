/* V.3 Field Test "Hidden Cable" (CASE FILE). Long straight N–S cable, 50 A (hidden), 0.5 m down, at hidden x0 in 1–9 m across a 10 m strip.
   Horizontal field at the surface B_h = 2e-7·I·h/(h²+x²) T; Earth 5e-5 T (BONUS DATA); needle swing θ = atan(B_h/B_E): 21.8° above it, 11.3° at 0.5 m, 4.6° at 1 m.
   Same side on both sides of the cable. Current north → needle swings east (right-hand grip rule). Max 4 readings.
   Stars: marked within ±0.25 m · direction right · done in ≤ 3 readings. Hook: window.PW_FT53. */
(function(){
 const {el,btn,slider,ft,stars}=CH5, root=document.getElementById('ft-root');
 const h=0.5,I=50,BE=5e-5;
 const st={x0:1+Math.random()*8,dir:Math.random()<0.5?'N':'S',reads:[],mark:5,mdir:'N',done:false,got:[false,false,false],best:0,runs:0};
 const theta=x=>Math.atan(2e-7*I*h/(h*h+Math.pow(x-st.x0,2))/BE)*180/Math.PI, side=()=>st.dir==='N'?'E':'W';
 const box=el('div',{class:'box'});root.appendChild(box);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>The needle swings most right above it. Small swing: far away, but which side?';
 const hd=el('p',{class:'readout'});box.appendChild(hd);
 const [cv,ctx]=CH5.canvas(box,900,260);cv.classList.add('drag','nosel');
 const X=x=>50+x*80;
 function draw(){ctx.clearRect(0,0,900,260);ctx.fillStyle='#2b2f3a';ctx.fillRect(50,60,800,140);ctx.strokeStyle='#3c4252';for(let x=0;x<=10;x++){ctx.beginPath();ctx.moveTo(X(x),60);ctx.lineTo(X(x),200);ctx.stroke()}
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='center';for(let x=0;x<=10;x++)ctx.fillText(x+' m',X(x),218);ctx.fillText('N ↑',870,70);ctx.fillText('hangar floor strip (tap to place the compass)',450,48);
  st.reads.forEach((r,i)=>{const x=X(r.x);ctx.strokeStyle='#cfd6e2';ctx.beginPath();ctx.arc(x,130,22,0,7);ctx.stroke();const a=(-90+(r.side==='E'?r.theta:-r.theta))*Math.PI/180;
   ctx.strokeStyle='#ff5a5a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,130);ctx.lineTo(x+18*Math.cos(a),130+18*Math.sin(a));ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#e5ecf6';ctx.fillText('#'+(i+1)+' '+r.theta.toFixed(1)+'° '+r.side,x,170)});
  ctx.strokeStyle='#ffb84a';ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(X(st.mark),62);ctx.lineTo(X(st.mark),198);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#ffb84a';ctx.fillText('marker · current '+(st.mdir==='N'?'↑ north':'↓ south'),X(st.mark),240);
  if(st.done){ctx.strokeStyle='#5dffb0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(st.x0),60);ctx.lineTo(X(st.x0),200);ctx.stroke();ctx.lineWidth=1}}
 const r=el('div',{class:'row'});box.appendChild(r);const ms=slider(r,'Cable marker',0,10,0.05,5,v=>v.toFixed(2)+' m',v=>{st.mark=v;draw()});ms.input.style.minWidth='280px';
 const db=btn(r,'CURRENT: ↑ NORTH','',()=>{st.mdir=st.mdir==='N'?'S':'N';db.textContent='CURRENT: '+(st.mdir==='N'?'↑ NORTH':'↓ SOUTH');draw()});
 btn(r,'MARK','primary',()=>mark(st.mark,st.mdir));btn(r,'NEW CASE','',()=>{newCase();out.textContent='New cable, somewhere else. 4 readings.';});
 const out=el('div',{class:'out'});box.appendChild(out);box.appendChild(say);
 box.appendChild(el('details',null,'<summary>Hint card: the right-hand grip rule</summary><p class="small">Grip the wire with your right hand, thumb along the current. Your fingers curl the way the field circles. Above a cable carrying current north, the field points east, so the needle\u2019s north end swings east. <span class="badge-bonus">BONUS, NOT IN THE BOOK</span></p>'));
 box.appendChild(el('p',{class:'small'},'Field around a long wire 2×10⁻⁷·I/r tesla (Ampère\u2019s rule in SI units) and Earth\u2019s field 5×10⁻⁵ T <span class="badge-bonus">BONUS DATA</span>.'));
 const sc=el('p',{class:'readout'});root.appendChild(sc);
 function head(){hd.textContent='READINGS LEFT '+(4-st.reads.length)+' · CABLE ~0.5 m DOWN, RUNS NORTH–SOUTH'}
 function read(x){if(st.done)return null;if(st.reads.length>=4){out.innerHTML='<span class="bad">Four readings used. Mark it.</span>';return null}x=Math.max(0,Math.min(10,Math.round(x*20)/20));
  const t=Math.round(theta(x)*10)/10,r={x,theta:t,side:side()};st.reads.push(r);out.textContent='Reading '+st.reads.length+' at '+x.toFixed(2)+' m: needle '+t.toFixed(1)+'° '+r.side+'.';
  if(st.reads.length===1)say.innerHTML='<b>VERA</b>One reading, two possible spots. Get another.';head();draw();return r}
 function mark(x,dir){if(st.done)return null;st.done=true;st.mark=x;st.mdir=dir;const okPos=Math.abs(x-st.x0)<=0.25,okDir=dir===st.dir;
  const v=okPos&&okDir?'<span class="ok">Drill safely.</span>':!okPos?'<span class="bad">You\u2019d have hit it.</span>':'<span class="warn">Right spot, wrong direction: the needle\u2019s side tells you which way it flows.</span>';
  out.innerHTML='Cable found at '+st.x0.toFixed(2)+' m, current '+(st.dir==='N'?'north':'south')+'. You marked '+x.toFixed(2)+' m. '+v;
  if(okPos)st.got[0]=true;if(okDir)st.got[1]=true;if(okPos&&okDir&&st.reads.length<=3)st.got[2]=true;
  const s=st.got.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>Found a live cable with a hiking compass. The building inspector would cry.';
  sc.textContent='Field score: '+stars(st.best);draw();return {ok:okPos&&okDir,okPos,okDir,x0:st.x0}}
 function newCase(){st.x0=1+Math.random()*8;st.dir=Math.random()<0.5?'N':'S';st.reads=[];st.done=false;head();draw()}
 cv.addEventListener('pointerdown',e=>{const b=cv.getBoundingClientRect(),x=((e.clientX-b.left)*900/b.width-50)/80,y=(e.clientY-b.top)*260/b.height;if(y>55&&y<205&&x>=0&&x<=10){e.preventDefault();read(x)}});
 head();draw();sc.textContent='Field score: '+stars(0);
 window.PW_FT53={read,mark,newCase,stars:()=>st.best,theta,state:st};
})();
