/* Expert mission label: one constant, so a rename (owner is considering a new name) is a single edit. */
window.PW_EXPERT_LABEL='OVERDRIVE';
/* Progress in localStorage. Key: pw.v1 */
window.PW_STORE=(function(){
  const KEY='pw.v1';
  /* required sub-files per chapter (chapter I uses the legacy built flag for I.1). STRETCH cut: 3:[1,2,3,5] */
  const REQ={10:[1,2,3,4],11:[1,2,3,4,5],2:[1,2,3,4],3:[1,2,3,4,5,6],4:[1,2,3,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5],7:[1,2,3,4,5,6,7],8:[1,2,3,4,5,6,7],9:[1,2,3]}; /* v33: Ch 3.5 = internal ID 10 (folder chapters/ch10). v27: Ch IX. IX.4 (ALL-UP TEST) unlocks after IX.1-IX.3; IX.5 is the closer */
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
  function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}}
  return {
    get(){const s=load();s.ch=s.ch||{};return s},
    raw(){return load()},
    write(obj){return save(obj||{})},
    chapter(n){return this.get().ch[n]||{}},
    set(n,patch){const s=this.get();s.ch[n]=Object.assign(s.ch[n]||{},patch);save(s)},
    built(n){return !!this.chapter(n).built},
    /* mark sub-file k of chapter n done */
    sub(n,k,v){const c=this.chapter(n);this.set(n,{subs:Object.assign({},c.subs||{},{[k]:v!==false})})},
    /* keep the best score in a bucket ('toy' or 'ft') */
    best(n,bucket,k,stars){const c=this.chapter(n),o=Object.assign({},c[bucket]||{});o[k]=Math.max(o[k]||0,stars|0);this.set(n,{[bucket]:o});return o[k]},
    /* A chapter is fully done. Chapter I: ch[1].built (I.1) + subs[2..4]. Later chapters: every sub-file listed in REQ[n]. */
    chapterDone(n){const c=this.chapter(n),s=c.subs||{};
      if(n===1)return !!c.built&&!!s[2]&&!!s[3]&&!!s[4];
      const r=REQ[n];if(!r)return !!c.built;
      return r.every(k=>!!s[k])},
    /* v25: game.complete once every chapter I–VIII is done (old saves: false) */
    /* v33: systems on the hub, in curriculum order (I-VIII + 3.5 + 5.5) */
    systems(){return [1,2,3,10,4,5,11,6,7,8]},
    partsOnline(){return this.systems().filter(n=>this.chapterDone(n)).length},
    gameComplete(){return !!(this.get().game||{}).complete},
    markComplete(){for(let n=1;n<=8;n++)if(!this.chapterDone(n))return false;const s=this.get();s.game=Object.assign({},s.game||{},{complete:true});save(s);return true},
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
