(()=>{const D=PW_DEMON,r={};const S=D.sim,WALL=450;
 function run(tiny,mode){D.go(tiny?1:0);D.door(true);D.door(false);let mx=0;for(let k=0;k<3000&&S.run;k++){const med=D.median();let want=false,bad=false;
  for(const m of S.mols){const near=Math.abs(m.x-WALL)<(mode==='naive'?40:25)&&m.y>140&&m.y<290;if(!near)continue;let hot=(m.vx*m.vx+m.vy*m.vy)>med;if(tiny&&Math.random()<.2)hot=!hot;
   if(m.x<WALL&&m.vx>0){if(hot)want=true;else bad=true}if(m.x>WALL&&m.vx<0){if(!hot)want=true;else bad=true}}
  D.door(mode==='none'?false:mode==='naive'?want:(want&&!bad));D.step(.02);mx=Math.max(mx,S.G)}
  D.door(false);while(S.run)D.step(.05);return [Math.round(mx),D.finish().G|0]}
 r.none=run(false,'none');r.m1naive=[0,1,2,3].map(()=>run(false,'naive')[0]);r.m1all=[0,1,2,3,4,5].map(()=>run(false,'best')[0]);r.m1=[Math.max(...r.m1all)];r.t1=[0,1,2,3].map(()=>run(true,'best')[0]);r.t2=0;r.st=JSON.stringify(D.state);
 D.go(2);r.g1=D.guess(1,.2);r.g2=D.guess(2,180);r.lin=D.guess(1,2);r.ear=D.guess('ear',349);r.snd=D.sound(303).toFixed(1);r.won=D.won();r.stars=D.stars();
 const F=PW_FT44;F.place(120);F.forecast(8);r.f1=F.deploy();F.gas(true);F.place(85);r.f2=F.deploy();F.place(84);r.f3=F.deploy();r.fts=F.stars();r.done=PW_STORE.chapter(4);return JSON.stringify(r)})()
