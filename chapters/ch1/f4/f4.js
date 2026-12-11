/* Holo-file I.4 page logic: tabs, story panels (art + banter), patch notes, unlock state. */
(function(){
 const $=id=>document.getElementById(id);
 // ---- tabs
 const tabs=[...document.querySelectorAll('.tab')];
 function show(name){
  tabs.forEach(t=>t.classList.toggle('on',t.dataset.s===name));
  document.querySelectorAll('.sec').forEach(s=>s.hidden=(s.id!=='s-'+name));
  history.replaceState(null,'','#'+name);window.scrollTo(0,0);
 }
 tabs.forEach(t=>t.onclick=()=>show(t.dataset.s));
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));

 // ---- story (data-driven: see story.js). lines: [speaker, text]; speaker n=narrator a=Avram v=Vera
 const grid=$('panels'), WHO={n:'',a:'AVRAM',v:'VERA'};
 CH1_I4_STORY.forEach((p,i)=>{
  const d=document.createElement('article');d.className='panel';
  const art=document.createElement('div');art.className='art-placeholder'+(p.img?' has-img':'');
  if(p.img){const im=new Image();im.src=p.img;im.alt=p.alt||'';art.appendChild(im)}
  d.appendChild(art);
  const c=document.createElement('div');c.className='cap';
  if(p.lines&&p.lines.length){
   c.innerHTML=p.lines.map(l=>'<p class="ln s-'+l[0]+'">'+(WHO[l[0]]?'<b>'+WHO[l[0]]+'</b> ':'')+l[1]+'</p>').join('');
  }else{c.className+=' ph';c.innerHTML='<span class="chip warn">PLACEHOLDER</span> Panel '+(i+1)+'<br><small>Beat: '+(p.beat||'')+'</small>'}
  d.appendChild(c);grid.appendChild(d);
 });

 // ---- unlock state for patch notes card (I.2 stores its own flag: ch[1].subs[4])
 function refresh(){
  const on=!!((PW_STORE.chapter(1).subs||{})[4]);
  $('part-card').classList.toggle('online',on);
  $('part-state').textContent=on?'ONLINE':'OFFLINE';
  $('part-msg').textContent=on?'Optics HUD Mk I installed. The suit can see, aim and read angles.':'Find the law Ptolemy missed in the toy to bring this part online.';
  $('tab-toy').classList.toggle('done',on);
  const c=PW_STORE.chapter(1), sb=c.subs||{};
  const all=!!c.built&&!!sb[2]&&!!sb[3]&&!!sb[4];
  const cd=$('chapter-done'); if(cd)cd.hidden=!all;
 }
 window.addEventListener('pw-built',refresh);refresh();
 const h=location.hash.slice(1);show(['story','toy','patch','code'].includes(h)?h:'story');
  window.addEventListener('hashchange',()=>{let x=location.hash.slice(1);if(x==='sourcecode')x='code';if(['story','toy','patch','code'].includes(x))show(x)});
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../../sw.js').catch(()=>{});
})();
