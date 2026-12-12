/* Chapter IX shared helpers (v27). Integration: the whole machine. Each page sets window.CH9_K (file number) and window.CH9_CARD [name, online msg, offline msg]. */
window.CH9=(function(){
 const K=()=>window.CH9_K, ART='../../../assets/art/ch9/';
 function el(tag,attrs,html){const e=document.createElement(tag);if(attrs)for(const a in attrs)e.setAttribute(a,attrs[a]);if(html!=null)e.innerHTML=html;return e}
 function btn(parent,txt,cls,fn){const b=el('button',{class:'btn '+(cls||''),type:'button'},txt);b.onclick=fn;parent.appendChild(b);return b}
 function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
 function win(stars){const k=K();PW_STORE.sub(9,k);PW_STORE.best(9,'toy',k,Math.max(1,stars|0));window.dispatchEvent(new CustomEvent('pw-built'))}
 const WHO={n:'',a:'AVRAM',v:'VERA',g:'GEO (HOLO)',f:'FEN'};
 function lines(L){return (L||[]).map(l=>'<p class="ln s-'+l[0]+'">'+(WHO[l[0]]?'<b>'+WHO[l[0]]+'</b> ':'')+l[1]+'</p>').join('')}
 function glitch(root){if(!('IntersectionObserver' in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('glitch');setTimeout(()=>e.target.classList.remove('glitch'),320);io.unobserve(e.target)}}),{threshold:.6});(root||document).querySelectorAll('.s-g').forEach(x=>io.observe(x))}
 function panel(p,eager){const d=el('article',{class:'panel wide'});const art=el('div',{class:'art-placeholder has-img'});const im=new Image();im.src=p.img.indexOf('/')<0?ART+p.img:p.img;im.alt=p.alt||'';if(!eager)im.loading='lazy';art.appendChild(im);
  if(p.stamp)art.appendChild(el('span',{class:'stamp '+p.stamp},p.stamp));if(p.ov)art.appendChild(el('div',{class:'ov '+p.ov},p.ovt||''));d.appendChild(art);d.appendChild(el('div',{class:'cap'},lines(p.lines)));return d}
 function story(id,list){const g=document.getElementById(id);if(!g)return;(list||[]).forEach((p,i)=>g.appendChild(panel(p,i<2)));glitch(g)}
 function page(){
  const $=id=>document.getElementById(id),k=K();const tabs=[...document.querySelectorAll('.tab')];const names=tabs.map(t=>t.dataset.s);
  function show(name){tabs.forEach(t=>t.classList.toggle('on',t.dataset.s===name));document.querySelectorAll('.sec').forEach(s=>s.hidden=(s.id!=='s-'+name));history.replaceState(null,'','#'+name);window.scrollTo(0,0);window.dispatchEvent(new CustomEvent('pw-tab',{detail:name}))}
  tabs.forEach(t=>t.onclick=()=>show(t.dataset.s));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
  function refresh(){const c=PW_STORE.chapter(9),on=!!(c.subs||{})[k];const pc=$('part-card');
   if(pc){pc.classList.toggle('online',on);$('part-state').textContent=on?'ONLINE':'OFFLINE';$('part-msg').textContent=on?window.CH9_CARD[1]:window.CH9_CARD[2]}
   const tt=$('tab-toy');if(tt)tt.classList.toggle('done',on);const ts=(c.toy||{})[k]||0,se=$('toy-stars');if(se)se.textContent=ts?stars(ts):''}
  window.addEventListener('pw-built',refresh);refresh();
  const h=location.hash.slice(1);show(names.includes(h)?h:names[0]);
  window.addEventListener('hashchange',()=>{const x=location.hash.slice(1);if(names.includes(x))show(x)});
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../../sw.js').catch(()=>{});
  return {show}}
 return {el,btn,stars,win,lines,glitch,panel,story,page,ART};
})();
