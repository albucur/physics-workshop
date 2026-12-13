if(window.PW_GAMOW_CAMEO===undefined)window.PW_GAMOW_CAMEO=true;
/* Chapter VIII shared helpers (v25 copy of ch7lib.js; win() also flips game.complete) */
/* Chapter VII shared helpers (copy of ch6lib.js + speaker g / Geo glitch) (copy of ch5lib.js) (copy of ch4lib.js) (generalised copy of ch2lib.js) + page logic (tabs, story, part card, stars). Each fN/index.html sets window.CH8_K. */
window.CH8=(function(){
 const K=()=>window.CH8_K;
 function el(tag,attrs,html){const e=document.createElement(tag);if(attrs)for(const a in attrs)e.setAttribute(a,attrs[a]);if(html!=null)e.innerHTML=html;return e}
 function win(stars){const k=K();PW_STORE.sub(8,k);PW_STORE.best(8,'toy',k,stars);if(PW_STORE.markComplete)PW_STORE.markComplete();window.dispatchEvent(new CustomEvent('pw-built'))}
 function ft(stars){const k=K();PW_STORE.best(8,'ft',k,stars);window.dispatchEvent(new CustomEvent('pw-ft'))}
 function slider(parent,label,min,max,step,val,fmt,on){const L=el('label');L.innerHTML=label+' ';const r=el('input',{type:'range',min,max,step,value:val});const v=el('span',{class:'val'});
  const upd=()=>{v.textContent=fmt(+r.value);on&&on(+r.value)};r.addEventListener('input',upd);L.appendChild(r);L.appendChild(v);parent.appendChild(L);upd();
  return {get:()=>+r.value,set(x){r.value=x;upd()},input:r}}
 function btn(parent,txt,cls,fn){const b=el('button',{class:'btn '+(cls||'')},txt);b.onclick=fn;parent.appendChild(b);return b}
 function canvas(parent,w,h){const c=el('canvas',{class:'cv',width:w,height:h});parent.appendChild(c);return [c,c.getContext('2d')]}
 function missions(root,names,build){const bar=el('div',{class:'mtabs'});root.appendChild(bar);const body=el('div');root.appendChild(body);let cur=0;const bs=names.map((n,i)=>{const b=el('button',null,'M'+(i+1)+' · '+n);b.onclick=()=>go(i);bar.appendChild(b);return b});
  function go(i){cur=i;bs.forEach((b,j)=>b.classList.toggle('on',j===i));body.innerHTML='';build(i,body)}
  return {go,mark(i){bs[i].classList.add('ok')},cur:()=>cur}}
 function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
 function page(){
  const $=id=>document.getElementById(id),k=K();
  const tabs=[...document.querySelectorAll('.tab')];
  function show(name){tabs.forEach(t=>t.classList.toggle('on',t.dataset.s===name));document.querySelectorAll('.sec').forEach(s=>s.hidden=(s.id!=='s-'+name));history.replaceState(null,'','#'+name);window.scrollTo(0,0)}
  tabs.forEach(t=>t.onclick=()=>show(t.dataset.s));
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
  const grid=$('panels'),WHO={n:'',a:'AVRAM',v:'VERA',g:'GEO (HOLO)'};const CAMEO=window.PW_GAMOW_CAMEO!==false;
  (window['CH8_F'+k+'_STORY']||[]).forEach((p,i)=>{const d=el('article',{class:'panel'});const art=el('div',{class:'art-placeholder has-img'});
   const im=new Image();im.src=p.img;im.alt=p.alt||'';im.loading=i>1?'lazy':'eager';art.appendChild(im);
   if(p.stamp){const s=el('span',{class:'stamp '+p.stamp+(p.stampSmall?' small':'')},p.stamp);art.appendChild(s);if(p.stampChip)art.appendChild(el('span',{class:'stamp-chip'},p.stampChip))}
   d.appendChild(art);const c=el('div',{class:'cap'});c.innerHTML=(p.lines||[]).filter(l=>CAMEO||l[0]!=='g').map(l=>'<p class="ln s-'+l[0]+'">'+(WHO[l[0]]?'<b>'+WHO[l[0]]+'</b> ':'')+l[1]+'</p>').join('');d.appendChild(c);grid.appendChild(d)});
  /* Geo glitch: ~300 ms jitter on his name tag when his line scrolls into view (skipped under reduced motion by CSS) */
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('glitch');setTimeout(()=>e.target.classList.remove('glitch'),320);io.unobserve(e.target)}}),{threshold:.6});grid.querySelectorAll('.s-g').forEach(x=>io.observe(x))}
  function refresh(){const c=PW_STORE.chapter(8),on=!!(c.subs||{})[k];
   $('part-card').classList.toggle('online',on);$('part-state').textContent=on?'ONLINE':'OFFLINE';$('part-msg').textContent=on?window.CH8_CARD[1]:window.CH8_CARD[2];
   $('tab-toy').classList.toggle('done',on);
   const ts=(c.toy||{})[k]||0,fs=(c.ft||{})[k]||0;$('toy-stars').textContent=(ts?stars(ts):'')+(((c.ex||{})[k])?' '+'✦'.repeat((c.ex||{})[k]):'');$('ft-stars').textContent=fs?stars(fs):'';
   const cd=$('chapter-done');if(cd)cd.hidden=!PW_STORE.chapterDone(8)}
  window.addEventListener('pw-built',refresh);window.addEventListener('pw-ft',refresh);refresh();
  const h=location.hash.slice(1);show(['story','toy','field','patch','code'].includes(h)?h:'story');
  window.addEventListener('hashchange',()=>{let x=location.hash.slice(1);if(x==='sourcecode')x='code';if(['story','toy','field','patch','code'].includes(x))show(x)});
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../../sw.js').catch(()=>{});
 }

