/* III.3 Field Test "Tide Forensics" (CASE FILE + DEBUG). Daily high water, days 1–30:
   H(d) = 2.00 + 0.46·cos(4π(d − 3.2)/29.53) + noise (uniform ±0.04 m, fixed seed), storm surge +0.40 m on day 22.
   Springs 3.2 and 18.0, neaps 10.6 and 25.4, next spring 32.7. Stars: all four marks ±1 day · storm day 22 flagged (wrong flag loses it) · forecast ±1 day.
   Hook: window.PW_FT33={mark(type,day),flag(day),forecast(day),check(),stars}. */
(function(){
 const {el,slider,btn,canvas,ft,stars}=CH3, root=document.getElementById('ft-root');
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const D=Array.from({length:30},(_,i)=>{const d=i+1;return 2+.46*Math.cos(4*Math.PI*(d-3.2)/29.53)+(rnd()*.08-.04)+(d===22?.4:0)});
 const TS=[3.2,18.0],TN=[10.6,25.4],NEXT=32.7;
 const st={spring:[],neap:[],storm:null,fc:35,mode:'spring',best:0};
 const box=el('div',{class:'box'});root.appendChild(box);
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Highs bunch up twice a month. Find the bunches.';
 const r=el('div',{class:'row'});box.appendChild(r);
 const modes={spring:'SPRING (2)',neap:'NEAP (2)',storm:'FLAG AS STORM (1)'};const mb={};
 Object.keys(modes).forEach(k=>{mb[k]=btn(r,modes[k],k===st.mode?'on':'',()=>{st.mode=k;Object.keys(mb).forEach(j=>mb[j].classList.toggle('on',j===k))})});
 btn(r,'CLEAR','',()=>{st.spring=[];st.neap=[];st.storm=null;draw()});
 const W=900,H=340,BW=30,y0=300,S=220;const [cv,ctx]=canvas(box,W,H);
 function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle='#9fb4dc';ctx.font='12px sans-serif';ctx.textAlign='center';
  for(let i=0;i<30;i++){const d=i+1,v=D[i],bh=(v-1.3)*S;let c='#3be3ff';if(st.spring.includes(d))c='#5dffb0';if(st.neap.includes(d))c='#ffb84a';if(st.storm===d)c='#ff5a5a';
   ctx.fillStyle=c;ctx.fillRect(i*BW+3,y0-bh,BW-6,bh);ctx.fillStyle='#9fb4dc';ctx.fillText(d,i*BW+BW/2,y0+16);
   const tag=st.spring.includes(d)?'S':st.neap.includes(d)?'N':st.storm===d?'⚡':'';if(tag){ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.fillText(tag,i*BW+BW/2,y0-bh-6);ctx.font='12px sans-serif'}}
  ctx.textAlign='left';ctx.fillText('daily high water (m) · bars start at 1.3 m',6,14)}
 function mark(type,day){day=Math.round(day);if(type==='storm'){st.storm=st.storm===day?null:day}else{const a=st[type];const o=type==='spring'?st.neap:st.spring;const j=o.indexOf(day);if(j>=0)o.splice(j,1);
  const i=a.indexOf(day);if(i>=0)a.splice(i,1);else{a.push(day);if(a.length>2)a.shift()}}draw()}
 cv.addEventListener('pointerdown',ev=>{const b=cv.getBoundingClientRect(),x=(ev.clientX-b.left)*W/b.width;const d=Math.floor(x/BW)+1;if(d>=1&&d<=30)mark(st.mode,d)});
 const r2=el('div',{class:'row'});box.appendChild(r2);const fs=slider(r2,'Forecast: next spring on day',30,40,.1,st.fc,v=>v.toFixed(1),v=>st.fc=v);fs.input.style.minWidth='300px';
 btn(r2,'CHECK','primary',()=>check());const out=el('div',{class:'out'});box.appendChild(out);box.appendChild(say);const sc=el('p',{class:'readout'});root.appendChild(sc);
 const near=(a,T)=>a.length===2&&[...a].sort((x,y)=>x-y).every((v,i)=>Math.abs(v-T[i])<=1);
 function check(){const s1=near(st.spring,TS)&&near(st.neap,TN),s2=st.storm===22,s3=Math.abs(st.fc-NEXT)<=1;const s=(s1?1:0)+(s2?1:0)+(s3?1:0);
  const f=a=>a.length?[...a].sort((x,y)=>x-y).join(', '):'–';let t='Springs '+f(st.spring)+' · Neaps '+f(st.neap)+' · Storm: '+(st.storm?'day '+st.storm:'none')+' · Next spring: day '+st.fc.toFixed(1)+' (true '+NEXT+'). ';
  if(s===3)t+='<span class="ok">The sea keeps a calendar. You read it.</span>';else if(!s2)t+='<span class="bad">A storm isn\u2019t the Moon. Day 22 is weather.</span>';else t+='<span class="bad">Springs come about every 15 days. Count on from the last one.</span>';
  out.innerHTML=t;if(!s2)say.innerHTML='<b>VERA</b>If the Moon caused day 22, it would have caused day 21 and 23 too.';
  st.best=Math.max(st.best,s);if(s)ft(s);sc.textContent='Field score: '+stars(st.best);return {stars:s}}
 draw();sc.textContent='Field score: '+stars(0);
 window.PW_FT33={mark,flag:d=>mark('storm',d),forecast:d=>fs.set(d),check,stars:()=>st.best,data:D};
})();
