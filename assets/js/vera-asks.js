/* VERA ASKS: reusable checkride engine. Per chapter: chapters/chN/vera.html loads vera-config.js, this file, then vera-data.js
   which sets window.PW_VERA_DATA={ch, part, items:[...]}; this file renders into #vera-root.
   Formats: tools (PICK YOUR TOOLS), mc (MULTIPLE CHOICE), commit (COMMIT, THEN SEE), bug (FIND THE BUG), plan (PLAN THE FLIGHT), argue (VERA ARGUES BACK).
   Item: {id, tier, fmt, title, tags, gen(R)->p, text(p), vera, cards:[ids], ask:{q, val(p), unit, alt:{unit:factor}, units:[...], dir:[...], dirOk, tol},
          opts, follow, lines(p), bad, why, steps(p), decoys(p), predict, sim, claim, push, sol(p)->[...], insight, wrong, hint, snark, review:[card ids]}
   Progress: PW_STORE chapter(N).vera = {tiers:{key:{runs,best,cleared,perfect}}, cert:true, smiled:true}. */
(function(){
const CFG=window.PW_VERA_CONFIG;let D={items:[]};
const ART=(document.currentScript&&document.currentScript.src||'').replace(/js\/vera-asks\.js.*$/,'art/vera/');
const GSRC=(document.currentScript&&document.currentScript.src||'').replace(/vera-asks\.js.*$/,'grav-splash.js');
/* v29: tapping a planet on the home screen plays a short, skippable gravity-well splash (grav-splash.js, loaded lazily), then starts Question 1. PW_VERA.start() itself never shows it. */
let gravTag=false,launching=false;
function loadGrav(cb){if(window.PW_GRAV)return cb(true);let d=false;const fin=ok=>{if(d)return;d=true;cb(ok)};
 let sc=document.getElementById('pw-grav-js');if(!sc){sc=document.createElement('script');sc.id='pw-grav-js';sc.src=GSRC;document.head.appendChild(sc)}
 sc.addEventListener('load',()=>fin(!!window.PW_GRAV));sc.addEventListener('error',()=>fin(false));setTimeout(()=>fin(!!window.PW_GRAV),2500)}
function launch(key){if(launching)return;const t=tierOf(key);if(!t)return;if(t.locked){lockMsg(t);return}launching=true;const go=()=>{launching=false;start(key)};
 loadGrav(ok=>{if(!ok||!window.PW_GRAV){go();return}try{PW_GRAV.play({key:t.key,name:t.name,g:t.g,gEarth:CFG.gEarth,onDone:go})}catch(e){go()}})}
const FMT={tools:'PICK YOUR TOOLS',mc:'MULTIPLE CHOICE',commit:'COMMIT, THEN SEE',bug:'FIND THE BUG',plan:'PLAN THE FLIGHT',argue:'VERA ARGUES BACK'};
/* v33: interlude chapters keep internal IDs 10 (3.5) and 11 (5.5) but sort in story order */
const ORD=n=>n===10?3.5:n===11?5.5:n;
const ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','3.5','5.5'];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const prose=t=>(window.PW_SCX&&window.katex)?PW_SCX.prose(t):esc(t);
function rng(seed){let a=seed>>>0||1;const f=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 f.int=(lo,hi)=>lo+Math.floor(f()*(hi-lo+1));f.step=(lo,hi,s)=>{const n=Math.round((hi-lo)/s);return +(lo+s*f.int(0,n)).toFixed(6)};f.pick=a=>a[Math.floor(f()*a.length)];
 f.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return f}
function fmt(x,dp){if(!isFinite(x))return String(x);dp=dp==null?(Math.abs(x)>=100?0:Math.abs(x)>=10?1:2):dp;return (+x.toFixed(dp)).toLocaleString('en-US',{maximumFractionDigits:dp})}
const tierOf=k=>CFG.tiers.find(t=>t.key===k);
/* v30: Preflight Check (concepts only, ground tier) + Jupiter LOCKED. Pools differ per chapter, so draw/pass are taken per chapter;
   only the active (unlocked-by-design) tiers count toward progress. */
const visItems=()=>D.items.filter(i=>!i.booster||(window.PW_STORE&&PW_STORE.getBoosters&&PW_STORE.getBoosters()));
const poolN=k=>visItems().filter(i=>i.tier===k).length;
function eff(t){const n=poolN(t.key),draw=Math.min(t.draw,n);let pass=t.pass;if(t.passFrac!=null)pass=Math.max(0.5,Math.round(draw*t.passFrac*2)/2);return {draw,pass:Math.min(pass,draw),n}}
const activeTiers=()=>CFG.tiers.filter(t=>!t.locked&&poolN(t.key)>0);
const gTag=t=>t.ground?'GROUND · CONCEPTS':t.g.toFixed(2)+' g';
/* v31: no big banner under the tier bar any more (owner t120u). The locked Jupiter tile already says LOCKED; tapping it does nothing. lockMsg stays as a no-op that clears any stale banner. */
function lockMsg(t){const m=document.getElementById('va-lockmsg');if(m)m.remove()}
/* the heaviest planet: nothing heavier comes after it (owner t19u: Jupiter gets its own ending) */
const topTier=t=>t.key==='jupiter'||t===CFG.tiers.reduce((a,b)=>b.g>a.g?b:a);
const gOf=k=>tierOf(k).g*CFG.gEarth;
/* ---------- progress ---------- */
function prog(){const c=PW_STORE.chapter(D.ch)||{};const v=c.vera||{};v.tiers=v.tiers||{};return v}
function saveProg(v){PW_STORE.set(D.ch,{vera:v})}
function chapterReady(){return window.PW_ADMIN||PW_STORE.chapterDone(D.ch)}
function tierOpen(t){if(t.locked)return false;if(!poolN(t.key))return false;if(window.PW_ADMIN)return true;const v=prog();
 if(t.unlock==='chapter')return chapterReady();
 if(t.unlock.startsWith('perfect:'))return !!(v.tiers[t.unlock.slice(8)]||{}).perfect;
 return !!(v.tiers[t.unlock]||{}).cleared}
function tierVisible(t){return !t.hidden||tierOpen(t)}
/* ---------- planet icons ---------- */
function planet(k,sz){sz=sz||64;const P={moon:['#c9ccd6','#8d93a3',''],mars:['#e0714a','#9b3a22',''],earth:['#3a8fe0','#1d4f9b','<path d="M18 26c6-6 14-4 16 2s-6 8-4 14-10 4-12-2 0-9 0-14z" fill="#4fbf6a"/><path d="M40 18c5 1 8 6 6 10s-8 0-8-4z" fill="#4fbf6a"/>'],
 jupiter:['#e8b37a','#a8693a','<path d="M6 24h52M4 32h56M6 41h52" stroke="#b97a4a" stroke-width="4" opacity=".7"/><ellipse cx="40" cy="40" rx="6" ry="3.5" fill="#c4553a"/>']}[k];
 const cr=k==='moon'?'<circle cx="22" cy="24" r="5" fill="#9aa0b0"/><circle cx="40" cy="38" r="7" fill="#9aa0b0"/><circle cx="26" cy="44" r="3" fill="#9aa0b0"/>':k==='mars'?'<circle cx="40" cy="24" r="4" fill="#b84d2c"/><path d="M14 38c10 2 22-2 36 2" stroke="#b84d2c" stroke-width="3" fill="none"/>':'';
 return '<svg class="va-planet" viewBox="0 0 64 64" width="'+sz+'" height="'+sz+'" aria-hidden="true"><defs><radialGradient id="pg'+k+'" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="'+P[0]+'"/><stop offset="1" stop-color="'+P[1]+'"/></radialGradient><clipPath id="pc'+k+'"><circle cx="32" cy="32" r="28"/></clipPath></defs><circle cx="32" cy="32" r="28" fill="url(#pg'+k+')"/><g clip-path="url(#pc'+k+')">'+cr+P[2]+'</g></svg>'}
/* v30: Preflight Check icon: a suit on the launch pad under a gantry, no planet */
function preflightIcon(sz){sz=sz||64;return '<svg class="va-planet va-pf" viewBox="0 0 64 64" width="'+sz+'" height="'+sz+'" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#0c1a36" stroke="#3be3ff" stroke-width="2"/><path d="M10 48h44" stroke="#7ff0ff" stroke-width="2.5"/><path d="M16 48V18h4v30M16 24h10M16 32h10M16 40h10" stroke="#8fb2ff" stroke-width="2" fill="none"/><path d="M38 46l-3-4v-14c0-5 3-9 5-10 2 1 5 5 5 10v14l-3 4z" fill="#ffb84a"/><circle cx="40" cy="27" r="2.6" fill="#0c1a36"/><path d="M24 14l3 3 6-6" stroke="#5dffb0" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'}
/* ---------- state ---------- */
let S=null, root=null;
const CAP={'v-stern':'Vera, examiner mode','v-sceptic':'Vera, unconvinced','v-facepalm':'Vera, after your answer','v-tick':'Vera, satisfied (briefly)','v-smile':'Vera, glasses off. Rare.','v-argue':'Vera, arguing back',
 'fen-eager':'Fen (Fenwick Pell), the Intern: eager','fen-sheepish':'Fen, the Intern: sheepish','fen-confused':'Fen, the Intern: confused','fen-sorry':'Fen, the Intern: sorry','s-liftoff':'Liftoff','s-turbulence':'Turbulence',
 'u-torque':'Torque: strongman, tow cables, zero patience','u-slick':'Mister Slick: frictionless ice, maximum smug','u-glare':'The Glare: light cannons, blinding flashes','u-ferrum':'Spaceport Ferrum: launch tower, harbour, home base'};
const capOf=n=>CAP[n]||n, whoOf=n=>n.startsWith('fen')?'FEN · THE INTERN':n==='u-ferrum'?'SPACEPORT FERRUM':n.startsWith('u-')?'SPACEPORT FERRUM · VILLAIN':n.startsWith('v-')?'VERA · EXAMINER':'VERA ASKS';
/* portraits are 480 px art shown small: every one is tappable and opens full size (owner t14u) */
function portrait(name,cls){return '<img class="va-face '+(cls||'')+'" src="'+ART+name+'.jpg" alt="'+esc(capOf(name))+'" data-zoom="'+name+'" tabindex="0" role="button" title="Tap to enlarge">'}
let zoomPrev=null;
function zoom(name){closeZoom();zoomPrev=document.activeElement;const z=document.createElement('div');z.className='va-zoom';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label',capOf(name));
 z.innerHTML='<figure><img src="'+ART+name+'.jpg" alt="'+esc(capOf(name))+'" width="480" height="480"><figcaption><b class="hd">'+whoOf(name)+'</b>'+esc(capOf(name))+'</figcaption><button type="button" class="va-zx" aria-label="Close">✕</button></figure>';
 z.addEventListener('click',ev=>{if(ev.target===z||ev.target.closest('.va-zx'))closeZoom()});document.body.appendChild(z);try{z.querySelector('.va-zx').focus({preventScroll:true})}catch(x){}}
function closeZoom(){const z=document.querySelector('.va-zoom');if(!z)return;z.remove();if(zoomPrev&&zoomPrev.focus)try{zoomPrev.focus({preventScroll:true})}catch(x){}zoomPrev=null}
document.addEventListener('click',ev=>{const im=ev.target.closest&&ev.target.closest('img[data-zoom]');if(im&&root&&root.contains(im)){ev.preventDefault();zoom(im.dataset.zoom)}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeZoom();else if((ev.key==='Enter'||ev.key===' ')&&ev.target.matches&&ev.target.matches('#vera-root img[data-zoom]')){ev.preventDefault();zoom(ev.target.dataset.zoom)}});
/* owner t25u (v21): no per-question STANDING ORDER banner; the Pilot's Checklist lives on the intro / Pre-Flight Briefing only */
/* Professor Mode: SKIP QUESTION lives in the top ribbon (admin.js), never in the question panel (owner t14u) */
function skipBtn(on){if(window.PW_ADMIN&&window.PW_ADMIN_API&&PW_ADMIN_API.ribbon)PW_ADMIN_API.ribbon('pw-adm-skip','SKIP QUESTION ▶▶',skip,!!on)}
function skip(){if(!S||!S.items[S.k])return;const cur=S.items[S.k];if(!cur.done){cur.credit=0;cur.skipped=true;cur.done=true}
 S.alt=S.items.reduce((a,x)=>a+x.credit,0);S.k++;renderRun();window.scrollTo(0,0)}
/* Professor Mode: SHOW ANSWER (owner t18u/t19u) previews the answer key inside #va-fb without scoring or locking anything.
   BACK TO QUESTION closes it and scrolls back; NEXT QUESTION skips on (same as SKIP QUESTION); the ribbon button toggles it. */
function ansBtn(on){if(!(window.PW_ADMIN&&window.PW_ADMIN_API&&PW_ADMIN_API.ribbon))return;PW_ADMIN_API.ribbon('pw-adm-ans','SHOW ANSWER',showAnswer,!!on);
 const b=document.getElementById('pw-adm-ans');if(b){b.textContent='SHOW ANSWER';b.setAttribute('aria-pressed','false')}}
const cardName=id=>((window.PW_SC||[]).find(c=>c.id===id)||{title:id}).title;
function keyLines(cur){const it=cur.it,p=cur.p,L=[],okOf=a=>(a||[]).find(o=>o.ok),K=k=>'<b class="k">'+k+'</b>';
 if(it.fmt==='tools'&&it.cards)L.push(K('CARDS')+esc(it.cards.map(cardName).join(' + ')));
 if(it.fmt==='mc'){const o=okOf(it.opts);if(o)L.push(K('RIGHT OPTION')+prose(o.t))}
 if(it.fmt==='commit'&&it.predict){const o=okOf(it.predict.opts);if(o)L.push(K('PREDICTION')+prose(o.t))}
 if(it.fmt==='bug'&&it.lines){const ls=it.lines(p);L.push(K('WRONG LINE')+(it.bad+1)+': '+prose(ls[it.bad]));const w=okOf(it.why);if(w)L.push(K('WHY')+prose(w.t))}
 if(it.fmt==='plan'&&it.steps)L.push(K('PLAN')+'<ol>'+it.steps(p).map(t=>'<li>'+prose(t)+'</li>').join('')+'</ol>');
 if(it.fmt==='argue'){const o=okOf(it.opts);if(o)L.push(K('HOLD THIS')+prose(o.t))}
 if(it.ask){const a=it.ask;L.push(K('ANSWER')+esc(fmt(a.val(p),a.dp)+' '+a.unit+(a.dir?' '+a.dirOk:'')))}
 if(it.follow){const o=okOf(it.follow.opts);if(o)L.push(K('FOLLOW-UP')+prose(o.t))}
 return L}
function showAnswer(){if(!S||!S.items[S.k])return;const fb=$('#va-fb');if(!fb)return;if($('#va-peek')){hideAnswer();return}
 const cur=S.items[S.k],it=cur.it,pk=document.createElement('div');pk.id='va-peek';
 pk.innerHTML='<div class="va-feed va-peek">'+portrait('v-stern','sm')+'<div><div class="hd va-res">PROFESSOR MODE · ANSWER KEY</div><p class="va-pnote">Preview only: nothing is scored or locked.</p><div class="va-key">'+keyLines(cur).map(x=>'<p>'+x+'</p>').join('')+'</div>'+
  (it.built?'<p class="va-ins va-built"><b>BUILT STEP</b>'+prose(it.built)+'</p>':'')+'<details open><summary>Worked solution</summary><ol>'+it.sol(cur.p).map(s=>'<li>'+prose(s)+'</li>').join('')+'</ol></details><p class="va-ins"><b>KEY</b>'+prose(it.insight)+'</p></div></div>'+
  '<div class="va-ctl"><button class="btn" id="va-pk-back" type="button">◀ BACK TO QUESTION</button><span class="sp"></span><button class="btn primary" id="va-pk-next" type="button">'+(S.k+1<S.items.length?'NEXT QUESTION ▶':'SEE THE RESULT ▶')+'</button></div>';
 fb.prepend(pk);
 $('#va-pk-back').onclick=()=>{hideAnswer();const q=$('.va-title')||$('.va-q');if(q&&q.scrollIntoView)q.scrollIntoView({behavior:'smooth',block:'start'})};
 $('#va-pk-next').onclick=()=>{hideAnswer();skip()};
 const b=document.getElementById('pw-adm-ans');if(b){b.textContent='HIDE ANSWER';b.setAttribute('aria-pressed','true')}
 if(pk.scrollIntoView)pk.scrollIntoView({behavior:'smooth',block:'start'})}
function hideAnswer(){const pk=$('#va-peek');if(pk)pk.remove();const b=document.getElementById('pw-adm-ans');if(b){b.textContent='SHOW ANSWER';b.setAttribute('aria-pressed','false')}}
function start(tierKey,seed,ids){const t=tierOf(tierKey);seed=seed==null?(Date.now()%2147483647):seed;const R=rng(seed);
 if(t.locked&&!ids)return;const pool=visItems().filter(i=>i.tier===tierKey);const pick=ids?ids.map(id=>D.items.find(i=>i.id===id)):R.shuffle(pool).slice(0,Math.min(t.draw,pool.length));
 const E=eff(t);S={tier:t,draw:E.draw,pass:E.pass,seed,R,items:pick.map(it=>({it,p:it.gen?it.gen(R,gOf(t.gTier||tierKey)):{},credit:0,hint:false,parts:[]})),k:0,fuel:CFG.fuelStart,alt:0,wrongs:0};
 renderRun()}
/* ---------- layout: tier select ---------- */
/* ---------- pre-flight briefing (owner t14u): Fen, altitude/pass rules, fuel & hints, certification ---------- */
function briefing(v){const T=CFG.tiers,first=!T.some(t=>(v.tiers[t.key]||{}).runs),cert=T.find(t=>t.certifies),hid=T.find(t=>t.hidden);
 const fen=D.fenLine||'Fenwick Pell. Lab coat, two pens, no idea where either of them is. He gets one little part of every job: a line of maths, a label, a wire. In FIND THE BUG, that little part has quietly wrecked your work: a clock that still runs fast, a beam that never reaches its target, a crew booked on the wrong shuttle. Find his ONE wrong line, then say why it is wrong. The lines before it are fine. Usually.';
 return '<details class="va-brief"'+(first?' open':'')+'><summary class="hd">PRE-FLIGHT BRIEFING <small>'+(first?'read it once, then fly':'tap to read it again')+'</small></summary><div class="va-bgrid">'+
  '<section class="va-bfen">'+portrait('fen-eager','sm')+'<div><h3 class="hd">MEET FEN · “THE INTERN”</h3><p>'+esc(fen)+'</p><p class="va-bv"><b>VERA</b>I call him the Intern. He has a name. I don’t use it.</p></div></section>'+
  '<section><h3 class="hd">ALTITUDE = LIFTOFF</h3><p>The bar beside each question is your altitude. A clean answer is <b class="ok">THRUST +1</b>; partly right, or right after a hint, is <b class="mid">+'+CFG.partCredit+'</b>; wrong is <b class="bad">TURBULENCE</b>. Climb past the dashed line before the questions run out and you lift off. Questions are drawn at random every flight. No timer.</p>'+
   '<ul class="va-rules">'+T.filter(t=>t.locked||poolN(t.key)).map(t=>{if(t.locked)return '<li class="lockd"><i class="dot '+t.key+'"></i><b>'+esc(t.name)+' 🔒</b><span>CLASSIFIED · coming in a future mission</span></li>';const show=!t.hidden||tierOpen(t),E=eff(t);return '<li><i class="dot '+(show?t.key:'cloak')+'"></i><b>'+(show?esc(t.name):'Cloaked planet')+'</b><span>'+(show?gTag(t)+' · ':'')+E.pass+' of '+E.draw+' to lift off</span></li>'}).join('')+'</ul></section>'+
  '<div class="va-bcol"><section><h3 class="hd">FUEL &amp; HINTS</h3><p>Every flight launches with <b>'+CFG.fuelStart+' fuel</b>. A hint costs <b>'+CFG.hintCost+'</b>, one per question, and that question can then earn at most <b>+'+CFG.hintCredit+'</b>. Run the tank dry and you fly the rest on your own. Units on every answer, always.</p></section>'+
  '<section><h3 class="hd">CERTIFICATION</h3><p><b>Preflight Check</b> comes first: concepts only, no numbers, no planet. It is the recommended opener, but Moon is open too. Then clear each planet to open the next. Clear <b>'+esc(cert?cert.name:'the last planet')+'</b> and the suit part <b>'+esc(D.part||'')+'</b> is stamped <b class="ok">FLIGHT CERTIFIED</b> on the Workshop hub. Clearing Earth also unlocks <b>Jupiter (2.53 g)</b> — clear it to earn the gold <b class="tp">★ TEST PILOT</b> badge.'+(hid&&!hid.locked?' A <b>perfect</b> '+esc(tierOf(hid.unlock.replace('perfect:','')).name)+' flight uncloaks one more planet. I won’t say which. It’s big.':'')+'</p></section></div>'+checklist()+crew()+
 '</div></details>'}
/* gravity sets the difficulty, said as a rocketry pun at the top of Vera's intro (owner t19u, moved up top in t21u); cloaked planets stay unnamed */
function punLine(){if(D.punLine)return esc(D.punLine);const vis=CFG.tiers.filter(t=>tierVisible(t)&&!t.ground&&!t.locked),lo=vis[0],hi=vis[vis.length-1],cl=CFG.tiers.some(t=>!tierVisible(t)||t.locked);
 return '<b class="hd">RULE ONE</b><strong>Difficulty here is a matter of gravity.</strong> Same as real rocketry: the deeper the well, the more thrust it takes to climb out. '+esc(lo.name)+' at '+lo.g.toFixed(2)+' g is a hop; '+esc(hi.name)+' at '+hi.g.toFixed(2)+' g is a real burn'+(cl?(CFG.tiers.some(t=>t.locked)?'. Heavier wells exist. They’re classified for now.':'. Heavier wells exist. You’ll have to earn the coordinates.'):'. Nothing in this system pulls harder.')}
/* crew & Spaceport Ferrum strip in the briefing: small tappable thumbnails, one punchy line each (owner t18u/t19u: "visual seasoning") */
const CREW=[['v-stern','Vera','The examiner. Glasses low, standards high. Smiles about once a chapter.'],
 ['fen-eager','Fenwick “Fen” Pell','The Intern. Gets one little part of every job. Always the wrong one.'],
 ['u-torque','Torque','Strongman with tow cables. Thinks everything gives if you pull hard enough. Newton disagrees.'],
 ['u-slick','Mister Slick','Turns the plaza into frictionless ice, then acts surprised when momentum keeps going.'],
 ['u-glare','The Glare','Light cannons and blinding flashes. Loves a beam. Hates a well-aimed mirror.'],
 ['u-ferrum','Spaceport Ferrum','Home base: launch tower, harbour, ferries, and a clock tower that still runs fast.']];
function crew(){return '<section class="va-crew"><h3 class="hd">CREW &amp; SPACEPORT FERRUM</h3><ul>'+(D.crew||CREW).map(c=>'<li>'+portrait(c[0],'thumb')+'<div><b class="nm">'+esc(c[1])+'</b><span>'+esc(c[2])+'</span></div></li>').join('')+'</ul></section>'}
function checklist(){return '<section class="va-bcheck"><h3 class="hd">PILOT’S CHECKLIST</h3><p><strong>Good pilots follow checklists:</strong></p><ul class="va-check">'+(CFG.checklist||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
 '<p><strong>Good pilots ignore distractions…</strong> '+esc(CFG.distract||'')+'</p></section>'}
function home(){S=null;skipBtn(false);ansBtn(false);closeZoom();const v=prog();
 let h='<div class="va-home">'+portrait('v-stern','big')+'<div class="va-intro"><div class="va-tag hd">VERA ASKS · CHECKRIDE</div><p class="va-say"><b>VERA</b>'+esc(D.homeLine||'I\u2019m the examiner. You\u2019re the pilot, allegedly. Pick a planet; heavier gravity, harder questions.')+'</p>'+
  '<p class="va-pun">'+punLine()+'</p><p class="va-stem">'+esc(CFG.stem)+'</p>'+(v.cert?'<div class="va-certline hd">'+esc(D.part)+' · FLIGHT CERTIFIED ✓</div>':'')+((v.tiers.jupiter||{}).cleared?'<div class="va-tpline hd">★ TEST PILOT · JUPITER 2.53 g CLEARED</div>':'')+'</div></div><div class="va-tiers">';
 CFG.tiers.forEach(t=>{if(t.locked){h+='<button type="button" class="va-tier locked classified" data-t="'+t.key+'" aria-disabled="true" aria-label="'+esc(t.name)+', locked. '+esc(t.lockMsg||'')+'" title="'+esc(t.lockMsg||'')+'">'+planet(t.key,72)+'<span class="va-lock" aria-hidden="true">🔒</span><div class="nm hd">'+esc(t.name)+'</div><div class="gx">LOCKED</div><div class="st">CLASSIFIED · coming in a future mission</div></button>';return}
  if(!poolN(t.key))return;
  if(t.ground){const open=tierOpen(t),r=v.tiers[t.key]||{},E=eff(t);h+='<button class="va-tier ground '+(open?'open':'locked')+(r.cleared?' cleared':'')+'" data-t="'+t.key+'" '+(open?'':'aria-disabled="true"')+'>'+preflightIcon(72)+'<span class="va-rec hd">START HERE</span><div class="nm hd">'+esc(t.short||t.name)+'</div><div class="gx">'+esc(t.name)+'</div><div class="st">'+(open?(r.cleared?'CLEARED ✓ · best '+fmt(r.best,1)+'/'+E.draw:(r.runs?'best '+fmt(r.best||0,1)+'/'+E.draw+' · need '+E.pass:'concepts only · '+E.draw+' questions · need '+E.pass)):'🔒 finish every file first')+'</div></button>';return}
  if(!tierVisible(t)){h+='<div class="va-tier hidden"><div class="pl">?</div><div class="nm hd">???</div><div class="gx">CLOAKED</div><div class="st">Some planets only show up for perfect pilots.</div></div>';return}
  const open=tierOpen(t),r=v.tiers[t.key]||{};
  const tp=!!(t.badge&&r.cleared);
  h+='<button class="va-tier '+(open?'open':'locked')+(r.cleared?' cleared':'')+(tp?' badged':'')+'" data-t="'+t.key+'" '+(open?'':'aria-disabled="true"')+'>'+planet(t.key,72)+(tp?'<span class="va-tpchip hd">★ '+esc(t.badge)+'</span>':'')+
   '<div class="nm hd">'+(t.hidden?'':'Liftoff on ')+esc(t.name)+'</div><div class="gx">'+t.g.toFixed(2)+' g</div><div class="st">'+
   (open?(r.cleared?(tp?'★ '+esc(t.badge)+' · best '+fmt(r.best,1)+'/'+t.draw:'CLEARED ✓ · best '+fmt(r.best,1)+'/'+t.draw):(r.runs?'best '+fmt(r.best||0,1)+'/'+t.draw+' · need '+t.pass:t.draw+' questions · need '+t.pass+' to lift off')):'🔒 '+(t.unlock==='chapter'?'finish every file first':'clear '+tierOf(t.unlock.replace('perfect:','')).name+' first'))+'</div></button>'});
 h+='</div>'+briefing(v);root.innerHTML=h;
 $$('.va-tier.open',root).forEach(b=>b.onclick=()=>launch(b.dataset.t));$$('.va-tier.classified',root).forEach(b=>b.onclick=e=>e.preventDefault());loadGrav(()=>{})}
/* ---------- run screen ---------- */
function bar(){const t=S.tier,alt=Math.max(0,Math.min(1,S.alt/S.draw)),gl=S.pass/S.draw;
 return '<div class="va-bar" style="--alt:'+(alt*100)+'%;--gl:'+(gl*100)+'%"><div class="lbl hd">ALT</div><div class="tube"><div class="fill"></div><div class="gline"><span>'+(t.ground?'PASS':t.g.toFixed(2)+' g')+'</span></div><div class="suit">▲</div></div>'+
  '<div class="lbl hd">FUEL</div><div class="fuel"><div style="width:'+S.fuel+'%"></div></div><div class="cnt">'+(S.k+1>S.items.length?S.items.length:S.k+1)+' / '+S.items.length+'</div></div>'}
function renderRun(){const cur=S.items[S.k];if(!cur){return results()}skipBtn(true);ansBtn(true);
 const it=cur.it;cur.stage=0;cur.parts=[];
 root.innerHTML='<div class="va-run"><div class="va-side">'+bar()+'</div><div class="va-main"><div class="va-head"><span class="va-tag hd">'+(S.tier.ground?preflightIcon(26)+' '+esc(S.tier.short||S.tier.name)+' · '+esc(S.tier.name):planet(S.tier.key,26)+' '+esc(S.tier.name)+' · '+S.tier.g.toFixed(2)+' g')+'</span><span class="va-fmt hd">'+FMT[it.fmt]+'</span><span class="va-chs">'+esc(it.tags||'')+'</span></div>'+
  '<h2 class="va-title">'+esc(it.id)+' · '+esc(it.title)+(it.booster?' <span class="va-bbadge">BOOSTER</span>':'')+'</h2>'+
  '<div class="va-q">'+(it.fmt==='bug'?portrait('fen-eager','sm'):'')+'<p>'+prose(it.text(cur.p))+'</p></div>'+
  '<div class="va-vera">'+portrait(it.fmt==='argue'?'v-argue':'v-sceptic','sm')+'<p><b>VERA</b>'+prose(typeof it.vera==='function'?it.vera(cur.p):it.vera)+'</p></div>'+
  '<div class="va-work" id="va-work"></div><div class="va-ctl"><button class="btn" id="va-hint" type="button"'+(S.fuel<CFG.hintCost?' disabled':'')+'>HINT · −'+CFG.hintCost+' fuel</button><span class="sp"></span><button class="btn primary" id="va-go" type="button">LOCK IT IN</button></div><div id="va-fb"></div></div></div>'+(CFG.flash?'<div class="va-flash"></div>':'');
 $('#va-hint').onclick=()=>{if(cur.hint||S.fuel<CFG.hintCost)return;cur.hint=true;S.fuel-=CFG.hintCost;$('.va-side').innerHTML=bar();
  const d=document.createElement('div');d.className='va-hintbox';d.innerHTML='<p><b>HINT</b>'+prose(it.hint)+'</p><p class="snark"><b>VERA</b>'+prose(it.snark)+'</p>';$('#va-work').before(d);$('#va-hint').disabled=true};
 stage()}
function stages(it){const a={tools:['deck','num','follow'],mc:['mc','follow'],commit:['predict','num','follow'],bug:['line','why','num'],plan:['order','num','follow'],argue:['stance','hold']}[it.fmt];
 return a.filter(s=>s==='num'?!!it.ask:s==='follow'?!!it.follow:true)}
function stage(){const cur=S.items[S.k],it=cur.it,st=stages(it)[cur.stage],w=$('#va-work'),go=$('#va-go');
 const box=document.createElement('div');box.className='va-part va-'+st;w.appendChild(box);go.disabled=false;go.textContent='LOCK IT IN';
 PARTS[st].render(box,cur,it);
 go.onclick=()=>{const r=PARTS[st].check(box,cur,it);if(r==null)return;go.disabled=true;
  $$('button,input,select',box).forEach(e=>e.disabled=true);box.classList.add('locked');
  cur.parts.push({st,ok:r.ok});const v=document.createElement('div');v.className='va-verdict '+(r.ok?'ok':'bad');v.innerHTML=r.msg||'';if(r.msg)box.appendChild(v);
  if(!r.ok)turb();
  const next=()=>{cur.stage++;if(cur.stage<stages(it).length)stage();else finish()};
  const run=S,k=S.k;if(r.after)r.after(()=>{if(S===run&&S.k===k)next()});else next()}}
function turb(){S.wrongs++;const m=$('.va-run');if(!m)return;m.classList.remove('shake');void m.offsetWidth;m.classList.add('shake');
 const f=$('.va-flash');if(f){f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
 const b=$('.va-bar');if(b){b.classList.add('dip');setTimeout(()=>b&&b.classList.remove('dip'),900)}}
function finish(){const cur=S.items[S.k],it=cur.it,ps=cur.parts;cur.done=true;const main=ps[0].ok,all=ps.every(x=>x.ok);
 let c=all?1:(it.fmt==='argue'?(ps[0].ok||ps[1].ok?CFG.partCredit:0):(main&&ps.filter(x=>x.ok).length>=ps.length/2?CFG.partCredit:0));
 if(cur.hint)c=Math.min(c,CFG.hintCredit);cur.credit=c;S.alt+=c;$('.va-side').innerHTML=bar();
 hideAnswer();const fb=$('#va-fb'),good=c===1;
 fb.innerHTML='<div class="va-feed '+(good?'ok':c>0?'mid':'bad')+'">'+portrait(good?'v-tick':c>0?'v-sceptic':'v-facepalm','sm')+(it.fmt==='bug'?portrait(good?'fen-sorry':'fen-confused','sm'):'')+'<div><div class="hd va-res">'+(good?'THRUST +1':c>0?'PARTIAL THRUST +'+c:'TURBULENCE')+'</div>'+
  (good?'':'<p><b>VERA</b>'+prose(typeof it.wrong==='function'?it.wrong(cur.p):it.wrong)+'</p>')+
  (it.built?'<p class="va-ins va-built"><b>BUILT STEP</b>'+prose(it.built)+'</p>':'')+'<details'+(good?'':' open')+'><summary>Worked solution</summary><ol>'+it.sol(cur.p).map(s=>'<li>'+prose(s)+'</li>').join('')+'</ol></details><p class="va-ins"><b>KEY</b>'+prose(it.insight)+'</p></div></div>'+
  '<div class="va-ctl"><span class="sp"></span><button class="btn primary" id="va-next" type="button">'+(S.k+1<S.items.length?'NEXT QUESTION ▶':'SEE THE RESULT ▶')+'</button></div>';
 $('#va-hint').disabled=true;$('#va-next').onclick=()=>{S.k++;renderRun();window.scrollTo(0,0)};fb.scrollIntoView&&fb.scrollIntoView({block:'nearest'})}
/* ---------- results + certification ---------- */
function results(){skipBtn(false);ansBtn(false);const t=S.tier,sc=S.items.reduce((a,x)=>a+x.credit,0),pass=sc>=S.pass-1e-9,perfect=sc>=S.items.length-1e-9;
 const v=prog(),prevCleared=!!(v.tiers[t.key]||{}).cleared,prevPerf=!!(v.tiers[t.key]||{}).perfect;
 const r=Object.assign({runs:0,best:0},v.tiers[t.key]);r.runs++;r.best=Math.max(r.best,sc);if(pass)r.cleared=true;if(perfect)r.perfect=true;v.tiers[t.key]=r;
 let cert=false,firstCert=false;if(pass&&t.certifies){cert=true;if(!v.cert){firstCert=true;v.cert=true}}
 const tpBadge=pass&&t.badge?t.badge:null,firstTp=!!(tpBadge&&!prevCleared);
 const nowJup=(pass&&!prevCleared&&CFG.tiers.some(x=>x.unlock===t.key&&!x.locked&&poolN(x.key)>0))||(perfect&&!prevPerf&&CFG.tiers.some(x=>x.unlock==='perfect:'+t.key&&!x.locked&&poolN(x.key)>0));
 saveProg(v);
 const review=[...new Set(S.items.filter(x=>x.credit<1).flatMap(x=>x.it.review||x.it.cards||[]))];
 const cards=(window.PW_SC||[]).filter(c=>review.includes(c.id));
 root.innerHTML='<div class="va-results '+(pass?'up':'down')+(tpBadge?' tp':'')+'">'+bar()+'<div class="va-rbody">'+(tpBadge?'<div class="va-stamp va-stamp-gold hd">★ '+esc(tpBadge)+'<br>'+esc(D.part)+'</div>':cert?'<div class="va-stamp hd">'+esc(D.part)+'<br>FLIGHT CERTIFIED</div>':'')+
  '<img class="va-scene" src="'+ART+(pass?'s-liftoff':'s-turbulence')+'.jpg" alt="'+(pass?'Liftoff':'Turbulence')+'" data-zoom="'+(pass?'s-liftoff':'s-turbulence')+'" tabindex="0" role="button" title="Tap to enlarge">'+'<div class="va-big hd">'+(pass?'LIFTOFF':'NOT TODAY')+'</div><div class="va-score">'+fmt(sc,1)+' / '+S.items.length+' thrust · needed '+S.pass+' on '+esc(t.name)+' ('+gTag(t)+')'+(S.items.some(x=>x.skipped)?' · '+S.items.filter(x=>x.skipped).length+' skipped in Professor Mode':'')+'</div>'+
  '<div class="va-vera">'+portrait((cert&&firstCert)||firstTp?'v-smile':pass?'v-tick':'v-facepalm',(cert&&firstCert)||firstTp?'cert':'sm')+'<p><b>VERA</b>'+esc(cert&&firstCert?(D.certLine||'Glasses off. That was flying. Don\u2019t let it go to your head; it\u2019s already big enough.'):pass?(t.certifies?'Certified. Again. Fine.':t.ground?'Grounded. Good. Now we light the engines: the Moon is waiting.':topTier(t)?(D.topLine||'Cleared '+t.name+' at 2.53 g. Test Pilot wings stamped. There isn\u2019t a heavier planet in this system — take the bow, just don\u2019t expect me to clap.'):'Cleared. Don\u2019t celebrate; the next planet is heavier.'):'You hit the ground with style. Review these and come back.')+'</p></div>'+
  (nowJup?'<p class="va-jup">'+planet('jupiter',40)+' Earth cleared. Jupiter (2.53 g) is now unlocked — fly it for the gold TEST PILOT badge.</p>':'')+
  (cards.length?'<div class="va-review"><div class="hd">REVIEW THESE CARDS</div>'+cards.map(c=>'<a class="chip" href="../../source/index.html?from=vera-ch'+D.ch+'#'+c.id+'">'+esc(c.title)+'</a>').join(' ')+'</div>':'')+
  '<div class="va-ctl"><button class="btn" id="va-home" type="button">◀ PLANETS</button><span class="sp"></span><button class="btn primary" id="va-again" type="button">FLY AGAIN</button></div></div></div>';
 $('#va-home').onclick=home;$('#va-again').onclick=()=>start(t.key)}
/* ---------- parts ---------- */
function optsHTML(name,opts){return '<div class="va-opts">'+opts.map((o,i)=>'<button type="button" class="va-opt" data-i="'+i+'">'+prose(o.t)+'</button>').join('')+'</div>'}
function choose(box){$$('.va-opt',box).forEach(b=>b.onclick=()=>{$$('.va-opt',box).forEach(x=>x.classList.remove('on'));b.classList.add('on')})}
function chosen(box){const b=$('.va-opt.on',box);return b?+b.dataset.i:null}
function need(box,msg){let n=$('.va-need',box);if(!n){n=document.createElement('div');n.className='va-need';box.appendChild(n)}n.textContent=msg;return null}
function deck(){const all=window.PW_SC||[];const seen=new Set();return all.filter(c=>{if(seen.has(c.id))return false;seen.add(c.id);return ORD(c.ch)<=ORD(D.ch)||(window.PW_SCX&&PW_SCX.unlocked(c))})}
const PARTS={
 deck:{render(b,cur,it){const cs=deck();cur.deckOrder=cs.map(c=>c.id);
   /* v22: one chapter at a time (chapter tabs + topic tabs), selections kept and counted across chapters, no inner scrollbar */
   const chs=[...new Set(cs.map(c=>c.ch))].sort((a,b)=>ORD(a)-ORD(b)),TP=c=>c.topic||'Other';
   b.innerHTML='<div class="va-lbl hd">1 · PICK YOUR TOOLS <small>from your SOURCE CODE deck ('+cs.length+' cards, one chapter at a time). Good pilots ignore distractions: pick every law you need, nothing extra.</small></div>'+
   '<div class="va-chtabs" role="tablist" aria-label="Chapters">'+chs.map(ch=>'<button type="button" role="tab" class="va-chtab" data-ch="'+ch+'"><span class="hd">'+ROM[ch]+'</span><span class="n" hidden>0</span></button>').join('')+'</div>'+
   '<div class="va-tptabs" hidden></div>'+
   '<div class="va-deck">'+chs.map(ch=>{const tps=[...new Set(cs.filter(c=>c.ch===ch).map(TP))];
     return '<div class="dk" data-ch="'+ch+'"><span class="dch hd">'+ROM[ch]+'</span>'+tps.map(tp=>'<div class="dtp" data-tp="'+esc(tp)+'"><span class="dtl">'+esc(tp)+'</span>'+
      cs.filter(c=>c.ch===ch&&TP(c)===tp).map(c=>'<button type="button" class="va-card" data-id="'+c.id+'" data-ch="'+ch+'">'+esc(c.title)+'</button>').join('')+'</div>').join('')+'</div>'}).join('')+'</div>'+
   '<div class="va-picked" aria-live="polite"></div>';
   const dk=$('.va-deck',b);const wrap=document.createElement('div');wrap.className='va-deckwrap';dk.replaceWith(wrap);wrap.appendChild(dk);
   const tpb=$('.va-tptabs',b),pk=$('.va-picked',b);let curCh=chs.includes(D.ch)?D.ch:chs[chs.length-1],curTp='ALL';
   const sync=()=>{const on=$$('.va-card.on',b);
    $$('.va-chtab',b).forEach(t=>{const n=on.filter(x=>x.dataset.ch===t.dataset.ch).length,sp=$('.n',t);sp.textContent=n;sp.hidden=!n;t.classList.toggle('has',n>0);
     const a=+t.dataset.ch===curCh;t.classList.toggle('on',a);t.setAttribute('aria-selected',a?'true':'false');t.setAttribute('aria-label','Chapter '+ROM[+t.dataset.ch]+(n?', '+n+' picked':''))});
    pk.innerHTML='<span class="hd">TOOLBELT · '+on.length+' picked</span>'+(on.length?on.map(x=>'<button type="button" class="va-pill" data-id="'+x.dataset.id+'" title="Tap to remove">'+ROM[+x.dataset.ch]+' · '+esc(x.textContent)+' <b aria-hidden="true">✕</b></button>').join(''):'<i>nothing yet: picks from every chapter collect here</i>');
    $$('.va-pill',pk).forEach(p=>p.onclick=()=>{const c=$('.va-card[data-id="'+p.dataset.id+'"]',b);if(c){c.classList.remove('on');sync()}})};
   const show=()=>{$$('.dk',dk).forEach(d=>d.hidden=+d.dataset.ch!==curCh);
    const d=$('.dk[data-ch="'+curCh+'"]',dk),tps=d?$$('.dtp',d).map(x=>x.dataset.tp):[];
    tpb.innerHTML=tps.length>1?['ALL',...tps].map(t=>'<button type="button" class="va-tptab'+(t===curTp?' on':'')+'" data-tp="'+esc(t)+'">'+esc(t==='ALL'?'ALL TOPICS':t)+'</button>').join(''):'';tpb.hidden=tps.length<2;
    if(d)$$('.dtp',d).forEach(x=>x.hidden=curTp!=='ALL'&&x.dataset.tp!==curTp);
    $$('.va-tptab',tpb).forEach(x=>x.onclick=()=>{curTp=x.dataset.tp;show()});sync()};
   $$('.va-chtab',b).forEach(t=>t.onclick=()=>{curCh=+t.dataset.ch;curTp='ALL';show()});
   $$('.va-card',b).forEach(x=>x.onclick=()=>{x.classList.toggle('on');sync()});
   cur.deckSync=sync;cur.deckShow=(c,t)=>{curCh=c;curTp=t||'ALL';show()};cur.deckMore=()=>{};show()},
  check(b,cur,it){const on=$$('.va-card.on',b).map(x=>x.dataset.id);if(!on.length)return need(b,'Pick at least one card.');
   const req=it.cards,ok=req.every(r=>on.includes(r)||(it.cardsAlt&&it.cardsAlt[r]&&it.cardsAlt[r].some(a=>on.includes(a))))&&on.length<=req.length+CFG.toolsExtra;
   $$('.va-card',b).forEach(x=>{if(req.includes(x.dataset.id))x.classList.add('need')});
   /* collapse the deck to the chosen + correct cards, so the feedback sits cleanly below */
   const alts=it.cardsAlt||{};$$('.va-card',b).forEach(x=>{const id=x.dataset.id;const keep=x.classList.contains('on')||req.includes(id)||req.some(r=>alts[r]&&alts[r].includes(id));if(!keep)x.remove()});
   $$('.va-deck .dtp',b).forEach(d=>{if(!d.querySelector('.va-card'))d.remove()});$$('.va-deck .dk',b).forEach(d=>{if(!d.querySelector('.va-card'))d.remove()});
   $$('.va-chtabs,.va-tptabs,.va-picked',b).forEach(e=>e.hidden=true);$$('.va-deck .dk,.va-deck .dtp',b).forEach(e=>e.hidden=false);const dk2=$('.va-deck',b);dk2.classList.add('done');dk2.parentElement.classList.remove('more');
   const names=req.map(r=>((window.PW_SC||[]).find(c=>c.id===r)||{title:r}).title);
   return {ok,msg:ok?'<b>VERA</b> Right tools. Now use them.':'<b>VERA</b> '+(on.length>req.length+CFG.toolsExtra?'You emptied the toolbox on the floor. ':'Not quite. ')+'You need: '+esc(names.join(' + '))+'.'}}},
 num:{render(b,cur,it){const a=it.ask,us=S.R.shuffle(a.units);
   b.innerHTML='<div class="va-lbl hd">'+(stages(it).length>1?'ANSWER':'ANSWER')+'</div><p class="va-ask">'+prose(typeof a.q==='function'?a.q(cur.p):a.q)+'</p><div class="va-num"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Your number" placeholder="number">'+
   '<select aria-label="Unit"><option value="">unit…</option>'+us.map(u=>'<option>'+esc(u)+'</option>').join('')+'</select>'+(a.dir?'<select class="dir" aria-label="Direction"><option value="">direction…</option>'+a.dir.map(d=>'<option>'+esc(d)+'</option>').join('')+'</select>':'')+'</div>'},
  check(b,cur,it){const a=it.ask,raw=$('input',b).value.trim().replace(/\s/g,'').replace(/,(?=\d{3}\b)/g,'').replace(',','.'),u=$('select',b).value,d=a.dir?$('select.dir',b).value:'';
   if(raw===''||isNaN(+raw))return need(b,'Type a number.');if(!u)return need(b,'Units. Vera is watching.');if(a.dir&&!d)return need(b,'Which direction?');
   const want=a.val(cur.p),f=u===a.unit?1:(a.alt&&a.alt[u]);const tol=a.tol||CFG.tolDefault;
   const okU=!!f,okV=okU&&Math.abs(+raw/f-want)<=Math.abs(want)*tol+1e-9,okD=!a.dir||d===a.dirOk;const ok=okU&&okV&&okD;
   return {ok,msg:'<b>VERA</b> '+(ok?'Logged: '+esc(raw+' '+u)+'. Correct.':(!okU?'Wrong kind of unit: that isn\u2019t even measuring the right thing. ':'')+(okU&&!okV?'The number is off. ':'')+(!okD?'Wrong direction. ':'')+'Answer: '+fmt(want,a.dp)+' '+esc(a.unit)+(a.dir?' '+esc(a.dirOk):'')+'.')}}},
 mc:{render(b,cur,it){const o=S.R.shuffle(it.opts);cur.mcOrder=o;b.innerHTML='<div class="va-lbl hd">PICK ONE</div>'+optsHTML('mc',o);choose(b)},
  check(b,cur,it){const i=chosen(b);if(i==null)return need(b,'Pick one.');const o=cur.mcOrder[i];
   $$('.va-opt',b).forEach((x,k)=>{const oo=cur.mcOrder[k];x.insertAdjacentHTML('beforeend','<small class="trap">'+esc(oo.trap)+'</small>');if(oo.ok)x.classList.add('right');else if(k===i)x.classList.add('wrong')});
   return {ok:!!o.ok,msg:'<b>VERA</b> '+(o.ok?'Correct. Now the hard part.':esc(o.vera||'No.'))}}},
 follow:{render(b,cur,it){const f=it.follow;const o=S.R.shuffle(f.opts);cur.fOrder=o;b.innerHTML='<div class="va-lbl hd">FOLLOW-UP</div><p class="va-ask">'+prose(f.q)+'</p>'+optsHTML('f',o);choose(b)},
  check(b,cur,it){const i=chosen(b);if(i==null)return need(b,'Pick one.');const o=cur.fOrder[i];$$('.va-opt',b).forEach((x,k)=>{if(cur.fOrder[k].ok)x.classList.add('right');else if(k===i)x.classList.add('wrong')});
   return {ok:!!o.ok,msg:'<b>VERA</b> '+(o.ok?'Yes. That\u2019s the assumption doing the work.':'No. '+esc(it.follow.why||''))}}},
 predict:{render(b,cur,it){const o=it.predict.opts;b.innerHTML='<div class="va-lbl hd">COMMIT: YOUR PREDICTION</div><p class="va-ask">'+prose(it.predict.q)+'</p>'+optsHTML('p',o)+'<div class="va-sim"></div>';choose(b)},
  check(b,cur,it){const i=chosen(b);if(i==null)return need(b,'Commit to something. That\u2019s the whole point.');const ok=!!it.predict.opts[i].ok;
   return {ok,msg:'<b>VERA</b> '+(ok?'Locked in. Let\u2019s see.':'Locked in. Let\u2019s see how that goes.'),after(next){const s=$('.va-sim',b);s.classList.add('on');(SIMS[it.sim]||((e,p,d)=>d()))(s,cur.p,()=>{s.insertAdjacentHTML('beforeend','<p class="va-simcap">'+prose(it.predict.reveal||'')+'</p>');next()})}}}},
 line:{render(b,cur,it){const L=it.lines(cur.p);b.innerHTML='<div class="va-lbl hd">FEN\u2019S WORK · TAP THE LINE THAT WRECKED IT</div>'+portrait('fen-sheepish','tiny')+'<div class="va-lines">'+L.map((l,i)=>'<button type="button" class="va-opt va-ln" data-i="'+i+'"><span class="n">'+(i+1)+'</span>'+prose(l)+'</button>').join('')+'</div>';choose(b)},
  check(b,cur,it){const i=chosen(b);if(i==null)return need(b,'Tap a line.');const ok=i===it.bad;$$('.va-opt',b).forEach((x,k)=>{if(k===it.bad)x.classList.add('wrong-line');});
   return {ok,msg:'<b>VERA</b> '+(ok?'That\u2019s the one. The Intern sends his apologies. To the equipment.':'Line '+(i+1)+' is fine. It was line '+(it.bad+1)+'.')}}},
 why:{render(b,cur,it){const o=S.R.shuffle(it.why);cur.wOrder=o;b.innerHTML='<div class="va-lbl hd">WHY IS LINE '+(it.bad+1)+' WRONG?</div>'+optsHTML('w',o);choose(b)},
  check(b,cur,it){const i=chosen(b);if(i==null)return need(b,'Pick a reason.');const o=cur.wOrder[i];$$('.va-opt',b).forEach((x,k)=>{if(cur.wOrder[k].ok)x.classList.add('right');else if(k===i)x.classList.add('wrong')});return {ok:!!o.ok,msg:'<b>VERA</b> '+(o.ok?'Yes.':'No. The real reason is marked.')}}},
 order:{render(b,cur,it){const all=S.R.shuffle(it.steps(cur.p).map((t,i)=>({t,i})).concat(it.decoys(cur.p).map(t=>({t,i:-1}))));cur.pool=all;cur.plan=[];
   b.innerHTML='<div class="va-lbl hd">PLAN THE FLIGHT <small>tap a step to add it, drag ⋮⋮ to reorder, ✕ to remove. Some steps are decoys: leave them out.</small></div><div class="va-plan"><div class="va-pool"></div><ol class="va-seq"></ol></div>';draw();
   function draw(){const pool=$('.va-pool',b),seq=$('.va-seq',b);pool.innerHTML=cur.pool.filter(x=>!cur.plan.includes(x)).map(x=>'<button type="button" class="va-step" data-k="'+cur.pool.indexOf(x)+'">'+prose(x.t)+'</button>').join('')||'<small>all steps used</small>';
    seq.innerHTML=cur.plan.map((x,j)=>'<li class="va-sl" data-j="'+j+'"><span class="grip" aria-label="drag">⋮⋮</span><span class="tx">'+prose(x.t)+'</span><button type="button" class="x" aria-label="remove">✕</button></li>').join('')||'<li class="empty">Your plan is empty.</li>';
    $$('.va-step',pool).forEach(e=>e.onclick=()=>{cur.plan.push(cur.pool[+e.dataset.k]);draw()});
    $$('.va-sl .x',seq).forEach(e=>e.onclick=()=>{cur.plan.splice(+e.closest('li').dataset.j,1);draw()});
    $$('.va-sl .grip',seq).forEach(g=>g.addEventListener('pointerdown',ev=>{ev.preventDefault();const li=g.closest('li'),j0=+li.dataset.j;li.classList.add('drag');g.setPointerCapture&&g.setPointerCapture(ev.pointerId);
     const mv=e2=>{const lis=$$('.va-sl',seq);let to=lis.length-1;for(let k=0;k<lis.length;k++){const r=lis[k].getBoundingClientRect();if(e2.clientY<r.top+r.height/2){to=k;break}}li.dataset.to=to;lis.forEach(x=>x.classList.toggle('drop',+x.dataset.j===to&&x!==li))};
     const up=()=>{g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',up);g.removeEventListener('pointercancel',up);let to=li.dataset.to==null?j0:+li.dataset.to;if(to>j0)to--;const x=cur.plan.splice(j0,1)[0];cur.plan.splice(to,0,x);draw()};
     g.addEventListener('pointermove',mv);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up)}))}
   cur.drawPlan=draw},
  check(b,cur,it){if(!cur.plan.length)return need(b,'Build a plan first.');const n=it.steps(cur.p).length;const ok=cur.plan.length===n&&cur.plan.every((x,j)=>x.i===j);
   const right=it.steps(cur.p);b.insertAdjacentHTML('beforeend',ok?'':'<div class="va-right"><b>Vera\u2019s plan:</b><ol>'+right.map(t=>'<li>'+prose(t)+'</li>').join('')+'</ol></div>');
   return {ok,msg:'<b>VERA</b> '+(ok?'Clean plan. Now fly it.':cur.plan.some(x=>x.i<0)?'You packed a decoy. That step would have crashed you.':'Right pieces, wrong order. Order is the plan.')}}},
 stance:{render(b,cur,it){const o=S.R.shuffle(it.opts);cur.sOrder=o;b.innerHTML='<div class="va-lbl hd">DEFEND OR CONCEDE?</div>'+optsHTML('s',o);choose(b)},
  check(b,cur,it){const i=chosen(b);if(i==null)return need(b,'Pick a side.');const o=cur.sOrder[i];cur.firstOk=!!o.ok;cur.firstPick=o;
   return {ok:!!o.ok,msg:'<b>VERA</b> '+prose(o.push)}}},
 hold:{render(b,cur,it){const o=cur.sOrder;b.innerHTML='<div class="va-lbl hd">SHE PUSHED BACK. FINAL ANSWER?</div><p class="va-ask">Keep your answer, or switch. Examiners argue with right answers too.</p>'+optsHTML('h',o);choose(b);
   const k=o.indexOf(cur.firstPick);$$('.va-opt',b)[k].classList.add('on','was')},
  check(b,cur,it){const i=chosen(b);if(i==null)return need(b,'Pick one.');const o=cur.sOrder[i];$$('.va-opt',b).forEach((x,k)=>{if(cur.sOrder[k].ok)x.classList.add('right');else if(k===i)x.classList.add('wrong')});
   const held=o===cur.firstPick;return {ok:!!o.ok,msg:'<b>VERA</b> '+esc(o.ok?(held?'You held. Good: I was testing whether you would.':'You got there. Next time, get there first.'):(held?'You held a wrong answer. Brave. Wrong.':'You talked yourself out of it. I barely tried.'))}}}
};
/* ---------- mini sims for COMMIT, THEN SEE ---------- */
function anim(dur,f,done){const t0=performance.now();const step=t=>{const u=Math.min(1,(t-t0)/dur);f(u);if(u<1)requestAnimationFrame(step);else done&&done()};requestAnimationFrame(step)}
const SIMS={
 glide(el,p,done){el.innerHTML='<svg viewBox="0 0 400 120" class="sim"><rect x="0" y="40" width="400" height="22" fill="#bfe9ff" opacity=".35"/><text x="6" y="34" class="t">ICE</text><rect x="0" y="96" width="400" height="22" fill="#6b6f7a" opacity=".5"/><text x="6" y="90" class="t">CONCRETE (ghost, for comparison)</text><circle id="g1" cx="20" cy="51" r="9" fill="#ff5a5a"/><circle id="g2" cx="20" cy="107" r="9" fill="#ff5a5a" opacity=".4"/><text id="gt" x="300" y="20" class="t"></text></svg>';
  const T=p.t,v=p.v,X=d=>20+d*360/(v*T);anim(2600,u=>{const t=u*T;el.querySelector('#g1').setAttribute('cx',X(v*t));const dc=Math.min(v*t-0.9*t*t, v*v/3.6);el.querySelector('#g2').setAttribute('cx',X(Math.max(0,dc)));el.querySelector('#gt').textContent='t = '+t.toFixed(1)+' s · v = '+v+' m/s'},done)},
 orbit(el,p,done){el.innerHTML='<svg viewBox="0 0 300 300" class="sim"><circle cx="150" cy="150" r="26" fill="#3a8fe0"/><circle cx="150" cy="150" r="60" fill="none" stroke="#3be3ff" stroke-dasharray="3 5"/><circle cx="150" cy="150" r="'+(60*Math.min(p.k,2.3))+'" fill="none" stroke="#ffb84a" stroke-dasharray="3 5"/><circle id="o1" r="7" fill="#3be3ff"/><circle id="o2" r="7" fill="#ffb84a"/><text x="10" y="20" class="t">cyan: old orbit · amber: '+p.k+'× the radius</text></svg>';
  const R2=60*Math.min(p.k,2.3),w1=1,w2=Math.pow(p.k,-1.5);anim(4200,u=>{const a1=u*Math.PI*4*w1,a2=u*Math.PI*4*w2;const s=(id,r,a)=>{const e=el.querySelector(id);e.setAttribute('cx',150+r*Math.cos(a));e.setAttribute('cy',150-r*Math.sin(a))};s('#o1',60,a1);s('#o2',R2,a2)},done)},
 cable(el,p,done){el.innerHTML='<svg viewBox="0 0 400 140" class="sim"><line x1="60" y1="60" x2="340" y2="60" stroke="#ccc" stroke-width="4"/><rect id="cw" x="20" y="30" width="40" height="60" fill="#ff5a5a"/><rect x="340" y="30" width="40" height="60" fill="#8a6a4a"/><rect x="170" y="44" width="60" height="32" rx="6" fill="#101e3c" stroke="#3be3ff"/><text id="cm" x="200" y="66" text-anchor="middle" class="t big">0 N</text><text id="cl" x="200" y="120" text-anchor="middle" class="t">Torque ⟵ cable meter ⟶ Avi</text></svg>';
  anim(1800,u=>{el.querySelector('#cm').textContent=Math.round(u*p.F).toLocaleString('en-US')+' N'},()=>{setTimeout(()=>{el.querySelector('#cw').setAttribute('fill','#6b6f7a');el.querySelector('#cl').textContent='Swap Avi for a wall: the meter still reads '+p.F.toLocaleString('en-US')+' N';done()},600)})},
 filters(el,p,done){el.innerHTML='<svg viewBox="0 0 400 140" class="sim"><rect x="0" y="55" width="400" height="30" fill="url(#lg)"/><defs><linearGradient id="lg"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".5"/><stop id="ls1" offset=".55" stop-color="#fff" stop-opacity=".25"/><stop id="ls2" offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'+
  [100,200,300].map((x,i)=>'<g transform="translate('+x+',70)"><rect x="-6" y="-50" width="12" height="100" fill="#3be3ff" opacity="'+(i===1?0:.6)+'" id="f'+i+'"/><text y="64" text-anchor="middle" class="t" id="ft'+i+'">'+(i===0?'0°':i===2?'90°':'')+'</text></g>').join('')+'<text id="fo" x="390" y="20" text-anchor="end" class="t big">0 %</text></svg>';
  setTimeout(()=>{anim(1500,u=>{el.querySelector('#f1').setAttribute('opacity',.6*u);el.querySelector('#ft1').textContent='45°';el.querySelector('#ls2').setAttribute('stop-opacity',.12*u);el.querySelector('#fo').textContent=(12.5*u).toFixed(1)+' %'},done)},700)}
};
/* ---------- Chapter II sims: drips (C2M6), canshot (C2E2), mirror (C2E3) ---------- */
Object.assign(SIMS,{
 drips(el,p,done){const n=p.n,X=s=>30+340*s,Y=s=>30+80*s;
  let h='<svg viewBox="0 0 400 170" class="sim"><line x1="30" y1="38" x2="370" y2="118" stroke="#8d93a3" stroke-width="5" stroke-linecap="round"/><rect x="4" y="2" width="20" height="22" rx="4" fill="#3be3ff" opacity=".45"/><circle id="dd" cx="14" cy="30" r="3.5" fill="#3be3ff" opacity="0"/>';
  for(let k=1;k<=n;k++){const s=k*k/(n*n),x=X(s),y=Y(s)+8,up=k%2===0;h+='<g id="dm'+k+'" opacity=".15"><line x1="'+x+'" y1="'+(y-12)+'" x2="'+x+'" y2="'+(y+12)+'" stroke="#ffb84a" stroke-width="2.5"/><text x="'+x+'" y="'+(up?y-18:y+26)+'" text-anchor="middle" class="t">'+k+': '+fmt(p.d1*k*k,0)+' cm</text></g>'}
  h+='<circle id="db" cx="30" cy="30" r="7" fill="#ff5a5a"/><text id="dt" x="392" y="20" text-anchor="end" class="t big">drip 0</text><text x="200" y="162" text-anchor="middle" class="t">marks at '+Array.from({length:n},(_,i)=>(i+1)*(i+1)).join(', ')+' × the first drip’s distance</text></svg>';el.innerHTML=h;
  const q=s=>el.querySelector(s);let last=0;anim(3400,u=>{const s=u*u;q('#db').setAttribute('cx',X(s));q('#db').setAttribute('cy',Y(s));const k=Math.min(n,Math.floor(u*n+1e-6));
   if(k>last){for(let j=last+1;j<=k;j++)q('#dm'+j).setAttribute('opacity','1');last=k;q('#dt').textContent='drip '+k;q('#dd').setAttribute('opacity','1');setTimeout(()=>{const d=q('#dd');d&&d.setAttribute('opacity','0')},180)}},done)},
 canshot(el,p,done){const D=p.D,H=p.H,g=9.81,sc=Math.min(320/D,120/H),gx=30,gy=150,X=x=>gx+x*sc,Y=y=>gy-y*sc,cx=X(D);
  const L=Math.hypot(D,H),v=1.3*p.vmin,c=D/L,s=H/L,T=L/v;
  el.innerHTML='<svg viewBox="0 0 400 175" class="sim"><line x1="0" y1="'+(gy+8)+'" x2="400" y2="'+(gy+8)+'" stroke="#6b6f7a" stroke-width="3"/><line x1="'+gx+'" y1="'+gy+'" x2="'+cx+'" y2="'+Y(H)+'" stroke="#3be3ff" stroke-dasharray="5 5" opacity=".8"/>'+
   '<rect x="'+(gx-14)+'" y="'+(gy-5)+'" width="20" height="10" rx="2" fill="#c9ccd6" transform="rotate('+(-Math.atan2(H,D)*180/Math.PI)+' '+gx+' '+gy+')"/><line x1="'+cx+'" y1="'+(Y(H)-30)+'" x2="'+cx+'" y2="'+(Y(H)-9)+'" stroke="#8d93a3" id="cw"/>'+
   '<rect id="can" x="'+(cx-6)+'" y="'+(Y(H)-9)+'" width="12" height="16" rx="2" fill="#ffb84a"/><circle id="dart" cx="'+gx+'" cy="'+gy+'" r="4" fill="#ff5a5a"/><path id="tr" d="" stroke="#ff5a5a" fill="none" stroke-width="1.5" opacity=".7"/>'+
   '<text x="8" y="16" class="t">dashed: the sight line · speed shown: 1.3 × the least speed</text><text id="ct" x="8" y="40" class="t big"></text></svg>';
  const q=k=>el.querySelector(k);let path='M'+gx+' '+gy;q('#cw').setAttribute('opacity','.4');
  anim(2600,u=>{const t=u*T,dx=v*c*t,dy=v*s*t-0.5*g*t*t,cy=H-0.5*g*t*t;q('#dart').setAttribute('cx',X(dx));q('#dart').setAttribute('cy',Y(dy));path+=' L'+X(dx).toFixed(1)+' '+Y(dy).toFixed(1);q('#tr').setAttribute('d',path);
   q('#can').setAttribute('y',Y(cy)-9);q('#ct').textContent='t = '+t.toFixed(2)+' s'},()=>{q('#ct').textContent='HIT · both fell '+fmt(0.5*g*T*T,1)+' m';done()})},
 mirror(el,p,done){const a=p.a,b=p.b,D=p.D,sc=Math.min(300/D,78/b),my=100,ax=50,X=x=>ax+x*sc,A=[X(0),my-a*sc],Sn=[X(D),my-b*sc],I=[X(D),my+b*sc],B=[X(p.x),my];
  el.innerHTML='<svg viewBox="0 0 400 200" class="sim"><rect x="8" y="6" width="384" height="188" rx="26" fill="none" stroke="#2c3d66" stroke-width="2"/><line x1="20" y1="'+my+'" x2="380" y2="'+my+'" stroke="#bfe9ff" stroke-width="4"/><text x="384" y="'+(my-6)+'" text-anchor="end" class="t">mirror strip</text>'+
   '<text x="24" y="188" class="t">ferry → '+p.v+' m/s, smooth (top view)</text><line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+I[0]+'" y2="'+I[1]+'" stroke="#ffb84a" stroke-dasharray="5 5" opacity="0" id="ml"/>'+
   '<circle cx="'+I[0]+'" cy="'+I[1]+'" r="6" fill="none" stroke="#ffb84a" stroke-dasharray="2 2" id="mi" opacity="0"/><text x="'+(I[0]-4)+'" y="'+(I[1]-12)+'" text-anchor="end" class="t" id="mit" opacity="0">sensor’s mirror image</text>'+
   '<circle cx="'+A[0]+'" cy="'+A[1]+'" r="7" fill="#ff5a5a"/><text x="'+A[0]+'" y="'+(A[1]-11)+'" text-anchor="middle" class="t">Avi</text><rect x="'+(Sn[0]-6)+'" y="'+(Sn[1]-6)+'" width="12" height="12" fill="#3be3ff"/><text x="'+(Sn[0]-10)+'" y="'+(Sn[1]+4)+'" text-anchor="end" class="t">sensor</text>'+
   '<polyline id="bm" points="" fill="none" stroke="#ff5a5a" stroke-width="2.5"/><circle id="bp" cx="'+B[0]+'" cy="'+B[1]+'" r="5" fill="#5dffb0" opacity="0"/><text id="bt" x="'+B[0]+'" y="'+(my+18)+'" text-anchor="middle" class="t" opacity="0">'+fmt(p.x,1)+' m along</text></svg>';
  const q=k=>el.querySelector(k);setTimeout(()=>{['#ml','#mi','#mit'].forEach(k=>q(k).setAttribute('opacity','.9'))},250);
  anim(2600,u=>{let pts;if(u<.5){const f=u/.5;pts=A.join(',')+' '+(A[0]+(B[0]-A[0])*f)+','+(A[1]+(B[1]-A[1])*f)}else{const f=(u-.5)/.5;pts=A.join(',')+' '+B.join(',')+' '+(B[0]+(Sn[0]-B[0])*f)+','+(B[1]+(Sn[1]-B[1])*f);q('#bp').setAttribute('opacity','1');q('#bt').setAttribute('opacity','1')}q('#bm').setAttribute('points',pts)},done)}
});
/* ---------- Chapter IV sims: plateau (C4M3), echo (C4R5), walk (C4E4), fringes (C4E5) ---------- */
Object.assign(SIMS,{
 plateau(el,p,done){const m=0.92*p.V,tm=m*80/p.H,T=1.35*tm,gx=170,gw=215,X=t=>gx+gw*t/T,Y=c=>128-c*3;
  el.innerHTML='<svg viewBox="0 0 400 170" class="sim"><rect x="20" y="42" width="90" height="100" rx="6" fill="#3be3ff" opacity=".12" stroke="#8d93a3" stroke-width="2"/><rect id="pi" x="40" y="70" width="50" height="50" rx="5" fill="#bfe9ff" opacity=".9"/>'+
   '<rect x="16" y="146" width="98" height="8" rx="3" fill="#ff7a3a" opacity=".8"/><text x="65" y="166" text-anchor="middle" class="t">heater '+p.H+' cal/min</text>'+
   '<rect x="128" y="30" width="10" height="110" rx="5" fill="none" stroke="#c9ccd6"/><circle cx="133" cy="146" r="8" fill="#ff5a5a"/><rect id="pc" x="130" y="128" width="4" height="14" fill="#ff5a5a"/>'+
   '<line x1="'+gx+'" y1="30" x2="'+gx+'" y2="140" stroke="#8d93a3"/><line x1="'+gx+'" y1="'+Y(0)+'" x2="'+(gx+gw)+'" y2="'+Y(0)+'" stroke="#8d93a3" stroke-dasharray="3 4"/><text x="'+(gx-4)+'" y="'+(Y(0)+4)+'" text-anchor="end" class="t">0 °C</text>'+
   '<text x="'+(gx+gw)+'" y="152" text-anchor="end" class="t">time →</text><polyline id="pt" points="" fill="none" stroke="#ffb84a" stroke-width="2.5"/><text id="pl" x="392" y="18" text-anchor="end" class="t big"></text></svg>';
  const q=k=>el.querySelector(k);let pts=[];
  anim(3400,u=>{const t=u*T,left=Math.max(0,m*(1-t/tm)),c=t<=tm?0:(t-tm)*p.H/m;const f=Math.sqrt(left/m),s=50*f;
   const ice=q('#pi');ice.setAttribute('width',s);ice.setAttribute('height',s);ice.setAttribute('x',65-s/2);ice.setAttribute('y',95-s/2);
   q('#pc').setAttribute('y',Y(c));q('#pc').setAttribute('height',142-Y(c));pts.push(X(t).toFixed(1)+','+Y(c).toFixed(1));q('#pt').setAttribute('points',pts.join(' '));
   q('#pl').textContent='ice left '+fmt(left,0)+' g · '+fmt(t,1)+' min · '+fmt(c,1)+' °C'},done)},
 echo(el,p,done){const r=p.r,x0=40,S=330,X=d=>x0+S*d/p.D,wx=X(p.D*r);
  el.innerHTML='<svg viewBox="0 0 400 150" class="sim"><rect x="'+(x0-14)+'" y="58" width="14" height="24" rx="3" fill="#c9ccd6"/><text x="'+(x0-7)+'" y="98" text-anchor="middle" class="t">sensor</text>'+
   '<rect x="'+wx+'" y="30" width="8" height="80" fill="#8d93a3"/><text x="'+(wx+4)+'" y="124" text-anchor="middle" class="t">real wall</text>'+
   '<line x1="'+X(p.D)+'" y1="30" x2="'+X(p.D)+'" y2="110" stroke="#ffb84a" stroke-dasharray="4 4"/><text x="'+(X(p.D)+6)+'" y="22" text-anchor="end" class="t">sensor’s guess</text>'+
   '<circle id="eg" cx="'+x0+'" cy="62" r="6" fill="#8d93a3" opacity=".7"/><circle id="ec" cx="'+x0+'" cy="78" r="6" fill="#3be3ff"/>'+
   '<text id="e1" x="8" y="22" class="t"></text><text id="e2" x="392" y="144" text-anchor="end" class="t big"></text></svg>';
  const q=k=>el.querySelector(k),pos=(d,R)=>d<=R?d:Math.max(0,2*R-d);
  anim(3400,u=>{const dg=2*p.D*u,dc=2*p.D*r*u,R=p.D*r;q('#eg').setAttribute('cx',X(pos(dg,R)));q('#ec').setAttribute('cx',X(pos(dc,R)));
   if(u>=r)q('#e1').textContent='grey ghost (331 m/s) back first';
   q('#e2').textContent=u>=1?'echo late: reads '+p.D+' m, really '+fmt(p.D*r,1)+' m':''},done)},
 walk(el,p,done){const R=rng(4242),n=10,K=9*n,l=7,cx=200,cy=100,W=[];
  for(let i=0;i<30;i++){let x=0,y=0;const a=[[0,0]];for(let k=0;k<K;k++){const t=R()*Math.PI*2;x+=l*Math.cos(t);y+=l*Math.sin(t);a.push([x,y])}W.push(a)}
  let h='<svg viewBox="0 0 400 200" class="sim"><defs><clipPath id="wc"><rect x="0" y="0" width="400" height="200"/></clipPath></defs><g clip-path="url(#wc)">';
  [1,2,3].forEach(j=>{h+='<circle id="wr'+j+'" cx="'+cx+'" cy="'+cy+'" r="'+(l*Math.sqrt(n)*j)+'" fill="none" stroke="#ffb84a" stroke-width="2" stroke-dasharray="4 4" opacity="0"/><text id="wt'+j+'" x="'+(cx+l*Math.sqrt(n)*j+3)+'" y="'+(cy-3)+'" class="t" opacity="0">'+(j*j===1?'N':j*j+'N')+'</text>'});
  W.forEach((a,i)=>{h+='<circle id="ww'+i+'" cx="'+cx+'" cy="'+cy+'" r="2.6" fill="#3be3ff" opacity=".75"/>'});
  h+='<circle cx="'+cx+'" cy="'+cy+'" r="4" fill="#ff5a5a"/></g><text id="wn" x="8" y="18" class="t big">step 0</text><text x="392" y="192" text-anchor="end" class="t">ring radii 1 : 2 : 3</text></svg>';el.innerHTML=h;
  const q=k=>el.querySelector(k);anim(3400,u=>{const k=Math.max(0,Math.min(K,Math.floor(u*K)));W.forEach((a,i)=>{const e=q('#ww'+i);e.setAttribute('cx',cx+a[k][0]);e.setAttribute('cy',cy+a[k][1])});
   q('#wn').textContent='step '+k;[1,2,3].forEach(j=>{if(k>=j*j*n){q('#wr'+j).setAttribute('opacity','1');q('#wt'+j).setAttribute('opacity','1')}})},done)},
 fringes(el,p,done){const px=10,cx=200,row=(y,s,col,id)=>{let g='';for(let k=-8;k<=8;k++){const x=cx+k*s*px;if(x<6||x>394)continue;g+='<rect class="'+id+'" x="'+(x-s*px*0.18)+'" y="'+y+'" width="'+(s*px*0.36)+'" height="28" rx="3" fill="'+col+'" opacity="0"/>'}return g};
  const br=(y,s,lab)=>'<g class="fb" opacity="0"><path d="M'+cx+' '+y+'v-6h'+(s*px)+'v6" fill="none" stroke="#c9ccd6"/><text x="'+(cx+s*px/2)+'" y="'+(y-9)+'" text-anchor="middle" class="t">'+lab+'</text></g>';
  el.innerHTML='<svg viewBox="0 0 400 170" class="sim"><text x="8" y="16" class="t">same slits, same screen</text>'+br(42,p.s1,fmt(p.s1,1)+' mm')+row(46,p.s1,'#ffd84a','fa')+'<text x="8" y="90" class="t">sodium 589 nm</text>'+
   br(116,p.s2,fmt(p.s2,1)+' mm')+row(120,p.s2,'#ff7a3a','fu')+'<text x="8" y="164" class="t">unknown flame</text></svg>';
  const A=[...el.querySelectorAll('.fa,.fu')];anim(2200,u=>{A.forEach(e=>{const d=Math.abs(+e.getAttribute('x')-cx)/200;e.setAttribute('opacity',Math.max(0,Math.min(1,(u*1.4-d)*2)).toFixed(2))})},
   ()=>{el.querySelectorAll('.fb').forEach(g=>g.setAttribute('opacity','1'));setTimeout(done,500)})}
});
/* ---------- Chapter V sims: compass (C5M3), race (C5R5), coilmag (C5E4), slosh (C5E5) ---------- */
Object.assign(SIMS,{
 compass(el,p,done){const wy=92,cx=[110,290],far=20*Math.PI/180,near=Math.atan(Math.tan(far)*8/p.d),A=[far,near];
  let h='<svg viewBox="0 0 400 175" class="sim"><line x1="16" y1="'+wy+'" x2="384" y2="'+wy+'" stroke="#c9884a" stroke-width="7" stroke-linecap="round"/><text id="cs" x="8" y="18" class="t big">current OFF</text>'+
   '<polygon id="ca" points="196,'+(wy-5)+' 210,'+wy+' 196,'+(wy+5)+'" fill="#ffd84a" opacity="0"/>';
  cx.forEach((x,i)=>{h+='<circle cx="'+x+'" cy="'+wy+'" r="32" fill="#101e3c" fill-opacity=".85" stroke="#3be3ff" stroke-width="2"/><g id="cn'+i+'" transform="rotate(0 '+x+' '+wy+')"><polygon points="'+(x+26)+','+wy+' '+x+','+(wy-4)+' '+x+','+(wy+4)+'" fill="#ff5a5a"/><polygon points="'+(x-26)+','+wy+' '+x+','+(wy-4)+' '+x+','+(wy+4)+'" fill="#c9ccd6"/></g><circle cx="'+x+'" cy="'+wy+'" r="3" fill="#fff"/>'+
   '<text x="'+x+'" y="'+(wy+52)+'" text-anchor="middle" class="t">'+(i?p.d:8)+' cm from the cable</text>'});
  h+='<text x="392" y="168" text-anchor="end" class="t">top view · red tip = north end</text></svg>';el.innerHTML=h;
  const q=k=>el.querySelector(k),ease=x=>x<0?0:x>1?1:(1-Math.cos(Math.PI*x))/2;
  anim(3600,u=>{u=Math.max(0,u);let s;if(u<.12)s=0;else if(u<.42)s=ease((u-.12)/.3);else if(u<.55)s=1;else s=1-2*ease((u-.55)/.33);
   cx.forEach((x,i)=>q('#cn'+i).setAttribute('transform','rotate('+(-A[i]*s*180/Math.PI).toFixed(1)+' '+x+' '+wy+')'));
   const on=u>=.12,rev=u>=.55;q('#cs').textContent=!on?'current OFF':rev?'current REVERSED ◀':'current ON ▶';
   const a=q('#ca');a.setAttribute('opacity',on?'1':'0');a.setAttribute('transform',rev?'rotate(180 203 '+wy+')':'')},done)},
 race(el,p,done){const x0=40,x1=356,gy=78,T=p.T,us=p.d/300000*1e6;
  el.innerHTML='<svg viewBox="0 0 400 175" class="sim"><defs><clipPath id="rc"><rect x="0" y="26" width="400" height="104"/></clipPath></defs>'+
   '<polygon points="'+(x0+4)+',30 '+(x0-8)+','+(gy-2)+' '+(x0+2)+','+(gy-2)+' '+(x0-6)+','+(gy+28)+' '+(x0+12)+','+(gy-12)+' '+(x0+2)+','+(gy-12)+' '+(x0+10)+',30" fill="#ffd84a"/>'+
   '<text x="'+x0+'" y="124" text-anchor="middle" class="t">strike</text><circle cx="'+x1+'" cy="'+gy+'" r="8" fill="#ff5a5a"/><text x="'+x1+'" y="124" text-anchor="middle" class="t">Avi</text>'+
   '<g clip-path="url(#rc)"><circle id="rs" cx="'+x0+'" cy="'+gy+'" r="0" fill="none" stroke="#c9ccd6" stroke-width="3" stroke-dasharray="6 5"/></g><circle id="rf" cx="'+x0+'" cy="'+gy+'" r="6" fill="#fff"/>'+
   '<text id="rl" x="8" y="18" class="t"></text><text id="rt" x="392" y="18" text-anchor="end" class="t big">t = 0.0 s</text>'+
   '<line x1="60" y1="146" x2="380" y2="146" stroke="#8d93a3"/><line x1="60" y1="164" x2="380" y2="164" stroke="#8d93a3"/><text x="8" y="149" class="t">light</text><text x="8" y="167" class="t">sound</text>'+
   '<circle id="rm1" cx="60" cy="146" r="5" fill="#fff" opacity="0"/><circle id="rm2" cx="60" cy="164" r="5" fill="#c9ccd6"/></svg>';
  const q=k=>el.querySelector(k),D=x1-x0;
  anim(3600,u=>{u=Math.max(0,u);const t=u*T;q('#rt').textContent='t = '+t.toFixed(1)+' s';q('#rs').setAttribute('r',(D*u).toFixed(1));q('#rm2').setAttribute('cx',(60+320*u).toFixed(1));
   if(u>0){q('#rf').setAttribute('cx',x1);q('#rm1').setAttribute('opacity','1');q('#rl').textContent='flash arrived after '+fmt(us,0)+' µs'}
   if(u>=1)q('#rt').textContent='BANG at '+fmt(T,1)+' s'},done)},
 coilmag(el,p,done){const P=[['coil moves',0,1],['magnet moves',1,0],['both move',1,1],['held still',0,0]],sp=30,ang=34;
  let h='<svg viewBox="0 0 400 210" class="sim">';
  P.forEach((c,i)=>{const ox=(i%2)*200,oy=Math.floor(i/2)*105;
   h+='<rect x="'+(ox+3)+'" y="'+(oy+3)+'" width="194" height="99" rx="10" fill="none" stroke="#2c3d66" stroke-width="1.5"/><text x="'+(ox+10)+'" y="'+(oy+18)+'" class="t">'+(i+1)+' · '+c[0]+'</text>'+
    '<g id="km'+i+'"><rect x="'+(ox+8)+'" y="'+(oy+44)+'" width="18" height="14" fill="#ff5a5a"/><rect x="'+(ox+26)+'" y="'+(oy+44)+'" width="18" height="14" fill="#3a8fe0"/><text x="'+(ox+17)+'" y="'+(oy+55)+'" text-anchor="middle" class="t">N</text></g>'+
    '<g id="kc'+i+'">'+[0,6,12,18].map(d=>'<ellipse cx="'+(ox+100+d)+'" cy="'+(oy+51)+'" rx="3.5" ry="13" fill="none" stroke="#c9884a" stroke-width="2.5"/>').join('')+'</g>'+
    '<path d="M'+(ox+140)+' '+(oy+70)+' A24 24 0 0 1 '+(ox+188)+' '+(oy+70)+'" fill="none" stroke="#8d93a3" stroke-width="2"/><line id="kn'+i+'" x1="'+(ox+164)+'" y1="'+(oy+70)+'" x2="'+(ox+164)+'" y2="'+(oy+48)+'" stroke="#5dffb0" stroke-width="2.5"/>'+
    '<text id="kr'+i+'" x="'+(ox+164)+'" y="'+(oy+92)+'" text-anchor="middle" class="t">0.00 V</text>'});
  h+='</svg>';el.innerHTML=h;const q=k=>el.querySelector(k);
  anim(4400,u=>{u=Math.max(0,u);P.forEach((c,i)=>{const ox=(i%2)*200,oy=Math.floor(i/2)*105,lo=i/4,f=Math.max(0,Math.min(1,(u-lo)*4)),moving=f>0&&f<1;
   q('#km'+i).setAttribute('transform','translate('+(c[1]*sp*f).toFixed(1)+',0)');q('#kc'+i).setAttribute('transform','translate('+(-c[2]*sp*f).toFixed(1)+',0)');
   const rel=c[1]+c[2],a=(moving?rel*ang:0)*Math.PI/180,cx0=ox+164,cy0=oy+70;q('#kn'+i).setAttribute('x2',(cx0+22*Math.sin(a)).toFixed(1));q('#kn'+i).setAttribute('y2',(cy0-22*Math.cos(a)).toFixed(1));
   if(f>0)q('#kr'+i).textContent=(i===3?'0.00':fmt(p.V0*rel,2))+' V'+(i===3?' (flat)':'')})},done)},
 slosh(el,p,done){const n=2.5,bx=[175,245],by=150,bh=100,px=335,py=34,pl=92,th0=0.5;
  el.innerHTML='<svg viewBox="0 0 400 180" class="sim"><circle id="s1" cx="40" cy="62" r="15" fill="#3be3ff"/><circle id="s2" cx="40" cy="128" r="15" fill="#3be3ff"/>'+
   '<path d="M55 62H96M55 128H96M96 62V76M96 114V128" stroke="#c9ccd6" stroke-width="2" fill="none"/>'+[0,1,2,3].map(k=>'<ellipse cx="96" cy="'+(82+k*8)+'" rx="12" ry="4" fill="none" stroke="#c9884a" stroke-width="2.5"/>').join('')+
   '<circle id="sg" cx="96" cy="95" r="20" fill="#ffd84a" opacity="0"/><circle id="sw" cx="96" cy="95" r="20" fill="none" stroke="#ffd84a" stroke-width="1.5" opacity="0"/>'+
   bx.map((x,i)=>'<rect x="'+(x-14)+'" y="'+(by-bh)+'" width="28" height="'+bh+'" fill="none" stroke="#2c3d66"/><rect id="sb'+i+'" x="'+(x-14)+'" y="'+by+'" width="28" height="0" fill="'+(i?'#ffd84a':'#3be3ff')+'"/><text x="'+x+'" y="'+(by+16)+'" text-anchor="middle" class="t">'+(i?'magnetic':'electric')+'</text>').join('')+
   '<circle cx="'+px+'" cy="'+py+'" r="3" fill="#8d93a3"/><line id="pr" x1="'+px+'" y1="'+py+'" x2="'+px+'" y2="'+(py+pl)+'" stroke="#8d93a3" stroke-width="2" opacity=".7"/><circle id="pb" cx="'+px+'" cy="'+(py+pl)+'" r="9" fill="#c9ccd6" opacity=".7"/><text x="'+px+'" y="'+(by+16)+'" text-anchor="middle" class="t">pendulum</text>'+
   '<text id="st" x="8" y="18" class="t big"></text></svg>';
  const q=k=>el.querySelector(k);
  anim(4200,u=>{u=Math.max(0,u);const ph=2*Math.PI*n*u,dk=Math.exp(-0.5*u),ee=Math.cos(ph)**2*dk,em=Math.sin(ph)**2*dk;
   q('#s1').setAttribute('fill-opacity',(0.15+0.85*ee/dk).toFixed(2));q('#s2').setAttribute('fill-opacity',(0.15+0.85*ee/dk).toFixed(2));q('#sg').setAttribute('opacity',(0.5*em).toFixed(2));
   [ee,em].forEach((e,i)=>{const hh=bh*e;q('#sb'+i).setAttribute('y',(by-hh).toFixed(1));q('#sb'+i).setAttribute('height',hh.toFixed(1))});
   const th=th0*Math.sqrt(dk)*Math.cos(ph),x=px+pl*Math.sin(th),y=py+pl*Math.cos(th);q('#pr').setAttribute('x2',x.toFixed(1));q('#pr').setAttribute('y2',y.toFixed(1));q('#pb').setAttribute('cx',x.toFixed(1));q('#pb').setAttribute('cy',y.toFixed(1));
   const w=(ph/Math.PI)%1;q('#sw').setAttribute('r',(20+60*w).toFixed(1));q('#sw').setAttribute('opacity',(0.6*(1-w)*dk).toFixed(2));
   q('#st').textContent=ee/dk<0.06?'spheres empty → coil full':em/dk<0.06?'spheres full → coil empty':''},()=>{q('#st').textContent='energy sloshes, then fades';done()})}
});
/* ---------- Chapter VI sims: lightclock (C6M2), veladd (C6R1), elevator (C6R6), emc2 (C6E4) ---------- */
Object.assign(SIMS,{
 lightclock(el,p,done){const y0=40,y1=150,xs=[80,170];
  el.innerHTML='<svg viewBox="0 0 400 175" class="sim"><text x="80" y="18" text-anchor="middle" class="t">bench clock</text><text x="270" y="18" text-anchor="middle" class="t">sled at 0.6c (seen from the dock)</text>'+
   '<line x1="60" y1="'+y0+'" x2="100" y2="'+y0+'" stroke="#c9ccd6" stroke-width="4"/><line x1="60" y1="'+y1+'" x2="100" y2="'+y1+'" stroke="#c9ccd6" stroke-width="4"/><circle id="lb" cx="80" cy="'+y1+'" r="5" fill="#ffd84a"/>'+
   '<g id="ls"><line x1="-20" y1="'+y0+'" x2="20" y2="'+y0+'" stroke="#c9ccd6" stroke-width="4"/><line x1="-20" y1="'+y1+'" x2="20" y2="'+y1+'" stroke="#c9ccd6" stroke-width="4"/></g><polyline id="lz" fill="none" stroke="#3be3ff" stroke-width="2" points=""/><circle id="lm" cx="170" cy="'+y1+'" r="5" fill="#ffd84a"/>'+
   '<text id="lt" x="392" y="168" text-anchor="end" class="t big">γ = 1.25: one tick = '+fmt(1.25*p.T0,2)+' ns</text></svg>';
  const q=k=>el.querySelector(k),H=y1-y0,D=0.75*H;let pts=[];
  anim(4000,u=>{u=Math.max(0,u);const n=2.5*u,ph=n%1,up=Math.floor(n)%2===0,y=up?y1-H*ph:y0+H*ph;q('#lb').setAttribute('cy',y.toFixed(1));
   const n2=n/1.25,ph2=n2%1,up2=Math.floor(n2)%2===0,x=170+D*n2,y2=up2?y1-H*ph2:y0+H*ph2;q('#ls').setAttribute('transform','translate('+x.toFixed(1)+',0)');q('#lm').setAttribute('cx',x.toFixed(1));q('#lm').setAttribute('cy',y2.toFixed(1));
   pts.push(x.toFixed(1)+','+y2.toFixed(1));q('#lz').setAttribute('points',pts.join(' '))},done)},
 veladd(el,p,done){const v=p.v,V=2*v/(1+v*v),X=x=>40+x*160;
  el.innerHTML='<svg viewBox="0 0 400 175" class="sim"><line x1="40" y1="60" x2="360" y2="60" stroke="#2c3d66"/><line x1="'+X(1)+'" y1="30" x2="'+X(1)+'" y2="160" stroke="#ff5a5a" stroke-width="3"/><text x="'+(X(1)+4)+'" y="28" class="t">c</text>'+
   '<text x="8" y="18" class="t">grey: Galileo adds · cyan: Einstein adds</text><rect id="vg" x="40" y="80" width="0" height="18" fill="#8d93a3"/><rect id="vc" x="40" y="110" width="0" height="18" fill="#3be3ff"/>'+
   '<text id="vgt" x="44" y="94" class="t"></text><text id="vct" x="44" y="124" class="t"></text><text x="392" y="168" text-anchor="end" class="t big">'+v+'c ⊕ '+v+'c = '+fmt(V,3)+'c</text></svg>';
  const q=k=>el.querySelector(k);
  anim(3200,u=>{u=Math.max(0,u);const g=2*v*u,c=V*u;q('#vg').setAttribute('width',(g*160).toFixed(1));q('#vc').setAttribute('width',(c*160).toFixed(1));q('#vgt').textContent=fmt(g,2)+'c';q('#vct').textContent=fmt(c,3)+'c'},done)},
 elevator(el,p,done){
  el.innerHTML='<svg viewBox="0 0 400 175" class="sim"><g id="cab"><rect x="110" y="50" width="180" height="92" fill="#101e3c" stroke="#3be3ff" stroke-width="2"/><rect x="112" y="128" width="20" height="10" fill="#ffd84a"/><path id="beam" d="" stroke="#ffd84a" stroke-width="3" fill="none"/></g>'+
   '<polygon id="fl" points="185,150 215,150 200,172" fill="#ff8c3a" opacity=".8"/><text x="8" y="18" class="t">cabin pushed at 1 g · beam droop exaggerated 10¹⁵×</text><text id="et" x="392" y="168" text-anchor="end" class="t big"></text></svg>';
  const q=k=>el.querySelector(k);
  anim(3400,u=>{u=Math.max(0,u);const lift=-18*u*u,xs=132+156*u;let d='M132,'+(110)+' ';for(let k=1;k<=20;k++){const f=k/20*u;d+='L'+(132+156*f).toFixed(1)+','+(110+40*f*f).toFixed(1)+' '}
   q('#beam').setAttribute('d',d);q('#cab').setAttribute('transform','translate(0,'+lift.toFixed(1)+')');q('#fl').setAttribute('transform','translate(0,'+lift.toFixed(1)+')');
   q('#et').textContent=u>=1?'beam lands low: '+fmt(p.w/0.3,0)+' ns to cross':''},done)},
 emc2(el,p,done){const m=p.m;
  el.innerHTML='<svg viewBox="0 0 400 175" class="sim"><text x="8" y="18" class="t">fuel '+m+' kg → products + energy</text><rect x="60" y="40" width="60" height="100" fill="none" stroke="#2c3d66"/><rect id="eb" x="60" y="40" width="60" height="100" fill="#c9884a"/>'+
   '<text x="90" y="158" text-anchor="middle" class="t">mass</text><rect x="260" y="40" width="60" height="100" fill="none" stroke="#2c3d66"/><rect id="ee" x="260" y="140" width="60" height="0" fill="#ffd84a"/><text x="290" y="158" text-anchor="middle" class="t">energy</text>'+
   '<text id="em" x="200" y="80" text-anchor="middle" class="t"></text><text id="eE" x="392" y="168" text-anchor="end" class="t big"></text></svg>';
  const q=k=>el.querySelector(k);
  anim(3400,u=>{u=Math.max(0,u);const lost=0.001*m*u;q('#eb').setAttribute('y',(40+100*0.1*u).toFixed(1));q('#eb').setAttribute('height',(100-100*0.1*u).toFixed(1));
   q('#ee').setAttribute('y',(140-100*u).toFixed(1));q('#ee').setAttribute('height',(100*u).toFixed(1));q('#em').textContent='mass lost: '+fmt(lost*1000,1)+' g (shown ×100)';q('#eE').textContent='E = '+fmt(90*m*u,0)+' TJ'},done)}
});
/* ---------- Chapter VII sims: photogate (C7M3), bohrjump (C7R2), uncert (C7E3), pair (C7J1) ---------- */
Object.assign(SIMS,{
 photogate(el,p,done){el.innerHTML='<svg viewBox="0 0 400 160" class="sim"><rect x="250" y="30" width="12" height="100" fill="#c9ccd6"/><text x="256" y="148" text-anchor="middle" class="t">sodium 2.36 eV</text><g id="rd"></g><g id="vi"></g><g id="el"></g><text id="tx" x="10" y="18" class="t">red 700 nm: 1.77 eV per packet</text></svg>';
  const q=k=>el.querySelector(k);anim(4000,u=>{u=Math.max(0,u);const red=u<0.5;q('#tx').textContent=red?'bright red: 1.77 eV each · no electrons':'dim violet: 3.10 eV each · K = 0.74 eV';let s='';for(let i=0;i<(red?14:3);i++){const x=20+((u*900+i*37)%230);s+='<circle cx="'+x.toFixed(0)+'" cy="'+(40+i*6%90)+'" r="4" fill="'+(red?'#ff4a4a':'#8a5cff')+'"/>'}q('#rd').innerHTML=s;q('#el').innerHTML=red?'':'<circle cx="'+(262+((u-0.5)*600%120)).toFixed(0)+'" cy="80" r="5" fill="#7ff0ff"/>'},done)},
 bohrjump(el,p,done){el.innerHTML='<svg viewBox="0 0 400 170" class="sim"><line x1="40" y1="150" x2="200" y2="150" stroke="#7ff0ff" stroke-width="3"/><line x1="40" y1="45" x2="200" y2="45" stroke="#7ff0ff" stroke-width="3"/><line x1="40" y1="25" x2="200" y2="25" stroke="#7ff0ff" stroke-width="3"/><text x="205" y="153" class="t">−13.6</text><text x="205" y="48" class="t">−3.40</text><text x="205" y="22" class="t">−1.51</text><circle id="e" cx="90" cy="25" r="7" fill="#ffb84a"/><circle id="f" cx="150" cy="25" r="7" fill="#ffb84a"/><text id="tx" x="240" y="90" class="t"></text></svg>';
  const q=k=>el.querySelector(k);anim(4000,u=>{u=Math.max(0,u);q('#e').setAttribute('cy',(25+125*Math.min(1,u*2)).toFixed(0));const y=u<0.5?25+20*u*2:45+105*Math.min(1,(u-0.5)*2);q('#f').setAttribute('cy',y.toFixed(0));q('#tx').textContent=u<0.5?'12.09 eV':'1.89 + 10.2 = 12.09 eV'},done)},
 uncert(el,p,done){el.innerHTML='<svg viewBox="0 0 400 160" class="sim"><circle id="b" cx="120" cy="80" r="40" fill="rgba(127,240,255,.5)"/><line id="k" x1="120" y1="80" x2="160" y2="80" stroke="#ffb84a" stroke-width="5"/><text id="tx" x="390" y="150" text-anchor="end" class="t big"></text></svg>';
  const q=k=>el.querySelector(k);anim(4000,u=>{u=Math.max(0,u);const dx=0.5-0.4*u,r=80*dx,kv=1.46*0.5/dx;q('#b').setAttribute('r',r.toFixed(1));q('#k').setAttribute('x2',(120+kv*22).toFixed(0));q('#tx').textContent='Δx '+dx.toFixed(2)+' nm · Δv '+kv.toFixed(1)+'×10⁶ m/s'},done)},
 pair(el,p,done){el.innerHTML='<svg viewBox="0 0 400 160" class="sim"><rect x="20" y="20" width="300" height="20" fill="#23365f"/><rect id="g" x="20" y="20" width="0" height="20" fill="#ffd84a"/><line x1="20" y1="15" x2="20" y2="45" stroke="#fff"/><line x1="320" y1="12" x2="320" y2="48" stroke="#ff6b7a" stroke-width="3"/><text x="320" y="62" text-anchor="middle" class="t">1.022 MeV</text><text id="tx" x="20" y="110" class="t big"></text></svg>';
  const q=k=>el.querySelector(k);anim(3500,u=>{u=Math.max(0,u);q('#g').setAttribute('width',(300*0.9/1.022*Math.min(1,u*1.3)).toFixed(0));q('#tx').textContent=u>0.8?'0.9 MeV: short by 0.122 MeV. No pair.':'charging gamma…'},done)}
});

/* ---------- Chapter VIII sims (v25): halving (C8M3), decaywalk (C8R2), chain (C8E3), ironpeak (C8J1) ---------- */
Object.assign(SIMS,{
 halving(el,p,done){el.innerHTML='<svg viewBox="0 0 400 160" class="sim"><g id="dots"></g><text id="tx" x="10" y="150" class="t big"></text></svg>';const q=k=>el.querySelector(k);let h='';for(let i=0;i<64;i++)h+='<circle cx="'+(20+(i%16)*22)+'" cy="'+(20+Math.floor(i/16)*24)+'" r="7" fill="#7ff0ff"/>';q('#dots').innerHTML=h;const cs=[...el.querySelectorAll('circle')];
  anim(3400,u=>{u=Math.max(0,u);const n=Math.min(4,Math.floor(u*5)),left=64/Math.pow(2,n);cs.forEach((c,i)=>c.setAttribute('fill',i<left?'#7ff0ff':'#33404f'));q('#tx').textContent=n+' half-lives: '+left+' of 64 left ('+(n?'1/'+Math.pow(2,n):'all')+')'},done)},
 decaywalk(el,p,done){el.innerHTML='<svg viewBox="0 0 400 160" class="sim"><g id="tiles"></g><circle id="m" r="9" cy="70" fill="#ffb84a"/><text id="tx" x="10" y="140" class="t big"></text></svg>';const q=k=>el.querySelector(k);let h='';for(let z=80;z<=92;z++)h+='<rect x="'+(10+(z-80)*29)+'" y="55" width="25" height="30" fill="'+(z===82?'#4a5a70':'#18263a')+'"/>';q('#tiles').innerHTML=h;
  const steps=[[92,238]];let Z=92,A=238;for(let i=0;i<8;i++){Z-=2;A-=4;steps.push([Z,A]);if(i<6){Z+=1;steps.push([Z,A])}}
  anim(3400,u=>{u=Math.max(0,u);const s=steps[Math.min(steps.length-1,Math.floor(u*steps.length))];q('#m').setAttribute('cx',22+(s[0]-80)*29);q('#tx').textContent='Z '+s[0]+' · A '+s[1]+(s[0]===82&&s[1]===206?' · lead-206: 8 α, 6 β':'')},done)},
 chain(el,p,done){el.innerHTML='<svg viewBox="0 0 400 160" class="sim"><g id="a"></g><g id="b"></g><text x="10" y="18" class="t">k = 2 (no rods)</text><text x="210" y="18" class="t">k = 1 (rods catch the rest)</text><rect x="0" y="138" width="400" height="22" fill="#0b1424"/><text id="tx" x="10" y="154" class="t"></text></svg>';const q=k=>el.querySelector(k);
  anim(3400,u=>{u=Math.max(0,u);const g=Math.min(5,Math.floor(u*6));let a='',b='';for(let i=0;i<=g;i++){const n=Math.pow(2,i);for(let j=0;j<Math.min(n,32);j++)a+='<circle cx="'+(10+j*(180/Math.min(n,32)))+'" cy="'+(30+i*22)+'" r="3" fill="#ffb84a"/>';b+='<circle cx="300" cy="'+(30+i*22)+'" r="4" fill="#5dffb0"/>'}q('#a').innerHTML=a;q('#b').innerHTML=b;q('#tx').textContent='generation '+g+': '+Math.pow(2,g)+' neutrons (k = 2) vs 1 (k = 1)'},done)},
 ironpeak(el,p,done){el.innerHTML='<svg viewBox="0 0 400 160" class="sim"><polyline id="cv" fill="none" stroke="#7ff0ff" stroke-width="3"/><circle id="fe" r="6" fill="#ffb84a"/><text id="tx" x="10" y="152" class="t big"></text><text x="20" y="20" class="t">binding energy per nucleon ↑</text></svg>';const q=k=>el.querySelector(k);const B=A=>A<4?2+A:A<56?7.1+1.7*(A-4)/52:8.8-1.2*(A-56)/182;const X=A=>20+A*1.5,Y=b=>140-b*13;
  anim(3400,u=>{u=Math.max(0,u);let pts='';for(let A=1;A<=238*Math.min(1,u*1.2);A+=3)pts+=X(A)+','+Y(B(A))+' ';q('#cv').setAttribute('points',pts);q('#fe').setAttribute('cx',X(56));q('#fe').setAttribute('cy',Y(8.8));q('#tx').textContent=u>0.8?'Iron peak: fusion up left, fission up right.':'plotting…'},done)}
});

/* ---------- test hooks (headless suite only; harmless in play) ---------- */
function autoPart(ok){const cur=S.items[S.k],it=cur.it,st=stages(it)[cur.stage],b=$$('.va-part').pop();
 if(st==='deck'){$$('.va-card',b).forEach(x=>{if(ok?it.cards.includes(x.dataset.id):x.dataset.id==='atoms')x.classList.add('on')});if(cur.deckSync)cur.deckSync()}
 else if(st==='num'){const a=it.ask,v=a.val(cur.p);$('input',b).value=String(ok?v:v*1.5+1);$('select',b).value=a.unit;if(a.dir)$('select.dir',b).value=a.dirOk}
 else if(st==='mc'||st==='follow'||st==='why'||st==='stance'||st==='hold'){const arr={mc:cur.mcOrder,follow:cur.fOrder,why:cur.wOrder,stance:cur.sOrder,hold:cur.sOrder}[st];const i=arr.findIndex(o=>!!o.ok===ok);$$('.va-opt',b).forEach(x=>x.classList.remove('on'));$$('.va-opt',b)[i].classList.add('on')}
 else if(st==='predict'){const i=it.predict.opts.findIndex(o=>!!o.ok===ok);$$('.va-opt',b)[i].classList.add('on')}
 else if(st==='line'){$$('.va-opt',b)[ok?it.bad:(it.bad+1)%$$('.va-opt',b).length].classList.add('on')}
 else if(st==='order'){const n=it.steps(cur.p).length;cur.plan=ok?[...Array(n).keys()].map(i=>cur.pool.find(x=>x.i===i)):cur.pool.slice().reverse();cur.drawPlan()}
 $('#va-go').click()}
window.PW_VERA={cfg:CFG,data:D,start,launch,home,skip,eff,activeTiers,lockMsg,zoom,closeZoom,state:()=>S,stages,rng,fmt,gOf,prog,tierOpen,autoPart,SIMS,PARTS};
function boot(){D=window.PW_VERA_DATA||D;window.PW_VERA.data=D;root=document.getElementById('vera-root');if(!root)return;
 if(!chapterReady()){root.innerHTML='<div class="va-home">'+portrait('v-stern','big')+'<div class="va-intro"><div class="va-tag hd">VERA ASKS · CHECKRIDE · LOCKED</div><p class="va-say"><b>VERA</b>Finish the files. Then we\u2019ll see.</p></div></div>';return}
 home()}
window.PW_VERA_BOOT=boot;
})();
