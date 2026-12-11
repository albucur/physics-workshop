const XL=(window.PW_EXPERT_LABEL||'EXPERT');
/* III.4 toy "Garage Jack" (STRETCH). W = 2000 × 9.81 = 19,620 N. Lever L ∈ {2,4,6,8}, piston ratio N ∈ {5,10,16,20,40}.
   Hand force F = W/(N·L) ≤ 300 N; rise per stroke 0.40/(N·L) m; 1 stroke per second, 30 s.
   M1 Lift It: 15 cm in 30 s (valid: N·L = 80). M2 New Order: 30 cm in 30 s is impossible; THIS CAN'T WORK → request 50–55 s (5,886 J / 120 J per stroke).
   M3 EXPERT Hold the Card (optional; BONUS, NOT IN THE BOOK; toy model ½ρv²·A ≥ m·g): gentlest holding blow, 3 tries per disc; ✦ A+B, ✦✦ all three, saved in ch[3].ex[4] (never gates progress).
   Side demo Blow Card (unscored). Stars: 1 + (M1 in ≤ 2 tries) + (M2 first request exactly 50 s). Hook: window.PW_JACK. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH3, root=document.getElementById('jack-root');
 const WGT=19620,LS=[2,4,6,8],NS=[5,10,16,20,40],W=900,H=460,RHO=1.2;
 const DISCS={A:{m:.010,a:20,lo:9.0},B:{m:.020,a:20,lo:12.8},C:{m:.020,a:10,lo:18.1}};
 const st={L:2,N:5,m1:false,m2:false,t1:0,t2:0,req:0,reqFirst:null,rise:0,t:0,F:0,card:{A:{ok:false,tries:0},B:{ok:false,tries:0},C:{ok:false,tries:0}},ex:0,cantSaid:false};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const target=()=>m.cur()===1?.30:.15;
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 function readout(){const F=WGT/(st.N*st.L);rd.textContent=m.cur()<2?'LEVER ×'+st.L+' · PISTONS ×'+st.N+' · HAND FORCE '+Math.round(F)+' N / 300 · RISE '+(st.rise*100).toFixed(1)+' cm / '+Math.round(target()*100)+' · '+st.t+' s':XL+' · HOLD THE CARD · BONUS, NOT IN THE BOOK'}
 function draw(ctx){ctx.clearRect(0,0,W,H);const F=WGT/(st.N*st.L),r=st.rise;
  ctx.fillStyle='#1a2540';ctx.fillRect(0,400,W,60);
  // big cylinder + wreck
  const bw=40+Math.sqrt(st.N)*22,bx=620;ctx.fillStyle='#1d6fa5';ctx.fillRect(bx-bw/2,300-r*400,bw,100+r*400);ctx.strokeStyle='#9fb4dc';ctx.strokeRect(bx-bw/2-4,180,bw+8,220);
  ctx.fillStyle='#c0c6d0';ctx.fillRect(bx-bw/2,290-r*400,bw,12);ctx.fillStyle='#6b4a3a';ctx.fillRect(bx-150,230-r*400,300,60);ctx.fillStyle='#0b1220';ctx.beginPath();ctx.arc(bx-100,292-r*400,22,0,7);ctx.arc(bx+100,292-r*400,22,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('WRECK 2 t',bx,265-r*400);
  // ruler
  ctx.strokeStyle='#ffb84a';ctx.fillStyle='#ffb84a';ctx.font='12px sans-serif';for(let c=0;c<=30;c+=5){const y=300-c*4;ctx.beginPath();ctx.moveTo(810,y);ctx.lineTo(c%15?822:834,y);ctx.stroke();if(c%15===0)ctx.fillText(c+' cm',860,y+4)}
  // small cylinder, pipe, lever
  const sw=26,sx=300;ctx.fillStyle='#1d6fa5';ctx.fillRect(sx-sw/2,300,sw,100);ctx.fillRect(sx,385,bx-sx,14);ctx.strokeStyle='#9fb4dc';ctx.strokeRect(sx-sw/2-3,260,sw+6,140);
  const px=sx-60-st.L*12;ctx.fillStyle='#e5ecf6';ctx.beginPath();ctx.arc(sx+40,262,6,0,7);ctx.fill();ctx.strokeStyle='#e5ecf6';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(sx+40,262);ctx.lineTo(px,230);ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#9fb4dc';ctx.fillText('lever ×'+st.L,px+30,215);
  ctx.fillStyle='#9fb4dc';ctx.fillText('pistons ×'+st.N+' (areas to scale)',bx,430);
  // force gauge
  const gx=120,gy=120,fr=Math.min(1.3,F/300);ctx.strokeStyle='#567';ctx.lineWidth=10;ctx.beginPath();ctx.arc(gx,gy,60,Math.PI,2*Math.PI);ctx.stroke();ctx.strokeStyle='#ff5a5a';ctx.beginPath();ctx.arc(gx,gy,60,Math.PI*1.77,2*Math.PI);ctx.stroke();ctx.lineWidth=1;
  const a=Math.PI+Math.min(1,fr/1.3)*Math.PI;ctx.strokeStyle=F>300?'#ff5a5a':'#5dffb0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+55*Math.cos(a),gy+55*Math.sin(a));ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText(Math.round(F)+' N',gx,gy+24);ctx.font='12px sans-serif';ctx.fillText('hand force (max 300)',gx,gy+42);
  // timer ring
  ctx.strokeStyle='#567';ctx.lineWidth=6;ctx.beginPath();ctx.arc(120,330,40,0,7);ctx.stroke();ctx.strokeStyle='#3be3ff';ctx.beginPath();ctx.arc(120,330,40,-Math.PI/2,-Math.PI/2+st.t/30*2*Math.PI);ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#e5ecf6';ctx.font='bold 16px sans-serif';ctx.fillText(st.t+' s',120,336)}
 function choose(L,N){if(L)st.L=L;if(N)st.N=N;st.rise=0;st.t=0;readout()}
 function judge(){const NL=st.N*st.L,F=WGT/NL,step=.40/NL,tg=target();
  if(F>300)return {ok:false,reason:'heavy',F,rise:0,t:0};const n=Math.ceil(tg/step-1e-9);if(n<=30)return {ok:true,F,rise:n*step,t:n};return {ok:false,reason:'time',F,rise:30*step,t:30}}
 function finish(res){const i=m.cur();if(i===0){st.t1++;if(res.ok&&!st.m1){st.m1=true;st.m1tries=st.t1;m.mark(0);check()}}else st.t2++;return res}
 function pump(){const res=judge();st.rise=res.rise;st.t=res.t;readout();return finish(res)}
 function msg(res){if(m.cur()===1&&!res.ok)return '<span class="bad">No combination does it. Count the joules.</span>';
  if(res.reason==='heavy')return '<span class="bad">TOO HEAVY. Your arm can\u2019t push '+Math.round(res.F)+' N. More leverage.</span>';
  if(res.reason==='time')return '<span class="bad">TIME\u2019S UP. Only '+(res.rise*100).toFixed(1)+' cm. Each stroke moves it too little. Less leverage.</span>';
  return '<span class="ok">Up 15 cm in '+res.t+' s. Small force, lots of strokes: work in = work out.</span>'}
 function request(sec){if(st.t2<2)return false;st.req++;if(st.reqFirst===null)st.reqFirst=sec;const ok=sec>=50&&sec<=55;if(ok&&!st.m2){st.m2=true;m.mark(1);check()}return ok}
 function card(d,v){const D=DISCS[d],c=st.card[d],dp=.5*RHO*v*v,holds=v>=D.lo-1e-9,tooHard=v>D.lo+1.0+1e-9;
  if(c.ok||c.tries>=3)return {holds,dp,tooHard,done:c.ok,out:c.tries>=3&&!c.ok};
  if(!tooHard)c.tries++;if(holds&&!tooHard){c.ok=true;const n=(st.card.A.ok&&st.card.B.ok?1:0)+(st.card.A.ok&&st.card.B.ok&&st.card.C.ok?1:0);if(n>st.ex){st.ex=n;PW_STORE.best(3,'ex',4,n);window.dispatchEvent(new CustomEvent('pw-ft'))}}
  return {holds,dp,tooHard,done:c.ok,tries:c.tries}}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&!wonOnce){wonOnce=true;const s=1+((st.m1tries||9)<=2?1:0)+(st.reqFirst===50?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>HYDRAULIC BOOSTERS + WINGS Mk I ONLINE.</b> '+stars(s)+'</p>';vsay(b,'Pascal would approve. Bernoulli is still blowing on a card.');root.appendChild(b)}}
 function picker(body,label,vals,key,on){const r=el('div',{class:'row pick'});r.appendChild(el('span',{class:'small'},label));vals.forEach(v=>{const b=btn(r,'×'+v,st[key]===v?'on':'',()=>{st[key]=v;[...r.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b));on()});b.dataset.v=v});body.appendChild(r)}
 const m=missions(root,['LIFT IT','NEW ORDER',XL+' · HOLD THE CARD'],(i,body)=>{st.rise=0;st.t=0;readout();
  if(i<2){const [cv,ctx]=canvas(body,W,H);const red=()=>{readout();draw(ctx)};
   if(i===1)body.insertBefore(el('p',{class:'lead'},'The boss: \u201cMake it 30 cm, same 30 seconds.\u201d'),cv);
   picker(body,'Pump lever',LS,'L',()=>{choose();red()});picker(body,'Piston area ratio',NS,'N',()=>{choose();red()});
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   const pb=btn(r,'HOLD TO PUMP','primary pump',null);pb.style.cssText+='-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;touch-action:none';
   let timer=null,res=null;
   const stop=()=>{if(timer){clearInterval(timer);timer=null}};
   pb.addEventListener('contextmenu',e=>e.preventDefault());
   pb.addEventListener('pointerdown',e=>{e.preventDefault();if(timer)return;res=judge();if(res.reason==='heavy'){finish(res);out.innerHTML=msg(res);red();return}
    if(st.t>=30||st.rise>=target()-1e-9){st.rise=0;st.t=0}out.innerHTML='Pumping…';
    timer=setInterval(()=>{st.t++;st.rise=Math.min(res.rise,st.t*.40/(st.N*st.L));red();if(st.t>=res.t){stop();finish(res);out.innerHTML=msg(res)}},1000)});
   ['pointerup','pointerleave','pointercancel'].forEach(ev=>pb.addEventListener(ev,()=>{if(timer){stop();out.innerHTML='Paused at '+st.t+' s. Hold to keep pumping.'}}));
   if(i===1){const form=el('div',{class:'box',hidden:''});btn(r,'THIS CAN\u2019T WORK','',()=>{if(st.t2<2){vsay(body,'Try at least two jacks first. Then complain with evidence.');return}form.hidden=false});
    form.innerHTML='<b>What do you need?</b>';const fr=el('div',{class:'row'});form.appendChild(fr);const ts=slider(fr,'Time',30,120,1,30,v=>v+' s');
    btn(fr,'REQUEST','primary',()=>{const ok=request(ts.get());out.innerHTML=ok?'<span class="ok">Correct: 5,886 J of lifting, 120 J per stroke. 50 strokes. You didn\u2019t need a bigger jack. You needed more time.</span>':'<span class="bad">The boss checks the joules: that doesn\u2019t add up.</span>';if(ok)vsay(body,'You argued with your boss using physics and won. Rare.')});
    body.appendChild(form)}
   body.appendChild(out);red()}
  else{body.appendChild(el('p',{class:'lead'},'<span class="badge-bonus">'+XL+' · OPTIONAL · BONUS, NOT IN THE BOOK</span> A disc hangs under a tube and sticks when the pressure drop times its face area beats its weight (toy model). Find the <b>gentlest</b> blow that holds each disc. 3 tries per disc.'));
   const [cv,ctx]=canvas(body,W,300);let disc='A';const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});const sc=el('p',{class:'readout'});
   ['A','B','C'].forEach(d=>{const D=DISCS[d];const b=btn(r,'DISC '+d+' · '+Math.round(D.m*1000)+' g · '+D.a+' cm²',d===disc?'on':'',()=>{disc=d;[...r.querySelectorAll('.btn')].forEach(x=>x.classList.toggle('on',x===b));paint()});b.dataset.d=d});
   const r2=el('div',{class:'row'});body.appendChild(r2);let vs=null;vs=slider(r2,'Blow speed',0,25,.1,0,v=>v.toFixed(1)+' m/s · ΔP '+(.5*RHO*v*v).toFixed(0)+' Pa',()=>{if(vs)paint()});vs.input.style.minWidth='300px';
   let lastRes=null;
   function paint(){const D=DISCS[disc],c=st.card[disc];ctx.clearRect(0,0,W,300);ctx.fillStyle='#c0c6d0';ctx.fillRect(420,20,60,110);ctx.fillStyle='rgba(59,227,255,.4)';for(let i=0;i<Math.min(12,vs.get());i++)ctx.fillRect(430+(i*7)%40,30+i*8,3,10);
    const held=lastRes&&lastRes.holds,w=Math.sqrt(D.a)*28,y=held?134:220;ctx.fillStyle=c.ok?'#5dffb0':'#ffb84a';ctx.fillRect(450-w/2,y,w,10);
    ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('DISC '+disc+(c.ok?' ✓ HELD':' · tries '+c.tries+'/3'),450,270);
    sc.textContent=XL+': '+(st.card.A.ok?'A ✓ ':'A · ')+(st.card.B.ok?'B ✓ ':'B · ')+(st.card.C.ok?'C ✓':'C ·')+'  '+'✦'.repeat(st.ex)}
   btn(r2,'BLOW','primary',()=>{const res=card(disc,vs.get());lastRes=res;
    if(res.out)out.innerHTML='<span class="bad">No tries left on this disc.</span>';else if(res.tooHard)out.innerHTML='<span class="bad">Holds, but you\u2019re blowing harder than you need.</span> (try not counted)';
    else if(!res.holds)out.innerHTML='<span class="bad">It drops. Not enough suction.</span>';else out.innerHTML='<span class="ok">Held with ΔP '+res.dp.toFixed(0)+' Pa. Gentle enough.</span>';
    if(disc==='C'&&!res.holds&&!st.cSaid){st.cSaid=true;vsay(body,'Same weight, half the area. The card doesn\u2019t care about your lungs.')}
    if(st.ex===2&&!st.exSaid){st.exSaid=true;out.innerHTML+=' <span class="ok">Hold the Card done: faster air, lower pressure. Bernoulli, with a stopwatch.</span>'}
    paint()});
   btn(r2,'RESET '+XL,'',()=>{['A','B','C'].forEach(d=>st.card[d]={ok:false,tries:0});lastRes=null;paint()});
   body.appendChild(out);body.appendChild(sc);paint()}
  readout()});
 m.go(0);
 /* side demo: Blow Card (unscored) */
 const bd=el('div',{class:'box'});root.appendChild(bd);bd.innerHTML='<h3 class="hd">Side demo: Blow Card</h3><p class="small">Blow harder: the air in the gap speeds up and its pressure drops (p = p₀ − ½ρv²), so the card is pushed up, not blown away.</p>';
 const [bc,bx]=canvas(bd,600,200);const br=el('div',{class:'row'});bd.appendChild(br);const bo=el('p',{class:'readout'});bd.appendChild(bo);
 slider(br,'Blow',0,25,.5,0,v=>v.toFixed(1)+' m/s',v=>{const gap=Math.max(4,40-v*1.5),dp=.5*RHO*v*v;bx.clearRect(0,0,600,200);bx.fillStyle='#c0c6d0';bx.fillRect(270,10,60,80);bx.fillStyle='#ffb84a';bx.fillRect(220,90+gap,160,8);
  bx.fillStyle='rgba(59,227,255,.5)';for(let i=0;i<v;i+=2){bx.fillRect(300-i*6,92+gap/2,4,2);bx.fillRect(300+i*6,92+gap/2,4,2)}bo.textContent='GAP PRESSURE '+(101325-dp).toFixed(0)+' Pa (drop '+dp.toFixed(0)+' Pa)'});
 window.PW_JACK={choose,pump,request,card,won:()=>wonOnce,stars:()=>st.stars||0,ex:()=>st.ex,state:st};
})();
