/* VII.1 toy "Balance the Beam" (v24 canvas sim). y_E = V/182 cm, y_B = B/0.91 cm (script's calibrated values, v = 2.0e7 m/s, L = 5 cm). Hook PW_BEAM. */
(function(){const {el,btn,slider,stage}=CH7;
function tube(box,o){const S=stage(box,900,360),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={V:o.V0||0,B:0,hot:0,cracked:false,t:0};
 const sv=o.plates?slider(row,'Plates',0,400,1,st.V,x=>x+' V',x=>st.V=x):null;
 const sb=o.coil?slider(row,'Coil',0,2,0.01,0,x=>x.toFixed(2)+' mT',x=>st.B=x):null;
 if(sv)[-10,-1,1,10].forEach(d=>btn(row,(d>0?'+':'−')+Math.abs(d)+' V','',()=>sv.set(Math.max(0,Math.min(400,st.V+d)))));
 if(sb)[-0.1,-0.01,0.01,0.1].forEach(d=>btn(row,(d>0?'+':'−')+Math.abs(d)+' mT','',()=>sb.set(Math.max(0,Math.min(2,+(st.B+d).toFixed(2))))));
 const y=()=>(o.plates||o.fixedV?st.V/182:0)-(o.coil?st.B/0.91:0)*(o.sign||1);
 S.loop(dt=>{st.t+=dt;if((st.V>350||st.B>1.8)&&!st.cracked){st.hot+=dt;if(st.hot>3){st.cracked=true;setTimeout(()=>{st.cracked=false;st.hot=0;sv&&sv.set(o.V0||0);sb&&sb.set(0)},5000)}}else st.hot=0;
  c.clearRect(0,0,900,360);c.fillStyle='rgba(120,255,170,.08)';c.strokeStyle='#8fd9b0';c.lineWidth=3;c.beginPath();c.roundRect(40,110,780,140,60);c.fill();c.stroke();
  c.fillStyle='#c9ced8';c.fillRect(60,165,20,30);c.fillRect(330,130,160,8);c.fillRect(330,222,160,8);c.strokeStyle='#ffb84a';c.lineWidth=4;c.beginPath();c.ellipse(410,180,30,78,0,0,7);c.stroke();
  c.fillStyle='#103a2a';c.fillRect(800,115,24,130);const tgt=180-o.target*40;c.strokeStyle='#ffb84a';c.lineWidth=2;c.beginPath();c.arc(812,tgt,9,0,7);c.stroke();
  const yy=y(),sy=180-Math.max(-1.6,Math.min(1.6,yy))*40;c.strokeStyle='rgba(127,240,255,.95)';c.lineWidth=3;c.beginPath();c.moveTo(80,180);c.lineTo(330,180);c.quadraticCurveTo(450,180,490,180-(180-sy)*0.35);c.lineTo(812,sy);c.stroke();
  const ph=(st.t*400)%730;c.fillStyle='#e9fdff';for(let k=0;k<6;k++){const x=80+((ph+k*120)%730);const f=x<330?0:x<490?((x-330)/160)**2*0.35:0.35+(x-490)/322*0.65;c.beginPath();c.arc(x,180-(180-sy)*f,3,0,7);c.fill()}
  c.fillStyle='#5dffb0';c.beginPath();c.arc(812,sy,7,0,7);c.fill();c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.fillText('cathode',40,280);c.fillText('plates + coil',350,290);c.fillText('screen',780,280);
  if(st.cracked){c.strokeStyle='#ff6b7a';c.lineWidth=2;c.beginPath();c.moveTo(500,110);c.lineTo(540,160);c.lineTo(520,200);c.lineTo(560,250);c.stroke();c.fillStyle='#ff6b7a';c.font='bold 22px sans-serif';c.fillText('TUBE CRACKED · resealing…',300,70)}
  rd.textContent='PLATES '+st.V+' V · COIL '+st.B.toFixed(2)+' mT · SPOT '+yy.toFixed(2)+' cm'+(st.hot>0?' · OVERLOAD '+(3-st.hot).toFixed(1)+' s':'')});
 return {get:()=>String(o.coil?st.B:st.V),spot:()=>y(),state:()=>st,plates:v=>sv&&sv.set(v),coil:b=>sb&&sb.set(b)}}
CH7.quiz('beam-root',{hook:'PW_BEAM',missions:[
 {n:'Plates Only',t:'Target spot: <b>1.0 cm up</b>. Plates only. Bend the beam onto the ring (±0.05 cm), then CHECK.',sim:b=>tube(b,{plates:1,target:1}),f:[{l:'',sim:1,a:()=>182,chk:x=>Math.abs(x/182-1)<=0.05}],ok:'Electric bend: on target.',v:'The beam bends with the square of your patience. Smaller steps.'},
 {n:'Magnet Only',t:'Same target, magnet only. This magnet pushes the beam <b>up</b> as you raise the coil.',sim:b=>tube(b,{coil:1,target:1,sign:-1}),f:[{l:'',sim:1,a:()=>0.91,chk:x=>Math.abs(x/0.91-1)<=0.05}],ok:'Magnetic bend: on target. It bends less as it speeds up, but differently.',v:'Thomson paid for glass too. Fine steps.'},
 {n:'Dead Straight',t:'Plates fixed at <b>182 V</b> (1.82×10⁴ V/m across the 1 cm gap). Tune the coil until the beam flies dead straight (±0.02 cm). Then use M1: the spot moved y = 1.0 cm over L = 5 cm at v = E ÷ B. Type <b>e/m = 2·y·v²/(E·L²)</b>.',sim:b=>tube(b,{coil:1,fixedV:1,V0:182,target:0}),f:[{l:'',sim:1,a:()=>0.91,chk:x=>Math.abs(182/182-x/0.91)<=0.02},{l:'e/m =',u:'× 10¹¹ C/kg',a:()=>1.76,rel:0.1}],ok:'Straight beam: speed = E ÷ B = 2.0×10⁷ m/s. Charge ÷ mass = 1.76×10¹¹ C/kg. Every gas, every voltage: the same. That’s the electron.',v:'Plates push up, magnet pushes down. Make them argue to a draw.'}],
 win:{msg:'BEAM SENSOR Mk I ONLINE. You just weighed something nobody can see.',vera:'One-eighteen-hundred-and-fortieth of a hydrogen atom. Measured with a tube and two knobs.'}})})();
