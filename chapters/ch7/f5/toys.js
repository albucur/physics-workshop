/* VII.5 toy "Electron Stairs" (v24 canvas sim). Hydrogen levels −13.6/−3.40/−1.51 eV (BONUS); lines 1.89, 10.2, 12.09 eV. Hook PW_STAIRS. */
(function(){const {el,btn,slider,stage}=CH7;
function atom(box,lv,o){const S=stage(box,900,380),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 const st={n:0,lines:new Set(),photons:0,e:o.e0||1.89,flash:0,msg:''};
 const L=()=>o.levels?o.levels():lv;
 const se=slider(row,'Photon energy',0.5,13,0.01,st.e,x=>x.toFixed(2)+' eV',x=>st.e=x);
 const inp=el('input',{type:'text',inputmode:'decimal',size:'5',placeholder:'eV'});row.appendChild(inp);btn(row,'SET','',()=>{const x=parseFloat(inp.value);if(isFinite(x))se.set(x)});
 btn(row,'⚡ FIRE','primary',()=>fire(st.e));const bd=btn(row,'↓ DIRECT','',()=>down('direct')),bs=btn(row,'↓ STEP BY STEP','',()=>down('step'));
 function fire(e){st.photons++;const l=L();if(st.n!==0){st.msg='Electron is excited: let it drop first.';return {absorbed:false}}const k=[1,2].find(k=>Math.abs(l[k]-l[0]-e)<=0.02);if(k){st.n=k;st.msg='ABSORBED → step '+k;return {absorbed:true,level:k}}st.msg='PASSED THROUGH: no step that size';return {absorbed:false}}
 function down(m){const l=L();if(st.n===0)return {lines:[]};const out=[];if(m==='step'&&st.n===2){out.push(l[2]-l[1],l[1]-l[0])}else out.push(l[st.n]-l[0]);out.forEach(x=>st.lines.add(x.toFixed(2)));st.n=0;st.flash=1;st.msg='EMITTED '+out.map(x=>x.toFixed(2)+' eV ('+Math.round(1240/x)+' nm)').join(' + ');return {lines:out}}
 S.loop(dt=>{st.flash=Math.max(0,st.flash-dt);const l=L(),top=l[2]-l[0]||1;c.clearRect(0,0,900,380);
  l.forEach((v,i)=>{const y=330-(v-l[0])/top*260;c.strokeStyle=i===st.n?'#5dffb0':'#7ff0ff';c.lineWidth=4;c.beginPath();c.moveTo(60,y);c.lineTo(300,y);c.stroke();c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.fillText(o.hideLevels&&i>0?'?':(v.toFixed(2)+' eV'),310,y+5)});
  const yn=330-(l[st.n]-l[0])/top*260;c.fillStyle='#ffb84a';c.beginPath();c.arc(180,yn,10,0,7);c.fill();
  c.fillStyle='#0a1020';c.fillRect(440,120,420,60);const g=c.createLinearGradient(520,0,760,0);['#8a5cff','#4aa8ff','#4cff7a','#ffe04a','#ff4a4a'].forEach((x,i)=>g.addColorStop(i/4,x));c.fillStyle=g;c.globalAlpha=.25;c.fillRect(520,120,240,60);c.globalAlpha=1;
  st.lines.forEach(s=>{const e=+s,nm=1240/e,x=nm<380?440+Math.max(0,(nm-90)/290*80):nm>780?860:520+(nm-380)/400*240;c.fillStyle=nm<380||nm>780?'#e5ecf6':'#fff';c.fillRect(x-2,120,4,60);c.font='12px sans-serif';c.fillText(e.toFixed(2),x-14,200)});
  c.fillStyle='#e5ecf6';c.font='13px sans-serif';c.fillText('UV',450,112);c.fillText('visible',610,112);c.fillText('IR',840,112);
  rd.textContent='PHOTON '+st.e.toFixed(2)+' eV · '+(st.msg||'ready')+' · PHOTONS USED '+st.photons+' · LINES '+[...st.lines].join(', ')});
 return {get:j=>o.sliders?String(o.sliders[j].get()):String(st.lines.size),fire,down,state:()=>st,set:e=>se.set(e)}}
const H=[-13.6,-3.40,-1.51];
CH7.quiz('stairs-root',{hook:'PW_STAIRS',missions:[
 {n:'Order: Three Lines',t:'Hydrogen. Produce all three lines (best possible: 2 photons). After a photon is absorbed, choose how the electron comes down.',sim:b=>atom(b,H,{e0:12.09}),f:[{l:'',sim:1,a:()=>3,tol:0}],ok:'Three lines. One big jump = two small ones.',v:'The atom only takes exact change.'},
 {n:'Mystery Stairs',t:'A mystery 3-level atom emits lines at <b>1.5, 2.5 and 4.0 eV</b>. Set the two upper levels (above ground = 0). Two answers fit the lines: fire test photons from the ground to decide.',sim:(b)=>{const row=el('div',{class:'row'});b.appendChild(row);const s1=CH7.slider(row,'Middle level',0.5,4.5,0.1,1.0,x=>x.toFixed(1)+' eV'),s2=CH7.slider(row,'Top level',0.5,5,0.1,3.0,x=>x.toFixed(1)+' eV');return atom(b,[0,2.5,4.0],{e0:1.5,hideLevels:1,sliders:[s1,s2]})},f:[{l:'',sim:1,a:()=>2.5,tol:0.05},{l:'',sim:1,a:()=>4.0,tol:0.05}],ok:'Stairs at 0, 2.5, 4.0. You read an atom from its light.',v:'Fits the lines. Doesn’t fit the test. Fire one.'},
 {n:'Balmer’s Red',t:'Hydrogen’s 3→2 line carries <b>1.89 eV</b>. Using λ (nm) = 1240 ÷ E (eV), type its wavelength.',f:[{l:'λ =',u:'nm',a:()=>656,tol:5}],ok:'656 nm: Balmer’s red line.',v:'1240 divided by the packet size.'}],
 win:{msg:'LEVEL-LOGIC CHIP Mk I ONLINE.',vera:'Spectroscopists did that for every element. Without a slider.'}})})();
