/* 5.5.2 toy "Power-Bus Breadboard" (script pack 2.2). Battery (3–24 V) → series slot S → up to three parallel limb branches A, B, C, each with two slots.
   Blocks 2, 4, 6, 8, 12 Ω. Empty series slot = wire; a branch with both slots empty is open. R = S + 1/(Σ 1/R_branch); Ohm per element; junction and loop sums shown live.
   Reference: 4+8 Ω series at 12 V → 1.0 A; 4∥8 → 2.67 Ω, 4.5 A; 4 + (6∥12) → 8 Ω, 1.5 A, branches 1.0 / 0.5 A.
   M1 Target branch current (branch A 1.0 A ±3%) · M2 Hidden resistor (1–20 Ω in branch B, probes, ±5%) · M3 Three limbs (each 0.4–0.6 A, ≤6 blocks)
   OVERDRIVE Tired battery (internal 1 Ω, predict terminal voltage ±3%). Win M1+M2+M3. Stars: 1 + (M2 with ≤3 probes) + (M3 with ≤5 blocks). Hook: window.PW_BUS. */
(function(){
 const L=CH11,{el,btn,missions,win,stars,vsay,tele,bench,seg,numUnit,near,fx,C,bg,txt,rnd}=L,root=document.getElementById('bus-root');if(!root)return;
 const XL=(window.PW_EXPERT_LABEL||'OVERDRIVE'),SLOTS=['S','A1','A2','B1','B2','C1','C2'];
 const st={E:12,r:0,s:{S:0,A1:0,A2:0,B1:0,B2:0,C1:0,C2:0},hid:rnd(1,20,0.5),hidSlot:null,pick:4,probes:0,seen:{},m1:false,m2:false,m2probes:0,m3:false,m3blocks:9,ex:false,won:false,stars:0};
 const val=k=>k===st.hidSlot?st.hid:st.s[k];
 function solve(){const br={};['A','B','C'].forEach(b=>{const a=val(b+'1'),c=val(b+'2');br[b]=(a||c)?a+c:null});
  const open=Object.values(br).every(x=>x===null);const g=Object.values(br).reduce((s,x)=>s+(x===null?0:x===0?1e6:1/x),0);
  const Rp=open?Infinity:1/g,Rs=val('S'),Rt=Rs+Rp+st.r,I=open?0:st.E/Rt,Vp=I*Rp,Vs=I*Rs,Vt=st.E-I*st.r;
  const Ib={};['A','B','C'].forEach(b=>Ib[b]=br[b]===null?0:br[b]===0?I:Vp/br[b]);return {br,Rp,Rs,Rt,I,Vp,Vs,Vt,Ib,open}}
 const m=missions(root,['TARGET BRANCH CURRENT','HIDDEN RESISTOR','THREE LIMBS',XL+' · TIRED BATTERY'],(i,body)=>{mpanel(i,body);draw()});
 const B=bench(root);
 const [cv,ctx]=L.canvas(B.L,560,400);cv.classList.add('drag');cv.setAttribute('aria-label','Breadboard: tap a slot to place or remove the selected resistor block');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const pk=seg(ctl,'BLOCK',[[0,'REMOVE'],[2,'2 Ω'],[4,'4 Ω'],[6,'6 Ω'],[8,'8 Ω'],[12,'12 Ω']],st.pick,v=>{st.pick=v});
 const es=L.fine(ctl,'BATTERY',3,24,1,st.E,v=>v+' V',v=>{st.E=v;draw()});
 const prow=el('div',{class:'seg'});prow.appendChild(el('span',{class:'sl'},'PROBE'));ctl.appendChild(prow);
 [['I','I TOTAL'],['Vp','V BRANCHES'],['Vs','V SERIES'],['IA','I A'],['IB','I B'],['IC','I C']].forEach(p=>btn(prow,p[1],'sb',()=>probe(p[0])));
 const T=tele(B.R,[['R','TOTAL R'],['I','I TOTAL'],['Vp','V BRANCHES'],['P','PROBES']]);
 const sums=el('div',{class:'casefile'});B.R.appendChild(sums);
 const say=el('div',{class:'vsay'});root.appendChild(say);const V=t=>{say.innerHTML='<b>VERA</b>'+t};V('Build it, then read it. The sums tell you if it’s honest.');
 const POS={S:[150,70],A1:[300,170],A2:[300,260],B1:[400,170],B2:[400,260],C1:[500,170],C2:[500,260]};
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;let best=null,bd=45*45;
  SLOTS.forEach(k=>{const p=POS[k],d=(p[0]-x)**2+(p[1]-y)**2;if(d<bd){bd=d;best=k}});if(best)place(best,st.pick)});
 function block(x,y,R,hid,vert){ctx.save();ctx.translate(x,y);if(vert)ctx.rotate(Math.PI/2);ctx.fillStyle=R||hid?'#d9cfb8':'rgba(255,255,255,.03)';ctx.strokeStyle=R||hid?C.brassD:C.line;ctx.setLineDash(R||hid?[]:[4,4]);ctx.fillRect(-30,-13,60,26);ctx.strokeRect(-30+.5,-13+.5,60,26);ctx.setLineDash([]);
  if(R||hid){['#8f6a22','#222','#c33'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(-18+i*10,-13,5,26)})}ctx.restore();
  txt(ctx,hid?'? Ω':R?R+' Ω':'+',x+(vert?34:0),y+(vert?5:32),hid?C.amber:R?C.ink:C.dim,vert?'left':'center','700 13px ui-monospace,Menlo,monospace')}
 var ready=false;
 function draw(){if(!ready)return;const r=solve();bg(ctx,560,400);
  /* rails */ctx.strokeStyle=C.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(60,70);ctx.lineTo(118,70);ctx.moveTo(182,70);ctx.lineTo(530,70);ctx.lineTo(530,110);ctx.moveTo(250,110);ctx.lineTo(530,110);ctx.moveTo(250,110);ctx.lineTo(250,70);
  ctx.moveTo(250,330);ctx.lineTo(530,330);ctx.moveTo(250,330);ctx.lineTo(250,370);ctx.lineTo(60,370);ctx.stroke();ctx.lineWidth=1;
  /* battery */ctx.fillStyle='#24324f';ctx.fillRect(30,160,60,120);ctx.strokeStyle=C.steel;ctx.strokeRect(30.5,160.5,60,120);ctx.strokeStyle=C.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(60,160);ctx.lineTo(60,70);ctx.moveTo(60,280);ctx.lineTo(60,370);ctx.stroke();ctx.lineWidth=1;
  txt(ctx,st.E+' V',60,226,C.amber,'center','700 15px ui-monospace,Menlo,monospace');txt(ctx,'+',60,180,C.ink,'center');if(st.r)txt(ctx,'r 1 Ω',60,300,C.bad,'center','600 11px ui-monospace,Menlo,monospace');
  /* branches */['A','B','C'].forEach((b,i)=>{const x=300+i*100;ctx.strokeStyle=r.br[b]===null?C.line:C.brass;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,110);ctx.lineTo(x,140);ctx.moveTo(x,200);ctx.lineTo(x,230);ctx.moveTo(x,290);ctx.lineTo(x,330);ctx.stroke();ctx.lineWidth=1;
   txt(ctx,'LIMB '+b,x,100,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
   if(r.br[b]!==null&&r.I>0){const a=Math.min(1,r.Ib[b]/2);ctx.fillStyle='rgba(255,184,74,'+(0.15+0.85*a)+')';ctx.beginPath();ctx.arc(x+34,215,9,0,7);ctx.fill()}
   block(x,170,st.s[b+'1'],st.hidSlot===b+'1',true);block(x,260,st.s[b+'2'],st.hidSlot===b+'2',true)});
  ctx.fillStyle='#1a2442';ctx.fillRect(118,57,64,26);block(150,70,st.s.S,st.hidSlot==='S',false);
  /* current dots */if(r.I>0){const t=performance.now()/1000,sp=Math.min(3,r.I);ctx.fillStyle=C.cyan;for(let j=0;j<6;j++){const u=(t*sp*0.25+j/6)%1;ctx.beginPath();ctx.arc(60+u*470,70,3,0,7);ctx.fill()}}
  T.set('R',r.open?'open':fx(r.Rt,2)+' Ω');T.set('I',st.seen.I||m.cur()!==1?(fx(r.I,2)+' A'):'probe…');T.set('Vp',st.seen.Vp||m.cur()!==1?fx(r.Vp,2)+' V':'probe…');T.set('P',String(st.probes));
  const outs=['A','B','C'].filter(b=>r.br[b]!==null);const hideB=m.cur()===1;
  sums.textContent='JUNCTION  in '+fx(r.I,2)+' A = out '+outs.map(b=>b+' '+(hideB&&!st.seen['I'+b]?'?':fx(r.Ib[b],2))).join(' + ')+(hideB?'':' = '+fx(outs.reduce((s,b)=>s+r.Ib[b],0),2)+' A ✓')+
   '\nLOOP      battery '+fx(st.E-r.I*st.r,2)+' V = series '+(hideB&&!st.seen.Vs?'?':fx(r.Vs,2))+' V + branches '+(hideB&&!st.seen.Vp?'?':fx(r.Vp,2))+' V';}
 setInterval(()=>{if(cv.isConnected&&solve().I>0)draw()},120);
 function place(slot,R){if(slot===st.hidSlot){V('That block is sealed. Read it, don’t replace it.');return solve()}st.s[slot]=R|0;draw();const r=solve();
  if(['A','B','C'].filter(b=>r.br[b]!==null).length>1&&r.Rp<Math.min(...['A','B','C'].filter(b=>r.br[b]!==null).map(b=>r.br[b])))V('More paths, less resistance. The total drops below the smallest.');return r}
 function probe(p){const r=solve();st.probes++;st.seen[p]=true;const v={I:r.I,Vp:r.Vp,Vs:r.Vs,IA:r.Ib.A,IB:r.Ib.B,IC:r.Ib.C}[p];draw();
  const o=root.querySelector('#bus-pout');if(o)o.innerHTML+='<div>probe '+st.probes+' · '+p+' = '+fx(v,3)+(p[0]==='I'?' A':' V')+'</div>';return v}
 function checkM1(){const r=solve(),ok=near(r.Ib.A,1.0,.03);const o=root.querySelector('#bus-m1');if(o)o.innerHTML='Limb A: <b>'+fx(r.Ib.A,3)+' A</b> '+(ok?'<span class="ok">on target.</span>':'<span class="bad">target 1.00 A ±3%.</span>');
  if(ok&&!st.m1){st.m1=true;m.mark(0);V('One amp, on purpose. Ohm would approve.');check()}return {pass:ok,I:r.Ib.A}}
 function guessR(v,u){if(u!=='Ω'){V('Resistance comes in ohms. Ω.');return {pass:false}}const ok=near(v,st.hid,.05);if(ok&&!st.m2){st.m2=true;st.m2probes=st.probes;m.mark(1);check()}
  V(ok?'Pinned with '+st.probes+' probe'+(st.probes===1?'':'s')+'. Every amp accounted for.':'Voltage across the branch, divided by the current through it. Then take away the known block.');return {pass:ok}}
 function blocks(){return SLOTS.filter(k=>st.s[k]).length}
 function checkM3(){const r=solve(),ib=['A','B','C'].map(b=>r.Ib[b]),n=blocks(),ok=['A','B','C'].every(b=>r.br[b]!==null)&&ib.every(x=>x>=0.4&&x<=0.6)&&n<=6;
  const o=root.querySelector('#bus-m3');if(o)o.innerHTML='Limbs: '+ib.map(x=>fx(x,2)+' A').join(' · ')+' · blocks '+n+' '+(ok?'<span class="ok">all three powered.</span>':'<span class="bad">each limb 0.40–0.60 A, at most 6 blocks.</span>');
  if(ok){st.m3blocks=Math.min(st.m3blocks,n);if(!st.m3){st.m3=true;m.mark(2);V('Every junction balanced. Even yours.');check()}}return {pass:ok,blocks:n,I:ib}}
 function overdrive(v){const r=solve();const ok=!r.open&&near(v,r.Vt,.03);if(ok&&!st.ex){st.ex=true;L.ex(1)}V(ok?'Tired battery, honest prediction. Heavy load, bigger sag.':'Some of the battery’s volts are spent inside it: I × 1 Ω. The rest reach the bus.');return {pass:ok,Vt:r.Vt}}
 function check(){if(st.won||!(st.m1&&st.m2&&st.m3))return;st.won=true;const s=1+(st.m2probes<=3?1:0)+(st.m3blocks<=5?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>POWER BUS Mk I ONLINE. Every limb gets its share.</b> '+stars(s)+'</p>';vsay(b,'Junction rule, loop rule, Ohm. Three tools, one brownout fixed.');root.appendChild(b)}
 function clear(){SLOTS.forEach(k=>st.s[k]=0);st.hidSlot=null;st.r=0;st.seen={}}
 function mpanel(i,body){const box=el('div',{class:'box'});body.appendChild(box);clear();
  if(i===0){box.appendChild(el('p',{class:'lead'},'Build a network so that <b>limb A</b> carries <b>1.00 A</b> (±3%). Pick a block, tap a slot. Use the battery slider too.'));const r=el('div',{class:'row'});box.appendChild(r);btn(r,'CHECK LIMB A','primary',()=>checkM1());box.appendChild(el('div',{class:'out',id:'bus-m1'}))}
  if(i===1){st.s.S=4;st.s.A1=6;st.hidSlot='B1';st.E=12;es.set(12);st.probes=0;box.appendChild(el('p',{class:'lead'},'Limb B holds a sealed block of unknown resistance. The meters are covered: tap PROBE buttons to read them (each probe counts). Find the hidden resistance.'));
   box.appendChild(el('div',{class:'log',id:'bus-pout'}));const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Hidden R',['Ω','A','V','W']);btn(r,'CHECK','primary',()=>{const x=q.get();guessR(x.v,x.u)})}
  if(i===2){box.appendChild(el('p',{class:'lead'},'Power <b>all three limbs</b>, each with <b>0.40 to 0.60 A</b>, using at most <b>6 blocks</b>. Fewer is better.'));const r=el('div',{class:'row'});box.appendChild(r);btn(r,'CHECK LIMBS','primary',()=>checkM3());box.appendChild(el('div',{class:'out',id:'bus-m3'}))}
  if(i===3){box.classList.add('ovd');st.r=1;st.E=12;es.set(12);box.appendChild(el('p',{class:'lead'},'<span class="hd">'+XL+' · OPTIONAL</span> The battery is tired: <b>1 Ω</b> of internal resistance. Build any load, then predict the voltage that actually reaches the bus.'));
   const r=el('div',{class:'row'});box.appendChild(r);const q=numUnit(r,'Terminal V',['V']);btn(r,'PREDICT','primary',()=>overdrive(q.get().v))}
  draw()}
 ready=true;m.go(0);
 window.PW_BUS={mission:()=>m.cur(),go:i=>m.go(i),place,probe,setE(v){es.set(v);return st.E},I:b=>b?solve().Ib[b]:solve().I,solve,checkM1,guessR,checkM3,overdrive,hidden:()=>st.hid,blocks,
  state:()=>({m1:st.m1,m2:st.m2,m3:st.m3,won:st.won}),stars:()=>st.stars};
})();
