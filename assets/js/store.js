/* Expert mission label: one constant, so a rename (owner is considering a new name) is a single edit. */
window.PW_EXPERT_LABEL='OVERDRIVE';
/* Progress in localStorage. Key: pw.v1 */
window.PW_STORE=(function(){
  const KEY='pw.v1', BKEY='pw.boosters';
  /* required sub-files per chapter (chapter I uses the legacy built flag for I.1).
     v34: Core Ch VII is VII.1-VII.6 (VII.7 moved to Booster 1); Core Ch VIII keeps VIII.7 as Full-Suit Diagnostics;
     Ch IX integrates IX.1-IX.3 (IX.5 moved to Booster 3). */
  const REQ={10:[1,2,3,4],11:[1,2,3,4,5],2:[1,2,3,4],3:[1,2,3,4,5,6],4:[1,2,3,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5],7:[1,2,3,4,5,6],8:[1,2,3,4,5,6,7],9:[1,2,3]};
  function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}}
  function migrateObj(s){
    if(!s||typeof s!=='object')return {s:{},changed:false};
    let changed=false;
    const ch=s.ch||{};
    const b=Object.assign({},s.boosters||{});
    /* v33 -> v34 automatic save migration: carry VII.7 -> b1, legacy VIII.7 -> b2, IX.5/card -> b3 */
    if(ch[7]&&ch[7].subs&&ch[7].subs[7]&&!(b.b1&&b.b1.done)){
      b.b1=Object.assign({},b.b1||{},{done:true,toy:(ch[7].toy&&ch[7].toy[7])||0,ft:(ch[7].ft&&ch[7].ft[7])||0});
      changed=true;
    }
    if(ch[8]&&ch[8].subs&&ch[8].subs[7]&&!s.v34Core87&&!(b.b2&&b.b2.done)){
      b.b2=Object.assign({},b.b2||{},{done:true,toy:(ch[8].toy&&ch[8].toy[7])||0,ft:(ch[8].ft&&ch[8].ft[7])||0});
      s.v34Core87=true;
      changed=true;
    }
    if(ch[9]&&((ch[9].subs&&ch[9].subs[5])||ch[9].card)&&!(b.b3&&b.b3.done)){
      b.b3=Object.assign({},b.b3||{},{done:true,card:ch[9].card||null});
      changed=true;
    }
    if(changed){s.boosters=b}
    return {s,changed};
  }
  function load(){
    let s={};
    try{s=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){s={}}
    const m=migrateObj(s);
    if(m.changed)save(m.s);
    return m.s;
  }
  return {
    get(){const s=load();s.ch=s.ch||{};s.boosters=s.boosters||{};return s},
    raw(){return load()},
    write(obj){const m=migrateObj(obj||{});return save(m.s)},
    migrate(){return load()},
    chapter(n){return this.get().ch[n]||{}},
    set(n,patch){const s=this.get();s.ch[n]=Object.assign(s.ch[n]||{},patch);save(s)},
    built(n){return !!this.chapter(n).built},
    /* mark sub-file k of chapter n done */
    sub(n,k,v){const c=this.chapter(n);const s=this.get();if(n===8&&k===7&&v!==false)s.v34Core87=true;s.ch[n]=Object.assign(c,{subs:Object.assign({},c.subs||{},{[k]:v!==false})});save(s)},
    /* keep the best score in a bucket ('toy' or 'ft') */
    best(n,bucket,k,stars){const c=this.chapter(n),o=Object.assign({},c[bucket]||{});o[k]=Math.max(o[k]||0,stars|0);this.set(n,{[bucket]:o});return o[k]},
    /* Suit Boosters toggle (default false = CORE SUIT) */
    getBoosters(){try{return localStorage.getItem(BKEY)==='1'}catch(e){return false}},
    setBoosters(v){const on=!!v;try{if(on)localStorage.setItem(BKEY,'1');else localStorage.removeItem(BKEY)}catch(e){}try{window.dispatchEvent(new CustomEvent('pw-boosters',{detail:on}))}catch(e){}return on},
    /* Suit Boosters progress (b1, b2, b3) */
    booster(k){return (this.get().boosters||{})[k]||{}},
    setBooster(k,patch){const s=this.get();s.boosters=s.boosters||{};s.boosters[k]=Object.assign(s.boosters[k]||{},patch);save(s)},
    boosterDone(k){return !!this.booster(k).done},
    boostersDoneCount(){return ['b1','b2','b3'].filter(k=>this.boosterDone(k)).length},
    /* A chapter is fully done. Chapter I: ch[1].built (I.1) + subs[2..4]. Later chapters: every sub-file listed in REQ[n]. */
    chapterDone(n){const c=this.chapter(n),s=c.subs||{};
      if(n===1)return !!c.built&&!!s[2]&&!!s[3]&&!!s[4];
      const r=REQ[n];if(!r)return !!c.built;
      return r.every(k=>!!s[k])},
    /* v33/v34: 10 Core systems on the hub, in curriculum order (I-VIII + 3.5 + 5.5) */
    systems(){return [1,2,3,10,4,5,11,6,7,8]},
    partsOnline(){return this.systems().filter(n=>this.chapterDone(n)).length},
    gameComplete(){return !!(this.get().game||{}).complete},
    markComplete(){for(const n of this.systems())if(!this.chapterDone(n))return false;const s=this.get();s.game=Object.assign({},s.game||{},{complete:true});save(s);return true},
    backup(){try{localStorage.setItem(KEY+'.bak',JSON.stringify({t:Date.now(),p:load()}))}catch(e){}},
    restoreBackup(){try{const b=JSON.parse(localStorage.getItem(KEY+'.bak'));if(b&&b.p){save(b.p);return true}}catch(e){}return false},
    reset(){try{localStorage.removeItem(KEY)}catch(e){}}
  };
})();