/* v23 Ch VI: generic mission engine (building block for toys and Field Tests). spec={id,missions:[{n,gen?,t(p),f:[{l,u?,a(p)|opts+ans,tol?|rel?}],ok,v,svg?(p)}],win:{msg,vera},stars?}. Hook: window[spec.hook]. */
 function quiz(rootId,spec,isFT){const root=document.getElementById(rootId);if(!root)return;const cur={sim:null};const st={pass:spec.missions.map(()=>false),wrong:0,p:spec.missions.map(m=>m.gen?m.gen():{}),done:false};
  const say=(box,t,cls)=>{let o=box.querySelector('.out');o.innerHTML='<span class="'+(cls||'')+'">'+t+'</span>'};
  const okField=(f,p,raw)=>{if(f.opts)return raw===f.ans;const x=parseFloat(String(raw).replace(',','.'));if(!isFinite(x))return false;const a=f.a(p);if(f.chk)return f.chk(x,p);const tol=f.rel!=null?Math.abs(a)*f.rel:(f.tol!=null?f.tol:Math.max(1e-9,Math.abs(a)*0.03));return Math.abs(x-a)<=tol+1e-12};
  function check(i,vals){const m=spec.missions[i],p=st.p[i];const ok=m.chk?m.chk(vals,p):m.f.every((f,j)=>okField(f,p,vals[j]));if(ok){if(!st.pass[i]){st.pass[i]=true;mt.mark(i)}}else st.wrong++;fin();return {pass:ok}}
  function fin(){if(st.done||!st.pass.every(Boolean))return;st.done=true;const s=spec.stars?spec.stars(st):Math.max(1,3-Math.floor(st.wrong/2));if(isFT)ft(s);else win(s);
   const b=el('div',{class:'box'});b.innerHTML='<p class="ok"><b>'+spec.win.msg+'</b> '+stars(s)+'</p><div class="vsay"><b>VERA</b>'+spec.win.vera+'</div>';root.appendChild(b)}
  const mt=missions(root,spec.missions.map(m=>m.n),(i,body)=>{const m=spec.missions[i],p=st.p[i],box=el('div',{class:'box'});body.appendChild(box);
   box.appendChild(el('p',{class:'lead'},typeof m.t==='function'?m.t(p):m.t));if(m.svg)box.appendChild(el('div',{class:'svgwrap'},m.svg(p)));const sm=m.sim?m.sim(box,p,st):null;cur.sim=sm;
   const row=el('div',{class:'row'});box.appendChild(row);const ins=m.f.map(f=>{if(f.sim)return null;const L=el('label');L.innerHTML=f.l+' ';let x;if(f.opts){x=el('select');f.opts.forEach(o=>x.appendChild(el('option',{value:o},o)))}else{x=el('input',{type:'text',inputmode:'decimal',size:'8'})}L.appendChild(x);if(f.u)L.appendChild(el('span',{class:'val'},f.u));row.appendChild(L);return x});
   box.appendChild(el('div',{class:'out'}));btn(box,isFT?'FILE IT':'CHECK','primary',()=>{const r=check(i,m.f.map((f,j)=>f.sim?(sm&&sm.get?sm.get(j):''):ins[j].value));say(box,r.pass?m.ok:(m.v||'Not yet.'),r.pass?'ok':'bad');if(r.pass&&i<spec.missions.length-1)setTimeout(()=>{},0)});
   if(st.pass[i])say(box,'Done ✓ '+m.ok,'ok')});
  mt.go(0);(window.PW_QZ=window.PW_QZ||{})[rootId]={rootId,spec,st,cur,mt,isFT:!!isFT};/* v28: Professor/Demo SHOW ANSWERS */st.pass.forEach((x,i)=>{});
  window[spec.hook]={mission:()=>mt.cur(),go:i=>mt.go(i),params:i=>st.p[i],answer:(i,vals)=>check(i,vals),solve:i=>{const m=spec.missions[i],p=st.p[i];return check(i,m.f.map(f=>f.opts?f.ans:String(f.a(p))))},state:()=>st,sim:()=>cur.sim};
 }

 /* v23: canvas sim helper: pointer coords in canvas units, rAF loop that stops when the canvas leaves the page */
 function stage(box,w,h){const [cv,ctx]=canvas(box,w||900,h||420);cv.classList.add('drag','nosel');
  const P=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}};
  let last=performance.now();const loop=f=>{const step=t=>{if(!cv.isConnected)return;const dt=Math.min(0.05,(t-last)/1000);last=t;f(dt,t);requestAnimationFrame(step)};requestAnimationFrame(step)};
  return {cv,ctx,P,loop}}
 return {el,win,ft,slider,btn,canvas,missions,stars,page,quiz,stage};
})();
