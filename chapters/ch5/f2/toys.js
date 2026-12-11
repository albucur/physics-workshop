/* V.2 toy "Build the Pile". Cell 0.75 V, 0.2 Ω inside; lamp 10 Ω at 5 m (10 m of wire); copper R=0.017·L/A (BONUS DATA). I=0.75n/(0.2n+10+R_wire).
   Spool 5 m·mm²: gauges 0.10/0.25/0.50 mm² use 1.0/2.5/5.0. M1 Light the Lamp: 0.30–0.35 A (DIM below, BURNOUT above).
   M2 Ohm's Bench: hidden 6.0 Ω coil, 1–12 V, ±2% noise, 3 readings; dial within ±5%; then predict the current at 6 V for a coil twice as long and twice as thick (1.0 A ±5%).
   Win: M1+M2. Stars: 1 + (M1 with 0.10 mm²) + (no BURNOUT in M1 and M2 resistance within ±2%). Hook: window.PW_PILE. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH5, root=document.getElementById('pile-root');
 const W=900,H=420,RC=6.0;
 const st={n:0,A:0.25,burn:0,m1:false,m1thin:false,m2R:false,m2P:false,m2fine:false,reads:3,log:[],R:10,lastI:null,lastState:'',stars:0,thickSaid:false};
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 const copper=()=>Math.round(st.A*10*10)/10, Rw=()=>0.017*10/st.A, cur=()=>0.75*st.n/(0.2*st.n+10+Rw());
 function readout(){rd.textContent=m.cur()===0?'CELLS '+st.n+' · '+(0.75*st.n).toFixed(2)+' V · WIRE '+st.A.toFixed(2)+' mm² · '+(st.lastI==null?'—':st.lastI.toFixed(3))+' A · COPPER '+copper()+'/5':'OHM\u2019S BENCH · READINGS LEFT '+st.reads}
 function cells(n){st.n=Math.max(0,Math.min(12,n|0));return st.n}
 function gauge(A){if([0.10,0.25,0.50].includes(A))st.A=A;return st.A}
 function connect(){const I=st.n?cur():0;st.lastI=I;let state=I<0.30?'DIM':I>0.35?'BURNOUT':'LIT';st.lastState=state;
  if(state==='BURNOUT')st.burn++;
  if(state==='LIT'){if(!st.m1){st.m1=true;m.mark(0);check()}if(st.A===0.10)st.m1thin=true}
  return {I:Math.round(I*1000)/1000,state,copper:copper()}}
 function bench(V){if(st.reads<=0)return null;st.reads--;V=Math.max(1,Math.min(12,Math.round(V)));const I=V/RC*(1+(Math.random()*2-1)*0.02);st.log.push([V,I]);return Math.round(I*1000)/1000}
 function setR(r){st.R=r;const e=Math.abs(r-RC)/RC,pass=e<=0.05;if(pass){st.m2R=true;if(e<=0.02)st.m2fine=true}if(st.m2R&&st.m2P&&!st.m2done){st.m2done=true;m.mark(1);check()}return {pass,err:e}}
 function predict(I){const pass=Math.abs(I-1.0)<=0.05;if(pass)st.m2P=true;if(st.m2R&&st.m2P&&!st.m2done){st.m2done=true;m.mark(1);check()}return {pass}}
 let wonOnce=false;
 function check(){if(st.m1&&st.m2done&&!wonOnce){wonOnce=true;const s=1+(st.m1thin?1:0)+(st.burn===0&&st.m2fine?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>POWER CELL Mk I ONLINE.</b> Steady current, no fish. '+stars(s)+'</p>';vsay(b,'You built a power supply out of coins and saltwater rules. Volta would hire you. Carlisle would steal it.');root.appendChild(b)}}
 /* drawing M1 */
 let flash=0;
 function drawM1(ctx){ctx.clearRect(0,0,W,H);ctx.textAlign='center';ctx.font='12px sans-serif';
  /* glass stand + stacked cells */
  ctx.strokeStyle='rgba(180,220,255,.6)';ctx.strokeRect(80,60,100,320);ctx.fillStyle='#9fb4dc';ctx.fillText('the pile',130,50);
  for(let i=0;i<st.n;i++){const y=370-i*25;ctx.fillStyle='#c87533';ctx.fillRect(88,y-8,84,7);ctx.fillStyle='#8a8f99';ctx.fillRect(88,y-1,84,7);ctx.fillStyle='#6b4f32';ctx.fillRect(88,y+6,84,4)}
  ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.fillText(st.n+' / 12 cells',130,402);
  /* cell tray (drag source) */
  ctx.strokeStyle='#3c5482';ctx.setLineDash([5,5]);ctx.strokeRect(210,300,120,80);ctx.setLineDash([]);ctx.fillStyle='#c87533';ctx.fillRect(235,330,70,7);ctx.fillStyle='#8a8f99';ctx.fillRect(235,337,70,7);ctx.fillStyle='#6b4f32';ctx.fillRect(235,344,70,4);
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('drag a cell up onto the pile',270,396);
  /* reel + copper bar */
  ctx.strokeStyle='#c87533';ctx.lineWidth=2+st.A*14;ctx.beginPath();ctx.arc(420,140,40,0,7);ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#9fb4dc';ctx.fillText('wire '+st.A.toFixed(2)+' mm²',420,205);
  ctx.strokeStyle='#567';ctx.strokeRect(360,230,120,16);ctx.fillStyle='#c87533';ctx.fillRect(360,230,120*copper()/5,16);ctx.fillStyle='#9fb4dc';ctx.fillText('copper '+copper()+' / 5',420,264);
  /* wire to lamp */
  ctx.strokeStyle='#c87533';ctx.lineWidth=1+st.A*6;ctx.beginPath();ctx.moveTo(180,80);ctx.lineTo(760,80);ctx.lineTo(760,150);ctx.moveTo(180,360);ctx.lineTo(760,360);ctx.lineTo(760,240);ctx.stroke();ctx.lineWidth=1;
  ctx.setLineDash([4,6]);ctx.strokeStyle='#567';ctx.beginPath();ctx.moveTo(520,110);ctx.lineTo(740,110);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#9fb4dc';ctx.fillText('5 m',630,104);
  /* lamp */
  const I=st.lastI||0,br=st.lastState==='BURNOUT'?0:Math.max(0,Math.min(1,(I-0.15)/0.2));
  ctx.fillStyle='rgba(255,220,120,'+(0.1+0.8*br)+')';ctx.beginPath();ctx.arc(760,195,34,0,7);ctx.fill();ctx.strokeStyle='#cfd6e2';ctx.stroke();
  if(br>0.3){ctx.fillStyle='rgba(255,220,120,'+(0.25*br)+')';ctx.beginPath();ctx.arc(760,195,70,0,7);ctx.fill()}
  if(st.lastState==='BURNOUT'){ctx.strokeStyle='#ff5a5a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(740,175);ctx.lineTo(780,215);ctx.moveTo(780,175);ctx.lineTo(740,215);ctx.stroke();ctx.lineWidth=1}
  /* ammeter */
  ctx.strokeStyle='#567';ctx.lineWidth=6;ctx.beginPath();ctx.arc(620,330,50,Math.PI,2*Math.PI);ctx.stroke();ctx.lineWidth=1;
  [0.30,0.35].forEach(v=>{const a=Math.PI+v/0.5*Math.PI;ctx.strokeStyle='#5dffb0';ctx.beginPath();ctx.moveTo(620+40*Math.cos(a),330+40*Math.sin(a));ctx.lineTo(620+58*Math.cos(a),330+58*Math.sin(a));ctx.stroke()});
  const a=Math.PI+Math.min(1,I/0.5)*Math.PI;ctx.strokeStyle='#ffb84a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(620,330);ctx.lineTo(620+44*Math.cos(a),330+44*Math.sin(a));ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#e5ecf6';ctx.fillText('ammeter '+(st.lastI==null?'—':I.toFixed(3)+' A')+' · window 0.30–0.35',620,352)}
 function drawM2(ctx){ctx.clearRect(0,0,W,300);ctx.textAlign='center';ctx.font='12px sans-serif';
  ctx.fillStyle='#8a8f99';ctx.fillRect(80,80,120,160);ctx.fillStyle='#e5ecf6';ctx.fillText('bench pile (big plates)',140,262);
  ctx.strokeStyle='#c87533';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<8;i++){ctx.ellipse(420+i*14,160,10,30,0,0,7)}ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#e5ecf6';ctx.fillText('mystery coil',470,215);
  ctx.strokeStyle='#c87533';ctx.beginPath();ctx.moveTo(200,120);ctx.lineTo(405,120);ctx.moveTo(530,160);ctx.lineTo(700,160);ctx.lineTo(700,250);ctx.lineTo(200,250);ctx.stroke();
  ctx.strokeStyle='#567';ctx.strokeRect(640,40,200,90);const last=st.log[st.log.length-1];const sx=last?650+Math.min(1,last[1]/2.2)*180:650;ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.arc(sx,85,7,0,7);ctx.fill();ctx.fillStyle='#9fb4dc';ctx.fillText('galvanometer light spot',740,30);
  st.log.forEach((p,i)=>{ctx.fillStyle='#e5ecf6';ctx.textAlign='left';ctx.fillText(p[0]+' V → '+p[1].toFixed(3)+' A',640,160+i*18)})}
 const m=missions(root,['LIGHT THE LAMP','OHM\u2019S BENCH'],(i,body)=>{readout();
  if(i===0){const [cv,ctx]=canvas(body,W,H);cv.classList.add('drag','nosel');const paint=()=>{readout();drawM1(ctx)};const out=el('div',{class:'out'});
   const r=el('div',{class:'row'});body.appendChild(r);
   btn(r,'+ CELL','',()=>{cells(st.n+1);paint()});btn(r,'− CELL','',()=>{cells(st.n-1);paint()});
   const gb=[];[0.10,0.25,0.50].forEach(A=>{gb.push(btn(r,A.toFixed(2)+' mm²',A===st.A?'primary':'',()=>{gauge(A);gb.forEach(b=>b.classList.toggle('primary',b.textContent.startsWith(st.A.toFixed(2))));paint()}))});
   btn(r,'CONNECT','primary',()=>{const res=connect();paint();
    out.innerHTML=res.state==='DIM'?'<span class="bad">DIM: '+res.I.toFixed(3)+' A. More push, or less resistance.</span>':res.state==='BURNOUT'?'<span class="bad">BURNOUT: '+res.I.toFixed(3)+' A. The lamp wanted less.</span> (Spare lamp fitted.)':'<span class="ok">Lit. '+res.I.toFixed(3)+' A with '+res.copper+' of 5 copper.</span>';
    if(res.state==='BURNOUT'&&st.burn===1)vsay(body,'More isn\u2019t better. More is more.');
    if(res.state==='LIT'&&st.A===0.50&&!st.thickSaid){st.thickSaid=true;vsay(body,'Works. Also used the whole spool. Could you do it with a fifth?')}});
   body.appendChild(out);body.appendChild(el('p',{class:'small'},'Each cell: 0.75 V with 0.2 Ω inside it; lamp 10 Ω; copper wire 0.017 Ω per metre for 1 mm² <span class="badge-bonus">BONUS DATA</span> (typical copper-zinc-brine values, not from the book). The wire runs there and back: 10 m.'));
   let drag=false;const pos=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]};
   cv.addEventListener('pointerdown',e=>{const [x,y]=pos(e);if(x>200&&x<340&&y>290&&y<390){drag=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}});
   cv.addEventListener('pointerup',e=>{if(!drag)return;drag=false;const [x,y]=pos(e);if(x>60&&x<200&&y>40&&y<390){cells(st.n+1);paint()}});
   cv.addEventListener('pointercancel',()=>drag=false);paint()}
  else{const [cv,ctx]=canvas(body,W,300);const out=el('div',{class:'out'});const r=el('div',{class:'row'});body.appendChild(r);
   const vs=slider(r,'Bench voltage',1,12,1,6,v=>v+' V');btn(r,'READ','primary',()=>{const I=bench(vs.get());readout();drawM2(ctx);out.innerHTML=I===null?'<span class="bad">Three readings used. Work it out from those.</span>':vs.get()+' V → '+I.toFixed(3)+' A'});
   const r2=el('div',{class:'row'});body.appendChild(r2);const rs=slider(r2,'Resistance dial',0.5,20,0.1,10,v=>v.toFixed(1)+' Ω');rs.input.style.minWidth='260px';
   btn(r2,'SET','primary',()=>{const res=setR(rs.get());out.innerHTML=res.pass?'<span class="ok">Resistance '+rs.get().toFixed(1)+' Ω. Push over flow. Ohm says hi.</span>':'<span class="bad">The coil disagrees: off by '+Math.round(res.err*100)+'%. Divide volts by amps.</span>'});
   const b=el('div',{class:'box'});body.appendChild(b);b.innerHTML='<h3>One prediction</h3><p class="small">The coil is rewound with wire twice as long AND twice as thick. What current at 6 V?</p>';
   const r3=el('div',{class:'row'});b.appendChild(r3);const inp=el('input',{class:'fc',type:'text',inputmode:'decimal',placeholder:'A','aria-label':'predicted current in amps'});r3.appendChild(inp);
   btn(r3,'CHECK','primary',()=>{const v=parseFloat(inp.value.replace(',','.'));if(!isFinite(v))return;const res=predict(v);inp.classList.toggle('ok',res.pass);
    out.innerHTML=res.pass?'<span class="ok">Twice as long doubles it, twice as thick halves it. Same current.</span>':'<span class="bad">Not what the meter says.</span>';if(!res.pass)vsay(b,'Long hurts, thick helps. Both doubled. What\u2019s left?')});
   body.appendChild(out);drawM2(ctx)}
  readout()});
 m.go(0);
 window.PW_PILE={mission:()=>m,go:i=>m.go(i),cells,gauge,connect,bench,setR,predict,won:()=>wonOnce,stars:()=>st.stars,state:st};
})();
