/* II.1 toy "Fit the Planet" (compact build). M1 fit a string ellipse to Tycho's 12 noisy dots (mean error ≤ 8 px);
   M2 forecast where the planet is a quarter-year later (equal areas, ±5% of an orbit); M3 Rock X at 2.8 AU: T = 2.8^1.5 = 4.685 yr (±4%).
   Hook: window.PW_ORBIT. */
(function(){
 const {el,slider,btn,canvas,missions,win}=CH2, root=document.getElementById('toy-root');
 const W=640,H=420,S=150, A=1.0, E=0.35;                    // true orbit: a=1 (150 px), e=0.35, Sun at focus (320,210)
 const cx0=320,cy0=210;
 function kepler(M){let Ea=M;for(let i=0;i<30;i++)Ea=Ea-(Ea-E*Math.sin(Ea)-M)/(1-E*Math.cos(Ea));return Ea}
 function posAt(frac){const Ea=kepler(2*Math.PI*frac);return [A*(Math.cos(Ea)-E),A*Math.sqrt(1-E*E)*Math.sin(Ea)]}
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const dots=[...Array(12)].map((_,i)=>{const p=posAt(i/12);return [p[0]*S+(rnd()-.5)*8,p[1]*S+(rnd()-.5)*8]});
 const st={pin:0,len:2.0,won:[false,false,false],tries:0,fore:0};
 function ellipseErr(){const c=st.pin/2, a=st.len/2; if(a<=Math.abs(c)+.01)return 999; // foci at 0 and -pin (AU), string length = 2a
  let e=0;dots.forEach(([x,y])=>{const X=x/S,Y=y/S;const r1=Math.hypot(X,Y),r2=Math.hypot(X+st.pin,Y);e+=Math.abs(r1+r2-2*a)*S/2});return e/12}
 function draw(ctx,extra){ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(cx0,cy0);
  ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();
  ctx.fillStyle='#3be3ff';ctx.beginPath();ctx.arc(-st.pin*S,0,6,0,7);ctx.fill();
  const a=st.len/2,c=st.pin/2;if(a>c){const b=Math.sqrt(a*a-c*c);ctx.strokeStyle='rgba(255,184,74,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(-c*S,0,a*S,b*S,0,0,7);ctx.stroke()}
  ctx.fillStyle='#fff';dots.forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,3.5,0,7);ctx.fill()});
  extra&&extra(ctx);ctx.restore()}
 const m=missions(root,['FIT','FORECAST','ROCK X'],(i,body)=>{
  if(i===0){const [cv,ctx]=canvas(body,W,H);const r=el('div',{class:'row'});body.appendChild(r);
   const out=el('div',{class:'out'});
   const p=slider(r,'Second pin',0,1.2,0.01,st.pin,v=>v.toFixed(2)+' AU',v=>{st.pin=v;draw(ctx)});
   const L=slider(r,'String loop',1.2,3.2,0.01,st.len,v=>v.toFixed(2)+' AU',v=>{st.len=v;draw(ctx)});
   btn(body,'CHECK FIT','primary',()=>check(out));body.appendChild(out);draw(ctx)}
  if(i===1){const [cv,ctx]=canvas(body,W,H);const r=el('div',{class:'row'});body.appendChild(r);const out=el('div',{class:'out'});
   const g=slider(r,'Where is it after a quarter-year? (° round the Sun from the near point)',0,359,1,st.fore,v=>v+'°',v=>{st.fore=v;const t=v*Math.PI/180;draw(ctx,c=>{c.strokeStyle='#5dffb0';c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(t)*260,-Math.sin(t)*260);c.stroke()})});
   body.appendChild(el('p',{class:'lead'},'The planet starts at the near point (right of the Sun). Equal areas in equal times: near the Sun it hurries.'));
   btn(body,'FORECAST','primary',()=>{const f=forecast(st.fore);out.innerHTML=f.pass?'<span class="ok">On the money.</span> True position '+f.truth.toFixed(0)+'°.':'<span class="bad">Off by '+f.pct.toFixed(1)+'% of an orbit.</span> Close to the Sun it moves faster.'});body.appendChild(out)}
  if(i===2){const r=el('div',{class:'row'});body.appendChild(el('p',{class:'lead'},'Earth: 1 AU, 1 year. Rock X: 2.8 AU from the Sun. How many years for one lap? (Kepler’s third: period² grows like distance³.)'));
   body.appendChild(r);const inp=el('input',{type:'number',step:'0.01',min:'0',id:'rockx'});r.appendChild(inp);const out=el('div',{class:'out'});
   btn(r,'LOCK PERIOD','primary',()=>{const ok=rockX(+inp.value);out.innerHTML=ok?'<span class="ok">Locked: '+(+inp.value).toFixed(2)+' years.</span>':'<span class="bad">The rock disagrees.</span>'});body.appendChild(out)}
 });
 function finishIf(){if(st.won.every(Boolean)){const s=st.tries<=4?3:st.tries<=8?2:1;win(s);root.querySelector('.out')}}
 function check(out){st.tries++;const e=ellipseErr();const pass=e<=8;if(pass){st.won[0]=true;m.mark(0);finishIf()}
  if(out)out.innerHTML=pass?'<span class="ok">Fit! Average miss '+e.toFixed(1)+' px.</span> The orbit is an ellipse, Sun at one pin.':'<span class="bad">Average miss '+(e>900?'∞':e.toFixed(1))+' px.</span> Move the second pin or change the loop.';return {pass,bad:e}}
 function forecast(deg){st.tries++;const p=posAt(.25);let truth=Math.atan2(p[1],p[0])*180/Math.PI;if(truth<0)truth+=360;let d=Math.abs(deg-truth);d=Math.min(d,360-d);const pct=d/3.6;const pass=pct<=5;if(pass){st.won[1]=true;m.mark(1);finishIf()}return {pct,pass,truth}}
 function rockX(T){st.tries++;const ok=Math.abs(T-Math.pow(2.8,1.5))/Math.pow(2.8,1.5)<=0.04;if(ok){st.won[2]=true;m.mark(2);finishIf()}return ok}
 m.go(0);
 window.PW_ORBIT={setPin2(x){st.pin=x},setString(l){st.len=l},check:()=>check(null),truth:()=>({a:A,e:E,F2:-2*A*E}),forecast:(r,deg)=>forecast(deg),rockX,won:()=>st.won.every(Boolean)};
})();
