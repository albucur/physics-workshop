(() => {
 const out=[]; const W=innerWidth,H=innerHeight;
 const name=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'');
 const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'};
 if(document.documentElement.scrollWidth>W+1) out.push('page wider than screen: '+document.documentElement.scrollWidth+'>'+W);
 // clipped text: element hides overflow and its content is bigger
 document.querySelectorAll('body *').forEach(e=>{ if(!vis(e)||e.closest('.katex')||e.tagName==='CANVAS'||e.tagName==='SVG'||e.closest('svg'))return;
  const cs=getComputedStyle(e); if(!e.textContent.trim())return;
  const hid=/(hidden|clip)/.test(cs.overflowX)||/(hidden|clip)/.test(cs.overflowY)||cs.textOverflow==='ellipsis';
  if(hid&&(e.scrollWidth>e.clientWidth+2||(e.scrollHeight>e.clientHeight+2&&!/(auto|scroll)/.test(cs.overflowY)))&&e.children.length<6) out.push('clipped: '+name(e)+' '+e.scrollWidth+'x'+e.scrollHeight+' in '+e.clientWidth+'x'+e.clientHeight+' "'+e.textContent.trim().slice(0,30)+'"');
 });
 // buttons / chips / tabs: no wrapping, nothing sticks out
 document.querySelectorAll('.btn,button,.chip,.tab,.tag,.kind,.stamp-chip,#pw-admin-banner,.pw-admin-banner').forEach(e=>{ if(!vis(e))return;
  const r=document.createRange();const tn=[...e.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());if(tn)r.selectNodeContents(tn);else r.selectNodeContents(e);const tops=new Set([...r.getClientRects()].filter(x=>x.width>1).map(x=>Math.round(x.top/4)));
  if(e.scrollWidth>e.clientWidth+2) out.push('overflows: '+name(e)+' "'+e.textContent.trim().slice(0,30)+'"');
  const lh=parseFloat(getComputedStyle(e).fontSize)*1.9, txt=e.textContent.trim();
  if(txt.length<28&&!e.querySelector('br,small,div,b + span')&&e.getBoundingClientRect().height>lh*1.6+24&&tops.size>1) out.push('wraps: '+name(e)+' "'+txt+'"');
  const b=e.getBoundingClientRect(); if(b.right>W+1||b.left<-1) out.push('off-screen: '+name(e)+' "'+txt.slice(0,30)+'"');
 });
 // dialogs/pop-ups fit the screen
 document.querySelectorAll('#sc-holo .holo,.sc-detail,.sc-tool,.modal,.pw-prompt,dialog[open]').forEach(e=>{ if(!vis(e))return;const b=e.getBoundingClientRect();const cs=getComputedStyle(e);
  if((b.bottom>H+1||b.top<-1)&&!/(auto|scroll)/.test(cs.overflowY)) out.push('popup taller than screen and not scrollable: '+name(e)+' '+Math.round(b.height)+'>'+H);
  if(b.right>W+1||b.left<-1) out.push('popup wider than screen: '+name(e))});
 return out;
})()
