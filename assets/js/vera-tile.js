/* VERA ASKS tile on a chapter page (v19). PW_VERA_TILE(ch, roman, nFiles, slotId).
   Locked until every file of the chapter is done (Professor Mode: always open). Planets sit in their own row and the
   START CHECKRIDE button is a block below them, so it can never cover them (owner t14u). */
window.PW_VERA_TILE=function(ch,rom,nFiles,slot){
 const ok=window.PW_ADMIN||PW_STORE.chapterDone(ch),v=(PW_STORE.chapter(ch).vera)||{},t=v.tiers||{};
 const P={moon:['🌑','Moon'],mars:['🔴','Mars'],earth:['🌍','Earth'],jupiter:['🪐','Jupiter']};
 const pl=k=>'<span class="pl '+((t[k]||{}).cleared?'clr':'')+'"><i>'+P[k][0]+'</i>'+P[k][1]+((t[k]||{}).cleared?' ✓':'')+'</span>';
 const a=document.createElement(ok?'a':'div');a.className='va-tile'+(ok?'':' locked');if(ok)a.href='vera.html';a.id='va-tile';
 a.innerHTML='<img src="../../assets/art/vera/'+(v.cert?'v-tick':'v-stern')+'.jpg" alt=""><div class="va-tbody"><h3>VERA ASKS · CHECKRIDE'+(v.cert?' · FLIGHT CERTIFIED ✓':'')+'</h3><p>'+(ok?'Vera tests whether you can fly the suit solo. Moon, then Mars, then Earth. Think from first principles.':'🔒 Vera: “Finish the files. Then we’ll see.” (unlocks after all '+nFiles+' Chapter '+rom+' files)')+'</p><div class="pls">'+pl('moon')+pl('mars')+pl('earth')+(t.earth&&t.earth.perfect?pl('jupiter'):'')+'</div>'+(ok?'<span class="btn primary">'+(v.cert?'FLY AGAIN':'START CHECKRIDE')+'</span>':'')+'</div>';
 document.getElementById(slot).appendChild(a)};
