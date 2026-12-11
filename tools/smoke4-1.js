(()=>{const Z=PW_ZERO,r={};[0,50,100].forEach(t=>Z.read(t));r.z=Z.setLine(0,100,100,136.6);r.lock=Z.lock();Z.go(1);r.pour=Z.pour(44);Z.go(2);Z.plateau();r.won=Z.won();r.stars=Z.stars();
 const F=PW_FT41;F.set(300,1000,120);F.forecast(40);r.ft=F.dunk();r.fts=F.stars();r.done=PW_STORE.chapter(4);Z.go(0);return JSON.stringify(r)})()
