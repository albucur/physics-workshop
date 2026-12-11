/* V.1 toy "Coulomb's Balance". Twist θ(d)=40°·(5/d)^n, hidden n=2, d in cm, dial noise N(0,0.5°) shown to 0.1°. 3 readings per charge; RECHARGE gives 3 more (costs a star).
   M1 Find the Law: log 3+ points, slide n (0.5–4.0), LOCK passes with n in 1.8–2.2 and the curve through the points. M2 Predict: 4 cm (62.5°) and 12 cm (6.9°) within ±10%.
   M3 Hands-Off Charge: electroscope + negative rod + ground finger, ≤6 actions; leaves must stay spread after the rod is gone with no touching.
   Win: M1+M2+M3. Stars: 1 + (M1 without RECHARGE) + (both M2 predictions within ±5%). Hook: window.PW_COULOMB. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH5, root=document.getElementById('coulomb-root');
 const W=900,H=420,SD=0.5,NT=2;
 const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const truth=d=>40*Math.pow(5/d,NT);
 const st={r:3,recharges:0,log:[],n:1.0,m1:false,m2:false,m3:false,pred:{},pred5:{},m3s:{near:false,ground:false,q:0,acts:0,msg:''},shownTwist:0,d:8,stars:0};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 function readout(){rd.textContent=m.cur()===0?'READINGS LEFT '+st.r+' · TWIST '+st.shownTwist.toFixed(1)+'°':m.cur()===1?'PREDICT BEFORE YOU MEASURE · 4 cm AND 12 cm':'ELECTROSCOPE · ACTIONS '+st.m3s.acts+' / 6'}
 function measure(d){d=Math.max(3,Math.min(15,Math.round(d*2)/2));if(st.r<=0)return null;st.r--;const th=Math.round((truth(d)+gauss()*SD)*10)/10;st.log.push([d,th]);st.shownTwist=th;st.d=d;return th}
 function recharge(){st.r+=3;st.recharges++;return st.r}
 function amp(n){let a=0,b=0;st.log.forEach(([d,t])=>{const f=Math.pow(5/d,n);a+=t*f;b+=f*f});return b?a/b:0}
 function rms(n){const A=amp(n);if(!st.log.length)return 99;return Math.sqrt(st.log.reduce((s,[d,t])=>s+Math.pow(t-A*Math.pow(5/d,n),2),0)/st.log.length)}
 function spread(){if(st.log.length<2)return 1;const ds=st.log.map(x=>x[0]);return Math.max(...ds)/Math.min(...ds)}
 function setN(n){st.n=Math.round(n*10)/10;const enough=st.log.length>=3,fits=rms(st.n)<=Math.max(1.6,0.12*amp(st.n)),pass=enough&&st.n>=1.8&&st.n<=2.2&&fits;
  if(pass&&!st.m1){st.m1=true;st.m1clean=st.recharges===0;m.mark(0);check()}return {pass,enough,fits,n:st.n}}
 function predict(d,th){const t=truth(d),e=Math.abs(th-t)/t;st.pred[d]=e<=0.10;st.pred5[d]=e<=0.05;const meas=Math.round((t+gauss()*SD)*10)/10;
  if(st.pred[4]&&st.pred[12]&&!st.m2){st.m2=true;m.mark(1);check()}return {pass:e<=0.10,err:e,measured:meas,truth:t}}
 /* electroscope: rod is resinous (−). q = net charge stored on the electroscope. Leaves = q − (rod near ? 1 : 0) unless grounded (then leaves 0). */
 function leaves(){const s=st.m3s;if(s.ground)return 0;return s.q-(s.near?1:0)}
 function act(name){const s=st.m3s;if(s.acts>=6&&!st.m3)return {leaves:leaves(),over:true,msg:'Six actions used. RESET and plan it.'};s.acts++;let msg='';
  if(name==='near'){if(s.near)msg='The rod is already near.';s.near=true;if(s.ground)s.q=1}
  else if(name==='away'){if(!s.near)msg='The rod is already away.';const had=s.q;s.near=false;if(s.ground){s.q=0;if(had)msg='Rod gone while you were still grounded: the charge you pulled in walked back out.'}}
  else if(name==='on'){s.ground=true;s.q=s.near?1:0}
  else if(name==='off'){s.ground=false}
  const L=leaves();
  if(!s.near&&!s.ground&&s.q!==0&&!st.m3){st.m3=true;m.mark(2);msg='Charged without a touch. The leaves are now the OPPOSITE kind to the rod.';check()}
  s.msg=msg;return {leaves:L,state:L===0?'collapsed':(L>0?'spread (+, vitreous)':'spread (−, resinous)'),msg,acts:s.acts,done:st.m3}}
 function reset3(){Object.assign(st.m3s,{near:false,ground:false,q:0,acts:0,msg:''})}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2&&st.m3&&!wonOnce){wonOnce=true;const s=1+(st.m1clean?1:0)+(st.pred5[4]&&st.pred5[12]?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>STATIC BUFFER Mk I ONLINE.</b> Sparks have somewhere to go. '+stars(s)+'</p>';vsay(b,'Same maths as gravity, a billion billion times stronger per particle. Respect the spark.');root.appendChild(b)}}
 /* drawing */
 const X=d=>520+(d-2)/14*350, Y=t=>380-Math.min(130,t)/130*330;
 let ang=0,anim=null;
 function drawBalance(ctx,d,twist){ctx.save();
  ctx.strokeStyle='#5d7fb8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(220,200,150,0,7);ctx.stroke();ctx.fillStyle='rgba(120,180,255,.06)';ctx.fill();
  for(let a=0;a<180;a+=10){const r=a*Math.PI/180,c=Math.cos(-r),s=Math.sin(-r);ctx.strokeStyle=a%30?'#3c5482':'#8fb0e0';ctx.beginPath();ctx.moveTo(220+150*c,200+150*s);ctx.lineTo(220+(a%30?140:132)*c,200+(a%30?140:132)*s);ctx.stroke()}
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='center';[0,30,60,90,120,150].forEach(a=>{const r=-a*Math.PI/180;ctx.fillText(a+'°',220+118*Math.cos(r),204+118*Math.sin(r))});
  const r=-twist*Math.PI/180;ctx.strokeStyle='#e8eef9';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(220-100*Math.cos(r),200-100*Math.sin(r));ctx.lineTo(220+100*Math.cos(r),200+100*Math.sin(r));ctx.stroke();
  ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.arc(220+100*Math.cos(r),200+100*Math.sin(r),9,0,7);ctx.fill();ctx.fillStyle='#9fb4dc';ctx.beginPath();ctx.arc(220-100*Math.cos(r),200-100*Math.sin(r),7,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(220,200,4,0,7);ctx.fill();
  /* ruler + charged ball (distance from the bar's ball at rest) */
  ctx.strokeStyle='#567';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(320,236);ctx.lineTo(470,236);ctx.stroke();for(let c=3;c<=15;c+=3){const x=320+(c-3)/12*150;ctx.beginPath();ctx.moveTo(x,232);ctx.lineTo(x,240);ctx.stroke();ctx.fillText(c,x,254)}
  const bx=320+(d-3)/12*150;ctx.fillStyle='#ff5a5a';ctx.beginPath();ctx.arc(bx,218,10,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillText('+',bx,222);ctx.fillStyle='#9fb4dc';ctx.fillText('charged ball: '+d+' cm',395,276);
  ctx.fillText('needle: '+twist.toFixed(1)+'°',220,380);ctx.restore()}
 function drawChart(ctx){ctx.strokeStyle='#567';ctx.strokeRect(505,30,380,370);ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='center';
  [3,6,9,12,15].forEach(d=>ctx.fillText(d+' cm',X(d),396));ctx.textAlign='right';[0,40,80,120].forEach(t=>ctx.fillText(t+'°',X(2)-4+20,Y(t)+4));ctx.textAlign='center';ctx.fillText('twist vs distance',695,46);
  if(st.log.length>=1){const A=amp(st.n);ctx.strokeStyle=st.m1?'#5dffb0':'#3be3ff';ctx.lineWidth=2;ctx.beginPath();for(let d=2.6;d<=15.5;d+=0.1){const y=Y(A*Math.pow(5/d,st.n));d===2.6?ctx.moveTo(X(d),y):ctx.lineTo(X(d),y)}ctx.stroke();ctx.lineWidth=1;
   ctx.fillStyle='#e5ecf6';ctx.fillText('n = '+st.n.toFixed(1),800,70)}
  st.log.forEach(([d,t])=>{ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.arc(X(d),Y(t),6,0,7);ctx.fill()})}
 function drawScope(ctx){const s=st.m3s,L=leaves();ctx.clearRect(0,0,W,H);ctx.textAlign='center';ctx.font='13px sans-serif';
  ctx.strokeStyle='#8fb0e0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(450,270,90,0,7);ctx.stroke();ctx.fillStyle='rgba(120,180,255,.06)';ctx.fill();
  ctx.strokeStyle='#cfd6e2';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(450,120);ctx.lineTo(450,250);ctx.stroke();ctx.fillStyle='#cfd6e2';ctx.beginPath();ctx.arc(450,116,14,0,7);ctx.fill();
  const sp=Math.min(1,Math.abs(L))*38*Math.PI/180;ctx.strokeStyle='#ffd27a';ctx.lineWidth=4;[1,-1].forEach(sg=>{ctx.beginPath();ctx.moveTo(450,250);ctx.lineTo(450+sg*70*Math.sin(sp),250+70*Math.cos(sp));ctx.stroke()});
  /* charges drawn on top ball and leaves */
  const top=s.ground?(s.near?'+':''):(s.near?'+':(s.q>0?'+':'')),lv=L>0?'+':L<0?'−':'';ctx.fillStyle='#fff';ctx.font='bold 15px sans-serif';if(top)ctx.fillText(top+top,450,121);if(lv){ctx.fillText(lv,420,300);ctx.fillText(lv,480,300)}
  /* rod */
  if(s.near){ctx.fillStyle='#6b4a2a';ctx.fillRect(330,60,110,18);ctx.fillStyle='#fff';ctx.fillText('− − − −',385,74);ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('amber rod (resinous, −)',385,52)}
  else{ctx.fillStyle='#6b4a2a';ctx.fillRect(110,60,110,18);ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('rod parked',165,52)}
  /* ground */
  ctx.strokeStyle=s.ground?'#5dffb0':'#3c5482';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(466,116);ctx.lineTo(600,116);ctx.lineTo(600,170);ctx.stroke();[0,1,2].forEach(i=>{ctx.beginPath();ctx.moveTo(585+i*5,170+i*7);ctx.lineTo(615-i*5,170+i*7);ctx.stroke()});
  ctx.fillStyle=s.ground?'#5dffb0':'#9fb4dc';ctx.font='12px sans-serif';ctx.fillText(s.ground?'finger ON (grounded)':'finger off',640,110);
  ctx.fillStyle='#e5ecf6';ctx.font='bold 15px sans-serif';ctx.fillText('Leaves: '+(L===0?'collapsed':(L>0?'spread, + (vitreous)':'spread, − (resinous)')),450,400)}
 const m=missions(root,['FIND THE LAW','PREDICT','HANDS-OFF CHARGE'],(i,body)=>{readout();
  if(i===0){const [cv,ctx]=canvas(body,W,H);const paint=()=>{ctx.clearRect(0,0,W,H);drawBalance(ctx,ds?ds.get():8,ang);drawChart(ctx)};
   const r=el('div',{class:'row'});body.appendChild(r);let ds=null;ds=slider(r,'Ball distance',3,15,0.5,8,v=>v.toFixed(1)+' cm',()=>{if(ctx)paint()});
   const out=el('div',{class:'out'});
   btn(r,'MEASURE','primary',()=>{const th=measure(ds.get());if(th===null){out.innerHTML='<span class="bad">No readings left. RECHARGE the ball (3 more, costs a star) or fit what you have.</span>';return}
    const from=ang,t0=performance.now();cancelAnimationFrame(anim);const step=t=>{const f=Math.min(1,(t-t0)/900);ang=from+(th-from)*(1-Math.pow(1-f,3));paint();if(f<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step);
    out.textContent='Reading at '+ds.get().toFixed(1)+' cm: twist '+th.toFixed(1)+'°.'+(st.log.length>=3?' Now slide n until the curve runs through your points, then LOCK.':'');
    if(st.log.length>=3&&spread()<1.35)vsay(body,'Three points in a huddle can fit any curve. Spread out.');readout()});
   btn(r,'RECHARGE','',()=>{recharge();out.textContent='Ball recharged: 3 more readings. (No star for a clean M1 now.)';readout()});
   const r2=el('div',{class:'row'});body.appendChild(r2);const ns=slider(r2,'Exponent n',0.5,4,0.1,1,v=>v.toFixed(1),v=>{st.n=Math.round(v*10)/10;if(ctx)paint()});ns.input.style.minWidth='260px';
   btn(r2,'LOCK n','primary',()=>{const res=setN(ns.get());if(!res.enough){out.innerHTML='<span class="bad">Measure at least three distances first.</span>';return}
    out.innerHTML=res.pass?'<span class="ok">n = '+res.n.toFixed(1)+'. Inverse square: twice as far, a quarter of the force. Same as gravity.</span>':'<span class="bad">Your curve misses the points. Try a different n.</span>';if(!res.pass&&spread()<1.35)vsay(body,'Three points in a huddle can fit any curve. Spread out.');paint()});
   body.appendChild(out);body.appendChild(el('p',{class:'small'},'The dial is twitchy: each reading wobbles by about half a degree. Close-together readings can\u2019t tell n = 1.5 from n = 2.5.'));paint()}
  else if(i===1){const b=el('div',{class:'box'});body.appendChild(b);b.innerHTML='<h3>Two distances you never measured</h3><p class="small">Use your law from M1: at 5 cm the twist is about 40°. Type what the needle will read, then let the ball move there.</p>';
   const out=el('div',{class:'out'});
   [4,12].forEach(d=>{const r=el('div',{class:'row'});b.appendChild(r);r.appendChild(el('span',{class:'small'},'Ball at '+d+' cm: twist'));const inp=el('input',{class:'fc',type:'text',inputmode:'decimal',placeholder:'°','aria-label':'predicted twist at '+d+' cm'});r.appendChild(inp);
    btn(r,'MOVE THE BALL','primary',()=>{const v=parseFloat(inp.value.replace(',','.'));if(!isFinite(v)){out.innerHTML='<span class="bad">Type a number first.</span>';return}const res=predict(d,v);
     inp.classList.toggle('ok',res.pass);out.innerHTML='Predicted '+v.toFixed(1)+'° · measured '+res.measured.toFixed(1)+'°. '+(res.pass?'<span class="ok">Called it before you measured it. That\u2019s a law.</span>':'<span class="bad">Off by '+Math.round(res.err*100)+'%.</span>');
     if(!res.pass)vsay(b,'If it\u2019s inverse square, a third of the distance is nine times the force. Not three.')})});
   b.appendChild(out)}
  else{const [cv,ctx]=canvas(body,W,H);const out=el('div',{class:'out'});const r=el('div',{class:'row'});body.appendChild(r);
   const go=n=>{const res=act(n);readout();drawScope(ctx);out.innerHTML=(res.msg?(res.done?'<span class="ok">'+res.msg+'</span>':'<span class="warn">'+res.msg+'</span>'):'Leaves: '+(res.state||''))+(res.over?' <span class="bad">'+res.msg+'</span>':'');
    if(res.msg&&res.msg.indexOf('walked back')>=0)vsay(body,'Finger off first. Then the rod. Order matters.');log.textContent='Actions: '+st.m3s.log.join(' → ')};
   st.m3s.log=st.m3s.log||[];
   [['ROD NEAR','near'],['ROD AWAY','away'],['FINGER ON','on'],['FINGER OFF','off']].forEach(([t,n])=>btn(r,t,'',()=>{st.m3s.log.push(t);go(n)}));
   btn(r,'RESET','',()=>{reset3();st.m3s.log=[];out.textContent='Neutral electroscope. Rod parked.';log.textContent='';readout();drawScope(ctx)});
   const log=el('p',{class:'small'});body.appendChild(out);body.appendChild(log);body.appendChild(el('p',{class:'small'},'Goal: leaves still spread after the rod has gone, and you never touch the rod to the electroscope. At most 6 actions.'));drawScope(ctx)}
  readout()});
 m.go(0);
 window.PW_COULOMB={mission:()=>m,go:i=>m.go(i),measure,recharge,setN,predict,act,reset3,readings:()=>st.r,won:()=>wonOnce,stars:()=>st.stars,state:st,truth};
})();
