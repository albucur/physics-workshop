(()=>{const P=PW_SPEC,r={};r.a=P.tag('A',['Na']);r.b=P.tag('B',['Cu']);r.c2=P.tag('C',['K','Na']);r.d=P.tag('D',['NONE']);
 P.go(1);r.m2=[3000,5000,7500].map((T,i)=>{P.setT(T);return P.check(i).pass});P.go(2);r.lin=P.ratio(2);r.r1=P.ratio(16);r.r2=P.ratio(5.06);r.won=P.won();r.stars=P.stars();
 const F=PW_FT45;F.setT('A',4000);F.setT('B',6000);F.setT('C',7400);F.tag('A',['H','Na']);F.tag('B',['K','H']);F.tag('C',['H','Ca']);r.dB=F.dock('B');r.dC=F.dock('C');r.fts=F.stars();
 r.done=PW_STORE.chapter(4);r.cd=!document.getElementById('chapter-done').hidden;return JSON.stringify(r)})()
