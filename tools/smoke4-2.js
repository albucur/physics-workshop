(()=>{const Jo=PW_JOULE,r={};for(let i=0;i<8;i++)Jo.drop(5);r.left=Jo.drops();r.rate=Jo.rate(772);Jo.go(1);Jo.plan(50,7,22);r.run=Jo.run();Jo.go(2);r.bore=Jo.bore('blunt',1);r.sharp1=Jo.bore('sharp',1);r.won=Jo.won();r.stars=Jo.stars();
 const F=PW_FT42;r.fc=F.forecast(64);r.w=F.test(.5);r.o=F.test(.75);r.fts=F.stars();r.done=PW_STORE.chapter(4);Jo.go(2);return JSON.stringify(r)})()
