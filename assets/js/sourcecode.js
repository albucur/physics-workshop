/* SOURCE CODE engine: KaTeX rendering, unlock rule, card detail with tap-a-symbol legend, MATH TOOL pop-ups (sine; cos/tan can be added to TOOLS),
   and the "LAW DECRYPTED" hologram on lesson pages. Needs: katex.min.js, store.js, (admin.js), sourcecode-data.js. Never writes progress. */
(function(){
 const here=(document.currentScript&&document.currentScript.src)||'';
 const ROOT=here.replace(/assets\/js\/sourcecode\.js(\?.*)?$/,'');
 const R8=['','I','II','III','IV','V','VI','VII','VIII'];
 const MAC={'\\S':'\\htmlClass{s-#1}{#2}','\\Sin':'\\htmlClass{t-sin}{\\sin}'};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function tex(el,src,display){
  try{katex.render(src,el,{displayMode:!!display,throwOnError:false,strict:'ignore',macros:Object.assign({},MAC),trust:c=>c.command==='\\htmlClass'})}
  catch(e){el.textContent=src}
  return el;
 }
 function texHTML(src,display){const s=document.createElement('span');tex(s,src,display);return s.innerHTML}
 /* inline math in prose: $...$ */
 function prose(t){return esc(t).replace(/\$([^$]+)\$/g,(m,x)=>texHTML(x.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"'),false))}
 function lessonDone(p,n,k){const c=((p&&p.ch)||{})[n]||{};return n===1&&k===1?!!c.built:!!(c.subs||{})[k]}
 function unlocked(c,p){if(window.PW_ADMIN)return true;return lessonDone(p||PW_STORE.get(),c.ch,c.sub)}
 const KIND={law:'LAW',prop:'PROPOSITION',dep:'DEPRECATED'};

 /* ---------- MATH TOOLS (reusable). Each tool: {title, def (tex), body(root) -> builds the interactive part} ---------- */
 const TOOLS={};
 TOOLS.sin={title:'sine',fn:Math.sin,def:'\\sin\\theta=\\dfrac{\\htmlClass{mt-opp}{\\text{opposite}}}{\\htmlClass{mt-hyp}{\\text{hypotenuse}}}',
  line:'Lean a ladder of length 1 at angle \u03b8: sin \u03b8 is how high it reaches. Flat (0\u00b0) gives 0, straight up (90\u00b0) gives 1, and sin 30\u00b0 = 0.5.',
  sides:['opp','hyp']};
 /* cos / tan later: same triangle, sides ['adj','hyp'] / ['opp','adj'] */
 function mathTool(name){
  const T=TOOLS[name];if(!T)return;
  closeTool();
  const d=document.createElement('div');d.id='sc-tool';d.setAttribute('role','dialog');d.setAttribute('aria-label','Math tool: '+T.title);
  d.innerHTML='<div class="box"><div class="hd2">MATH TOOL: '+esc(T.title)+'</div>'+
   '<svg viewBox="0 0 320 210" class="tri" aria-label="Right triangle with angle theta">'+
   '<polygon class="fill" points=""/><line class="adj"/><line class="opp"/><line class="hyp"/><path class="arc"/><rect class="sq" width="12" height="12"/>'+
   '<text class="lt"></text><text class="lo">opposite</text><text class="lh">hypotenuse</text><text class="la">adjacent</text>'+
   '<circle class="hdl" r="16"/><circle class="hdl2" r="6"/></svg>'+
   '<div class="eqd"></div><div class="val" aria-live="polite"></div>'+
   '<label class="sl">angle <input type="range" min="0" max="90" step="1" value="30" aria-label="Angle in degrees"></label>'+
   '<p class="int">'+esc(T.line)+'</p><div class="row"><button class="btn" type="button">CLOSE</button></div></div>';
  document.body.appendChild(d);
  tex(d.querySelector('.eqd'),T.def,true);
  const svg=d.querySelector('svg'),inp=d.querySelector('input'),q=s=>svg.querySelector(s);
  const A=[40,180],LEN=230;let deg=30;
  function draw(){
   const r=deg*Math.PI/180,B=[A[0]+LEN*Math.cos(r),A[1]],C=[A[0]+LEN*Math.cos(r),A[1]-LEN*Math.sin(r)];
   const set=(el,a,b)=>{el.setAttribute('x1',a[0]);el.setAttribute('y1',a[1]);el.setAttribute('x2',b[0]);el.setAttribute('y2',b[1])};
   set(q('.adj'),A,B);set(q('.opp'),B,C);set(q('.hyp'),A,C);
   q('.fill').setAttribute('points',[A,B,C].map(p=>p.join(',')).join(' '));
   const ar=40;q('.arc').setAttribute('d','M'+(A[0]+ar)+','+A[1]+' A'+ar+','+ar+' 0 0 0 '+(A[0]+ar*Math.cos(r))+','+(A[1]-ar*Math.sin(r)));
   const sq=q('.sq');sq.setAttribute('x',B[0]-12);sq.setAttribute('y',B[1]-12);sq.style.display=deg>3&&deg<87?'':'none';
   const lt=q('.lt');lt.setAttribute('x',A[0]+48);lt.setAttribute('y',A[1]-8);lt.textContent='\u03b8 = '+deg+'\u00b0';
   const lo=q('.lo');lo.setAttribute('x',B[0]+8);lo.setAttribute('y',(B[1]+C[1])/2+4);
   const lh=q('.lh');lh.setAttribute('x',(A[0]+C[0])/2-70);lh.setAttribute('y',(A[1]+C[1])/2-10);
   const la=q('.la');la.setAttribute('x',(A[0]+B[0])/2-28);la.setAttribute('y',A[1]+20);
   ['.hdl','.hdl2'].forEach(s=>{q(s).setAttribute('cx',C[0]);q(s).setAttribute('cy',C[1])});
   const v=T.fn(r);
   d.querySelector('.val').innerHTML='<span class="mt-hyp">hypotenuse 1.00</span> \u00b7 <span class="mt-opp">opposite '+Math.sin(r).toFixed(2)+'</span> \u2192 '+texHTML('\\'+name+'\\,'+deg+'^{\\circ}='+v.toFixed(2),false);
   inp.value=deg;
  }
  function fromPt(e){const b=svg.getBoundingClientRect(),x=(e.clientX-b.left)*320/b.width,y=(e.clientY-b.top)*210/b.height;
   deg=Math.max(0,Math.min(90,Math.round(Math.atan2(A[1]-y,x-A[0])*180/Math.PI)));draw()}
  let drag=false;
  svg.addEventListener('pointerdown',e=>{drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}fromPt(e);e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(drag)fromPt(e)});
  ['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>drag=false));
  inp.addEventListener('input',()=>{deg=+inp.value;draw()});
  d.querySelector('button').onclick=closeTool;d.addEventListener('click',e=>{if(e.target===d)closeTool()});
  draw();
 }
 function closeTool(){const o=document.getElementById('sc-tool');if(o)o.remove()}

 /* ---------- scroll only where needed: toggle .more on the host when the scroller overflows (owner, v11) ---------- */
 function fitHint(sc,host){if(!sc)return;
  const upd=()=>{const over=sc.scrollHeight>sc.clientHeight+2;host.classList.toggle('scrolls',over);host.classList.toggle('more',over&&sc.scrollTop+sc.clientHeight<sc.scrollHeight-6)};
  sc.addEventListener('scroll',upd,{passive:true});
  if(window.ResizeObserver){const ro=new ResizeObserver(upd);ro.observe(sc);[...sc.children].forEach(ch=>ro.observe(ch))}
  window.addEventListener('resize',upd);requestAnimationFrame(upd);setTimeout(upd,300);return upd}

 /* ---------- card detail with tap-a-symbol legend ---------- */
 function hi(root,key){
  root.querySelectorAll('.on-sym').forEach(e=>e.classList.remove('on-sym'));
  if(!key)return;
  root.querySelectorAll('.s-'+key+',[data-k="'+key+'"]').forEach(e=>e.classList.add('on-sym'));
  const m=root.querySelector('.symmsg');const s=(root._card.sym||[]).find(x=>x[0]===key);
  if(m&&s)m.innerHTML=texHTML(s[1])+' <b>'+esc(s[2])+'</b>'+(s[3]?' <span class="u">unit: '+prose(s[3])+'</span>':'');
 }
 function detail(c,box){
  box._card=c;
  const bon=c.bonus?'<div class="bonus">BONUS, NOT IN THE BOOK: '+prose(c.bonus)+'</div>':'';
  box.innerHTML='<div class="dtop"><div class="dh"><span class="kind k-'+c.kind+'">'+KIND[c.kind]+'</span><span class="tp">'+esc(c.topic)+' \u00b7 '+R8[c.ch]+'.'+c.sub+'</span></div>'+
   '<h2>'+esc(c.title)+'</h2>'+(c.kind==='dep'?'<div class="stamp">DEPRECATED</div>':'')+'</div><div class="dbody">'+
   '<p class="plain">'+prose(c.plain)+'</p>'+
   (c.eq?'<div class="eq" role="group" aria-label="Equation, tap a symbol"></div>':'')+
   ((c.sym&&c.sym.length)||(c.tools&&c.tools.length)?'<div class="leg">'+(c.sym||[]).map(s=>'<button type="button" class="chip" data-k="'+esc(s[0])+'"></button>').join('')+
     (c.tools||[]).map(t=>'<button type="button" class="chip tool" data-tool="'+t+'">'+texHTML('\\'+t)+' <small>what is it?</small></button>').join('')+'</div><div class="symmsg">Tap a symbol to see what it means.</div>':'')+
   '<h3>WORKED EXAMPLE</h3><p>'+prose(c.ex)+'</p>'+
   '<h3>WHO &amp; WHEN</h3><p>'+prose(c.who)+' \u00b7 '+esc(c.when)+'</p>'+
   '<h3>'+(c.kind==='dep'?'PATCHED BY':'LIMITS / PATCHED LATER')+'</h3><p>'+prose(c.limits)+'</p>'+bon+'</div><div class="morehint" aria-hidden="true">MORE BELOW ▾</div>';
  if(c.eq)tex(box.querySelector('.eq'),c.eq,true);
  box.querySelectorAll('.chip[data-k]').forEach(b=>{const s=c.sym.find(x=>x[0]===b.dataset.k);b.innerHTML=texHTML(s[1]);b.setAttribute('aria-label',s[2]);b.onclick=()=>hi(box,b.dataset.k)});
  box.querySelectorAll('.chip.tool').forEach(b=>b.onclick=()=>mathTool(b.dataset.tool));
  const eq=box.querySelector('.eq');
  if(eq)eq.addEventListener('click',e=>{const t=e.target.closest('.t-sin');if(t){mathTool('sin');return}
   const s=e.target.closest('[class*="s-"]');if(!s)return;const k=[...s.classList].find(x=>x.indexOf('s-')===0);if(k)hi(box,k.slice(2))});
  fitHint(box.querySelector('.dbody'),box);
  return box;
 }

 /* ---------- "LAW DECRYPTED" hologram on lesson pages ---------- */
 function lessonKey(){const m=location.pathname.match(/chapters\/ch(\d)\/f(\d)\//);return m?[+m[1],+m[2]]:null}
 function decrypted(n,k){
  const cards=PW_SC.filter(c=>c.ch===n&&c.sub===k);if(!cards.length)return;
  const o=document.createElement('div');o.id='sc-holo';o.setAttribute('role','dialog');o.setAttribute('aria-label','Law decrypted');
  o.innerHTML='<div class="holo"><div class="scan"></div><div class="hd1">LAW DECRYPTED</div><div class="sub">'+cards.length+' new file'+(cards.length>1?'s':'')+' for SOURCE CODE</div>'+
   '<div class="hbody"><div class="mini"></div><p class="vera"><b>VERA</b>'+esc((PW_SC_VERA||{})[n+'.'+k]||'Decrypted.')+'</p></div><div class="morehint" aria-hidden="true">MORE BELOW ▾</div>'+
   '<div class="row"><a class="btn" href="'+ROOT+'source/index.html?from=ch'+n+'/f'+k+'">OPEN SOURCE CODE</a><button class="btn primary" type="button" id="sc-file">FILE IT</button></div></div>';
  document.body.appendChild(o);
  const mini=o.querySelector('.mini');
  cards.forEach(c=>{const d=document.createElement('div');d.className='mc k-'+c.kind;d.innerHTML='<span class="kind k-'+c.kind+'">'+KIND[c.kind]+'</span><b>'+esc(c.title)+'</b><div class="me"></div>';
   if(c.eq)tex(d.querySelector('.me'),c.eq,false);else d.querySelector('.me').innerHTML='<i>'+prose(c.plain)+'</i>';mini.appendChild(d)});
  fitHint(o.querySelector('.hbody'),o.querySelector('.holo'));
  const lock=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
  const unlock=()=>{document.documentElement.style.overflow=lock};
  o.querySelector('#sc-file').onclick=()=>{
   const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
   unlock();if(rm){o.remove();return}
   o.classList.add('fly');setTimeout(()=>o.remove(),750)};
 }
 function watch(){
  const lk=lessonKey();if(!lk||!window.PW_STORE)return;
  let was=lessonDone(PW_STORE.get(),lk[0],lk[1]);
  window.addEventListener('pw-built',()=>{setTimeout(()=>{const now=lessonDone(PW_STORE.get(),lk[0],lk[1]);if(now&&!was)decrypted(lk[0],lk[1]);was=now},0)});
 }

 /* ---------- styles + scramble for locked cards ---------- */
 function scramble(seed,n){const G='ΣΔΛΞΠΦΨΩ01#%&∫∂∇≈≠±√';let s='',x=seed;for(let i=0;i<n;i++){x=(x*16807)%2147483647;s+=G[x%G.length]}return s}
 function css(){if(document.getElementById('sc-css'))return;
  [['sc-katex','assets/vendor/katex/katex.min.css'],['sc-css','assets/css/sourcecode.css']].forEach(([id,h])=>{const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href=ROOT+h;document.head.appendChild(l)})}
 css();
 window.PW_SCX={fitHint,tex,texHTML,prose,unlocked,lessonDone,detail,mathTool,closeTool,TOOLS,decrypted,scramble,KIND,R8,ROOT};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
