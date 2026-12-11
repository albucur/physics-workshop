/* III.2 Field Test "Ghost Mass" (CASE FILE). Map scale 1 px = 10 km. Hidden mass X; P1 1,000 km away reads 2.0 mm/s², P2 2,000 km away reads 0.50 mm/s².
   GM = a·r² = 0.002 m/s² × (10⁶ m)² = 2×10⁹ m³/s² → M = GM/G = 3.0×10¹⁹ kg (G = 6.67×10⁻¹¹, BONUS DATA). P3 is 1,500 km from X: 2.0 × (1000/1500)² = 0.89 mm/s².
   Stars: X within 50 km · mass within ±10% · reading 3 within ±8%. Hook: window.PW_FT32={place(xKm,yKm),mass(kg),predict(a),check(),stars,truth}. */
(function(){
 const {el,slider,btn,canvas,ft,stars}=CH3, root=document.getElementById('ft-root');
 const W=900,H=480,KM=10;                      // km per px
 const X={x:5200,y:2300},P1={x:X.x-940,y:X.y+342},P2={x:X.x+1532,y:X.y-1286},P3={x:X.x-300,y:X.y-1470};
 const SUP=n=>String(n).replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
 const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const MT=2e-3*1e12/6.67e-11, A3=2.0*Math.pow(1000/d(P3,X),2);
 const st={x:3000,y:1500,logm:18.5,a3:1.5,ext:[false,false],best:0};
 const box=el('div',{class:'box'});root.appendChild(box);
 box.appendChild(el('p',{class:'lead'},'1. Tap each probe arrow to extend it, then drag the marker to where the arrows cross. 2. Weigh it: the pull falls with the square of the distance. 3. Predict what probe 3 will read.'));
 const [cv,ctx]=canvas(box,W,H);cv.style.touchAction='none';
 const px=p=>[p.x/KM,H-p.y/KM];
 function arrow(p,i,lab){const [x,y]=px(p),[tx,ty]=px(X),a=Math.atan2(ty-y,tx-x),L=40;
  if(st.ext[i]){ctx.strokeStyle='rgba(59,227,255,.55)';ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*1400,y+Math.sin(a)*1400);ctx.stroke();ctx.setLineDash([])}
  ctx.strokeStyle='#3be3ff';ctx.fillStyle='#3be3ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);ctx.stroke();ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(L+8),y+Math.sin(a)*(L+8));ctx.lineTo(x+Math.cos(a+2.6)*10+Math.cos(a)*L,y+Math.sin(a+2.6)*10+Math.sin(a)*L);ctx.lineTo(x+Math.cos(a-2.6)*10+Math.cos(a)*L,y+Math.sin(a-2.6)*10+Math.sin(a)*L);ctx.fill();
  ctx.fillStyle='#e5ecf6';ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText(lab,x,y+24)}
 function draw(){ctx.clearRect(0,0,W,H);ctx.strokeStyle='rgba(120,140,170,.18)';for(let i=0;i<=W;i+=50){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,H);ctx.stroke()}for(let j=0;j<=H;j+=50){ctx.beginPath();ctx.moveTo(0,j);ctx.lineTo(W,j);ctx.stroke()}
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='left';ctx.fillText('grid: 500 km',8,H-8);
  arrow(P1,0,'PROBE 1 · 2.0 mm/s²');arrow(P2,1,'PROBE 2 · 0.50 mm/s²');
  const [x3,y3]=px(P3);ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.arc(x3,y3,7,0,7);ctx.fill();ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('PROBE 3 · ?',x3,y3-14);
  const [mx,my]=px(st);ctx.strokeStyle='#ff5a8a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(mx,my,12,0,7);ctx.moveTo(mx-18,my);ctx.lineTo(mx+18,my);ctx.moveTo(mx,my-18);ctx.lineTo(mx,my+18);ctx.stroke();ctx.lineWidth=1;
  if(st.reveal){const [tx,ty]=px(X);ctx.fillStyle='#5dffb0';ctx.beginPath();ctx.arc(tx,ty,6,0,7);ctx.fill()}}
 let drag=false;const pos=ev=>{const b=cv.getBoundingClientRect();return [(ev.clientX-b.left)*W/b.width,(ev.clientY-b.top)*H/b.height]};
 cv.addEventListener('pointerdown',ev=>{const [x,y]=pos(ev);
  for(const [i,p] of [[0,P1],[1,P2]]){const [ax,ay]=px(p);if(Math.hypot(x-ax,y-ay)<45){st.ext[i]=!st.ext[i];draw();return}}
  drag=true;cv.setPointerCapture(ev.pointerId);place(x*KM,(H-y)*KM)});
 cv.addEventListener('pointermove',ev=>{if(!drag)return;const [x,y]=pos(ev);place(x*KM,(H-y)*KM)});cv.addEventListener('pointerup',()=>drag=false);
 const r=el('div',{class:'row'});box.appendChild(r);
 const ms=slider(r,'Mass',18,21,.01,st.logm,v=>{const e=Math.floor(v),m=Math.pow(10,v-e);return m.toFixed(2)+'×10'+SUP(e)+' kg'},v=>st.logm=v);
 ms.input.style.minWidth='240px';
 const ps=slider(r,'Probe 3 reading',.1,3,.01,st.a3,v=>v.toFixed(2)+' mm/s²',v=>st.a3=v);
 const hint=el('p',{class:'small'});hint.innerHTML='Mass from one reading: <i>GM = a·r²</i>, then <i>M = GM / G</i> with G = 6.67×10⁻¹¹ <span class="badge-bonus">BONUS DATA</span>';box.appendChild(hint);
 const out=el('div',{class:'out'}),say=el('div',{class:'vsay'}),sc=el('p',{class:'readout'});
 const r2=el('div',{class:'row'});box.appendChild(r2);btn(r2,'CHECK','primary',()=>check());box.appendChild(out);box.appendChild(say);root.appendChild(sc);
 say.innerHTML='<b>VERA</b>Two arrows, one crossing. Then the size of the pull tells you the weight.';
 function place(x,y){st.x=Math.max(0,Math.min(W*KM,x));st.y=Math.max(0,Math.min(H*KM,y));draw()}
 function check(){const dx=d(st,X),M=Math.pow(10,st.logm),okX=dx<=50,okM=Math.abs(M/MT-1)<=.10,okA=Math.abs(st.a3/A3-1)<=.08;const s=(okX?1:0)+(okM?1:0)+(okA?1:0);
  const em=Math.floor(st.logm);let t='Hidden mass placed '+Math.round(dx)+' km from the truth. Mass '+(M/Math.pow(10,em)).toFixed(2)+'×10<sup>'+em+'</sup> kg. Reading 3 predicted '+st.a3.toFixed(2)+', measured '+A3.toFixed(2)+' mm/s². ';
  if(s===3)t+='<span class="ok">Found it. Dark rock, 30 million billion tonnes.</span>';else if(!okX)t+='<span class="bad">The arrows cross somewhere else.</span>';else t+='<span class="bad">Twice as far, a quarter of the pull: check the mass.</span>';
  out.innerHTML=t;if(s===3){st.reveal=true;draw();say.innerHTML='<b>VERA</b>That\u2019s how Neptune was found. And, much later, a lot of things nobody can see.'}
  st.best=Math.max(st.best,s);if(s)ft(s);sc.textContent='Field score: '+stars(st.best);return {stars:s,dist:dx,mass:M,a3:A3}}
 draw();sc.textContent='Field score: '+stars(0);
 window.PW_FT32={place,mass:kg=>ms.set(Math.log10(kg)),predict:a=>ps.set(a),check,stars:()=>st.best,truth:{x:X.x,y:X.y,mass:MT,a3:A3},extend:i=>{st.ext[i]=true;draw()}};
})();
