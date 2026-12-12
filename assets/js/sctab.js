/* SOURCE CODE tab on every lesson page (owner, v11). Load after sourcecode.js and BEFORE the page's tab logic.
   Inserts tab "SOURCE CODE" (data-s="code") right after TOY and renumbers the labels; data-s ids stay, so #story/#toy/#field/#patch
   deep links still work; #sourcecode is an alias for #code. Cards are ENCRYPTED until the lesson is done and unlock live on 'pw-built'. */
(function(){
 const X=window.PW_SCX, nav=document.querySelector('nav.tabs'), m=location.pathname.match(/chapters\/ch(\d)\/f(\d)\//);
 if(!X||!nav||!m)return;
 const n=+m[1],k=+m[2], cards=PW_SC.filter(c=>c.ch===n&&c.sub===k);
 if(location.hash==='#sourcecode')history.replaceState(null,'','#code');
 const toyTab=nav.querySelector('[data-s="toy"]');
 const b=document.createElement('button');b.className='tab';b.dataset.s='code';b.id='tab-code';b.textContent='SOURCE CODE';
 toyTab.after(b);
 [...nav.querySelectorAll('.tab')].forEach((t,i)=>{const tn=[...t.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());
  if(tn)tn.textContent=(i+1)+' · '+tn.textContent.replace(/^\s*\d+\s*·\s*/,'').trim()});
 const toySec=document.getElementById('s-toy');
 const sec=document.createElement('section');sec.className='sec';sec.id='s-code';sec.hidden=true;
 sec.innerHTML='<h2 class="hd">Source Code · '+X.R8[n]+'.'+k+'</h2><p class="lead" id="code-lead"></p><div class="sc-grid" id="code-cards"></div>'+
  '<div class="nextrow"><a class="btn" id="code-vault" href="'+X.ROOT+'source/index.html?from=ch'+n+'/f'+k+'" style="text-decoration:none">Open the full vault ▶</a></div>';
 toySec.after(sec);
 sec.querySelector('.hd').after(X.modeSwitch());
 /* the toy section's "next" button should now lead here */
 const nx=toySec.querySelector('[data-go]');if(nx){nx.dataset.go='code';nx.textContent='Next: the source code ▶'}
 const nx2=document.createElement('div');nx2.className='nextrow';const target=document.getElementById('s-field')?'field':'patch';
 nx2.innerHTML='<button class="btn primary" data-go="'+target+'">'+(target==='field'?'Field Test (optional) ▶':'Patch notes ▶')+'</button>';sec.appendChild(nx2);
 /* card detail modal (same component as the vault) */
 let dlg=document.getElementById('sc-detail');
 if(!dlg){dlg=document.createElement('div');dlg.id='sc-detail';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-label','Law');
  dlg.innerHTML='<div class="pnl"><button class="btn x" type="button" id="sc-x" aria-label="Close">✕</button><div id="sc-body"></div></div>';document.body.appendChild(dlg)}
 const body=dlg.querySelector('#sc-body');
 function show(c){X.detail(c,body);dlg.classList.add('on');document.documentElement.classList.add('sc-lock');dlg.querySelector('#sc-x').focus()}
 function hide(){if(X.unpeek&&X.unpeek(body))return;dlg.classList.remove('on');document.documentElement.classList.remove('sc-lock');X.closeTool()}
 dlg.querySelector('#sc-x').onclick=hide;dlg.addEventListener('click',e=>{if(e.target===dlg)hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg.classList.contains('on')){if(document.getElementById('sc-tool'))X.closeTool();else hide()}});
 function render(){const p=PW_STORE.get(),g=document.getElementById('code-cards');g.innerHTML='';let open=0;
  cards.forEach((c,i)=>{const u=X.unlocked(c,p);if(u)open++;
   const d=document.createElement(u?'button':'div');d.className='sc-card k-'+c.kind+(u?'':' locked');d.dataset.id=c.id;
   if(u){d.type='button';d.innerHTML='<span class="kind k-'+c.kind+'">'+X.KIND[c.kind]+'</span><span class="tp">'+c.topic.toUpperCase()+' · '+X.R8[c.ch]+'.'+c.sub+'</span><b>'+c.title+'</b><div class="ce"></div>';
    const ce=d.querySelector('.ce');if(c.eq)X.tex(ce,X.eqOf(c),false);else ce.innerHTML='<i>'+X.prose(c.plain)+'</i>';if(c.eqFull&&X.scMode()==='deep')d.classList.add('deepc');d.onclick=()=>show(c)}
   else d.innerHTML='<span class="kind">ENCRYPTED</span><div class="scr" aria-hidden="true">'+X.scramble(i*7919+13+n*101+k,22)+'</div><small>FINISH THIS FILE TO DECRYPT</small>';
   g.appendChild(d)});
  g.querySelectorAll('.ce').forEach(X.fitEq);
  document.getElementById('code-lead').textContent=!cards.length?'No laws in this file.':open===cards.length?(window.PW_ADMIN&&!X.lessonDone(p,n,k)?'PROFESSOR MODE: all open. ':'')+'Decrypted. Tap a card to see the law, its symbols and a worked example from this file.':
   'Finish this file to decrypt '+(cards.length>1?'these '+cards.length+' laws':'this law')+'. They unlock the moment you win the toy.';
  document.getElementById('tab-code').classList.toggle('done',open===cards.length&&cards.length>0)}
 render();
 window.addEventListener('pw-built',()=>setTimeout(render,0));
 window.addEventListener('pw-scmode',()=>{render();if(dlg.classList.contains('on')&&body._card)X.detail(body._card,body)});
 const fitAll=()=>{if(!sec.hidden)document.querySelectorAll('#code-cards .ce').forEach(X.fitEq)};
 if('ResizeObserver' in window)new ResizeObserver(fitAll).observe(document.getElementById('code-cards'));else window.addEventListener('resize',fitAll);
 window.PW_SCTAB={render,show,hide,cards:()=>cards.length,fit:()=>document.querySelectorAll('#code-cards .ce').forEach(X.fitEq)};
})();
