/* II.3 toy "Target Lock" (compact build). g = 9.81, dt = 1/120 s.
   M1 pad at x = 30 m (±1 m) under a 6 m ceiling spanning x 3–27; M2 can at (25, 8), r 0.6, drops the instant you fire: two hits ≥ 5 m/s apart;
   M3 stone from a 20 m mast on a ship at 3 and 6 m/s: put both cups where it lands (mast foot, ±0.5 m). Stars by shots: ≤9 → 3, ≤14 → 2. Hook: window.PW_TARGET. */
(function(){
 const {el,slider,btn,canvas,missions,win}=CH2, root=document.getElementById('toy-root');
 const g=9.81,dt=1/120,W=640,H=320,S=16;let ang=30,spd=18,shots=0,won=[0,0,0],hits=[],cups=[2,2];
 const X=x=>30+x*S,Y=y=>H-30-y*S;
 function sim(m){const t=ang*Math.PI/180;let x=0,y=0,vx=spd*Math.cos(t),vy=spd*Math.sin(t),T=0,path=[[x,y]],clonk=false,hit=false,cy=8;
  for(let i=0;i<2400;i++){T+=dt;vy-=g*dt;x+=vx*dt;y+=vy*dt;path.push([x,y]);
   if(m===0&&x>=3&&x<=27&&y>=6){clonk=true;break}
   if(m===1){cy=8-0.5*g*T*T;if(cy<0)break;if(Math.hypot(x-25,y-cy)<=0.6){hit=true;break}}
   if(y<0)break}
  return {path,landX:x,clonk,hit,canY:cy}}
 function draw(ctx,m,res){ctx.clearRect(0,0,W,H);ctx.strokeStyle='#26355a';ctx.beginPath();ctx.moveTo(0,Y(0));ctx.lineTo(W,Y(0));ctx.stroke();
  ctx.fillStyle='#3be3ff';ctx.fillRect(X(0)-8,Y(0)-8,16,8);const t=ang*Math.PI/180;ctx.strokeStyle='rgba(255,80,80,.6)';ctx.beginPath();ctx.moveTo(X(0),Y(0));ctx.lineTo(X(40*Math.cos(t)),Y(40*Math.sin(t)));ctx.stroke();
  if(m===0){ctx.fillStyle='#8a6a1f';ctx.fillRect(X(3),Y(6)-6,24*S,6);ctx.fillStyle='#5dffb0';ctx.fillRect(X(29),Y(0),2*S,5)}
  if(m===1){ctx.fillStyle='#ffb84a';ctx.beginPath();ctx.arc(X(25),Y(res?res.canY:8),0.6*S,0,7);ctx.fill()}
  if(res){ctx.strokeStyle='#fff';ctx.setLineDash([4,4]);ctx.beginPath();res.path.forEach(([x,y],i)=>i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)));ctx.stroke();ctx.setLineDash([])}}
 const shotsEl=el('div',{class:'out'});
 const m=missions(root,['CEILING','THE CAN DROPS','THE MAST'],(i,body)=>{body.appendChild(shotsEl);const out=el('div',{class:'out'});
  if(i<2){const [cv,ctx]=canvas(body,W,H);const r=el('div',{class:'row'});body.appendChild(r);
   if(i===1)body.insertBefore(el('p',{class:'lead'},'The can lets go the instant you fire. The red line is your laser sight. Hit it twice, at two speeds at least 5 m/s apart.'),cv);
   else body.insertBefore(el('p',{class:'lead'},'Land on the green pad 30 m away without clonking the 6 m ceiling.'),cv);
   slider(r,'Angle',0,80,0.5,ang,v=>v+'°',v=>{ang=v;draw(ctx,i)});slider(r,'Speed',5,40,0.5,spd,v=>v+' m/s',v=>{spd=v;draw(ctx,i)});
   btn(r,'FIRE','primary',()=>{const res=fire();draw(ctx,i,res);out.innerHTML=i===0?(res.clonk?'<span class="bad">CLONK.</span> Lower and faster.':res.hit?'<span class="ok">On the pad!</span>':'<span class="bad">Landed at '+res.landX.toFixed(1)+' m.</span>'):(res.hit?'<span class="ok">Hit at '+spd+' m/s.</span> Hits so far: '+hits.length+'.':'<span class="bad">Missed.</span> Aim where the can IS.')})}
  else{body.appendChild(el('p',{class:'lead'},'A stone drops from the top of a 20 m mast while the ship sails. Place a cup for each run, measured in metres behind (−) or ahead (+) of the mast foot.'));
   const r=el('div',{class:'row'});body.appendChild(r);slider(r,'Cup at 3 m/s',-15,15,0.5,cups[0],v=>v+' m',v=>cups[0]=v);slider(r,'Cup at 6 m/s',-15,15,0.5,cups[1],v=>v+' m',v=>cups[1]=v);
   btn(r,'DROP','primary',()=>{const d=drop();out.innerHTML=(d.c1&&d.c2)?'<span class="ok">Plop, plop. Both at the mast foot.</span> The stone keeps the ship’s speed.':'<span class="bad">Splash.</span> Where does the stone land, relative to the mast?'})}
  body.appendChild(out)});
 function upd(){shotsEl.textContent='Shots used: '+shots}
 function done(k){won[k]=1;m.mark(k);if(won.every(Boolean))win(shots<=9?3:shots<=14?2:1)}
 function fire(){shots++;upd();const mm=m.cur(),res=sim(mm);if(mm===0){res.hit=!res.clonk&&Math.abs(res.landX-30)<=1;if(res.hit)done(0)}
  if(mm===1&&res.hit){if(!hits.some(v=>Math.abs(v-spd)<0.01))hits.push(spd);if(Math.max(...hits)-Math.min(...hits)>=5)done(1)}return res}
 function drop(){shots++;upd();const r={c1:Math.abs(cups[0])<=0.5,c2:Math.abs(cups[1])<=0.5};if(r.c1&&r.c2)done(2);return r}
 m.go(0);upd();
 window.PW_TARGET={mission:()=>m.cur(),go:m.go,set(a,s){ang=a;spd=s},fire,cups(a,b){cups=[a,b]},drop,shots:()=>shots};
})();
