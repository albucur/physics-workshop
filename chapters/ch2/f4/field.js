/* II.4 Field Test "Night Watch" (FORECAST + DEBUG). Truth: x1 = 4.0·cos(2πt/2.6), x2 = 8.0·cos(2πt/7.354 + 2.0); log t = 0..5.5 (0.5 d);
   glitch at t = 4.0 (moon 2 logged −5.19, true +5.19). Relay window: x1 > 2 and x2 > 4; next after night 6 computed by scanning (≈ 12.57 d, ±0.3).
   Stars: 1 both waves fit unflagged points within 0.6 · 2 the right dot flagged · 3 forecast. Hook: window.PW_FT24. */
(function(){
 const {el,slider,btn,ft,stars}=CH2, root=document.getElementById('ft-root');
 const x1=t=>4*Math.cos(2*Math.PI*t/2.6), x2=t=>8*Math.cos(2*Math.PI*t/7.354+2.0);
 const T=[...Array(12)].map((_,i)=>i*0.5);const L1=T.map(x1),L2=T.map(t=>t===4?-x2(t):x2(t));
 let win=0;for(let t=6;t<20;t+=0.01){if(x1(t)>2&&x2(t)>4){win=t;break}}
 const M=[{s:3,p:3,ph:0},{s:6,p:6,ph:0}];let flag=-1,fc=9,best=0;
 const cv=el('canvas',{class:'cv',width:640,height:300});root.appendChild(cv);const ctx=cv.getContext('2d');
 const X=t=>30+t*36,Y=v=>150-v*15;
 function fit(i,t){const m=M[i];return m.s*Math.cos(2*Math.PI*t/m.p+m.ph*Math.PI/180)}
 function draw(){ctx.clearRect(0,0,640,300);ctx.strokeStyle='#26355a';ctx.beginPath();ctx.moveTo(0,150);ctx.lineTo(640,150);ctx.stroke();ctx.fillStyle='#9fb4dc';ctx.font='11px sans-serif';for(let n=0;n<=16;n+=2)ctx.fillText(n,X(n)-3,292);
  [['#3be3ff',L1,0],['#ffb84a',L2,1]].forEach(([c,L,i])=>{ctx.strokeStyle=c;ctx.setLineDash([5,4]);ctx.beginPath();for(let t=0;t<=16;t+=.05){const y=Y(fit(i,t));t?ctx.lineTo(X(t),y):ctx.moveTo(X(t),y)}ctx.stroke();ctx.setLineDash([]);
   L.forEach((v,k)=>{const miss=Math.abs(fit(i,T[k])-v)>0.6&&!(i===1&&k===flag);ctx.fillStyle=miss?'#ff6b6b':c;ctx.beginPath();ctx.arc(X(T[k]),Y(v),5,0,7);ctx.fill();if(i===1&&k===flag){ctx.strokeStyle='#fff';ctx.strokeRect(X(T[k])-8,Y(v)-8,16,16)}})});
  ctx.strokeStyle='#5dffb0';ctx.beginPath();ctx.moveTo(X(fc),10);ctx.lineTo(X(fc),280);ctx.stroke()}
 cv.addEventListener('click',e=>{const b=cv.getBoundingClientRect(),s=640/b.width,px=(e.clientX-b.left)*s,py=(e.clientY-b.top)*s;let bk=-1,bd=12;L2.forEach((v,k)=>{const d=Math.hypot(X(T[k])-px,Y(v)-py);if(d<bd){bd=d;bk=k}});if(bk>=0){flag=flag===bk?-1:bk;draw();kc()}});
 const kepl=el('div',{class:'box'});
 ['Moon 1','Moon 2'].forEach((nm,i)=>{const r=el('div',{class:'row'});r.appendChild(el('b',null,nm+' '));root.appendChild(r);
  slider(r,'SWING',1,10,0.1,M[i].s,v=>v.toFixed(1),v=>{M[i].s=v;draw();kc()});slider(r,'PERIOD',1,12,0.05,M[i].p,v=>v.toFixed(2)+' d',v=>{M[i].p=v;draw();kc()});slider(r,'PHASE',0,355,5,M[i].ph,v=>v+'°',v=>{M[i].ph=v;draw()})});
 root.appendChild(kepl);function kc(){kepl.innerHTML='<b>KEPLER CHECK</b> · period² ÷ swing³: Moon 1 '+(M[0].p**2/M[0].s**3).toFixed(3)+' · Moon 2 '+(M[1].p**2/M[1].s**3).toFixed(3)+'<br><small>Tap a log dot of Moon 2 to flag it as a glitch.</small>'}
 const r=el('div',{class:'row'});root.appendChild(r);const fs=slider(r,'Next relay window starts on night',6,16,0.05,fc,v=>v.toFixed(2),v=>{fc=v;draw()});
 const out=el('div',{class:'out'});btn(r,'COMMIT','primary',()=>{const s=commit();out.innerHTML='Fit '+(s.fit?'✓':'✗')+' · glitch '+(s.glitch?'✓':'✗')+' · forecast '+(s.fore?'✓':'✗')+'. True window starts night '+win.toFixed(2)+'.'});root.appendChild(out);
 const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function commit(){const fitOk=[L1,L2].every((L,i)=>L.every((v,k)=>(i===1&&k===flag)||Math.abs(fit(i,T[k])-v)<=0.6));const glitch=flag===8,fore=Math.abs(fc-win)<=0.3;
  const s=(fitOk?1:0)+(glitch?1:0)+(fore?1:0);best=Math.max(best,s);sc.textContent='Field score: '+stars(best);ft(s);return {fit:fitOk,glitch,fore,stars:s}}
 draw();kc();
 window.PW_FT24={set(i,s,p,ph){M[i]={s,p,ph};draw()},flag(k){flag=k;draw()},forecast(t){fs.set(t)},commit,window:()=>win,stars:()=>best};
})();
