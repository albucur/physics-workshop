/* Progress in localStorage. Key: pw.v1 */
window.PW_STORE=(function(){
  const KEY='pw.v1';
  /* number of sub-files per chapter (chapter I uses the legacy built flag for I.1) */
  const SUBS={2:4};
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
    /* A chapter is fully done. Chapter I: ch[1].built (I.1) + subs[2..4]. Later chapters: every sub-file 1..SUBS[n]. */
    chapterDone(n){const c=this.chapter(n),s=c.subs||{};
      if(n===1)return !!c.built&&!!s[2]&&!!s[3]&&!!s[4];
      const k=SUBS[n];if(!k)return !!c.built;
      for(let i=1;i<=k;i++)if(!s[i])return false;return true},
    backup(){try{localStorage.setItem(KEY+'.bak',JSON.stringify({t:Date.now(),p:load()}))}catch(e){}},
    restoreBackup(){try{const b=JSON.parse(localStorage.getItem(KEY+'.bak'));if(b&&b.p){save(b.p);return true}}catch(e){}return false},
    reset(){try{localStorage.removeItem(KEY)}catch(e){}}
  };
})();
