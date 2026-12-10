/* I.4 toy: Ptolemy's refraction rig. Renders into #refr-root.
   A light beam comes down through air and hits the water surface at the centre. Angles are measured from the NORMAL (the dashed straight-down line).
   The beam in water is bent using PTOLEMY'S OWN MEASURED TABLE (linear interpolation between his rows):
     air 10..80 deg -> water 8, 15.5, 22.5, 29, 35, 40.5, 45.5, 50 deg.
   Player drags the handle (or uses the slider / buttons), presses LOG to add the pair to the table. After 3 different logged angles the
   "find the law" question appears: is angle(air)/angle(water) constant, or sin(air)/sin(water)? The sine ratio is (about 1.3, the refractive index of water).
   A correct answer sets ch[1].subs[4]=true and dispatches 'pw-built'.
   Test hook: window.PW_REFR={setA(deg),log(),answer('angle'|'sine'),logged:()=>[...]} */
(function(){
 const $=id=>document.getElementById(id), root=$('refr-root'); if(!root)return;
 const NS='http://www.w3.org/2000/svg', W=900, H=470, CX=330, SY=235, LEN=200;
 const T=[[0,0],[10,8],[20,15.5],[30,22.5],[40,29],[50,35],[60,40.5],[70,45.5],[80,50]];
 const rad=d=>d*Math.PI/180;
 function refr(a){ if(a<=0)return 0; for(let k=1;k<T.length;k++){ if(a<=T[k][0]){const [x0,y0]=T[k-1],[x1,y1]=T[k];return y0+(y1-y0)*(a-x0)/(x1-x0);} } return T[T.length-1][1]; }
 let A=40, logged=[], answered=false, won=false;
 root.innerHTML=
  '<svg id="rf" viewBox="0 0 '+W+' '+H+'" style="touch-action:none;width:100%;display:block;border-radius:14px;border:2px solid #1d3463;user-select:none;-webkit-user-select:none"></svg>'+
  '<div class="ctrls" style="margin-top:10px"><input id="rf-sl" type="range" min="10" max="80" step="5" value="40" style="flex:1;min-width:180px" aria-label="Angle in air"><span class="nudge"><button class="btn" id="rf-l" aria-label="Smaller angle">◀</button><button class="btn" id="rf-r" aria-label="Bigger angle">▶</button></span><button class="btn primary" id="rf-log">LOG THIS PAIR</button><button class="btn" id="rf-reset">↺ Reset</button></div>'+
  '<div class="read" id="rf-read"></div>'+
  '<div id="rf-law" style="display:none;margin-top:6px"><p class="lead" style="margin-bottom:8px"><b>FIND THE LAW:</b> look at the two ratio columns in your table. Which one stays (almost) the same for every angle?</p><div class="ctrls"><button class="btn primary" data-law="angle">ANGLE IN AIR ÷ ANGLE IN WATER</button><button class="btn primary" data-law="sine">SIN(AIR) ÷ SIN(WATER)</button></div></div>'+
  '<div id="rf-msg" class="msg"></div>';
 const svg=$('rf'), msg=t=>{$('rf-msg').innerHTML=t};
 const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
 svg.innerHTML='<defs><linearGradient id="rfAir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a55"/><stop offset="1" stop-color="#243a6e"/></linearGradient>'+
  '<linearGradient id="rfWat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15608f"/><stop offset="1" stop-color="#06203d"/></linearGradient>'+
  '<clipPath id="rfClip"><circle cx="'+CX+'" cy="'+SY+'" r="215"/></clipPath></defs>'+
  '<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="#08112a"/>'+
  '<rect x="20" y="14" width="620" height="'+(SY-14)+'" rx="10" fill="url(#rfAir)"/><rect x="20" y="'+SY+'" width="620" height="'+(H-SY-14)+'" rx="10" fill="url(#rfWat)"/>'+
  '<line x1="20" y1="'+SY+'" x2="640" y2="'+SY+'" stroke="#9ff3ff" stroke-width="5"/>'+
  '<text x="40" y="44" fill="#bcd7ff" font-size="20" font-weight="800" letter-spacing="3">AIR</text><text x="40" y="'+(H-30)+'" fill="#bdeeff" font-size="20" font-weight="800" letter-spacing="3">WATER</text>'+
  '<line x1="'+CX+'" y1="26" x2="'+CX+'" y2="'+(H-26)+'" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 9" opacity=".55"/>'+
  // protractor: degree ticks every 10 on a circle, clipped to nothing
  '<g id="rf-prot"></g><g id="rf-beams"></g><g id="rf-arcs"></g><g id="rf-handle"></g>'+
  // log table panel on the right
  '<rect x="660" y="14" width="226" height="'+(H-28)+'" rx="12" fill="#0b1730" stroke="#1d3463" stroke-width="3"/>'+
  '<text x="773" y="46" text-anchor="middle" fill="#ffd58a" font-size="17" font-weight="800" letter-spacing="2">PTOLEMY\'S TABLE</text>'+
  '<text x="690" y="86" fill="#8fa3c9" font-size="13" font-weight="800">AIR</text><text x="740" y="86" fill="#8fa3c9" font-size="13" font-weight="800">WATER</text><text x="790" y="86" fill="#8fa3c9" font-size="13" font-weight="800">A÷W</text><text x="836" y="86" fill="#8fa3c9" font-size="13" font-weight="800">SIN÷SIN</text>'+
  '<g id="rf-rows"></g>';
 const prot=$('rf-prot');
 for(let d=-80;d<=80;d+=10){ if(d===0)continue; const a=rad(d); [1,-1].forEach(s=>{ const rr=215; const x=CX+Math.sin(a)*rr, y=SY-Math.cos(a)*rr*s; if(y>20&&y<H-20){ el('line',{x1:CX+Math.sin(a)*(rr-8),y1:SY-Math.cos(a)*(rr-8)*s,x2:x,y2:y,stroke:'#7f9bd0','stroke-width':2},prot);} }); }
 // protractor circle outline faint
 el('circle',{cx:CX,cy:SY,r:215,fill:'none',stroke:'#3b5690','stroke-width':2,opacity:.6},prot);
 const pt=(deg,down,r)=>{const a=rad(deg);return [CX+Math.sin(a)*r, down?SY+Math.cos(a)*r:SY-Math.cos(a)*r];};
 function arcPath(deg,down,r){ // arc from the normal (0) to deg; air side is on the LEFT (where the incoming beam is), water side on the RIGHT
  const [x0,y0]=pt(0,down,r),[x1,y1]=pt(down?deg:-deg,down,r); return 'M'+x0+' '+y0+' A'+r+' '+r+' 0 0 '+(down?0:0)+' '+x1+' '+y1;}
 function draw(){
  const B=$('rf-beams');B.innerHTML='';const R=refr(A);
  const src=[CX-Math.sin(rad(A))*LEN, SY-Math.cos(rad(A))*LEN];
  const out=[CX+Math.sin(rad(R))*LEN, SY+Math.cos(rad(R))*LEN];
  // glow under beam
  const u=(LEN-30)/LEN, gs=[src[0]+(CX-src[0])*u, src[1]+(SY-src[1])*u];
  el('line',{x1:gs[0],y1:gs[1],x2:CX,y2:SY,stroke:'#3be3ff','stroke-width':18,opacity:.22,'stroke-linecap':'round'},B);
  el('line',{x1:CX,y1:SY,x2:out[0],y2:out[1],stroke:'#3be3ff','stroke-width':18,opacity:.22,'stroke-linecap':'round'},B);
  el('line',{x1:src[0],y1:src[1],x2:CX,y2:SY,stroke:'#7ff0ff','stroke-width':7,'stroke-linecap':'round'},B);
  el('line',{x1:CX,y1:SY,x2:out[0],y2:out[1],stroke:'#7ff0ff','stroke-width':7,'stroke-linecap':'round'},B);
  el('circle',{cx:CX,cy:SY,r:8,fill:'#fff',stroke:'#3be3ff','stroke-width':3},B);
  // angle arcs
  const Ar=$('rf-arcs');Ar.innerHTML='';
  el('path',{d:arcPath(A,false,78),fill:'none',stroke:'#ffd58a','stroke-width':5},Ar);
  el('path',{d:arcPath(R,true,78),fill:'none',stroke:'#ffb84a','stroke-width':5},Ar);
  const [lx,ly]=pt(-A/2,false,104); el('text',{x:lx,y:ly+6,'text-anchor':'middle',fill:'#ffe2a0','font-size':22,'font-weight':800},Ar).textContent=Math.round(A)+'°';
  const [mx,my]=pt(R/2,true,104); el('text',{x:mx,y:my+6,'text-anchor':'middle',fill:'#ffe2a0','font-size':22,'font-weight':800},Ar).textContent=(Math.round(R*2)/2)+'°';
  // handle at the source end
  const Hh=$('rf-handle');Hh.innerHTML='';
  el('circle',{cx:src[0],cy:src[1],r:26,fill:'#ffb84a',stroke:'#fff3d6','stroke-width':5},Hh);
  el('circle',{cx:src[0],cy:src[1],r:9,fill:'#7a4300'},Hh);
  // straight-line continuation ghost (shows the bend)
  el('line',{x1:CX,y1:SY,x2:CX+Math.sin(rad(A))*LEN,y2:SY+Math.cos(rad(A))*LEN,stroke:'#ffffff','stroke-width':3,'stroke-dasharray':'6 8',opacity:.35},B);
  // readouts
  const sr=Math.sin(rad(A))/Math.sin(rad(R));
  $('rf-read').innerHTML='<div><b>'+Math.round(A)+'°</b><small>angle in air (from the normal)</small></div><div><b>'+(Math.round(R*2)/2)+'°</b><small>angle in water (Ptolemy)</small></div><div><b>'+(A/R).toFixed(2)+'</b><small>angle ÷ angle</small></div><div><b>'+sr.toFixed(2)+'</b><small>sin ÷ sin</small></div>';
  $('rf-sl').value=Math.round(A);
  drawRows();
 }
 function drawRows(){
  const g=$('rf-rows');g.innerHTML='';
  logged.forEach((a,i)=>{const r=refr(a),y=124+i*40;
   const cells=[[690,a+'°'],[740,(Math.round(r*2)/2)+'°'],[790,(a/r).toFixed(2)],[836,(Math.sin(rad(a))/Math.sin(rad(r))).toFixed(2)]];
   cells.forEach(([x,t],k)=>el('text',{x:x,y:y,fill:k===3?'#5dffb0':k===2?'#ffb0a0':'#dbe7ff','font-size':18,'font-weight':800},g).textContent=t);});
  if(!logged.length)el('text',{x:773,y:150,'text-anchor':'middle',fill:'#5a6e98','font-size':15},g).textContent='no rows yet';
 }
 function setA(v){A=Math.max(10,Math.min(80,Math.round(v/5)*5));draw();}
 function log(){
  if(logged.includes(A)){msg('That angle is already in the table. Move the handle to a new angle.');return}
  logged.push(A);logged.sort((a,b)=>a-b);draw();
  if(logged.length>=3){$('rf-law').style.display='block';msg('You have <b>'+logged.length+'</b> rows. Look at the <b>A÷W</b> column (red) and the <b>SIN÷SIN</b> column (green). Which one is steady?');}
  else msg('Logged. <b>'+(3-logged.length)+'</b> more different angle'+(3-logged.length>1?'s':'')+' to go before you can judge the law.');
 }
 function answer(k){
  if(logged.length<3)return false;
  if(k==='sine'){
   answered=true;
   msg('<span class="ok">LAW FOUND ✓</span> sin(air) ÷ sin(water) stays close to <b>1.3</b> for every angle, while the plain angle ratio keeps climbing. That constant is the refractive index of water. Ptolemy had these numbers and a sine table, and never put them together: it took about <b>1,400 years</b> (Snell) to find the law. <b>Optics HUD Mk I is installed.</b>');
   if(!won){won=true;PW_STORE.set(1,{subs:Object.assign({},PW_STORE.chapter(1).subs||{},{4:true})});window.dispatchEvent(new CustomEvent('pw-built'))}
   return true;}
  msg('<span class="bad">Look again.</span> The plain angle ratio climbs as the angle grows (about 1.25 up to 1.6). Check the green SIN÷SIN column.');return false;
 }
 // dragging: pointer position relative to centre -> angle from the upward normal, only in the air half
 function fromEvent(e){const b=svg.getBoundingClientRect();const x=(e.clientX-b.left)/b.width*W,y=(e.clientY-b.top)/b.height*H; if(y>SY-6)return null; return Math.abs(Math.atan2(CX-x,SY-y))*180/Math.PI;}
 let drag=false;
 svg.addEventListener('pointerdown',e=>{const a=fromEvent(e);if(a==null)return;drag=true;svg.setPointerCapture(e.pointerId);setA(a);e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!drag)return;const a=fromEvent(e);if(a!=null)setA(a)});
 svg.addEventListener('pointerup',()=>drag=false);svg.addEventListener('pointercancel',()=>drag=false);
 $('rf-sl').oninput=e=>setA(+e.target.value);
 $('rf-l').onclick=()=>setA(A-5);$('rf-r').onclick=()=>setA(A+5);
 $('rf-log').onclick=log;
 $('rf-reset').onclick=()=>{logged=[];answered=false;$('rf-law').style.display='none';setA(40);msg('Drag the orange handle to aim the beam, then press <b>LOG THIS PAIR</b>.')};
 $('rf-law').querySelectorAll('[data-law]').forEach(b=>b.onclick=()=>answer(b.dataset.law));
 setA(40);msg('Drag the orange handle to aim the beam, then press <b>LOG THIS PAIR</b>.');
 window.PW_REFR={setA:setA,log:log,answer:answer,logged:()=>logged.slice(),refr:refr};
})();