/* Learner name: one structural setting ("#define"), default 'Avi'. getLearnerName()/setLearnerName(name), stored in localStorage pw.learner.
   Content is written with the default name; when a different name is set, a DOM hydration pass swaps whole-word Avi/AVI in visible text
   and alt/title/aria-label/placeholder attributes (also for content added later). A future "What should I call you?" screen only calls setLearnerName(). */
window.PW_LEARNER=(function(){
  const KEY='pw.learner',DEF='Avi';
  function clean(n){return String(n==null?'':n).replace(/[<>&"]/g,'').replace(/\s+/g,' ').trim().slice(0,24)}
  function get(){try{return clean(localStorage.getItem(KEY))||DEF}catch(e){return DEF}}
  function set(n){n=clean(n);try{if(!n||n===DEF)localStorage.removeItem(KEY);else localStorage.setItem(KEY,n)}catch(e){}return get()}
  function swap(s,name){return s.replace(/\bAvi\b/g,name).replace(/\bAVI\b/g,name.toUpperCase())}
  const ATTRS=['alt','title','aria-label','placeholder'];
  function fix(node,name){
    if(node.nodeType===3){if(/\bAvi\b|\bAVI\b/.test(node.nodeValue)){const p=node.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;node.nodeValue=swap(node.nodeValue,name)}return}
    if(node.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA)$/.test(node.nodeName))return;
    ATTRS.forEach(a=>{const v=node.getAttribute&&node.getAttribute(a);if(v&&/\bAvi\b|\bAVI\b/.test(v))node.setAttribute(a,swap(v,name))});
    for(let c=node.firstChild;c;c=c.nextSibling)fix(c,name)}
  function hydrate(root){const name=get();if(name===DEF||/\bAvi\b|\bAVI\b/.test(name))return false;
    fix(root||document.body||document.documentElement,name);if(!root&&document.title)document.title=swap(document.title,name);return true}
  function watch(){if(!hydrate())return;if(!('MutationObserver' in window))return;const name=get();
    new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='characterData')fix(m.target,name);else m.addedNodes.forEach(n=>fix(n,name))})).observe(document.body,{childList:true,subtree:true,characterData:true})}
  if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else setTimeout(watch,0)}
  return {DEFAULT:DEF,get,set,hydrate,swap:s=>swap(s,get())};
})();
window.getLearnerName=function(){return window.PW_LEARNER.get()};
window.setLearnerName=function(n){return window.PW_LEARNER.set(n)};
