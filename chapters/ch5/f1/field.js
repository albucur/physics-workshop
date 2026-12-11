/* V.1 Field Test "Levitation Contract" (BUDGET BUILD). Push F(d)=0.020·(4/d)² N; a ball of weight W hovers at d=4·√(0.020/W).
   Balls: 0.080 N → 2.00 cm, 0.005 N → 8.00 cm, 0.045 N → 2.67 cm. Tolerance ±0.1 cm. One ★ per ball floating on its FIRST load.
   Sandbox (no score): a neutral paper scrap with a charge-separation slider (induction). Hook: window.PW_FT51. */
(function(){
 const {el,btn,slider,ft,stars}=CH5, root=document.getElementById('ft-root');
 const BALLS=[0.080,0.005,0.045],need=W=>4*Math.sqrt(0.020/W);
 const st={h:[4,4,4],loads:[0,0,0],first:[false,false,false],ok:[false,false,false],best:0};
 const box=el('div',{class:'box'});root.appendChild(box);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Four times heavier doesn\u2019t mean four times closer.';
 box.appendChild(el('p',{class:'small'},'Test ball: 0.020 N, floats at exactly 4.0 cm above the fixed charge. Same charges on every ball. Set each height, then LOAD. A wrong height smashes the ball.'));
 const [cv,ctx]=CH5.canvas(box,900,300);
 const outs=[];const sl=[];
 BALLS.forEach((Wt,i)=>{const r=el('div',{class:'row'});box.appendChild(r);
  sl[i]=slider(r,'Ball '+(i+1)+' ('+Wt.toFixed(3)+' N) height',1,12,0.01,4,v=>v.toFixed(2)+' cm',v=>{st.h[i]=v;draw()});sl[i].input.style.minWidth='220px';
  btn(r,'−','',()=>sl[i].set(Math.max(1,+(sl[i].get()-0.01).toFixed(2))));btn(r,'+','',()=>sl[i].set(Math.min(12,+(sl[i].get()+0.01).toFixed(2))));
  btn(r,'LOAD','primary',()=>load(i+1));const o=el('div',{class:'out'});box.appendChild(o);outs[i]=o});
 box.appendChild(say);
 box.appendChild(el('p',{class:'small'},'The push follows Coulomb\u2019s inverse square. The clear tube stops sideways drift; a soft stop forgives ±0.1 cm. Ball weights are invented for the game <span class="badge-bonus">BONUS DATA</span>.'));
 const sc=el('p',{class:'readout'});root.appendChild(sc);
 /* sandbox: induction on a neutral scrap */
 const sb=el('div',{class:'box'});root.appendChild(sb);sb.innerHTML='<h3>Sandbox: why neutral paper jumps (no score)</h3>';const [c2,x2]=CH5.canvas(sb,900,200);const r2=el('div',{class:'row'});sb.appendChild(r2);
 let sep=0;const so=el('div',{class:'out'});slider(r2,'Charge separation inside the scrap',0,1,0.05,0,v=>Math.round(v*100)+'%',v=>{sep=v;drawSand()});sb.appendChild(so);
 function drawSand(){x2.clearRect(0,0,900,200);x2.fillStyle='#6b4a2a';x2.fillRect(300,20,300,18);x2.fillStyle='#fff';x2.font='bold 14px sans-serif';x2.textAlign='center';x2.fillText('− − − − − − rod − − − − − −',450,34);
  const jump=sep>=0.3,y=jump?60:150;x2.fillStyle='#f4efe2';x2.fillRect(400,y,100,26);x2.fillStyle='#c00';x2.fillText('+'.repeat(Math.round(sep*5)),450,y+12);x2.fillStyle='#14a';x2.fillText('−'.repeat(Math.round(sep*5)),450,y+25);
  so.textContent=sep===0?'No separation: the near and far sides cancel. Nothing happens.':jump?'The near side (opposite kind) is closer, so its pull beats the far side\u2019s push: the scrap jumps. Induction.':'A little separation: a tiny net pull, not enough to beat the scrap\u2019s weight yet.'}
 function draw(){ctx.clearRect(0,0,900,300);ctx.textAlign='center';ctx.font='12px sans-serif';
  BALLS.forEach((Wt,i)=>{const x=160+i*290;ctx.strokeStyle='rgba(180,220,255,.5)';ctx.strokeRect(x-26,20,52,250);ctx.fillStyle='#ff5a5a';ctx.beginPath();ctx.arc(x,262,12,0,7);ctx.fill();
   const yh=262-st.h[i]*20;const show=st.ok[i]?262-need(Wt)*20:yh;ctx.fillStyle=st.ok[i]?'#5dffb0':'#ffb84a';ctx.beginPath();ctx.arc(x,show,10,0,7);ctx.fill();
   ctx.fillStyle='#9fb4dc';ctx.fillText('ball '+(i+1)+' · '+Wt.toFixed(3)+' N',x,290);ctx.fillText(st.h[i].toFixed(2)+' cm',x+60,yh+4)})}
 function set(ball,cm){sl[ball-1].set(Math.max(1,Math.min(12,cm)));return st.h[ball-1]}
 function load(ball){const i=ball-1,Wt=BALLS[i],d=st.h[i],dn=need(Wt);st.loads[i]++;let state,v;
  if(Math.abs(d-dn)<=0.1){state='ok';v='<span class="ok">Floating. Contract met.</span>';st.ok[i]=true;if(st.loads[i]===1)st.first[i]=true}
  else if(d>dn){state='high';v='<span class="bad">Too high: the push is too weak there and it falls.</span>'}else{state='low';v='<span class="bad">Too low: it\u2019s shoved up into the stop.</span>'}
  outs[i].innerHTML='Ball '+ball+' ('+Wt.toFixed(3)+' N): set '+d.toFixed(2)+' cm. '+v;
  if(state!=='ok'&&Wt===0.005)say.innerHTML='<b>VERA</b>Lighter ball, weaker push needed, further away. How much further?';
  const s=st.first.filter(Boolean).length;if(s>st.best){st.best=s;ft(s)}if(st.best===3)say.innerHTML='<b>VERA</b>Three floating balls. The museum will charge admission. You won\u2019t see any of it.';
  sc.textContent='Field score: '+stars(st.best);draw();return {ok:state==='ok',state,need:Math.round(dn*100)/100}}
 draw();drawSand();sc.textContent='Field score: '+stars(0);
 window.PW_FT51={set,load,stars:()=>st.best,need};
})();
