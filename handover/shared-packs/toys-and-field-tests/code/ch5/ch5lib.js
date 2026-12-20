/* Chapter V shared helpers (copy of ch4lib.js) (generalised copy of ch2lib.js) + page logic (tabs, story, part card, stars). Each fN/index.html sets window.CH5_K. */
window.CH5=(function(){
 const K=()=>window.CH5_K;
 function el(tag,attrs,html){const e=document.createElement(tag);if(attrs)for(const a in attrs)e.setAttribute(a,attrs[a]);if(html!=null)e.innerHTML=html;return e}
 function win(stars){const k=K();PW_STORE.sub(5,k);PW_STORE.best(5,'toy',k,stars);window.dispatchEvent(new CustomEvent('pw-built'))}
 function ft(stars){const k=K();PW_STORE.best(5,'ft',k,stars);window.dispatchEvent(new CustomEvent('pw-ft'))}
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
  const grid=$('panels'),WHO={n:'',a:'AVRAM',v:'VERA'};
  (window['CH5_F'+k+'_STORY']||[]).forEach((p,i)=>{const d=el('article',{class:'panel'});const art=el('div',{class:'art-placeholder has-img'});
   const im=new Image();im.src=p.img;im.alt=p.alt||'';im.loading=i>1?'lazy':'eager';art.appendChild(im);
   if(p.stamp){const s=el('span',{class:'stamp '+p.stamp+(p.stampSmall?' small':'')},p.stamp);art.appendChild(s);if(p.stampChip)art.appendChild(el('span',{class:'stamp-chip'},p.stampChip))}
   d.appendChild(art);const c=el('div',{class:'cap'});c.innerHTML=(p.lines||[]).map(l=>'<p class="ln s-'+l[0]+'">'+(WHO[l[0]]?'<b>'+WHO[l[0]]+'</b> ':'')+l[1]+'</p>').join('');d.appendChild(c);grid.appendChild(d)});
  function refresh(){const c=PW_STORE.chapter(5),on=!!(c.subs||{})[k];
   $('part-card').classList.toggle('online',on);$('part-state').textContent=on?'ONLINE':'OFFLINE';$('part-msg').textContent=on?window.CH5_CARD[1]:window.CH5_CARD[2];
   $('tab-toy').classList.toggle('done',on);
   const ts=(c.toy||{})[k]||0,fs=(c.ft||{})[k]||0;$('toy-stars').textContent=(ts?stars(ts):'')+(((c.ex||{})[k])?' '+'✦'.repeat((c.ex||{})[k]):'');$('ft-stars').textContent=fs?stars(fs):'';
   const cd=$('chapter-done');if(cd)cd.hidden=!PW_STORE.chapterDone(5)}
  window.addEventListener('pw-built',refresh);window.addEventListener('pw-ft',refresh);refresh();
  const h=location.hash.slice(1);show(['story','toy','field','patch','code'].includes(h)?h:'story');
  window.addEventListener('hashchange',()=>{let x=location.hash.slice(1);if(x==='sourcecode')x='code';if(['story','toy','field','patch','code'].includes(x))show(x)});
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../../sw.js').catch(()=>{});
 }
 return {el,win,ft,slider,btn,canvas,missions,stars,page};
})();
