/* Expert mission label: one constant, so a rename (owner is considering a new name) is a single edit. */
window.PW_EXPERT_LABEL='OVERDRIVE';
/* Progress in localStorage. Key: pw.v1 */
window.PW_STORE=(function(){
  const KEY='pw.v1';
  /* required sub-files per chapter (chapter I uses the legacy built flag for I.1). STRETCH cut: 3:[1,2,3,5] */
  const REQ={2:[1,2,3,4],3:[1,2,3,4,5,6],4:[1,2,3,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5],7:[1,2,3,4,5,6,7],8:[1,2,3,4,5,6,7],9:[1,2,3]}; /* v27: Ch IX. IX.4 (ALL-UP TEST) unlocks after IX.1-IX.3; IX.5 is the closer */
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
    gameComplete(){return !!(this.get().game||{}).complete},
    markComplete(){for(let n=1;n<=8;n++)if(!this.chapterDone(n))return false;const s=this.get();s.game=Object.assign({},s.game||{},{complete:true});save(s);return true},
    backup(){try{localStorage.setItem(KEY+'.bak',JSON.stringify({t:Date.now(),p:load()}))}catch(e){}},
    restoreBackup(){try{const b=JSON.parse(localStorage.getItem(KEY+'.bak'));if(b&&b.p){save(b.p);return true}}catch(e){}return false},
    reset(){try{localStorage.removeItem(KEY)}catch(e){}}
  };
})();
