/* III.5 toy "Rebuild the Rainbow". Toy colour model (band weights are ours): linear RGB per band, all six sum to white.
   Mix = sum of unmasked bands, normalised by its brightest channel; match if every channel is within 0.06 of the target. Display: sRGB hex (gamma 2.2).
   M1 Three Cards (≤ 3 masks; no lens → no mix). M2 Bow over the Tower: tower 100 m; primary red 42°, violet 40°; secondary red 50°, violet 53° (BONUS DATA).
   Goal A D = 100/tan 42° = 111 m (±4), goal B D = 100/tan 50° = 84 m (±4).
   Stars: 1 + (every card matched within 2 checks) + (M2 both on the first try). Hook: window.PW_PRISM. */
(function(){
 const {el,slider,btn,canvas,missions,win,stars}=CH3, root=document.getElementById('prism-root');
 const B={R:[.40,0,0],O:[.35,.15,0],Y:[.25,.30,0],G:[0,.45,.05],B:[0,.10,.55],V:[0,0,.40]},KEYS=Object.keys(B);
 const SHOW={R:'#ff3b30',O:'#ff9500',Y:'#ffe14a',G:'#34c759',B:'#2f6bff',V:'#8e44ff'},NAME={R:'red',O:'orange',Y:'yellow',G:'green',B:'blue',V:'violet'};
 const CARDS=[{n:'pinkish white',t:[1,.55,.95]},{n:'warm yellow',t:[1,.90,.05]},{n:'ice cyan',t:[.25,.85,1.0]}];
 const st={card:0,masks:[],lens:true,checks:[0,0,0],done:[false,false,false],D:150,goal:0,tries:[0,0],m1:false,m2:false,said:false};
 const W=900,H=480,W2=900,H2=420;
 const vsay=(box,t)=>{let v=box.querySelector('.vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t};
 const hex=c=>'#'+c.map(x=>Math.round(255*Math.pow(Math.max(0,Math.min(1,x)),1/2.2)).toString(16).padStart(2,'0')).join('');
 function mixOf(masks){const s=[0,0,0];KEYS.forEach(k=>{if(!masks.includes(k))B[k].forEach((v,i)=>s[i]+=v)});const mx=Math.max(...s);return mx>0?s.map(v=>v/mx):[0,0,0]}
 const rd=el('div',{class:'readout'});root.appendChild(rd);
 function readout(){rd.textContent=m.cur()===0?'CARD '+(st.card+1)+'/3 · CHECKS '+st.checks[st.card]+' · MASKS '+st.masks.length+'/3':'TOWER 100 m · DRONE AT '+st.D+' m · GOAL '+(st.goal===0?'A: primary red edge':'B: secondary red edge')}
 function draw(ctx){ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#222b3d';ctx.fillRect(20,150,20,80);ctx.fillStyle='#fff';ctx.fillRect(36,186,6,8);
  ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(42,190);ctx.lineTo(150,190);ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='rgba(180,220,255,.35)';ctx.strokeStyle='#cfefff';ctx.beginPath();ctx.moveTo(150,130);ctx.lineTo(210,240);ctx.lineTo(120,240);ctx.closePath();ctx.fill();ctx.stroke();
  KEYS.forEach((k,i)=>{const x=250+i*80;ctx.globalAlpha=st.masks.includes(k)?.12:.55;ctx.fillStyle=SHOW[k];ctx.beginPath();ctx.moveTo(185,190);ctx.lineTo(x,330);ctx.lineTo(x+80,330);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
   ctx.fillStyle=st.masks.includes(k)?'#1b2233':SHOW[k];ctx.fillRect(x+2,330,76,40);ctx.fillStyle=st.masks.includes(k)?'#9fb4dc':'#0b1220';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText(st.masks.includes(k)?'MASKED':NAME[k].toUpperCase(),x+40,355)});
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='left';ctx.fillText('mask rail: tap a band (max 3)',250,388);
  const mix=mixOf(st.masks);
  if(st.lens){ctx.strokeStyle='#cfefff';ctx.fillStyle='rgba(180,220,255,.25)';ctx.beginPath();ctx.ellipse(490,420,240,14,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#cfefff';ctx.fillText('LENS',740,424);
   ctx.fillStyle=hex(mix);ctx.beginPath();ctx.arc(490,458,16,0,7);ctx.fill()}else{ctx.fillStyle='#9fb4dc';ctx.fillText('lens slid out: the band stays spread, no mix spot',250,430)}
  const t=CARDS[st.card].t;ctx.fillStyle='#e5ecf6';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('TARGET',300,30);ctx.fillText('YOUR MIX',460,30);
  ctx.fillStyle=hex(t);ctx.fillRect(250,40,100,70);ctx.fillStyle=st.lens?hex(mix):'#111827';ctx.fillRect(410,40,100,70);ctx.strokeStyle='#567';ctx.strokeRect(250,40,100,70);ctx.strokeRect(410,40,100,70);
  ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('card '+(st.card+1)+': '+CARDS[st.card].n,380,128)}
 function card(n){st.card=n-1;st.masks=[];if(m.cur()===0)m.go(0);return st.card+1}
 function mask(list){st.masks=(list||[]).slice(0,3);if(m.cur()===0&&ctx1)draw(ctx1);readout();return st.masks}
 function lens(on){st.lens=!!on;if(m.cur()===0&&ctx1)draw(ctx1);return st.lens}
 function check(){const i=st.card,mix=mixOf(st.masks);if(!st.lens)return {match:false,mix,nolens:true};st.checks[i]++;const err=mix.map((v,j)=>Math.abs(v-CARDS[i].t[j]));const match=err.every(e=>e<=.06+1e-9);
  if(match&&!st.done[i]){st.done[i]=true;st.within=st.within||[];st.within[i]=st.checks[i]<=2;if(st.done.every(Boolean)&&!st.m1){st.m1=true;m.mark(0);chk()}}
  const ch=['red','green','blue'][err.indexOf(Math.max(...err))];return {match,mix,ch}}
 function primaryAt(D){return Math.atan(100/D)*180/Math.PI}
 function drone(D){if(D!=null){st.D=Math.round(D);if(dsl)dsl.set(st.D)}const g=st.goal;let okA=false,okB=false;
  if(g===0){st.tries[0]++;okA=Math.abs(st.D-111)<=4;if(okA)st.goal=1}else if(g===1){st.tries[1]++;okB=Math.abs(st.D-84)<=4;if(okB){st.goal=2;if(!st.m2){st.m2=true;m.mark(1);chk()}}}
  readout();return {primary:okA,secondary:okB,angle:primaryAt(st.D),goal:g}}
 let wonOnce=false;
 function chk(){if(st.m1&&st.m2&&!wonOnce){wonOnce=true;const s=1+((st.within||[]).filter(Boolean).length===3?1:0)+(st.tries[0]===1&&st.tries[1]===1?1:0);st.stars=s;win(s);
  const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>PRISM FILTERS Mk I ONLINE.</b> '+stars(s)+'</p>';vsay(b,'You took light apart and put it back. Newton charged admission for less.');root.appendChild(b)}}
 let ctx1=null,dsl=null;
 function drawBow(ctx){ctx.clearRect(0,0,W2,H2);const g=360,x0=80,sc=2.2;ctx.fillStyle='#14304a';ctx.fillRect(0,g,W2,H2-g);
  const tx=x0+st.D*sc;ctx.fillStyle='#8b95a5';ctx.fillRect(Math.min(tx,W2-20)-8,g-100*sc*.9,16,100*sc*.9);
  ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(20,g,12,Math.PI,2*Math.PI);ctx.fill();ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='left';ctx.fillText('Sun on the horizon, behind you',8,g+20);
  [[40,'#8e44ff'],[42,'#ff3b30'],[50,'#ff3b30'],[53,'#8e44ff']].forEach(([a,c],j)=>{const r=a*Math.PI/180;ctx.strokeStyle=c;ctx.globalAlpha=j<2?.9:.5;ctx.lineWidth=j<2?3:2;ctx.beginPath();ctx.moveTo(x0,g);ctx.lineTo(x0+800*Math.cos(r),g-800*Math.sin(r)*.9);ctx.stroke()});ctx.globalAlpha=1;ctx.lineWidth=1;
  ctx.fillStyle='#e5ecf6';ctx.fillRect(x0-12,g-10,24,10);ctx.fillText('DRONE',x0-20,g+34);
  ctx.fillStyle='#e5ecf6';ctx.textAlign='center';ctx.fillText('TOWER 100 m · '+st.D+' m away · top at '+primaryAt(st.D).toFixed(1)+'°',Math.min(tx,W2-140),g-100*sc*.9-12);
  ctx.textAlign='left';ctx.fillStyle='#9fb4dc';ctx.fillText('bright lines: primary bow (violet 40°, red 42°) · faint: secondary (red 50°, violet 53°, BONUS DATA)',20,20)}
 const m=missions(root,['THREE CARDS','BOW OVER THE TOWER'],(i,body)=>{
  if(i===0){const [cv,ctx]=canvas(body,W,H);ctx1=ctx;draw(ctx);
   cv.addEventListener('pointerdown',ev=>{const b=cv.getBoundingClientRect(),x=(ev.clientX-b.left)*W/b.width,y=(ev.clientY-b.top)*H/b.height;if(y<300||y>400)return;const j=Math.floor((x-250)/80);if(j<0||j>5||((x-250)%80)<3||((x-250)%80)>77)return;
    const k=KEYS[j],a=st.masks.indexOf(k);if(a>=0)st.masks.splice(a,1);else if(st.masks.length<3)st.masks.push(k);else out.innerHTML='Three masks max. Unmask one first.';draw(ctx);readout()});
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   const lb=btn(r,'LENS: IN','on',()=>{lens(!st.lens);lb.textContent='LENS: '+(st.lens?'IN':'OUT');lb.classList.toggle('on',st.lens)});
   btn(r,'CHECK','primary',()=>{const res=check();draw(ctx);readout();
    if(res.nolens){out.innerHTML='<span class="bad">No lens, no mix. The colours are still spread out.</span>';return}
    if(res.match){out.innerHTML='<span class="ok">Match. That colour was white minus '+st.masks.map(k=>NAME[k]).join(' and ')+'.</span>';if(st.card<2&&st.done[st.card]){setTimeout(()=>{st.card++;st.masks=[];draw(ctx);readout()},900)}}
    else{out.innerHTML='<span class="bad">Close in '+res.ch+'. Which band carries the most '+res.ch+'?</span>';if(st.card===0&&!st.said){st.said=true;vsay(body,'Pink is white with something missing. What\u2019s the most green band?')}}});
   ['1','2','3'].forEach(n=>btn(r,'CARD '+n,'',()=>{st.card=+n-1;st.masks=[];draw(ctx);readout()}));
   body.appendChild(out)}
  else{const [cv,ctx]=canvas(body,W2,H2);body.insertBefore(el('p',{class:'lead'},'Goal A: put the RED edge of the main bow on the tower top. Goal B: then the red edge of the second bow. Move the drone, not the tower.'),cv);
   const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   dsl=slider(r,'Drone distance',20,300,1,st.D,v=>v+' m',v=>{st.D=v;drawBow(ctx);readout()});dsl.input.style.minWidth='320px';
   btn(r,'SNAP PHOTO','primary',()=>{const res=drone();drawBow(ctx);
    if(res.primary)out.innerHTML='<span class="ok">Red edge on the tower top: 42°.</span> Now the second bow.';else if(res.secondary)out.innerHTML='<span class="ok">Second bow at about 50°, colours in reverse order.</span>';
    else if(res.goal<2){out.innerHTML='<span class="bad">Tower top at '+res.angle.toFixed(1)+'°. Not on the red edge yet.</span>';vsay(body,'The bow is an angle, not a place. Move yourself, not the tower.')}});
   body.appendChild(out);drawBow(ctx)}
  readout()});
 m.go(0);
 window.PW_PRISM={card,mask,lens,check,drone,won:()=>wonOnce,stars:()=>st.stars||0,mix:mixOf,state:st};
})();
