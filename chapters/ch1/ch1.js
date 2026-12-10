/* Chapter I page logic: tabs, story panels (placeholders), bonus lever toy, patch notes, unlock state. */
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

 // ---- story (data-driven; placeholders until real text + art exist)
 const grid=$('panels');
 CH1_STORY.forEach((p,i)=>{
  const d=document.createElement('article');d.className='panel';
  const art=document.createElement('div');art.className='art-placeholder'+(p.img?' has-img':'');
  if(p.img){const im=new Image();im.src=p.img;im.alt=p.who||'';art.appendChild(im)}
  d.appendChild(art);
  const c=document.createElement('div');c.className='cap';
  if(p.text){c.innerHTML=(p.who?'<b>'+p.who+'</b> ':'')+p.text}
  else{c.className+=' ph';c.innerHTML='<span class="chip warn">PLACEHOLDER</span> Panel '+(i+1)+' of '+CH1_STORY.length+' &mdash; story text not written yet.<br><small>Beat: '+p.beat+'</small>'}
  d.appendChild(c);grid.appendChild(d);
 });

 // ---- bonus lever toy (Archimedes): 6 kg on the left, 2 kg on the right; drag the fulcrum
 (function(){
  const W=700,H=230,XL=60,XR=640,Y=120,mL=6,mR=2;let fx=XL+(XR-XL)/2;
  const root=$('lever-root');
  root.innerHTML='<svg id="lv" viewBox="0 0 '+W+' '+H+'" style="touch-action:none;width:100%;display:block"></svg><div class="read" id="lv-read"></div>';
  const svg=$('lv'),NS='http://www.w3.org/2000/svg';
  svg.innerHTML='<rect x="0" y="196" width="700" height="34" fill="#16100a"/>'+
   '<g id="lv-beam"><rect x="'+XL+'" y="'+(Y-7)+'" width="'+(XR-XL)+'" height="14" rx="5" fill="#cfa15a" stroke="#4a300c" stroke-width="3"/>'+
   '<g transform="translate('+(XL+10)+','+(Y-7)+')"><rect x="-34" y="-62" width="68" height="62" rx="8" fill="#3b7bd8" stroke="#bcd7ff" stroke-width="3"/><text x="0" y="-22" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">'+mL+' kg</text></g>'+
   '<g transform="translate('+(XR-10)+','+(Y-7)+')"><rect x="-22" y="-40" width="44" height="40" rx="7" fill="#e5663a" stroke="#ffd0bd" stroke-width="3"/><text x="0" y="-12" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">'+mR+' kg</text></g></g>'+
   '<g id="lv-fx"><path d="M-26 74 L0 0 L26 74Z" fill="#ffb84a" stroke="#fff3d6" stroke-width="3"/><circle cx="0" cy="84" r="24" fill="#ffb84a" stroke="#fff3d6" stroke-width="4"/><path d="M-9 78H9M-9 90H9" stroke="#7a4300" stroke-width="4" stroke-linecap="round"/></g>';
  const beam=$('lv-beam'),fxg=$('lv-fx'),rd=$('lv-read');
  function upd(){
   const a=fx-XL,b=XR-fx,tl=mL*a,tr=mR*b,ang=Math.max(-14,Math.min(14,(tl-tr)/(tl+tr)*40));
   beam.setAttribute('transform','rotate('+ang+' '+fx+' '+Y+')');
   fxg.setAttribute('transform','translate('+fx+','+Y+')');
   const bal=Math.abs(tl-tr)/(tl+tr)<0.012;
   rd.innerHTML='<div><b>'+mL+' × '+Math.round(a/5.8)/10+'</b><small>left push (kg × arm)</small></div><div><b>'+mR+' × '+Math.round(b/5.8)/10+'</b><small>right push (kg × arm)</small></div><div class="nm '+(bal?'hit':'')+'"><b>'+(bal?'BALANCED':ang>0?'LEFT DOWN':'RIGHT DOWN')+'</b><small>'+(bal?'a 3× lighter weight on a 3× longer arm':'slide the pivot')+'</small></div>';
  }
  let dr=false;const pos=e=>{const b=svg.getBoundingClientRect();return (e.clientX-b.left)/b.width*W};
  const mv=e=>{fx=Math.max(XL+30,Math.min(XR-30,pos(e)));const t=XL+(XR-XL)/4;if(Math.abs(fx-t)<7)fx=t;upd()};
  svg.addEventListener('pointerdown',e=>{dr=true;svg.setPointerCapture(e.pointerId);mv(e);e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(dr)mv(e)});svg.addEventListener('pointerup',()=>dr=false);
  upd();window.PW_LEVER={setFx:v=>{fx=v;upd()},XL:XL,XR:XR};
 })();

 // ---- unlock state for patch notes card
 function refresh(){
  const on=PW_STORE.built(1);
  $('part-card').classList.toggle('online',on);
  $('part-state').textContent=on?'ONLINE':'OFFLINE';
  $('part-msg').textContent=on?'Acoustic Sensors Mk I installed. The suit can now hear in ratios.':'Finish the Lock-in challenge in the TOY tab to bring this part online.';
  $('tab-toy').classList.toggle('done',on);
 }
 window.addEventListener('pw-built',refresh);refresh();
 const h=location.hash.slice(1);show(['story','toy','bonus','patch'].includes(h)?h:'story');
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../sw.js').catch(()=>{});
})();
