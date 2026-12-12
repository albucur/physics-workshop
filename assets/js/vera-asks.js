/* VERA ASKS: reusable checkride engine. Per chapter: chapters/chN/vera.html loads vera-config.js, this file, then vera-data.js
   which sets window.PW_VERA_DATA={ch, part, items:[...]}; this file renders into #vera-root.
   Formats: tools (PICK YOUR TOOLS), mc (MULTIPLE CHOICE), commit (COMMIT, THEN SEE), bug (FIND THE BUG), plan (PLAN THE FLIGHT), argue (VERA ARGUES BACK).
   Item: {id, tier, fmt, title, tags, gen(R)->p, text(p), vera, cards:[ids], ask:{q, val(p), unit, alt:{unit:factor}, units:[...], dir:[...], dirOk, tol},
          opts, follow, lines(p), bad, why, steps(p), decoys(p), predict, sim, claim, push, sol(p)->[...], insight, wrong, hint, snark, review:[card ids]}
   Progress: PW_STORE chapter(N).vera = {tiers:{key:{runs,best,cleared,perfect}}, cert:true, smiled:true}. */
(function(){
const CFG=window.PW_VERA_CONFIG;let D={items:[]};
const ART=(document.currentScript&&document.currentScript.src||'').replace(/js\/vera-asks\.js.*$/,'art/vera/');
const FMT={tools:'PICK YOUR TOOLS',mc:'MULTIPLE CHOICE',commit:'COMMIT, THEN SEE',bug:'FIND THE BUG',plan:'PLAN THE FLIGHT',argue:'VERA ARGUES BACK'};
const ROM=['','I','II','III','IV','V','VI','VII','VIII'];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const prose=t=>(window.PW_SCX&&window.katex)?PW_SCX.prose(t):esc(t);
function rng(seed){let a=seed>>>0||1;const f=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 f.int=(lo,hi)=>lo+Math.floor(f()*(hi-lo+1));f.step=(lo,hi,s)=>{const n=Math.round((hi-lo)/s);return +(lo+s*f.int(0,n)).toFixed(6)};f.pick=a=>a[Math.floor(f()*a.length)];
 f.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return f}
function fmt(x,dp){if(!isFinite(x))return String(x);dp=dp==null?(Math.abs(x)>=100?0:Math.abs(x)>=10?1:2):dp;return (+x.toFixed(dp)).toLocaleString('en-US',{maximumFractionDigits:dp})}
const tierOf=k=>CFG.tiers.find(t=>t.key===k);
const gOf=k=>tierOf(k).g*CFG.gEarth;
/* ---------- progress ---------- */
function prog(){const c=PW_STORE.chapter(D.ch)||{};const v=c.vera||{};v.tiers=v.tiers||{};return v}
function saveProg(v){PW_STORE.set(D.ch,{vera:v})}
function chapterReady(){return window.PW_ADMIN||PW_STORE.chapterDone(D.ch)}
function tierOpen(t){if(window.PW_ADMIN)return true;const v=prog();
 if(t.unlock==='chapter')return chapterReady();
 if(t.unlock.startsWith('perfect:'))return !!(v.tiers[t.unlock.slice(8)]||{}).perfect;
 return !!(v.tiers[t.unlock]||{}).cleared}
function tierVisible(t){return !t.hidden||tierOpen(t)}
/* ---------- planet icons ---------- */
function planet(k,sz){sz=sz||64;const P={moon:['#c9ccd6','#8d93a3',''],mars:['#e0714a','#9b3a22',''],earth:['#3a8fe0','#1d4f9b','<path d="M18 26c6-6 14-4 16 2s-6 8-4 14-10 4-12-2 0-9 0-14z" fill="#4fbf6a"/><path d="M40 18c5 1 8 6 6 10s-8 0-8-4z" fill="#4fbf6a"/>'],
 jupiter:['#e8b37a','#a8693a','<path d="M6 24h52M4 32h56M6 41h52" stroke="#b97a4a" stroke-width="4" opacity=".7"/><ellipse cx="40" cy="40" rx="6" ry="3.5" fill="#c4553a"/>']}[k];
 const cr=k==='moon'?'<circle cx="22" cy="24" r="5" fill="#9aa0b0"/><circle cx="40" cy="38" r="7" fill="#9aa0b0"/><circle cx="26" cy="44" r="3" fill="#9aa0b0"/>':k==='mars'?'<circle cx="40" cy="24" r="4" fill="#b84d2c"/><path d="M14 38c10 2 22-2 36 2" stroke="#b84d2c" stroke-width="3" fill="none"/>':'';
 return '<svg class="va-planet" viewBox="0 0 64 64" width="'+sz+'" height="'+sz+'" aria-hidden="true"><defs><radialGradient id="pg'+k+'" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="'+P[0]+'"/><stop offset="1" stop-color="'+P[1]+'"/></radialGradient><clipPath id="pc'+k+'"><circle cx="32" cy="32" r="28"/></clipPath></defs><circle cx="32" cy="32" r="28" fill="url(#pg'+k+')"/><g clip-path="url(#pc'+k+')">'+cr+P[2]+'</g></svg>'}
/* ---------- state ---------- */
let S=null, root=null;
function portrait(name,cls){return '<img class="va-face '+(cls||'')+'" src="'+ART+name+'.jpg" alt="">'}
function start(tierKey,seed,ids){const t=tierOf(tierKey);seed=seed==null?(Date.now()%2147483647):seed;const R=rng(seed);
 const pool=D.items.filter(i=>i.tier===tierKey);const pick=ids?ids.map(id=>D.items.find(i=>i.id===id)):R.shuffle(pool).slice(0,Math.min(t.draw,pool.length));
 S={tier:t,seed,R,items:pick.map(it=>({it,p:it.gen?it.gen(R,gOf(tierKey)):{},credit:0,hint:false,parts:[]})),k:0,fuel:CFG.fuelStart,alt:0,wrongs:0};
 renderRun()}
/* ---------- layout: tier select ---------- */
function home(){S=null;const v=prog();
 let h='<div class="va-home">'+portrait('v-stern','big')+'<div class="va-intro"><div class="va-tag hd">VERA ASKS · CHECKRIDE</div><p class="va-say"><b>VERA</b>'+esc(D.homeLine||'I\u2019m the examiner. You\u2019re the pilot, allegedly. Pick a planet; heavier gravity, harder questions.')+'</p>'+
  '<p class="va-stem">'+esc(CFG.stem)+'</p>'+(v.cert?'<div class="va-certline hd">'+esc(D.part)+' · FLIGHT CERTIFIED ✓</div>':'')+'</div></div><div class="va-tiers">';
 CFG.tiers.forEach(t=>{if(!tierVisible(t)){h+='<div class="va-tier hidden"><div class="pl">?</div><div class="nm hd">???</div><div class="gx">CLOAKED</div><div class="st">Some planets only show up for perfect pilots.</div></div>';return}
  const open=tierOpen(t),r=v.tiers[t.key]||{};
  h+='<button class="va-tier '+(open?'open':'locked')+(r.cleared?' cleared':'')+'" data-t="'+t.key+'" '+(open?'':'aria-disabled="true"')+'>'+planet(t.key,72)+
   '<div class="nm hd">'+(t.hidden?'':'Liftoff on ')+esc(t.name)+'</div><div class="gx">'+t.g.toFixed(2)+' g</div><div class="st">'+
   (open?(r.cleared?'CLEARED ✓ · best '+fmt(r.best,1)+'/'+t.draw:(r.runs?'best '+fmt(r.best||0,1)+'/'+t.draw+' · need '+t.pass:t.draw+' questions · need '+t.pass+' to lift off')):'🔒 '+(t.unlock==='chapter'?'finish every file first':'clear '+tierOf(t.unlock.replace('perfect:','')).name+' first'))+'</div></button>'});
 h+='</div>';root.innerHTML=h;
 $$('.va-tier.open',root).forEach(b=>b.onclick=()=>start(b.dataset.t))}
/* ---------- run screen ---------- */
function bar(){const t=S.tier,alt=Math.max(0,Math.min(1,S.alt/t.draw)),gl=t.pass/t.draw;
 return '<div class="va-bar" style="--alt:'+(alt*100)+'%;--gl:'+(gl*100)+'%"><div class="lbl hd">ALT</div><div class="tube"><div class="fill"></div><div class="gline"><span>'+t.g.toFixed(2)+' g</span></div><div class="suit">▲</div></div>'+
  '<div class="lbl hd">FUEL</div><div class="fuel"><div style="width:'+S.fuel+'%"></div></div><div class="cnt">'+(S.k+1>S.items.length?S.items.length:S.k+1)+' / '+S.items.length+'</div></div>'}
function renderRun(){const cur=S.items[S.k];if(!cur){return results()}
 const it=cur.it;cur.stage=0;cur.parts=[];
 root.innerHTML='<div class="va-run"><div class="va-side">'+bar()+'</div><div class="va-main"><div class="va-head"><span class="va-tag hd">'+planet(S.tier.key,26)+' '+esc(S.tier.name)+' · '+S.tier.g.toFixed(2)+' g</span><span class="va-fmt hd">'+FMT[it.fmt]+'</span><span class="va-chs">'+esc(it.tags||'')+'</span></div>'+
  '<p class="va-stem">'+esc(CFG.stem)+'</p><h2 class="va-title">'+esc(it.id)+' · '+esc(it.title)+(it.bonus?' <span class="chip va-bonus">BONUS</span>':'')+'</h2>'+
  '<div class="va-q">'+(it.fmt==='bug'?portrait('fen-eager','sm'):'')+'<p>'+prose(it.text(cur.p))+'</p></div>'+
  '<div class="va-vera">'+portrait(it.fmt==='argue'?'v-argue':'v-sceptic','sm')+'<p><b>VERA</b>'+prose(typeof it.vera==='function'?it.vera(cur.p):it.vera)+'</p></div>'+
  '<div class="va-work" id="va-work"></div><div class="va-ctl"><button class="btn" id="va-hint" type="button"'+(S.fuel<CFG.hintCost?' disabled':'')+'>HINT · −'+CFG.hintCost+' fuel</button><span class="sp"></span><button class="btn primary" id="va-go" type="button">LOCK IT IN</button></div><div id="va-fb"></div></div></div>'+(CFG.flash?'<div class="va-flash"></div>':'');
 $('#va-hint').onclick=()=>{if(cur.hint||S.fuel<CFG.hintCost)return;cur.hint=true;S.fuel-=CFG.hintCost;$('.va-side').innerHTML=bar();
  const d=document.createElement('div');d.className='va-hintbox';d.innerHTML='<p><b>HINT</b>'+prose(it.hint)+'</p><p class="snark"><b>VERA</b>'+prose(it.snark)+'</p>';$('#va-work').before(d);$('#va-hint').disabled=true};
 stage()}
function stages(it){const a={tools:['deck','num'],mc:['mc','follow'],commit:['predict','num','follow'],bug:['line','why','num'],plan:['order','num','follow'],argue:['stance','hold']}[it.fmt];
 return a.filter(s=>s==='num'?!!it.ask:s==='follow'?!!it.follow:true)}
function stage(){const cur=S.items[S.k],it=cur.it,st=stages(it)[cur.stage],w=$('#va-work'),go=$('#va-go');
 const box=document.createElement('div');box.className='va-part va-'+st;w.appendChild(box);go.disabled=false;go.textContent='LOCK IT IN';
 PARTS[st].render(box,cur,it);
 go.onclick=()=>{const r=PARTS[st].check(box,cur,it);if(r==null)return;go.disabled=true;
  $$('button,input,select',box).forEach(e=>e.disabled=true);box.classList.add('locked');
  cur.parts.push({st,ok:r.ok});const v=document.createElement('div');v.className='va-verdict '+(r.ok?'ok':'bad');v.innerHTML=r.msg||'';if(r.msg)box.appendChild(v);
  if(!r.ok)turb();
  const next=()=>{cur.stage++;if(cur.stage<stages(it).length)stage();else finish()};
  if(r.after)r.after(next);else next()}}
function turb(){S.wrongs++;const m=$('.va-run');if(!m)return;m.classList.remove('shake');void m.offsetWidth;m.classList.add('shake');
 const f=$('.va-flash');if(f){f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
 const b=$('.va-bar');if(b){b.classList.add('dip');setTimeout(()=>b&&b.classList.remove('dip'),900)}}
function finish(){const cur=S.items[S.k],it=cur.it,ps=cur.parts;const main=ps[0].ok,all=ps.every(x=>x.ok);
 let c=all?1:(it.fmt==='argue'?(ps[0].ok||ps[1].ok?CFG.partCredit:0):(main&&ps.filter(x=>x.ok).length>=ps.length/2?CFG.partCredit:0));
 if(cur.hint)c=Math.min(c,CFG.hintCredit);cur.credit=c;S.alt+=c;$('.va-side').innerHTML=bar();
 const fb=$('#va-fb'),good=c===1;
 fb.innerHTML='<div class="va-feed '+(good?'ok':c>0?'mid':'bad')+'">'+portrait(good?'v-tick':c>0?'v-sceptic':'v-facepalm','sm')+(it.fmt==='bug'?portrait(good?'fen-sorry':'fen-confused','sm'):'')+'<div><div class="hd va-res">'+(good?'THRUST +1':c>0?'PARTIAL THRUST +'+c:'TURBULENCE')+'</div>'+
  (good?'':'<p><b>VERA</b>'+prose(typeof it.wrong==='function'?it.wrong(cur.p):it.wrong)+'</p>')+
  (it.built?'<p class="va-ins va-built"><b>BUILT STEP</b>'+prose(it.built)+'</p>':'')+'<details'+(good?'':' open')+'><summary>Worked solution</summary><ol>'+it.sol(cur.p).map(s=>'<li>'+prose(s)+'</li>').join('')+'</ol></details><p class="va-ins"><b>KEY</b>'+prose(it.insight)+'</p></div></div>'+
  '<div class="va-ctl"><span class="sp"></span><button class="btn primary" id="va-next" type="button">'+(S.k+1<S.items.length?'NEXT QUESTION ▶':'SEE THE RESULT ▶')+'</button></div>';
 $('#va-hint').disabled=true;$('#va-next').onclick=()=>{S.k++;renderRun();window.scrollTo(0,0)};fb.scrollIntoView&&fb.scrollIntoView({block:'nearest'})}
/* ---------- results + certification ---------- */
function results(){const t=S.tier,sc=S.items.reduce((a,x)=>a+x.credit,0),pass=sc>=t.pass-1e-9,perfect=sc>=S.items.length-1e-9;
 const v=prog(),r=Object.assign({runs:0,best:0},v.tiers[t.key]);r.runs++;r.best=Math.max(r.best,sc);if(pass)r.cleared=true;if(perfect)r.perfect=true;v.tiers[t.key]=r;
 let cert=false,firstCert=false;if(pass&&t.certifies){cert=true;if(!v.cert){firstCert=true;v.cert=true}}
 const nowJup=perfect&&CFG.tiers.some(x=>x.unlock==='perfect:'+t.key)&&!(prog().tiers[t.key]||{}).perfect;
 saveProg(v);
 const review=[...new Set(S.items.filter(x=>x.credit<1).flatMap(x=>x.it.review||x.it.cards||[]))];
 const cards=(window.PW_SC||[]).filter(c=>review.includes(c.id));
 root.innerHTML='<div class="va-results '+(pass?'up':'down')+'">'+bar()+'<div class="va-rbody">'+(cert?'<div class="va-stamp hd">'+esc(D.part)+'<br>FLIGHT CERTIFIED</div>':'')+
  '<img class="va-scene" src="'+ART+(pass?'s-liftoff':'s-turbulence')+'.jpg" alt="">'+'<div class="va-big hd">'+(pass?'LIFTOFF':'NOT TODAY')+'</div><div class="va-score">'+fmt(sc,1)+' / '+S.items.length+' thrust · needed '+t.pass+' on '+esc(t.name)+' ('+t.g.toFixed(2)+' g)</div>'+
  '<div class="va-vera">'+portrait(cert&&firstCert?'v-smile':pass?'v-tick':'v-facepalm',cert&&firstCert?'cert':'sm')+'<p><b>VERA</b>'+esc(cert&&firstCert?(D.certLine||'Glasses off. That was flying. Don\u2019t let it go to your head; it\u2019s already big enough.'):pass?(t.certifies?'Certified. Again. Fine.':'Cleared. Don\u2019t celebrate; the next planet is heavier.'):'You hit the ground with style. Review these and come back.')+'</p></div>'+
  (nowJup?'<p class="va-jup">'+planet('jupiter',40)+' Perfect run. Something big just showed up on the planet list.</p>':'')+
  (cards.length?'<div class="va-review"><div class="hd">REVIEW THESE CARDS</div>'+cards.map(c=>'<a class="chip" href="../../source/index.html#'+c.id+'">'+esc(c.title)+'</a>').join(' ')+'</div>':'')+
  '<div class="va-ctl"><button class="btn" id="va-home" type="button">◀ PLANETS</button><span class="sp"></span><button class="btn primary" id="va-again" type="button">FLY AGAIN</button></div></div></div>';
 $('#va-home').onclick=home;$('#va-again').onclick=()=>start(t.key)}
/* ---------- parts ---------- */
function optsHTML(name,opts){return '<div class="va-opts">'+opts.map((o,i)=>'<button type="button" class="va-opt" data-i="'+i+'">'+prose(o.t)+'</button>').join('')+'</div>'}
function choose(box){$$('.va-opt',box).forEach(b=>b.onclick=()=>{$$('.va-opt',box).forEach(x=>x.classList.remove('on'));b.classList.add('on')})}
function chosen(box){const b=$('.va-opt.on',box);return b?+b.dataset.i:null}
function need(box,msg){let n=$('.va-need',box);if(!n){n=document.createElement('div');n.className='va-need';box.appendChild(n)}n.textContent=msg;return null}
function deck(){const all=window.PW_SC||[];const seen=new Set();return all.filter(c=>{if(seen.has(c.id))return false;seen.add(c.id);return c.ch<=D.ch||(window.PW_SCX&&PW_SCX.unlocked(c))})}
const PARTS={
 deck:{render(b,cur,it){const cs=deck();cur.deckOrder=cs.map(c=>c.id);
   b.innerHTML='<div class="va-lbl hd">1 · PICK YOUR TOOLS <small>from your SOURCE CODE deck ('+cs.length+' cards). Pick every law you need, nothing silly.</small></div><div class="va-deck">'+
   [...new Set(cs.map(c=>c.ch))].map(ch=>'<div class="dk"><span class="dch hd">'+ROM[ch]+'</span>'+cs.filter(c=>c.ch===ch).map(c=>'<button type="button" class="va-card" data-id="'+c.id+'">'+esc(c.title)+'</button>').join('')+'</div>').join('')+'</div>';
   $$('.va-card',b).forEach(x=>x.onclick=()=>x.classList.toggle('on'));
   const dk=$('.va-deck',b);const wrap=document.createElement('div');wrap.className='va-deckwrap';dk.replaceWith(wrap);wrap.appendChild(dk);
   const more=()=>wrap.classList.toggle('more',dk.scrollHeight-dk.scrollTop-dk.clientHeight>4);dk.addEventListener('scroll',more);setTimeout(more,50);cur.deckMore=more},
  check(b,cur,it){const on=$$('.va-card.on',b).map(x=>x.dataset.id);if(!on.length)return need(b,'Pick at least one card.');
   const req=it.cards,ok=req.every(r=>on.includes(r)||(it.cardsAlt&&it.cardsAlt[r]&&it.cardsAlt[r].some(a=>on.includes(a))))&&on.length<=req.length+CFG.toolsExtra;
   $$('.va-card',b).forEach(x=>{if(req.includes(x.dataset.id))x.classList.add('need')});
   /* collapse the deck to the chosen + correct cards, so the feedback sits cleanly below */
   const alts=it.cardsAlt||{};$$('.va-card',b).forEach(x=>{const id=x.dataset.id;const keep=x.classList.contains('on')||req.includes(id)||req.some(r=>alts[r]&&alts[r].includes(id));if(!keep)x.remove()});
   $$('.va-deck .dk',b).forEach(d=>{if(!d.querySelector('.va-card'))d.remove()});const dk2=$('.va-deck',b);dk2.classList.add('done');dk2.parentElement.classList.remove('more');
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
 cable(el,p,done){el.innerHTML='<svg viewBox="0 0 400 140" class="sim"><line x1="60" y1="60" x2="340" y2="60" stroke="#ccc" stroke-width="4"/><rect id="cw" x="20" y="30" width="40" height="60" fill="#ff5a5a"/><rect x="340" y="30" width="40" height="60" fill="#8a6a4a"/><rect x="170" y="44" width="60" height="32" rx="6" fill="#101e3c" stroke="#3be3ff"/><text id="cm" x="200" y="66" text-anchor="middle" class="t big">0 N</text><text id="cl" x="200" y="120" text-anchor="middle" class="t">Torque ⟵ cable meter ⟶ Avram</text></svg>';
  anim(1800,u=>{el.querySelector('#cm').textContent=Math.round(u*p.F).toLocaleString('en-US')+' N'},()=>{setTimeout(()=>{el.querySelector('#cw').setAttribute('fill','#6b6f7a');el.querySelector('#cl').textContent='Swap Avram for a wall: the meter still reads '+p.F.toLocaleString('en-US')+' N';done()},600)})},
 filters(el,p,done){el.innerHTML='<svg viewBox="0 0 400 140" class="sim"><rect x="0" y="55" width="400" height="30" fill="url(#lg)"/><defs><linearGradient id="lg"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".5"/><stop id="ls1" offset=".55" stop-color="#fff" stop-opacity=".25"/><stop id="ls2" offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'+
  [100,200,300].map((x,i)=>'<g transform="translate('+x+',70)"><rect x="-6" y="-50" width="12" height="100" fill="#3be3ff" opacity="'+(i===1?0:.6)+'" id="f'+i+'"/><text y="64" text-anchor="middle" class="t" id="ft'+i+'">'+(i===0?'0°':i===2?'90°':'')+'</text></g>').join('')+'<text id="fo" x="390" y="20" text-anchor="end" class="t big">0 %</text></svg>';
  setTimeout(()=>{anim(1500,u=>{el.querySelector('#f1').setAttribute('opacity',.6*u);el.querySelector('#ft1').textContent='45°';el.querySelector('#ls2').setAttribute('stop-opacity',.12*u);el.querySelector('#fo').textContent=(12.5*u).toFixed(1)+' %'},done)},700)}
};
/* ---------- test hooks (headless suite only; harmless in play) ---------- */
function autoPart(ok){const cur=S.items[S.k],it=cur.it,st=stages(it)[cur.stage],b=$$('.va-part').pop();
 if(st==='deck'){$$('.va-card',b).forEach(x=>{if(ok?it.cards.includes(x.dataset.id):x.dataset.id==='atoms')x.classList.add('on')})}
 else if(st==='num'){const a=it.ask,v=a.val(cur.p);$('input',b).value=String(ok?v:v*1.5+1);$('select',b).value=a.unit;if(a.dir)$('select.dir',b).value=a.dirOk}
 else if(st==='mc'||st==='follow'||st==='why'||st==='stance'||st==='hold'){const arr={mc:cur.mcOrder,follow:cur.fOrder,why:cur.wOrder,stance:cur.sOrder,hold:cur.sOrder}[st];const i=arr.findIndex(o=>!!o.ok===ok);$$('.va-opt',b).forEach(x=>x.classList.remove('on'));$$('.va-opt',b)[i].classList.add('on')}
 else if(st==='predict'){const i=it.predict.opts.findIndex(o=>!!o.ok===ok);$$('.va-opt',b)[i].classList.add('on')}
 else if(st==='line'){$$('.va-opt',b)[ok?it.bad:(it.bad+1)%$$('.va-opt',b).length].classList.add('on')}
 else if(st==='order'){const n=it.steps(cur.p).length;cur.plan=ok?[...Array(n).keys()].map(i=>cur.pool.find(x=>x.i===i)):cur.pool.slice().reverse();cur.drawPlan()}
 $('#va-go').click()}
window.PW_VERA={cfg:CFG,data:D,start,home,state:()=>S,stages,rng,fmt,gOf,prog,tierOpen,autoPart,SIMS,PARTS};
function boot(){D=window.PW_VERA_DATA||D;window.PW_VERA.data=D;root=document.getElementById('vera-root');if(!root)return;
 if(!chapterReady()){root.innerHTML='<div class="va-home">'+portrait('v-stern','big')+'<div class="va-intro"><div class="va-tag hd">VERA ASKS · CHECKRIDE · LOCKED</div><p class="va-say"><b>VERA</b>Finish the files. Then we\u2019ll see.</p></div></div>';return}
 home()}
window.PW_VERA_BOOT=boot;
})();
