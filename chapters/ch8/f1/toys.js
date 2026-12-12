/* VIII.1 toy "Half-Life Dice" (v25 canvas sim). Hidden p = 0.08 per tick → T½ = ln2/−ln(1−p) ≈ 8.3 ticks. Seeded. Hook PW_DICE. */
(function(){const {el,btn,stage}=CH8;let seed=+(window.PW_DICE_SEED||7);const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const P=0.08,TH=Math.log(2)/-Math.log(1-P);
function tray(box,st){const S=stage(box,900,380),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);
 let n0=200,atoms=[],t=0,curve=[],run=false,acc=0;const reset=N=>{n0=N;atoms=Array.from({length:N},()=>1);t=0;curve=[N];run=true};
 btn(row,'RUN TRAY (200)','primary',()=>{if(st.trays<3){st.trays++;reset(200)}});btn(row,'BIG TRAY (1,000 · costs 2)','',()=>{if(st.trays<2){st.trays+=2;reset(1000)}});
 S.loop(dt=>{if(run){acc+=dt;if(acc>0.12){acc=0;t++;let d=0;atoms=atoms.map(a=>{if(a&&rnd()<P){d++;return 0}return a});const left=atoms.filter(Boolean).length;curve.push(left);rd.textContent='TICK '+t+' · LEFT '+left+' · DECAYED THIS TICK '+d+' · TRAYS USED '+st.trays+'/3';if(t>=40)run=false}}
  c.clearRect(0,0,900,380);const cols=n0>200?40:20,sz=n0>200?8:15;atoms.forEach((a,i)=>{c.fillStyle=a?'#7ff0ff':'#33404f';c.beginPath();c.arc(20+(i%cols)*sz,20+Math.floor(i/cols)*sz,sz*0.35,0,7);c.fill()});
  c.strokeStyle='#4a5a70';c.strokeRect(400,20,480,320);c.strokeStyle='#ffb84a';c.setLineDash([6,6]);c.beginPath();c.moveTo(400,20+160);c.lineTo(880,180);c.stroke();c.setLineDash([]);
  c.strokeStyle='#5dffb0';c.lineWidth=3;c.beginPath();curve.forEach((v,i)=>{const x=400+i*12,y=340-v/n0*320;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();c.lineWidth=1;c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.fillText('half-line',820,172);c.fillText('ticks →',820,360)});
 return {get:()=>'',state:()=>({t,curve})}}
function chain(box){const S=stage(box,900,300),c=S.ctx,rd=el('p',{class:'readout'});box.appendChild(rd);const row=el('div',{class:'row'});box.appendChild(row);const st={Z:92,A:238,a:0,b:0};
 let lock=0;const go=f=>{const now=performance.now();if(now-lock<150)return;lock=now;f()};
 btn(row,'α  (−2 places, −4 mass)','primary',()=>go(()=>{st.Z-=2;st.A-=4;st.a++}));btn(row,'β  (+1 place)','primary',()=>go(()=>{st.Z+=1;st.b++}));btn(row,'RESET','',()=>{Object.assign(st,{Z:92,A:238,a:0,b:0})});
 S.loop(()=>{c.clearRect(0,0,900,300);for(let z=78;z<=94;z++){const x=30+(z-78)*50;c.fillStyle=z===st.Z?'#ffb84a':(z===82?'#4a5a70':'#18263a');c.fillRect(x,110,44,60)}
  c.fillStyle='#e5ecf6';c.font='16px sans-serif';c.fillText('Z '+st.Z+' · A '+st.A,30,60);c.fillText('lead lives here',30+4*50-20,200);rd.textContent='Z '+st.Z+' · MASS '+st.A+' · α '+st.a+' · β '+st.b+(st.Z===82&&st.A===206?' · LEAD-206 ✓':'')});
 window.PW_DICE.alpha=()=>{st.Z-=2;st.A-=4;st.a++};window.PW_DICE.beta=()=>{st.Z+=1;st.b++};window.PW_DICE.at=()=>({Z:st.Z,A:st.A});
 return {get:()=>st.Z+','+st.A}}
const ST={trays:0};window.PW_DICE={};
CH8.quiz('dice-root',{hook:'PW_DICE_Q',missions:[
 {n:'Find the Half-Life',t:'Run up to three trays of 200 (or one tray of 1,000). Read off how many ticks it takes for <b>half</b> the atoms to go. Type the half-life (±10%).',sim:b=>tray(b,ST),f:[{l:'Half-life',u:'ticks',a:()=>8.3,rel:0.1}],ok:'Half-life ≈ 8.3 ticks. Not one atom’s age: the crowd’s.',v:'Small crowds are noisy. Bigger tray, or more trays.'},
 {n:'Safe Date',t:'A sample of <b>10,000</b> atoms with that half-life must fall under <b>500</b>. 10,000 → 500 is a factor of 20 ≈ 2^4.32. At which tick is it safe? (±2)',f:[{l:'Safe at tick',a:()=>36,tol:2}],ok:'Safe at tick 36: 4.32 half-lives.',v:'Halve, halve, halve… count the halvings to get below 500.'},
 {n:'Walk the Chain',t:'Uranium-238 (Z 92) to lead-206 (Z 82). Tap α and β until you land on lead-206.',sim:b=>chain(b),f:[{l:'',sim:1,a:()=>'82,206'}],chk:v=>v[0]==='82,206',ok:'Uranium-238 → lead-206: 8 alphas, 6 betas. The alchemists would weep.',v:'Alphas change the weight. Count them.'}],
 stars:st=>1+(ST.trays<=1?1:0)+(st.wrong===0?1:0),
 win:{msg:'RADIATION COUNTER Mk I ONLINE. CORE 1/7.',vera:'You can’t predict an atom. You can predict a billion of them. That’s the whole trick.'}});
Object.assign(window.PW_DICE,window.PW_DICE_Q,{half:h=>window.PW_DICE_Q.answer(0,[String(h)]),safe:t=>window.PW_DICE_Q.answer(1,[String(t)]),seed:n=>{seed=n}});})();