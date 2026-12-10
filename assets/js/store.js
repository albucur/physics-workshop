/* Progress in localStorage. Key: pw.v1 */
window.PW_STORE=(function(){
  const KEY='pw.v1';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
  function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
  return {
    get(){const s=load();s.ch=s.ch||{};return s},
    chapter(n){return this.get().ch[n]||{}},
    set(n,patch){const s=this.get();s.ch[n]=Object.assign(s.ch[n]||{},patch);save(s)},
    built(n){return !!this.chapter(n).built},
    /* A chapter is fully done. Chapter I has four sub-files: I.1 sets ch[1].built, I.2-I.4 set ch[1].subs[2..4]. */
    chapterDone(n){const c=this.chapter(n);if(n===1){const s=c.subs||{};return !!c.built&&!!s[2]&&!!s[3]&&!!s[4]}return !!c.built},
    reset(){try{localStorage.removeItem(KEY)}catch(e){}}
  };
})();
