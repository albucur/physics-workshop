/* II.4 toy "Night Shift at the Eyepiece" (compact build).
   M1: 8 clear nights out of 20 (3 cloudy shown greyed), 4 moons with periods 1.769/3.551/7.155/16.689 d and swings 5.9/9.4/15.0/26.4 Jupiter radii.
       Tap each dot to tag it I–IV, then CHECK (all dots right).
   M2: Venus phases: lit fraction k = (1+cos α)/2, apparent size ∝ 0.277/distance; match 4 cards (one full) to 4 orbit positions.
   The moon and Venus numbers are modern values: BONUS, NOT IN THE BOOK. Hook: window.PW_SKY. */
(function(){
 const {el,btn,canvas,missions,win}=CH2, root=document.getElementById('toy-root');
 const P=[1.769,3.551,7.155,16.689],A=[5.9,9.4,15.0,26.4],PH=[0.3,1.7,4.1,2.6],NAMES=['I','II','III','IV'];
 const NIGHTS=[1,2,4,6,9,11,13,16,18,20],CLOUDY=[4,13];let tries=0,won=[0,0];
 const obs=NIGHTS.filter(n=>!CLOUDY.includes(n)).slice(0,8).map(n=>({n,dots:P.map((p,i)=>({id:i,x:A[i]*Math.sin(2*Math.PI*n/p+PH[i]),tag:-1}))}));
 // hide a moon that sits in front of / behind Jupiter (|x|<1.2)
 obs.forEach(o=>o.dots=o.dots.filter(d=>Math.abs(d.x)>=1.2));
 const VEN=[{a:170,d:0.30},{a:90,d:1.15},{a:40,d:1.55},{a:0,d:1.72}]; // α = phase angle, d = Earth–Venus distance (AU)
 let match=[-1,-1,-1,-1];const order=[2,0,3,1];
 const m=missions(root,['JUPITER’S MOONS','VENUS PHASES'],(i,body)=>{const out=el('div',{class:'out'});
  if(i===0){body.appendChild(el('p',{class:'lead'},'Each row is one night through the eyepiece. Tap a dot to cycle its tag: I, II, III, IV. Fast moons stay close; slow moons swing wide. Cloudy nights are grey.'));
   const [cv,ctx]=canvas(body,640,40*NIGHTS.length+20);
   function draw(){ctx.clearRect(0,0,640,cv.height);let row=0;NIGHTS.forEach(n=>{const y=24+row*40;ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.fillText('night '+n,6,y+4);
     if(CLOUDY.includes(n)){ctx.fillStyle='rgba(120,130,150,.35)';ctx.fillRect(70,y-12,560,24);ctx.fillStyle='#cfd6e6';ctx.fillText('cloudy',330,y+4)}
     else{const o=obs.find(o=>o.n===n);if(o){ctx.fillStyle='#ffd9a0';ctx.beginPath();ctx.arc(350,y,8,0,7);ctx.fill();o.dots.forEach(d=>{const x=350+d.x*10;ctx.fillStyle=d.tag<0?'#fff':'#3be3ff';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();if(d.tag>=0){ctx.fillStyle='#3be3ff';ctx.fillText(NAMES[d.tag],x-5,y-9)}})}}row++})}
   cv.addEventListener('click',e=>{const b=cv.getBoundingClientRect(),sx=640/b.width,px=(e.clientX-b.left)*sx,py=(e.clientY-b.top)*sx;let row=Math.round((py-24)/40);const n=NIGHTS[row];const o=obs.find(o=>o.n===n);if(!o)return;
    let best=null,bd=14;o.dots.forEach(d=>{const dd=Math.abs(350+d.x*10-px);if(dd<bd){bd=dd;best=d}});if(best){best.tag=(best.tag+1)%4;draw()}});
   draw();window.PW_SKY._draw=draw;
   btn(body,'CHECK','primary',()=>{const r=checkMoons();out.innerHTML=r.pass?'<span class="ok">All moons tracked. Four moons circling Jupiter: not everything circles the Earth.</span>':'<span class="bad">'+r.bad+' tag(s) wrong.</span>'})}
  else{body.appendChild(el('p',{class:'lead'},'Venus seen through the scope. Match each card to where Venus is in its orbit. Near us it is big and a thin crescent; far away it is small and full. Only a Venus that circles the Sun can do this.'));
   const [cv,ctx]=canvas(body,640,180);ctx.clearRect(0,0,640,180);
   order.forEach((vi,c)=>{const v=VEN[vi],k=(1+Math.cos(v.a*Math.PI/180))/2,r=Math.min(70,80*0.277/v.d);const cx=80+c*160,cy=90;
    ctx.fillStyle='#22304f';ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.fillStyle='#fff3d0';ctx.beginPath();ctx.arc(cx,cy,r,-Math.PI/2,Math.PI/2);ctx.ellipse(cx,cy,Math.abs(2*k-1)*r,r,0,Math.PI/2,-Math.PI/2,k<0.5);ctx.fill();ctx.fillStyle='#9fb4dc';ctx.fillText('card '+'ABCD'[c],cx-18,170)});
   const POS=['between Earth and Sun (closest)','beside the Sun, near side','beside the Sun, far side','behind the Sun (farthest)'];
   VEN.forEach((v,vi)=>{const r=el('div',{class:'row'});r.appendChild(el('span',null,POS[vi]+': '));const s=el('select',{style:'font-size:16px;padding:6px'});s.innerHTML='<option value="-1">pick a card</option>'+[0,1,2,3].map(c=>'<option value="'+c+'">card '+'ABCD'[c]+'</option>').join('');s.onchange=()=>match[vi]=+s.value;r.appendChild(s);body.appendChild(r)});
   btn(body,'SETTLE IT','primary',()=>{const ok=checkVenus();out.innerHTML=ok?'<span class="ok">Settled: Venus goes round the Sun.</span>':'<span class="bad">Not yet.</span> Biggest = closest = thinnest.'})}
  body.appendChild(out)});
 function done(k){won[k]=1;m.mark(k);if(won.every(Boolean))win(tries<=3?3:tries<=6?2:1)}
 function checkMoons(){tries++;let bad=0;obs.forEach(o=>o.dots.forEach(d=>{if(d.tag!==d.id)bad++}));if(!bad)done(0);return {pass:!bad,bad}}
 function checkVenus(){tries++;const ok=VEN.every((v,vi)=>order[match[vi]]===vi);if(ok)done(1);return ok}
 window.PW_SKY={tagAll(){obs.forEach(o=>o.dots.forEach(d=>d.tag=d.id));this._draw&&this._draw()},checkMoons,matchVenus(){match=VEN.map((v,vi)=>order.indexOf(vi))},checkVenus,go:m.go,won:()=>won.every(Boolean)};
 m.go(0);
})();
