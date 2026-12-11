/* II.3 Field Test "Mail Drop" (FORECAST). Height 45 m, drone 12 m/s, truck bed 4 m (round 3: 6 m). Release answers:
   R1 chase 4.47 s (±0.5), R2 pull-up (+3 m/s up at release) 4.15 s (±0.5), R3 head-on 2.97 s (±0.15). Hook: window.PW_FT23. */
(function(){
 const {el,slider,btn,ft,stars}=CH2, root=document.getElementById('ft-root');
 const R=[{n:'CHASE',gap:30,vt:8,up:0,bed:4},{n:'PULL-UP',gap:30,vt:8,up:3,bed:4},{n:'HEAD-ON',gap:120,vt:-8,up:0,bed:6}];
 let round=0,sc=0;const box=el('div',{class:'box'});root.appendChild(box);
 const info=el('div');box.appendChild(info);const cv=el('canvas',{class:'cv',width:600,height:240});box.appendChild(cv);const ctx=cv.getContext('2d');
 const r=el('div',{class:'row'});box.appendChild(r);const rel=slider(r,'RELEASE AT',0,10,0.05,3,v=>v.toFixed(2)+' s');
 const out=el('div',{class:'out'});btn(r,'COMMIT','primary',()=>{if(round>=3)return;const res=commit(rel.get());out.innerHTML=(res.hit?'<span class="ok">On the bed!</span>':'<span class="bad">Missed by '+Math.abs(res.err).toFixed(1)+' m.</span>');});
 btn(r,'NEW SHIFT','',()=>{round=0;sc=0;show();out.innerHTML=''});box.appendChild(out);
 box.appendChild(el('p',{class:'bonus'},'Gamow’s own example: something dropped from a plane is falling at about 322 feet per second after 10 seconds and has fallen about 1,610 feet. Speed grows with time; distance with time squared.'));
 const sct=el('div',{class:'ftscore'});root.appendChild(sct);
 function show(){const q=R[Math.min(round,2)];info.innerHTML=round>=3?'<b>Shift over.</b>':'Round '+(round+1)+' · <b>'+q.n+'</b>: truck '+q.gap+' m ahead, '+(q.vt>0?'driving away':'coming toward you')+' at 8 m/s. Drone 12 m/s at 45 m.'+(q.up?' The drone pulls up as it lets go: the package leaves with 3 m/s upward.':'');sct.textContent='Field score: '+stars(sc);
  ctx.clearRect(0,0,600,240);ctx.fillStyle='#3be3ff';ctx.fillRect(20,30,30,8);ctx.fillStyle='#ffb84a';ctx.fillRect(20+(q.gap-q.bed/2)*3,212,q.bed*3,10);ctx.strokeStyle='#26355a';ctx.beginPath();ctx.moveTo(0,222);ctx.lineTo(600,222);ctx.stroke()}
 function fallT(up){return (up+Math.sqrt(up*up+2*9.81*45))/9.81}
 function commit(t){const q=R[round],tf=fallT(q.up);const land=12*(t+tf),truck=q.gap+q.vt*(t+tf);const err=land-truck;const hit=Math.abs(err)<=q.bed/2;if(hit)sc++;
  ctx.strokeStyle='#fff';ctx.setLineDash([4,4]);ctx.beginPath();for(let s=0;s<=tf;s+=.05){const x=20+(12*t+12*s)*3,y=34+(-q.up*s+4.905*s*s)*(178/45);s?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.setLineDash([]);
  round++;ft(sc);setTimeout(show,900);sct.textContent='Field score: '+stars(sc);return {err,hit}}
 show();
 window.PW_FT23={round:()=>round,commit,stars:()=>sc,answers:()=>R.map(q=>{const tf=fallT(q.up);return (q.gap+q.vt*tf-12*tf)/(12-q.vt)})};
})();
