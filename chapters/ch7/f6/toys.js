/* VII.6 toy "Heisenberg Microscope" (v24 canvas sim). Δx ≈ λ; Δv ≈ h/(m·λ), h/m = 7.3×10⁻⁴ m²/s for an electron. Hook PW_MICRO. */
(function(){const {el,btn,slider,stage}=CH7,HM=7.3e-4;
function scope(box,o){const S=stage(box,900,400),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={l:1,tries:[],forbid:!!o.forbid};const dx=()=>st.l,dv=()=>HM/(st.l*1e-9);
 const sl=slider(row,'Light wavelength (log)',Math.log10(0.05),Math.log10(5),0.001,0,x=>Math.pow(10,x).toFixed(3)+' nm',x=>st.l=Math.pow(10,x));
 btn(row,'📍 MEASURE','primary',()=>{st.tries.push({l:st.l,dx:dx(),dv:dv()})});
 const mx=x=>560+(Math.log10(x)-Math.log10(0.02))/(Math.log10(10)-Math.log10(0.02))*320,my=v=>360-(Math.log10(v)-5)/(8-5)*320;
 S.loop(t=>{c.clearRect(0,0,900,400);c.strokeStyle='#7ff0ff';c.lineWidth=2;c.beginPath();for(let x=40;x<=480;x+=4){const y=80+20*Math.sin((x/ (6+st.l*20))*6.28);x===40?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();
  c.fillStyle='#3a4256';c.beginPath();c.moveTo(200,120);c.lineTo(320,120);c.lineTo(290,200);c.lineTo(230,200);c.fill();
  const r=Math.min(120,8+st.l*30);const g=c.createRadialGradient(260,290,1,260,290,r);g.addColorStop(0,'rgba(127,240,255,.9)');g.addColorStop(1,'rgba(127,240,255,0)');c.fillStyle=g;c.beginPath();c.arc(260,290,r,0,7);c.fill();
  const ka=Math.min(200,dv()/1e5*3);c.strokeStyle='#ffb84a';c.lineWidth=4;c.beginPath();c.moveTo(260,290);c.lineTo(260+ka,290);c.stroke();
  c.strokeStyle='#23365f';c.strokeRect(560,40,320,320);c.fillStyle='rgba(93,255,176,.18)';c.fillRect(mx(0.02),my(o.dv||2e6),mx(o.dx)-mx(0.02),360-my(o.dv||2e6));
  if(st.forbid){c.fillStyle='rgba(255,107,122,.25)';c.beginPath();c.moveTo(560,40);for(let x=0.02;x<=10;x*=1.1)c.lineTo(mx(x),Math.max(40,my(HM/(x*1e-9))));c.lineTo(560,360);c.fill()}
  c.fillStyle='#ffb84a';st.tries.forEach(p=>{c.beginPath();c.arc(mx(p.dx),Math.max(44,Math.min(356,my(p.dv))),6,0,7);c.fill()});
  c.fillStyle='#e5ecf6';c.font='13px sans-serif';c.fillText('Δx (where) →',760,385);c.save();c.translate(548,250);c.rotate(-Math.PI/2);c.fillText('Δv (speed) →',0,0);c.restore();c.fillText('green box = spec',570,30);
  rd.textContent='λ '+st.l.toFixed(3)+' nm · WHERE ±'+dx().toFixed(3)+' nm · SPEED ±'+dv().toExponential(2)+' m/s · tries '+st.tries.length});
 return {get:()=>String(st.l),wave:nm=>{sl.set(Math.log10(nm));st.tries.push({l:nm,dx:nm,dv:HM/(nm*1e-9)});return {dx:nm,dv:HM/(nm*1e-9)}},state:()=>st,forbid:()=>st.forbid=true}}
CH7.quiz('micro-root',{hook:'PW_MICRO',missions:[
 {n:'Within Spec',t:'Need <b>Δx ≤ 0.5 nm AND Δv ≤ 2.0×10⁶ m/s</b>. Set the wavelength inside the green box, MEASURE, then CHECK.',sim:b=>scope(b,{dx:0.5,dv:2e6}),f:[{l:'',sim:1,a:()=>0.43,chk:x=>x>=0.365&&x<=0.5}],ok:'In spec. Barely: there’s not much room.',v:'Sharp light finds it but kicks it. Gentle light doesn’t kick, but blurs.'},
 {n:'Tighter Spec',t:'Now <b>Δx ≤ 0.2 nm AND Δv ≤ 2.0×10⁶ m/s</b>. Try at least three wavelengths, then file your verdict.',sim:b=>scope(b,{dx:0.2,dv:2e6}),f:[{l:'Verdict',opts:['— choose —','POSSIBLE','IMPOSSIBLE'],ans:'IMPOSSIBLE'}],ok:'Forbidden zone confirmed. Not a bad microscope: a law.',v:'There’s no secret setting. That’s the discovery.'},
 {n:'The Constant',t:'Measure Δx and Δv at three wavelengths and multiply (Δx in metres). Type the product.',sim:b=>scope(b,{dx:0.5,dv:2e6,forbid:1}),f:[{l:'Δx·Δv =',u:'× 10⁻⁴ m²/s',a:()=>7.3,rel:0.1}],ok:'Where × speed ≈ 7.3×10⁻⁴. Same every time.',v:'Convert nm to m: × 10⁻⁹.'}],
 win:{msg:'PROBABILITY ENGINE Mk I ONLINE.',vera:'You can’t beat it. Neither could Einstein.'}})})();
