/* IX.1 toy "Kill One Law" (v34): 11 law breakers + deprecated ARISTOTLE. Predict (3 options) → flip → flight profile + still + overlay → Failure Log. 11/11 = win. Hook PW_KOL. */
(function(){const {el,btn}=CH9;
const MODES=[
 'Full power, zero motion: pinned to the pad.',
 'Hangs above the pad, burning fuel for nothing.',
 'Flies off in a straight line and never orbits.',
 'Overheats at Max-Q: the suit becomes an oven.',
 'Power surges and dies at random.',
 'Flies fine, but goes silent on the radio.',
 'Nothing for eight minutes; a day later the map is kilometres off.',
 'Flight computer goes dark: an unguided arc.',
 'Power dies right before orbit.',
 'Reaction Wheel stalls: the suit tumbles head-over-heels in upper ascent.',
 'Telemetry drifts off-frequency and the Zoom Visor splits into blurred fringes.',
 'Nothing changes at all.'
];
const B=[
 {id:'recoil',n:'ACTION / REACTION',m:0,img:'fail-no-recoil.jpg',alt:'The plume roars but the suit stays pinned to the gantry',cap:'The engine is throwing gas at nothing that throws back. Full power. Zero motion.',pm:'Thrust is a push-back. No push-back, no thrust.',f:u=>0},
 {id:'fma',n:'F = ma',m:1,img:'fail-no-fma.jpg',alt:'The suit hangs just above the pad, frozen mid-climb, dust suspended',cap:'Force and motion stopped talking to each other. It hangs there, burning fuel for nothing.',pm:'Mass and acceleration are what turn a push into a climb.',f:u=>Math.min(u*3,1)*0.05},
 {id:'gravity',n:'GRAVITY',m:2,img:'fail-no-gravity.jpg',alt:'The suit heads off on a straight tangent away from Earth',cap:'Good news: you did not crash. Bad news: you will never stop not crashing.',pm:'No gravity, no orbit. Orbit is falling, done carefully.',f:u=>u<0.3?N(u):N(0.3)+(u-0.3)*2.4},
 {id:'spin',n:'ANGULAR MOMENTUM',m:9,img:'fail-spin-tumble.jpg',alt:'The suit tumbling end-over-end in the upper atmosphere as the waist Reaction Wheel Mk I stalls',cap:'Reaction Wheel Mk I just lost its grip on spin. No angular momentum conservation, no attitude hold — you are tumbling.',pm:'Spin stays constant unless a torque acts; Reaction Wheel Mk I trades spin with the suit to hold you straight.',f:u=>u<0.34?N(u):Math.max(0,N(0.34)+0.16*Math.sin((u-0.34)*28)*(1-u*0.3)-(u-0.34)*0.32)},
 {id:'heat',n:'HEAT FLOW (2nd LAW)',m:3,img:'fail-thermal-oven.jpg',alt:'The suit glowing inside a plasma sheath at Max-Q',cap:'Heat will not leave. The suit is now a very small, very expensive oven.',pm:'Cooling only works because heat flows hot to cold.',ov:'heat',f:u=>u<0.14?N(u):Math.max(0,N(0.14)*(1-Math.pow((u-0.14)/0.25,2)))},
 {id:'energy',n:'ENERGY CONSERVATION',m:4,img:'fail-energy-chaos.jpg',alt:'Thrust surging and dying in jagged bursts',cap:'Energy appears and vanishes at random. You cannot plan a flight where the numbers do not add up.',pm:'Every budget needs a rule that money cannot appear from nowhere. Energy is that rule.',f:u=>Math.max(0,N(u)*(0.55+0.45*Math.sin(u*37)*Math.cos(u*13)))},
 {id:'radio',n:'INDUCTION / RADIO',m:5,img:'stage-4-telemetry.jpg',alt:'The telemetry scene behind a dead, flickering screen',cap:'The suit still flies. Nobody can hear it. Mission control is talking to a very quiet sky.',pm:'No changing fields, no generators, no radio.',ov:'dead',ovt:'NO CARRIER',dash:0.47,f:u=>N(u)},
 {id:'dopopt',n:'DOPPLER & OPTICS',m:10,img:'fail-doppler-optics.jpg',alt:'Telemetry radio waves drifting off-frequency while Zoom Visor Mk II splits into blurred fringes',cap:'Telemetry just drifted off-frequency and Zoom Visor Mk II lost focus. You are climbing blind with a scrambled downlink.',pm:'Doppler tracks your radial speed from frequency shift; thin lenses bend light to a sharp focus on your visor.',ov:'dead',ovt:'FREQ DRIFT · DEFOCUS',dash:0.47,f:u=>N(u)},
 {id:'rel',n:'RELATIVITY',m:6,img:'stage-6-orbit-seco.jpg',alt:'Orbit over a city with two map pins drifting apart',cap:'Nothing happened. Wait one day. Your map is now off by kilometres.',pm:'Some laws fail slowly. Navigation clocks notice anyway.',ov:'pins',ovt:'<span>NAV ERROR +1 DAY: ≈ 11 km</span>',f:u=>N(u)},
 {id:'quantum',n:'QUANTUM RULES',m:7,img:'fail-quantum-blackout.jpg',alt:'A dead visor and the suit on an unguided ballistic arc',cap:'Transistors are just rocks now. The computer is dark and you are a very fast stone.',pm:'No energy levels, no chips, no steering.',f:u=>u<0.59?N(u):Math.max(0,N(0.59)+(u-0.59)*0.9-Math.pow(u-0.59,2)*5)},
 {id:'core',n:'MASS-ENERGY',m:8,img:'fail-core-drop.jpg',alt:'The Core on the suit’s spine going dark before engine cut-off',cap:'The Core has nothing to turn into power. Watch the spine go dark, right before orbit.',pm:'E equals m c squared is where your power comes from.',ov:'fade',f:u=>u<0.85?N(u):Math.max(0,N(0.85)-Math.pow(u-0.85,2)*12)},
 {id:'aristotle',n:'ARISTOTLE',dep:1,m:11,img:'ch9-intro-card.jpg',alt:'The suit in the launch bay, ten system rings lit, nothing different',cap:'Switched off. Nothing changed. It was never running.',pm:'Deprecated laws do not crash anything. That is how you know they were deprecated.',f:u=>N(u)}
];
const TOTAL=B.filter(x=>!x.dep).length;
function N(u){return 0.92*(1-Math.pow(1-u,2.2))}
const root=document.getElementById('kol');const st={sel:null,pred:null,off:{},right:0,log:[],won:false};
const board=el('div',{class:'board'});root.appendChild(board);
const bb=B.map((b,i)=>{const x=el('button',{class:'brk'+(b.dep?' dep':''),type:'button'},'<i></i>'+b.n+(b.dep?'<small>DEPRECATED</small>':''));x.onclick=()=>select(b.id);board.appendChild(x);return x});
const pbox=el('div',{class:'box pred'});root.appendChild(pbox);
const cv=el('canvas',{class:'cv',width:900,height:300});root.appendChild(cv);const c=cv.getContext('2d');
const rd=el('p',{class:'readout'});root.appendChild(rd);
const fv=el('div',{class:'failview'});root.appendChild(fv);
const stamp=el('div');root.appendChild(stamp);
const flogT=el('h3',{class:'hd',style:'color:var(--bad);margin-top:14px'},'FAILURE LOG');root.appendChild(flogT);const flog=el('div',{class:'flog'});root.appendChild(flog);
function optsFor(b){const M=MODES.length;const o=[b.m,(b.m+3)%M,(b.m+7)%M];return o.sort((a,c)=>((a*7+3)%M)-((c*7+3)%M))}
function select(id){const b=B.find(x=>x.id===id);if(!b)return;st.sel=b;st.pred=null;bb.forEach((x,i)=>x.classList.toggle('sel',B[i]===b));
 const o=optsFor(b);pbox.innerHTML='<h3>PREDICTION · '+b.n+' OFF</h3><p class="lead" style="margin:0 0 6px">Commit first: what does the flight do without it?</p>';
 o.forEach((m,i)=>{const x=el('button',{class:'opt',type:'button'},MODES[m]);x.onclick=()=>{st.pred=m;[...pbox.querySelectorAll('.opt')].forEach(y=>y.classList.remove('on'));x.classList.add('on');fl.disabled=false};pbox.appendChild(x)});
 const fl=btn(pbox,'FLIP THE BREAKER ⚡','amber',()=>flip());fl.disabled=true;window.scrollTo&&pbox.scrollIntoView&&pbox.scrollIntoView({block:'nearest'})}
function predict(i){if(!st.sel)return false;const o=optsFor(st.sel);st.pred=o[i];return true}
function draw(b,u){c.clearRect(0,0,900,300);c.strokeStyle='#23365f';c.strokeRect(40,20,840,250);c.fillStyle='#8196bb';c.font='14px sans-serif';c.fillText('ALTITUDE',46,38);c.fillText('T+0:00',40,292);c.fillText('T+8:30',820,292);c.fillText('ORBIT',832,38);
 c.setLineDash([6,6]);c.strokeStyle='#5dffb0';c.beginPath();for(let k=0;k<=100;k++){const x=40+840*k/100,y=270-250*N(k/100);k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.setLineDash([]);
 if(!b)return;c.lineWidth=3;c.beginPath();let px=0,py=0;let off=false;for(let k=0;k<=100*u;k++){const v=k/100,x=40+840*v,y=270-250*b.f(v);if(y<22){off=true;break}if(b.dash&&v>b.dash){c.strokeStyle='#ff6b7a';}else c.strokeStyle='#ffb84a';k?c.lineTo(x,y):c.moveTo(x,y);px=x;py=y}c.strokeStyle='#ffb84a';c.stroke();c.lineWidth=1;
 c.fillStyle='#fff';c.beginPath();c.arc(px,py,6,0,7);c.fill();
 if(b.dash&&u>b.dash){c.fillStyle='#ff6b7a';c.font='bold 16px sans-serif';c.fillText(b.id==='dopopt'?'DOPPLER DRIFT · VISOR BLUR':'TELEMETRY: SILENT',px-210>50?px-210:50,py+30)}
 if(b.id==='spin'&&u>0.34){c.fillStyle='#ff6b7a';c.font='bold 16px sans-serif';c.fillText('ATTITUDE TUMBLE · WHEEL STALLED',310,60)}
 if(off){c.fillStyle='#ff6b7a';c.font='bold 16px sans-serif';c.fillText('→ OFF THE MAP: NO ORBIT',Math.min(px+10,640),Math.max(py+4,50))}
 if(b.id==='heat'&&u>0.14){c.fillStyle='#ff6b7a';c.font='bold 16px sans-serif';c.fillText('THERMAL GAUGE PINNED',180,60)}}
let anim=0;function flip(){const b=st.sel;if(!b||st.pred==null)return false;const ok=st.pred===b.m;const first=!st.off[b.id];st.off[b.id]=true;if(first&&ok&&!b.dep)st.right++;
 bb[B.indexOf(b)].classList.add('off');const id=++anim;const t0=performance.now();const step=t=>{if(id!==anim||!cv.isConnected)return;const u=Math.min(1,(t-t0)/2200);draw(b,u);const T=Math.round(u*510);rd.textContent=b.n+' OFF · T+'+Math.floor(T/60)+':'+String(T%60).padStart(2,'0')+(b.id==='rel'?' · NAV ERROR '+(u<1?'0.0 km':'+11 km after one day'):'');if(u<1)requestAnimationFrame(step)};requestAnimationFrame(step);
 fv.innerHTML='';const a=el('div',{class:'art-placeholder has-img'});a.innerHTML='<img src="'+CH9.ART+b.img+'" alt="'+b.alt+'">'+(b.ov?'<div class="ov '+b.ov+'">'+(b.ovt||'')+'</div>':'');fv.appendChild(a);
 fv.appendChild(el('div',{class:'cap'},'<p class="ln s-v"><b>VERA</b> '+b.cap+'</p><p class="'+(ok?'ok':'bad')+'">'+(ok?'Prediction: correct.':'Prediction: missed. You said: “'+MODES[st.pred]+'”')+'</p><p class="ln s-n">POST-MORTEM: '+b.pm+'</p>'));
 if(first){st.log.push({b,ok});renderLog()}
 const n=B.filter(x=>!x.dep&&st.off[x.id]).length;pbox.innerHTML='<p class="readout">BREAKERS FLIPPED '+n+' / '+TOTAL+(st.off.aristotle?' · ARISTOTLE CHECKED':'')+'</p>';
 if(n===TOTAL&&!st.won){st.won=true;const s=st.right>=10?3:st.right>=6?2:1;CH9.win(s);stamp.innerHTML='<div class="vstamp">11 / 11 · BROKEN ELEVEN WAYS</div><div class="vsay"><b>VERA</b>You have personally broken physics eleven ways. It still works. Please stop.</div><p class="ok">FLIGHT INTEGRATION BUS Mk I ONLINE '+CH9.stars(s)+' ('+st.right+'/'+TOTAL+' predictions right)</p>'}
 return ok}
function renderLog(){const html=st.log.map(x=>'<div class="fl"><b>'+x.b.n+' OFF</b>'+MODES[x.b.m]+'<br><em>'+x.b.pm+'</em><br>prediction: '+(x.ok?'✓':'✗')+'</div>').join('');flog.innerHTML=html;const p=document.getElementById('flog-patch');if(p)p.innerHTML=html}
draw(null,0);rd.textContent='ALL LAWS ON · NOMINAL PROFILE (dashed)';
window.PW_KOL={select,predict,flip,state:()=>({off:Object.keys(st.off),right:st.right,won:st.won,log:st.log.length}),breakers:B.map(b=>b.id),solveAll:()=>{B.forEach(b=>{select(b.id);st.pred=b.m;flip()});return st.won}};})();
