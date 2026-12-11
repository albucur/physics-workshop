/* III.5 Field Test "Telescope Triage" (DEBUG). Numbers are BONUS DATA; the two-glass idea is in the book.
   Lens power P = 1/f (D). Δf (mm) = 1000·|P1/60 + P2/30| / (P1 + P2)²; need total 1.00 ± 0.05 D and Δf < 0.5 mm. Solution crown +2.0, flint −1.0.
   Route A mirror: curved mirror + flat mirror + eyepiece + tube (10 credits, Δf = 0). Route B: crown + flint + eyepiece + tube (9 credits).
   Stars: ★ clean star within budget · ★ route B solved · ★ both routes, each on its first test. Hook: window.PW_FT35={add,remove,lens,test,stars}. */
(function(){
 const {el,slider,btn,ft,stars}=CH3, root=document.getElementById('ft-root');
 const P={curved:['CURVED MIRROR',5],flat:['FLAT MIRROR',2],eye:['EYEPIECE',2],crown:['CROWN LENS',3],flint:['FLINT LENS',3],tube:['TUBE',1]};
 const st={bay:[],crown:1.0,flint:-.5,tA:0,tB:0,okA:false,okB:false,firstA:false,firstB:false,best:0};
 const box=el('div',{class:'box'});root.appendChild(box);
 box.appendChild(el('p',{class:'small'},'Drag parts into the scope bay (or tap them). Tap a part in the bay to take it out. Lens numbers are <span class="badge-bonus">BONUS DATA</span>'));
 const shelf=el('div',{class:'tiles parts'});box.appendChild(shelf);const bay=el('div',{class:'bay',id:'ft35-bay'});box.appendChild(bay);const meter=el('p',{class:'readout'});box.appendChild(meter);
 Object.keys(P).forEach(k=>{const b=el('button',{class:'tile','data-p':k},'<b>'+P[k][0]+'</b><span>'+P[k][1]+' credits</span>');shelf.appendChild(b);
  b.style.touchAction='none';b.addEventListener('pointerdown',ev=>{ev.preventDefault();const x0=ev.clientX,y0=ev.clientY;let g=null;
   const mv=e=>{if(!g&&Math.hypot(e.clientX-x0,e.clientY-y0)>8){g=b.cloneNode(true);g.style.cssText='position:fixed;pointer-events:none;opacity:.85;z-index:50;width:'+b.offsetWidth+'px';document.body.appendChild(g)}if(g){g.style.left=(e.clientX-40)+'px';g.style.top=(e.clientY-20)+'px'}};
   const up=e=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);if(g){g.remove();const r=bay.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)add(k)}else add(k)};
   document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up)})});
 const sl=el('div',{class:'row'});box.appendChild(sl);
 const cs=slider(sl,'Crown',.5,3,.1,st.crown,v=>'+'+v.toFixed(1)+' D',v=>st.crown=v),fs=slider(sl,'Flint',-2,0,.1,st.flint,v=>v.toFixed(1)+' D',v=>st.flint=v);
 const cv=el('canvas',{class:'cv',width:420,height:200});const r=el('div',{class:'row'});box.appendChild(r);btn(r,'TEST ON STAR','primary',()=>test());box.appendChild(cv);
 const out=el('div',{class:'out'}),say=el('div',{class:'vsay'}),sc=el('p',{class:'readout'});box.appendChild(out);box.appendChild(say);root.appendChild(sc);
 say.innerHTML='<b>VERA</b>The flint spreads colours twice as hard. You only need half as much of it.';
 const cost=()=>st.bay.reduce((s,k)=>s+P[k][1],0);
 function render(){bay.innerHTML='<b>SCOPE BAY</b>'+(st.bay.length?'':' <span class="small">empty</span>');st.bay.forEach((k,i)=>{const t=el('button',{class:'chip'},P[k][0]+' ✕');t.onclick=()=>remove(k);bay.appendChild(t)});
  meter.textContent='BUDGET '+cost()+'/10 credits';sl.style.display=(st.bay.includes('crown')||st.bay.includes('flint'))?'':'none'}
 function add(k){if(!st.bay.includes(k))st.bay.push(k);render();return st.bay}
 function remove(k){st.bay=st.bay.filter(x=>x!==k);render();return st.bay}
 function lens(c,f){if(c!=null)cs.set(c);if(f!=null)fs.set(f)}
 function star(df){const x=cv.getContext('2d');x.fillStyle='#03060d';x.fillRect(0,0,420,200);const s=Math.min(40,df*2);
  if(s>.5){x.fillStyle='rgba(255,150,40,.5)';x.beginPath();x.arc(210-s/3,100,10+s,0,7);x.fill();x.fillStyle='rgba(60,120,255,.5)';x.beginPath();x.arc(210+s/3,100,10+s*.8,0,7);x.fill()}
  x.fillStyle='#fff';x.beginPath();x.arc(210,100,6,0,7);x.fill()}
 function test(){const b=st.bay,c=cost(),has=k=>b.includes(k);let route=null,df=null,f=null,ok=false,t;
  const mir=has('curved')&&has('flat')&&has('eye')&&has('tube'),lns=(has('crown')||has('flint'))&&has('eye')&&has('tube');
  if(c>10)t='<span class="bad">Over budget.</span>';
  else if(mir){route='A';df=0;f=1000;ok=true}
  else if(lns){route=has('crown')&&has('flint')?'B':'single';const P1=has('crown')?st.crown:0,P2=has('flint')?st.flint:0,Pt=P1+P2;
   if(Pt<=0){t='<span class="bad">No focus: the lenses cancel out.</span>'}else{df=1000*Math.abs(P1/60+P2/30)/(Pt*Pt);f=1000/Pt;ok=Math.abs(Pt-1)<=.05&&df<.5}}
  else t='<span class="bad">The scope needs an eyepiece, a tube and something to focus the light.</span>';
  if(df!=null){star(df);t='Fringe spread '+df.toFixed(1)+' mm · focal length '+Math.round(f)+' mm · '+c+'/10 credits. ';
   if(ok)t+=route==='B'?'<span class="ok">Clean star. Two glasses, colour errors cancelled. Newton said impossible. Patch shipped after his death.</span>':'<span class="ok">Clean star.</span>';
   else if(Math.abs(1000/f-1)>.05&&df<.5)t+='<span class="bad">Colours fixed, but the focal length is off: total power should be 1.0 D.</span>';else t+='<span class="bad">Still fringed: the flint must cancel the crown\u2019s colours, not its power.</span>'}
  if(route==='A'){st.tA++;if(ok&&!st.okA){st.okA=true;st.firstA=st.tA===1}}if(route==='B'){st.tB++;if(ok&&!st.okB){st.okB=true;st.firstB=st.tB===1}}
  const s=((st.okA||st.okB)?1:0)+(st.okB?1:0)+(st.okA&&st.okB&&st.firstA&&st.firstB?1:0);if(s>st.best){st.best=s;ft(s)}
  if(st.best===3)say.innerHTML='<b>VERA</b>Mirror or two lenses. Newton was right about one.';
  out.innerHTML=t;sc.textContent='Field score: '+stars(st.best);return {df,f,credits:c,ok,route}}
 render();star(16.7);sc.textContent='Field score: '+stars(0);
 window.PW_FT35={add,remove,lens,test,stars:()=>st.best};
})();
