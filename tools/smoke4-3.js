(()=>{const E=PW_ENGINE,r={};r.v1=E.valve(20);r.v2=E.valve(25);E.go(1);E.setT(700,'river');r.f=E.fuel(241);E.go(2);r.l1=E.loop(['motor','gen','fly']);r.l2=E.loop(['motor','fly','bear']);r.l3=E.loop(['sea','fly']);r.won=E.won();r.stars=E.stars();
 let mx=0;for(let h=400;h<=700;h+=10)for(const c of ['river','ice']){E.setT(h,c);const f=E.fuel(150);mx=Math.max(mx,f.eta-f.ceil)}r.needle=mx;
 const F=PW_FT43;F.probe('DAM');r.a1=F.audit(25);r.a2=F.audit(0);r.a3=F.audit(1);r.fts=F.stars();r.done=PW_STORE.chapter(4);E.go(1);return JSON.stringify(r)})()
