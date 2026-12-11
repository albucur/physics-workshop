/* III.1 Field Test "Float Off" (BUDGET BUILD). Start 97 kg (80 + tools), v0 = -0.30 m/s (away from the handhold, 6 m behind).
   Throw i: dv = ±m·s / M_after (AWAY from the handhold = +). Arrive if v > 0 and 6/v <= 90 s; safe if v <= 0.6.
   Stars: arrive safely · keep the drill · arrive within 30 s. Tools are dragged into the queue with pointer events. Hook: window.PW_FT31. */
(function(){
 const {el,slider,btn,ft,stars}=CH3, root=document.getElementById('ft-root');
 const TOOLS={wrench:2,drill:5,toolbox:10}, NAME={wrench:'Wrench 2 kg',drill:'Drill 5 kg',toolbox:'Toolbox 10 kg'};
 let Q=[null,null,null], best=0;
 const say=el('div',{class:'vsay'});say.innerHTML='<b>VERA</b>Every throw, you get lighter. The second throw pushes harder than you think.';root.appendChild(say);
 const box=el('div',{class:'box'});root.appendChild(box);
 box.appendChild(el('p',null,'Drag tools into the throw queue (order matters). Set each throw’s direction and speed, then GO.'));
 const tray=el('div',{class:'queue',id:'ft31-tray'});box.appendChild(tray);
 const qrow=el('div',{class:'queue',id:'ft31-queue'});box.appendChild(qrow);
 const slots=[0,1,2].map(i=>{const s=el('div',{class:'slot','data-i':i});qrow.appendChild(s);return s});
 const out=el('div',{class:'out'}), sc=el('div',{class:'ftscore'});
 const ctl=[{dir:'away',speed:6},{dir:'away',speed:6},{dir:'away',speed:6}];
 function render(){tray.innerHTML='';Object.keys(TOOLS).forEach(t=>{if(Q.includes(t))return;const d=el('div',{class:'tool','data-t':t},'<b>'+NAME[t]+'</b>');tray.appendChild(d);drag(d)});
  slots.forEach((s,i)=>{s.innerHTML='';s.classList.toggle('fill',!!Q[i]);
   if(!Q[i]){s.appendChild(el('span',{class:'dim'},'THROW '+(i+1)+' · empty'));return}
   s.appendChild(el('b',null,(i+1)+'. '+NAME[Q[i]]));
   const d=el('button',{class:'btn'},ctl[i].dir==='away'?'AWAY FROM HANDHOLD':'TOWARD HANDHOLD');d.onclick=()=>{ctl[i].dir=ctl[i].dir==='away'?'toward':'away';render()};s.appendChild(d);
   slider(s,'speed',1,6,.5,ctl[i].speed,v=>v.toFixed(1)+' m/s',v=>{ctl[i].speed=v});
   const x=el('button',{class:'btn'},'remove');x.onclick=()=>{Q[i]=null;render()};s.appendChild(x)})}
 function drag(d){d.addEventListener('pointerdown',e=>{e.preventDefault();const t=d.dataset.t;const g=d.cloneNode(true);g.style.cssText='position:fixed;pointer-events:none;opacity:.85;z-index:50;width:'+d.offsetWidth+'px';document.body.appendChild(g);
  const mv=ev=>{g.style.left=(ev.clientX-40)+'px';g.style.top=(ev.clientY-20)+'px'};mv(e);
  const up=ev=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);g.remove();
   const hit=slots.findIndex(s=>{const b=s.getBoundingClientRect();return ev.clientX>=b.left&&ev.clientX<=b.right&&ev.clientY>=b.top&&ev.clientY<=b.bottom});
   const i=hit>=0?hit:Q.indexOf(null);if(i>=0){Q[i]=t;render()}};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up)})}
 function queue(list){Q=[null,null,null];(list||[]).slice(0,3).forEach((q,i)=>{Q[i]=q.tool;ctl[i]={dir:q.dir||'away',speed:q.speed||6}});render()}
 function go(){let M=97,v=-.30,toward=false;Q.forEach((t,i)=>{if(!t)return;const m=TOOLS[t],Ma=M-m;const dv=m*ctl[i].speed/Ma;v+=ctl[i].dir==='away'?dv:-dv;if(ctl[i].dir==='toward')toward=true;M=Ma});
  const arrive=v>0&&6/v<=90, safe=arrive&&v<=.6, t=v>0?6/v:Infinity;
  let s=0;if(safe){s=1;if(!Q.includes('drill'))s++;if(t<=30)s++}
  let msg;if(v<=0)msg='<span class="bad">Still drifting away at '+(-v).toFixed(2)+' m/s: wrong direction?</span>';
  else if(!arrive)msg='<span class="bad">Air ran out at '+(6-v*90).toFixed(1)+' m.</span>';
  else msg='Arrived in '+t.toFixed(0)+' s at '+v.toFixed(2)+' m/s. '+(safe?'<span class="ok">Clean grab.</span>':'<span class="bad">Too fast: the wrist guard took it.</span>');
  out.innerHTML=msg;
  if(toward)say.innerHTML='<b>VERA</b>You threw it at the handhold. Like hitting the brakes to go faster.';
  else if(s===3)say.innerHTML='<b>VERA</b>You kept the drill. The station says thanks. I say: barely.';
  best=Math.max(best,s);if(s)ft(s);sc.textContent='Field score: '+stars(best);return {v,t,safe,stars:s}}
 const r=el('div',{class:'row'});box.appendChild(r);btn(r,'GO','primary',go);btn(r,'NEW ATTEMPT','',()=>queue([]));
 box.appendChild(out);root.appendChild(sc);render();sc.textContent='Field score: '+stars(0);
 window.PW_FT31={queue,go,stars:()=>best};
})();
