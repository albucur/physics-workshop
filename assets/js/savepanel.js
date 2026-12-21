/* SUIT LOG panel on the hub (copy per INTRO-AND-SAVE.md 2.5). */
(function(){
 const $=id=>document.getElementById(id), box=$('suitlog'); if(!box)return;
 const ROMAN=['','I','II','III','IV','V','VI','VII','VIII','IX','3.5','5.5'];
 let opener=null, pending=null;
 function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2200)}
 function vera(el,t){el.querySelector('span').textContent=t}
 function status(){const k=PW_STORE.partsOnline(),N=PW_STORE.systems().length;const c1=PW_STORE.chapter(1);
  $('sl-st').textContent=k+' of '+N+' parts online · I.1 ★'+(c1.stars||0)}
 function tab(w){const sv=w==='save';$('sl-tsave').setAttribute('aria-selected',sv);$('sl-trest').setAttribute('aria-selected',!sv);$('sl-save').hidden=!sv;$('sl-rest').hidden=sv}
 function open(){opener=document.activeElement;status();$('sl-code').value=PW_SAVE.encode();$('sl-share').hidden=!navigator.share;$('sl-out').innerHTML='';
  vera($('sl-sv'),"This is your suit's memory, written down. Copy it somewhere safe, like a note to yourself. I won't judge the spelling.");
  box.classList.add('on');box.setAttribute('aria-hidden','false');tab('save');box.querySelector('.pnl').focus()}
 function close(){box.classList.remove('on');box.setAttribute('aria-hidden','true');if(opener&&opener.focus)opener.focus()}
 $('savebtn').onclick=open;$('sl-close').onclick=close;
 box.addEventListener('click',e=>{if(e.target===box)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('on'))close()});
 $('sl-tsave').onclick=()=>tab('save');$('sl-trest').onclick=()=>tab('rest');
 function selectCode(){const t=$('sl-code');t.focus();t.select();try{t.setSelectionRange(0,t.value.length)}catch(e){}}
 function blocked(){selectCode();vera($('sl-sv'),'The clipboard said no. Tap SELECT CODE, then long-press and choose Copy.')}
 $('sl-select').onclick=selectCode;
 $('sl-copy').onclick=()=>{const str=$('sl-code').value;
  const ok=()=>{toast('Copied.');vera($('sl-sv'),"Copied. Your suit, in one line. Don't lose it between memes.")};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(str).then(ok,()=>{selectCode();let c=false;try{c=document.execCommand('copy')}catch(e){}c?ok():blocked()})}
  else{selectCode();let c=false;try{c=document.execCommand('copy')}catch(e){}c?ok():blocked()}};
 $('sl-share').onclick=()=>{navigator.share({text:$('sl-code').value}).catch(()=>{})};
 $('sl-paste').onclick=()=>{const fail=()=>{$('sl-in').focus();vera($('sl-rv'),"I can't reach the clipboard. Long-press the box and tap Paste.")};
  if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(t=>{$('sl-in').value=t;check()},fail);else fail()};
 const ERR={empty:['Nothing to read.','The box is empty. Paste a code first.'],format:['No save code found.',"That's not a save code. It should start with PWS1."],
  checksum:['This code is damaged.','Close, but something got lost on the way. Copy the whole code again.'],version:['Made by a newer version.','This code comes from a newer version of the workshop. Reload the page to update, then try again.'],
  storage:["Couldn't save on this iPad.","This iPad won't let me save. Check that Private Browsing is off."]};
 function out(html){$('sl-out').innerHTML=html}
 function err(k){out('<div class="card bad"><div class="msg">'+ERR[k][0]+'</div></div>');vera($('sl-rv'),ERR[k][1]);window.PW_SAVE_LAST=k}
 function hasProg(p){return PW_SAVE.files(p).length>0||Object.keys((p&&p.ch)||{}).some(n=>Object.keys(p.ch[n]).length)}
 function when(t){if(!t)return '';try{return ' · saved '+new Date(t*1000).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}catch(e){return ''}}
 function check(){const r=PW_SAVE.decode($('sl-in').value);pending=null;
  if(!r.ok)return err(r.err);
  if(!hasProg(r.p)){out('<div class="card"><div class="msg">That save code is empty.</div></div>');vera($('sl-rv'),'That code holds no progress. Bold choice.');window.PW_SAVE_LAST='emptysave';return}
  pending=r;const k=PW_SAVE.partsOnline(r.p);
  const cur=PW_STORE.raw(), fresh=!hasProg(cur);
  out('<div class="card"><div class="msg">SAVE CODE OK · '+k+' of '+PW_STORE.systems().length+' parts online'+when(r.t)+'</div><div>saved files: '+(r.files.join(', ')||'none')+'</div></div>'+
   '<div class="row">'+(fresh?'<button class="pri" id="sl-merge">RESTORE</button>':'<button class="pri" id="sl-merge">MERGE (KEEP THE BEST)</button><button class="dng" id="sl-repl">REPLACE THIS IPAD\'S PROGRESS</button>')+'<button class="txt" id="sl-cancel">CANCEL</button></div>');
  vera($('sl-rv'),"Looks legit. Here's what's in it.");window.PW_SAVE_LAST='ok';
  $('sl-merge').onclick=doMerge;$('sl-cancel').onclick=()=>{out('');pending=null};
  if($('sl-repl'))$('sl-repl').onclick=()=>{out('<div class="card bad"><div class="msg">Replace everything on this iPad with the save code? Your current progress is kept for UNDO.</div><div class="row"><button class="dng" id="sl-repl2">REPLACE</button><button class="txt" id="sl-cancel2">CANCEL</button></div></div>');
   $('sl-repl2').onclick=doReplace;$('sl-cancel2').onclick=check}}
 $('sl-check').onclick=check;
 function write(obj){PW_STORE.backup();if(!PW_STORE.write(obj)){err('storage');return false}
  if(JSON.stringify(PW_STORE.raw())!==JSON.stringify(obj)){err('storage');return false}return true}
 function done(msg,v,undo){out('<div class="card"><div class="msg">'+msg+'</div>'+(undo?'<div class="row"><button id="sl-undo">UNDO</button></div>':'')+'</div>');vera($('sl-rv'),v);
  if(undo)$('sl-undo').onclick=()=>{PW_STORE.restoreBackup();out('<div class="card"><div class="msg">Previous progress restored.</div></div>');vera($('sl-rv'),'Undone. Like it never happened.');refresh();window.PW_SAVE_LAST='undo'};refresh()}
 function refresh(){status();$('sl-code').value=PW_SAVE.encode();if(window.PW_RENDER)PW_RENDER()}
 function doMerge(){if(!pending)return;const cur=PW_STORE.raw();const m=PW_SAVE.merge(cur,pending.p);
  if(JSON.stringify(PW_SAVE.canon(m))===JSON.stringify(PW_SAVE.canon(cur))){out('<div class="card"><div class="msg">Already up to date.</div></div>');vera($('sl-rv'),'Nothing new in there. This iPad was already ahead.');window.PW_SAVE_LAST='uptodate';return}
  const add=PW_SAVE.diff(cur,m);if(!write(m))return;
  done('Restored.'+(add.length?' Added: '+add.join(', ')+'.':''),'Merged. Nothing lost, something gained. Rare.',true);window.PW_SAVE_LAST='merged'}
 function doReplace(){if(!pending)return;if(!write(pending.p))return;done('Progress replaced.','Replaced. I kept the old one in case you regret it.',true);window.PW_SAVE_LAST='replaced'}
 $('sl-replay').onclick=()=>{location.href='index.html?intro=replay'};
})();
