/* v28 (owner t84u): half-size LAB ARCHIVES cards under the main file cards on each chapter picker. Needs archive/list.js + archive/records.js.
   Each card opens archive/record.html?id=<id>&from=chN (the record's Back link then returns to this chapter). Sealed records stay sealed in student mode. */
(function(){
 const n=window.PW_ARCH_CH;if(!n||!window.ARCHIVE_LIST)return;
 const R=['','I','II','III','IV','V','VI','VII','VIII','IX','3.5','5.5'],recs=window.ARCHIVE_RECORDS||{},U=window.ARCHIVE_UNLOCK||{};
 const showB=!!(window.PW_STORE&&PW_STORE.getBoosters&&PW_STORE.getBoosters());
 const list=ARCHIVE_LIST.filter(r=>r[0]===n&&r[4]&&recs[r[4]]&&(showB||!r[6]));if(!list.length)return;
 const st=document.createElement('style');st.textContent='.archs{margin-top:22px}.archs h2{margin:0 0 4px;font:800 0.9375rem var(--head);letter-spacing:.16em;color:var(--amber)}.archs p.sm{margin:0 0 10px;color:var(--dim);font-size:0.8125rem}'+
  '.agrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}@media(max-width:820px){.agrid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:560px){.agrid{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
  '.acard{display:flex;flex-direction:column;background:var(--panel);border:1.5px solid var(--cyan);border-radius:12px;padding:6px;text-decoration:none;color:var(--ink);min-width:0;box-shadow:0 0 12px rgba(59,227,255,.18)}'+
  '.acard .aimg{aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:#0b1530}.acard img{width:100%;height:100%;object-fit:cover;display:block}'+
  '.acard .ty{align-self:flex-start;margin:6px 2px 2px;font:800 0.5625rem var(--head);letter-spacing:.14em;background:#1a2a50;color:#8fb2ff;padding:2px 6px;border-radius:4px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}'+
  '.acard b{margin:2px 2px 2px;font-size:0.8125rem;line-height:1.25;overflow-wrap:anywhere}.acard.sealed{border:1.5px dashed #2a3a5f;box-shadow:none;opacity:.6}.acard.sealed small{margin:0 2px 2px;color:#6f84ad;font-size:0.6875rem}';
 document.head.appendChild(st);
 const subs=(PW_STORE.chapter(n).subs||{}),done1=n===1&&PW_STORE.chapterDone(1);
 const sec=document.createElement('section');sec.className='archs';sec.id='archs';
 sec.innerHTML='<h2>LAB ARCHIVES · CHAPTER '+R[n]+'</h2><p class="sm">Deleted scenes, rivalry files and holo-records from this chapter.</p>';
 const g=document.createElement('div');g.className='agrid';sec.appendChild(g);
 list.forEach(r=>{const id=r[4],rec=recs[id],T=U[id];const isB=!!r[6];const live=window.PW_ADMIN||(isB?PW_STORE.boosterDone(r[6]):(n===1?done1:(T?(T[0]==='b'?PW_STORE.boosterDone(T[1]):!!((PW_STORE.chapter(T[0]).subs||{})[T[1]])):!!subs[r[5]])));
  const img=(rec.panels&&rec.panels[0]&&rec.panels[0].img||'').replace(/^\.\.\//,'../../');
  const a=document.createElement(live?'a':'div');a.className='acard'+(live?'':' sealed');a.dataset.id=id;
  if(live)a.href='../../archive/record.html?id='+encodeURIComponent(id)+'&from=ch'+n;
  a.innerHTML='<div class="aimg">'+(img?'<img loading="lazy" src="'+img+'" alt="">':'')+'</div><span class="ty">'+r[1]+(isB?' · BOOSTER':'')+'</span><b>'+r[2]+'</b>'+(live?'':'<small>SEALED · finish '+(isB?'Booster '+r[6].toUpperCase():'file '+R[n]+'.'+(T?T[1]:r[5]||''))+'</small>');
  g.appendChild(a)});
 const after=document.getElementById('subs');after.parentNode.insertBefore(sec,after.nextSibling);
})();
