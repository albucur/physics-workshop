/* VERA ASKS gravity-well splash (v29). Adapted from the Checkride intro (gravity-well.html) into a light, skippable, reusable module.
   v30: key 'preflight' plays the PREFLIGHT CHECK launch-pad scene instead of a well (Vera: grounded before we light the engines).
   PW_GRAV.play({key:'preflight'|'moon'|'mars'|'earth'|'jupiter', name, g, gEarth, onDone}) -> {skip()}: ~2.5 s full-screen overlay, then onDone() exactly once.
   Tap anywhere, SKIP, Space, Enter or Escape skips at once. prefers-reduced-motion: one still frame for a moment, no animation loop.
   Funnel depth scales with g (A = 11 * (g/2.53)^0.75: Moon is a dimple, Jupiter is the abyss). Pure canvas, no assets, no network. */
(function(){
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=t=>t*t*(3-2*t),eo=t=>1-Math.pow(1-t,3),ei=t=>t*t*t;
 const DUR=2.6,RM_DUR=1.1;
 const LOOK={moon:{ac:'#38e8ff',glow:'200,210,230',R:0.95,thr:1,tag:'WARM-UP'},mars:{ac:'#ff8a50',glow:'255,140,90',R:1.25,thr:2,tag:'STANDARD'},
  earth:{ac:'#6ab8ff',glow:'90,190,255',R:1.75,thr:3,tag:'HARD, NOT IMPOSSIBLE'},jupiter:{ac:'#ffb347',glow:'255,190,110',R:3.0,thr:4,tag:'THE DEEPEST WELL'}};
 let active=null;
 function hash(i){let h=Math.imul(i^0x9e3779b9,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return (h>>>0)/4294967296}
 /* ---------- planet sprites (drawn once per play) ---------- */
 function sprite(key,size){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),r=size/2;
  g.save();g.beginPath();g.arc(r,r,r,0,6.283);g.clip();
  if(key==='moon'){const b=g.createLinearGradient(0,0,size,size);b.addColorStop(0,'#e1e3e8');b.addColorStop(1,'#8b909d');g.fillStyle=b;g.fillRect(0,0,size,size);
   g.fillStyle='rgba(70,75,90,.28)';[[.34,.38,.2],[.62,.3,.13],[.58,.66,.18]].forEach(m=>{g.beginPath();g.ellipse(m[0]*size,m[1]*size,m[2]*size,m[2]*size*.8,0,0,6.283);g.fill()});
   for(let i=0;i<22;i++){const x=hash(i+1)*size,y=hash(i+50)*size,q=(0.03+hash(i+99)*0.08)*size;g.strokeStyle='rgba(60,64,78,.55)';g.lineWidth=Math.max(1,q*.14);g.beginPath();g.arc(x,y,q,0,6.283);g.stroke();g.fillStyle='rgba(50,54,66,.22)';g.beginPath();g.arc(x+q*.12,y+q*.12,q*.85,0,6.283);g.fill()}}
  else if(key==='mars'){const b=g.createLinearGradient(0,0,size,size);b.addColorStop(0,'#dd7a4f');b.addColorStop(1,'#8f3b22');g.fillStyle=b;g.fillRect(0,0,size,size);
   g.fillStyle='rgba(70,24,14,.38)';[[.3,.5,.22,.12],[.62,.62,.2,.1],[.55,.34,.16,.07]].forEach(m=>{g.beginPath();g.ellipse(m[0]*size,m[1]*size,m[2]*size,m[3]*size,.4,0,6.283);g.fill()});
   g.strokeStyle='rgba(60,20,12,.5)';g.lineWidth=size*.018;g.beginPath();g.moveTo(size*.32,size*.58);g.quadraticCurveTo(size*.5,size*.52,size*.72,size*.6);g.stroke();
   g.fillStyle='rgba(250,245,240,.92)';g.beginPath();g.ellipse(r,size*.03,size*.28,size*.1,0,0,6.283);g.fill();g.beginPath();g.ellipse(r,size*.99,size*.2,size*.06,0,0,6.283);g.fill()}
  else if(key==='earth'){const b=g.createLinearGradient(0,0,size,size);b.addColorStop(0,'#2a78d6');b.addColorStop(1,'#0e2f78');g.fillStyle=b;g.fillRect(0,0,size,size);
   const land=(pts,col)=>{g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]*size,p[1]*size):g.moveTo(p[0]*size,p[1]*size));g.closePath();g.fill()};
   land([[.18,.34],[.3,.24],[.42,.3],[.4,.46],[.32,.58],[.26,.5],[.16,.46]],'#3f9a52');land([[.5,.2],[.66,.18],[.8,.3],[.72,.42],[.58,.4]],'#58a050');land([[.5,.56],[.64,.52],[.7,.7],[.58,.84],[.48,.7]],'#8a9a48');land([[.78,.56],[.9,.6],[.86,.72],[.76,.68]],'#6f9a50');
   g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(hash(i+7)*size,hash(i+31)*size,size*(.06+hash(i+3)*.1),size*.028,hash(i)*1.5-.7,0,6.283);g.fill()}
   g.fillStyle='rgba(240,248,255,.95)';g.beginPath();g.ellipse(r,size*.02,size*.3,size*.09,0,0,6.283);g.fill();g.beginPath();g.ellipse(r,size*.99,size*.3,size*.07,0,0,6.283);g.fill()}
  else{/* Jupiter: banded, with the Great Red Spot */
   const bands=['#efe0c4','#c99a6a','#f2e6cf','#a9683f','#e9d2aa','#8d5a3b','#d8b88a','#b87a4c','#f0e2c6','#c58d5e','#e6cfa4','#9d6a44','#e9d9b8'];
   const n=bands.length,bh=size/n;for(let i=0;i<n;i++){g.fillStyle=bands[i];g.beginPath();g.moveTo(0,i*bh);
    for(let x=0;x<=size;x+=size/32)g.lineTo(x,i*bh+Math.sin(x/size*6.283*(1.5+i%3)+i)*bh*.16);for(let x=size;x>=0;x-=size/32)g.lineTo(x,(i+1.02)*bh+Math.sin(x/size*6.283*(1.5+(i+1)%3)+i+1)*bh*.16);g.closePath();g.fill()}
   g.strokeStyle='rgba(255,246,228,.30)';g.lineWidth=Math.max(1,size*.006);for(let i=0;i<10;i++){g.beginPath();const y=hash(i+5)*size;g.moveTo(0,y);for(let x=0;x<=size;x+=size/24)g.lineTo(x,y+Math.sin(x/size*(9+i)+i)*size*.012);g.stroke()}
   const sx=size*.62,sy=size*.64,sw=size*.17,sh=size*.095;g.fillStyle='rgba(255,236,210,.55)';g.beginPath();g.ellipse(sx,sy,sw*1.28,sh*1.45,-.06,0,6.283);g.fill();
   const rg=g.createRadialGradient(sx-sw*.2,sy-sh*.2,sh*.1,sx,sy,sw);rg.addColorStop(0,'#d86a46');rg.addColorStop(.6,'#b43f26');rg.addColorStop(1,'#8e2c1b');g.fillStyle=rg;g.beginPath();g.ellipse(sx,sy,sw,sh,-.06,0,6.283);g.fill();
   g.strokeStyle='rgba(120,40,24,.55)';g.lineWidth=size*.008;g.beginPath();g.ellipse(sx,sy,sw*.66,sh*.62,-.06,.4,5.4);g.stroke()}
  /* sun from the upper left, limb darkening, soft atmosphere rim */
  const sh2=g.createRadialGradient(r*.62,r*.5,r*.18,r*.9,r*.9,r*1.25);sh2.addColorStop(0,'rgba(0,0,0,0)');sh2.addColorStop(.55,'rgba(2,4,12,.28)');sh2.addColorStop(1,'rgba(2,4,12,.88)');g.fillStyle=sh2;g.fillRect(0,0,size,size);
  const lm=g.createRadialGradient(r,r,r*.7,r,r,r);lm.addColorStop(0,'rgba(0,0,0,0)');lm.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=lm;g.fillRect(0,0,size,size);
  g.restore();return c}
 /* ---------- scene ---------- */
 function create(o){
  const key=LOOK[o.key]?o.key:'earth',L=LOOK[key],g=+o.g||1,gE=o.gEarth||9.81,name=(o.name||key).toUpperCase();
  const reduced=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const A=11*Math.pow(g/2.53,0.75),sS=1.4+1.5*Math.sqrt(g/2.53),R=L.R,tAt=0.85;
  const ov=document.createElement('div');ov.id='pw-grav';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',name+' gravity well. Tap anywhere to skip.');
  ov.style.cssText='position:fixed;inset:0;z-index:2147483050;background:#02040a;touch-action:manipulation;cursor:pointer;opacity:0;transition:opacity .22s';
  const cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';ov.appendChild(cv);
  const sk=document.createElement('button');sk.type='button';sk.id='pw-grav-skip';sk.textContent='SKIP →';sk.setAttribute('aria-label','Skip the gravity well and start question 1');
  sk.style.cssText='position:absolute;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));min-height:48px;min-width:112px;padding:0 20px;font:800 15px/1 Orbitron,system-ui,sans-serif;letter-spacing:.14em;color:#04222b;background:linear-gradient(#7ff0ff,#2bb8d6);border:2px solid #c9faff;border-radius:12px;box-shadow:0 0 18px rgba(80,230,255,.5);cursor:pointer';
  ov.appendChild(sk);document.body.appendChild(ov);
  const ctx=cv.getContext('2d');let W=0,H=0,DPR=1,S=1,OX=0,OY=0,bg=null,spr=null,raf=0,tm=0,t0=null,finished=false;
  const cam={th:.34,D:18,fy:-2.2,foc:950,cy:350};
  function P(x,y,z){const st=Math.sin(cam.th),ct=Math.cos(cam.th),cy=cam.fy+cam.D*st,cz=cam.D*ct,qx=x,qy=y-cy,qz=z-cz,zc=-(qy*st)-(qz*ct),yc=qy*ct-qz*st;return [640+cam.foc*qx/zc,cam.cy-cam.foc*yc/zc,zc]}
  function resize(){DPR=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);S=Math.min(W/1280,H/720);OX=(W-1280*S)/2;OY=(H-720*S)/2;
   bg=document.createElement('canvas');bg.width=Math.ceil(W*DPR);bg.height=Math.ceil(H*DPR);const b=bg.getContext('2d'),gr=b.createLinearGradient(0,0,0,bg.height);gr.addColorStop(0,'#03050d');gr.addColorStop(1,'#080416');b.fillStyle=gr;b.fillRect(0,0,bg.width,bg.height);
   const gl=b.createRadialGradient(bg.width*.5,bg.height*.62,0,bg.width*.5,bg.height*.62,bg.width*.5);gl.addColorStop(0,'rgba('+L.glow+',.10)');gl.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=gl;b.fillRect(0,0,bg.width,bg.height);
   for(let i=0;i<260;i++){const m=Math.pow(hash(i+700),5);b.fillStyle='rgba('+(200+55*hash(i+1))+','+(210+45*hash(i+2))+',255,'+(.25+.75*m)+')';b.fillRect(hash(i+100)*bg.width,hash(i+400)*bg.height,(.7+m*1.8)*DPR,(.7+m*1.8)*DPR)}
   const need=Math.round(clamp(R*cam.foc/ (cam.D*1.0)*2*S*DPR*1.3,160,520));spr=sprite(key,need)}
  function wellAt(t){const fall=clamp((t-.15)/(tAt-.15),0,1),tau=t-tAt;let Ad;
   if(tau>=0){const k=key==='jupiter'?1.5:3.4;Ad=A*(1-Math.exp(-k*tau)*Math.cos(tau*7.5))}else Ad=A*.12*ei(fall);
   const rest=key==='jupiter'?-Ad*.8+R*1.1:-Ad+R*1.08,y0=9;let py=fall<1?y0+(rest-y0)*ei(fall):rest;if(key==='jupiter'&&fall<1)py=y0*.5+(rest-y0*.5)*eo(fall);
   return {A:Ad,py,tau}}
  function depth(r,w){let y=-w.A*sS/Math.sqrt(sS*sS+r*r);if(w.tau>0)y+=.35*A*Math.sin(r*2.2-w.tau*9)*Math.exp(-w.tau*1.6)*Math.exp(-r*.12)*clamp((w.tau*9-r*2.2)/2,0,1);return y}
  const PAL=[[56,232,255],[64,150,255],[110,90,255],[255,63,208],[255,170,70]];
  function pal(d){d=clamp(d,0,1)*(PAL.length-1);const i=Math.min(PAL.length-2,Math.floor(d)),f=d-i,a=PAL[i],b=PAL[i+1];return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}
  function grid(w,front,hide,alpha){const B=[[],[],[],[],[],[]],XS=16,Z0=-15,Z1=9,st=.8,ds=.34;
   const seg=(x0,z0,x1,z1)=>{const mx=(x0+x1)/2,mz=(z0+z1)/2,r=Math.hypot(mx,mz);if((mz>0)!==front||r<hide)return;const y0=depth(Math.hypot(x0,z0),w),y1=depth(Math.hypot(x1,z1),w),a=P(x0,y0,z0),b=P(x1,y1,z1);if(a[2]<1||b[2]<1)return;
    const fog=clamp(1-(a[2]-10)/26,.15,1)*clamp((Z1+.5-mz)/2.5,0,1)*clamp((XS-Math.abs(mx))/3,0,1);if(fog<.06)return;const dn=clamp(-(y0+y1)/2/(A>0?Math.max(A,3)*.65:3),0,1),band=Math.min(5,Math.round(dn*5));B[band].push(a[0],a[1],b[0],b[1],fog)};
   for(let z=Z0;z<=Z1+1e-6;z+=st)for(let x=-XS;x<XS;x+=ds)seg(x,z,x+ds,z);for(let x=-XS;x<=XS+1e-6;x+=st)for(let z=Z0;z<Z1;z+=ds)seg(x,z,x,z+ds);
   ctx.globalCompositeOperation='lighter';
   for(let bi=0;bi<6;bi++){const arr=B[bi];if(!arr.length)continue;const c=pal(bi/5);let fs=0;for(let i=4;i<arr.length;i+=5)fs+=arr[i];fs/=arr.length/5;
    ctx.beginPath();for(let i=0;i<arr.length;i+=5){ctx.moveTo(arr[i],arr[i+1]);ctx.lineTo(arr[i+2],arr[i+3])}
    ctx.strokeStyle='rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(.14*fs*alpha)+')';ctx.lineWidth=4.2;ctx.stroke();
    ctx.strokeStyle='rgba('+Math.min(255,c[0]+60|0)+','+Math.min(255,c[1]+40|0)+','+Math.min(255,c[2]+30|0)+','+(.78*fs*alpha)+')';ctx.lineWidth=1.15;ctx.stroke()}
   ctx.globalCompositeOperation='source-over'}
  function txt(s,x,y,font,col,al,ls){ctx.font=font;ctx.fillStyle=col;ctx.textAlign=al||'left';try{ctx.letterSpacing=(ls||0)+'px'}catch(e){}ctx.fillText(s,x,y);try{ctx.letterSpacing='0px'}catch(e){}}
  function hud(t){const a0=ease(clamp(t/.4,0,1));ctx.globalAlpha=a0;
   txt('VERA ASKS · CHECKRIDE',40,52,'14px Orbitron,system-ui,sans-serif','#7ff0ff','left',3);
   txt('Difficulty is a matter of gravity.',40,84,'700 22px "Exo 2",system-ui,sans-serif','#e8f6ff','left',.6);
   const ta=ease(clamp((t-.7)/.4,0,1));ctx.globalAlpha=ta;const x=40+(1-ta)*-30,y=560,ac=L.ac;
   ctx.fillStyle='rgba(4,10,24,.66)';ctx.beginPath();ctx.roundRect?ctx.roundRect(x-14,y-56,520,128,10):ctx.rect(x-14,y-56,520,128);ctx.fill();ctx.fillStyle=ac;ctx.fillRect(x-14,y-56,4,128);
   txt(name,x+4,y-12,'900 46px Orbitron,system-ui,sans-serif','#ffffff','left',4);
   txt(g.toFixed(2)+' g',x+(name.length*38+30),y-14,'700 26px "Exo 2",system-ui,sans-serif',ac,'left',1);
   txt((g*gE).toFixed(2)+' m/s² · '+L.tag,x+4,y+20,'13px Orbitron,system-ui,sans-serif',ac,'left',2);
   txt('THRUST TO ESCAPE',x+4,y+52,'600 11px Orbitron,system-ui,sans-serif','#9fb6cc','left',2);
   const fillT=clamp((t-.95)/.7,0,1);for(let i=0;i<4;i++){const on=i<L.thr&&fillT>i/4;ctx.fillStyle=on?(i===3?'#ffb347':i===2?'#ff5fd0':'#38e8ff'):'rgba(120,150,180,.22)';ctx.fillRect(x+170+i*34,y+42,28,11)}
   ctx.globalAlpha=1}
  function render(t){const w=wellAt(t);ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(bg,0,0);ctx.setTransform(DPR*S,0,0,DPR*S,DPR*OX,DPR*OY);
   const alpha=ease(clamp(t/.4,0,1));const pc=P(0,w.py,0),rs=cam.foc*R/pc[2],hide=R*.92;
   grid(w,false,hide,alpha);
   const fall=clamp((t-.15)/(tAt-.15),0,1);ctx.globalAlpha=ease(clamp((t-.1)/.2,0,1));
   const hg=ctx.createRadialGradient(pc[0],pc[1],rs*.9,pc[0],pc[1],rs*(key==='earth'?1.4:1.25));hg.addColorStop(0,'rgba('+L.glow+','+(key==='earth'||key==='jupiter'?.5:.22)+')');hg.addColorStop(1,'rgba('+L.glow+',0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(pc[0],pc[1],rs*1.45,0,6.283);ctx.fill();
   ctx.drawImage(spr,pc[0]-rs,pc[1]-rs,rs*2,rs*2);ctx.globalAlpha=1;
   grid(w,true,hide,alpha);
   if(w.tau>0&&w.tau<.5){ctx.globalAlpha=(1-w.tau/.5)*.5;ctx.strokeStyle=L.ac;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(pc[0],pc[1]+rs*.9,rs*(1+w.tau*3),rs*(1+w.tau*3)*.22,0,0,6.283);ctx.stroke();ctx.globalAlpha=1}
   hud(t);const vg=ctx.createRadialGradient(640,380,300,640,380,820);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vg;ctx.fillRect(-400,-400,2080,1520)}
  function finish(){if(finished)return;finished=true;cancelAnimationFrame(raf);raf=0;clearTimeout(tm);tm=0;removeEventListener('resize',onResize);document.removeEventListener('keydown',onKey,true);
   const done=o.onDone;active=null;ov.remove();if(prevFocus&&prevFocus.focus&&document.contains(prevFocus)&&prevFocus!==document.body){try{prevFocus.focus({preventScroll:true})}catch(e){}}try{done&&done()}catch(e){console.error(e)}}
  function onKey(e){if(e.key===' '||e.key==='Spacebar'||e.key==='Enter'||e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}
  function onResize(){resize();if(reduced)render(RM_DUR*1.5)}
  const prevFocus=document.activeElement;
  resize();addEventListener('resize',onResize);document.addEventListener('keydown',onKey,true);
  ov.addEventListener('click',e=>{e.preventDefault();finish()});
  requestAnimationFrame(()=>{ov.style.opacity='1'});sk.focus({preventScroll:true});
  if(reduced){render(2.0);tm=setTimeout(finish,RM_DUR*1000)}
  else{const loop=now=>{if(finished)return;if(t0==null)t0=now;const t=(now-t0)/1000;if(t>=DUR){finish();return}render(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
  return {skip:finish,el:ov,duration:DUR}}

 /* ---------- v30: PREFLIGHT CHECK splash (owner t116u). No well: the suit stands on the Spaceport Ferrum launch pad under its gantry,
    searchlights sweep, a checklist ticks itself off, and Vera says the line. Same overlay, SKIP button, keys, tap-to-skip and reduced-motion still. ---------- */
 const PF_LINE='Let\u2019s make sure you\u2019re grounded before we light the engines.',PF_DUR=3.2;
 function createPreflight(o){
  const reduced=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ov=document.createElement('div');ov.id='pw-grav';ov.className='pw-grav-preflight';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','PREFLIGHT CHECK. Vera: '+PF_LINE+' Tap anywhere to skip.');
  ov.style.cssText='position:fixed;inset:0;z-index:2147483050;background:#02040a;touch-action:manipulation;cursor:pointer;opacity:0;transition:opacity .22s';
  const cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';ov.appendChild(cv);
  const sk=document.createElement('button');sk.type='button';sk.id='pw-grav-skip';sk.textContent='SKIP →';sk.setAttribute('aria-label','Skip the preflight splash and start question 1');
  sk.style.cssText='position:absolute;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));min-height:48px;min-width:112px;padding:0 20px;font:800 15px/1 Orbitron,system-ui,sans-serif;letter-spacing:.14em;color:#04222b;background:linear-gradient(#7ff0ff,#2bb8d6);border:2px solid #c9faff;border-radius:12px;box-shadow:0 0 18px rgba(80,230,255,.5);cursor:pointer';
  ov.appendChild(sk);document.body.appendChild(ov);
  const ctx=cv.getContext('2d');let W=0,H=0,DPR=1,S=1,OX=0,OY=0,bg=null,raf=0,tm=0,t0=null,finished=false;
  const CHECK=['SUIT SEALS','GANTRY CLEAR','CONCEPTS: NO NUMBERS YET','GO FOR MOON'];
  function resize(){DPR=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);S=Math.min(W/1280,H/720);OX=(W-1280*S)/2;OY=(H-720*S)/2;
   bg=document.createElement('canvas');bg.width=Math.ceil(W*DPR);bg.height=Math.ceil(H*DPR);const b=bg.getContext('2d'),gr=b.createLinearGradient(0,0,0,bg.height);gr.addColorStop(0,'#02040c');gr.addColorStop(.62,'#0a1630');gr.addColorStop(1,'#04070f');b.fillStyle=gr;b.fillRect(0,0,bg.width,bg.height);
   for(let i=0;i<220;i++){const m=Math.pow(hash(i+900),5),y=hash(i+300)*bg.height*.62;b.fillStyle='rgba(220,235,255,'+(.2+.7*m)*(1-y/(bg.height*.7))+')';b.fillRect(hash(i+77)*bg.width,y,(.7+m*1.6)*DPR,(.7+m*1.6)*DPR)}
   const hz=b.createRadialGradient(bg.width*.5,bg.height*.74,0,bg.width*.5,bg.height*.74,bg.width*.55);hz.addColorStop(0,'rgba(93,255,176,.14)');hz.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=hz;b.fillRect(0,0,bg.width,bg.height)}
  function txt(s,x,y,font,col,al,ls){ctx.font=font;ctx.fillStyle=col;ctx.textAlign=al||'left';try{ctx.letterSpacing=(ls||0)+'px'}catch(e){}ctx.fillText(s,x,y);try{ctx.letterSpacing='0px'}catch(e){}}
  function rr(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}
  function render(t){ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(bg,0,0);ctx.setTransform(DPR*S,0,0,DPR*S,DPR*OX,DPR*OY);
   const a0=ease(clamp(t/.45,0,1)),GY=560;
   /* ground plane: perspective grid in mint */
   ctx.globalAlpha=a0;ctx.strokeStyle='rgba(93,255,176,.22)';ctx.lineWidth=1;
   for(let i=-14;i<=14;i++){ctx.beginPath();ctx.moveTo(640+i*30,GY);ctx.lineTo(640+i*120,760);ctx.stroke()}
   for(let k=0;k<7;k++){const y=GY+Math.pow(k/6,1.8)*200;ctx.beginPath();ctx.moveTo(-200,y);ctx.lineTo(1480,y);ctx.stroke()}
   ctx.strokeStyle='rgba(127,240,255,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-200,GY);ctx.lineTo(1480,GY);ctx.stroke();
   /* searchlights */
   ctx.globalCompositeOperation='lighter';[[300,-1],[980,1]].forEach(([x,s],i)=>{const an=-Math.PI/2+s*(.35+.18*Math.sin(t*1.6+i*1.7));const L=900,w=.07;
    const g=ctx.createLinearGradient(x,GY,x+Math.cos(an)*L,GY+Math.sin(an)*L);g.addColorStop(0,'rgba(180,240,255,.20)');g.addColorStop(1,'rgba(180,240,255,0)');ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(x,GY);ctx.lineTo(x+Math.cos(an-w)*L,GY+Math.sin(an-w)*L);ctx.lineTo(x+Math.cos(an+w)*L,GY+Math.sin(an+w)*L);ctx.closePath();ctx.fill()});ctx.globalCompositeOperation='source-over';
   /* launch pad */
   const px=780;ctx.fillStyle='#16233f';rr(px-150,GY-22,300,22,4);ctx.fill();ctx.strokeStyle='#7ff0ff';ctx.lineWidth=2;ctx.stroke();
   for(let i=0;i<6;i++){const on=Math.sin(t*6+i)>0;ctx.fillStyle=on?'#ffb84a':'#4a3a1a';ctx.beginPath();ctx.arc(px-125+i*50,GY-11,4,0,6.283);ctx.fill()}
   /* gantry tower: lattice */
   const gx=px-120,gt=GY-330;ctx.strokeStyle='#8fb2ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx-26,GY-22);ctx.lineTo(gx-26,gt);ctx.moveTo(gx+26,GY-22);ctx.lineTo(gx+26,gt);ctx.stroke();
   ctx.lineWidth=1.4;for(let y=GY-22;y>gt;y-=34){ctx.beginPath();ctx.moveTo(gx-26,y);ctx.lineTo(gx+26,y-34);ctx.moveTo(gx+26,y);ctx.lineTo(gx-26,y-34);ctx.moveTo(gx-26,y);ctx.lineTo(gx+26,y);ctx.stroke()}
   const arm=ease(clamp((t-1.6)/.8,0,1));ctx.lineWidth=3;[GY-250,GY-150].forEach(y=>{ctx.beginPath();ctx.moveTo(gx+26,y);ctx.lineTo(gx+26+(64-40*arm),y-10*arm);ctx.stroke()});
   ctx.fillStyle='#ff5a5a';ctx.beginPath();ctx.arc(gx,gt-8,5+1.5*Math.sin(t*5),0,6.283);ctx.fill();
   /* the suit on the pad (silhouette with amber trim and cyan visor), breathing glow */
   const sx=px+10,sy=GY-22,hov=Math.sin(t*2.2)*1.5;ctx.save();ctx.translate(sx,sy+hov);
   const gl=ctx.createRadialGradient(0,-130,10,0,-130,170);gl.addColorStop(0,'rgba(127,240,255,'+(.18+.06*Math.sin(t*3))+')');gl.addColorStop(1,'rgba(127,240,255,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,-130,170,0,6.283);ctx.fill();
   /* sleek armoured flight-suit silhouette, after the painted suit (teaser poster / IX ascent-hero): silver limbs, red chest and shoulder plates, cyan visor and trim. Owner: "use the slick suit shape". */
   const poly=(pts,fill,stroke,lw)=>{ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1.2;ctx.stroke()}};
   const mir=pts=>pts.map(q=>[-q[0],q[1]]);
   const silver=ctx.createLinearGradient(-36,0,36,0);silver.addColorStop(0,'#5f6c84');silver.addColorStop(.45,'#c3ccdb');silver.addColorStop(1,'#6b7891');
   const red=ctx.createLinearGradient(-30,0,30,0);red.addColorStop(0,'#6e1412');red.addColorStop(.45,'#c8413a');red.addColorStop(1,'#7a1715');
   const OUT='#0a1020', ln='#2a3448';
   /* legs: thigh -> knee -> shin -> boot, tapered */
   const leg=[[5,-126],[22,-124],[24,-100],[20,-74],[18,-56],[19,-40],[15,-16],[18,-8],[18,0],[3,0],[3,-10],[6,-40],[6,-58],[5,-76],[3,-100]];
   [leg,mir(leg)].forEach(L=>{poly(L,silver,OUT,1.4)});
   [leg,mir(leg)].forEach(L=>{const sg=L===leg?1:-1;poly([[sg*6,-60],[sg*19,-60],[sg*19,-48],[sg*6,-50]],'#2b3446',ln);poly([[sg*4,-12],[sg*18,-12],[sg*18,0],[sg*3,0]],'#8f2a26',OUT,1.2);
    ctx.fillStyle='rgba(127,240,255,.85)';ctx.fillRect(sg>0?7:-16,-8,9,2)});
   /* arms: upper arm, forearm, gauntlet, relaxed at the sides */
   const armL=[[24,-196],[36,-190],[39,-170],[35,-146],[34,-128],[36,-116],[33,-104],[24,-104],[22,-116],[24,-130],[23,-148],[24,-170]];
   [armL,mir(armL)].forEach(A=>poly(A,silver,OUT,1.4));
   [1,-1].forEach(sg=>{poly([[sg*23,-132],[sg*35,-130],[sg*36,-116],[sg*24,-116]],'#9aa5b8',ln);
    poly([[sg*22,-116],[sg*36,-116],[sg*33,-103],[sg*24,-103]],'#8f2a26',OUT,1.2)});
   /* pelvis and tapered torso */
   poly([[-20,-134],[-22,-120],[-14,-112],[14,-112],[22,-120],[20,-134]],'#39435a',OUT,1.3);
   poly([[-27,-190],[-30,-172],[-22,-150],[-17,-134],[17,-134],[22,-150],[30,-172],[27,-190]],silver,OUT,1.4);
   /* chest plate (red armour, no emblem) with crisp panel lines and a slim cyan core strip */
   poly([[-25,-190],[-22,-168],[-15,-150],[15,-150],[22,-168],[25,-190],[12,-196],[-12,-196]],red,OUT,1.4);
   ctx.strokeStyle='rgba(20,6,6,.55)';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-22,-176);ctx.lineTo(-6,-172);ctx.moveTo(22,-176);ctx.lineTo(6,-172);ctx.moveTo(0,-196);ctx.lineTo(0,-150);ctx.moveTo(-15,-158);ctx.lineTo(15,-158);ctx.stroke();
   ctx.fillStyle='#7ff0ff';ctx.shadowColor='#7ff0ff';ctx.shadowBlur=8;ctx.globalAlpha=a0*(.75+.25*Math.sin(t*4));rr(-2,-184,4,22,2);ctx.fill();ctx.globalAlpha=a0;ctx.shadowBlur=0;
   /* shoulder armour */
   [1,-1].forEach(sg=>{ctx.beginPath();ctx.moveTo(sg*22,-198);ctx.quadraticCurveTo(sg*40,-200,sg*42,-184);ctx.quadraticCurveTo(sg*40,-174,sg*30,-174);ctx.lineTo(sg*24,-182);ctx.closePath();ctx.fillStyle=red;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=1.4;ctx.stroke();
    ctx.beginPath();ctx.moveTo(sg*27,-192);ctx.quadraticCurveTo(sg*38,-192,sg*39,-184);ctx.strokeStyle='rgba(255,200,190,.35)';ctx.lineWidth=1.2;ctx.stroke()});
   /* neck collar */
   poly([[-7,-206],[7,-206],[9,-196],[-9,-196]],'#222b3e',OUT,1.2);
   /* helmet: sleek, slightly tapered chin, dark red crown over silver jaw */
   ctx.beginPath();ctx.moveTo(-14,-214);ctx.bezierCurveTo(-15,-232,-9,-240,0,-240);ctx.bezierCurveTo(9,-240,15,-232,14,-214);ctx.bezierCurveTo(13,-206,8,-202,0,-202);ctx.bezierCurveTo(-8,-202,-13,-206,-14,-214);ctx.closePath();
   const hg=ctx.createLinearGradient(-14,0,14,0);hg.addColorStop(0,'#6e1412');hg.addColorStop(.45,'#c8413a');hg.addColorStop(1,'#7a1715');ctx.fillStyle=hg;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=1.4;ctx.stroke();
   ctx.beginPath();ctx.moveTo(-13,-212);ctx.bezierCurveTo(-12,-206,-8,-202,0,-202);ctx.bezierCurveTo(8,-202,12,-206,13,-212);ctx.lineTo(9,-209);ctx.lineTo(-9,-209);ctx.closePath();ctx.fillStyle=silver;ctx.fill();
   ctx.fillStyle='#7ff0ff';ctx.shadowColor='#7ff0ff';ctx.shadowBlur=9;ctx.globalAlpha=a0*(.8+.2*Math.sin(t*4));
   [-1,1].forEach(sg=>{ctx.beginPath();ctx.moveTo(sg*3,-224);ctx.lineTo(sg*11,-226);ctx.lineTo(sg*10,-220);ctx.lineTo(sg*3,-219);ctx.closePath();ctx.fill()});
   ctx.globalAlpha=a0;ctx.shadowBlur=0;
   ctx.restore();
   /* HUD (top left) */
   txt('VERA ASKS · CHECKRIDE',40,52,'14px Orbitron,system-ui,sans-serif','#7ff0ff','left',3);
   txt('Concepts first. Then gravity.',40,84,'700 22px "Exo 2",system-ui,sans-serif','#e8f6ff','left',.6);
   /* title card (lower left) */
   const ta=ease(clamp((t-.45)/.45,0,1)),x=40+(1-ta)*-30,y=500;ctx.globalAlpha=ta;ctx.fillStyle='rgba(4,10,24,.72)';rr(x-14,y-60,560,132,10);ctx.fill();ctx.fillStyle='#5dffb0';ctx.fillRect(x-14,y-60,4,132);
   txt('PREFLIGHT CHECK',x+4,y-14,'900 42px Orbitron,system-ui,sans-serif','#ffffff','left',3);
   txt('GROUND · CONCEPTS ONLY · NO NUMBERS',x+4,y+18,'13px Orbitron,system-ui,sans-serif','#5dffb0','left',2);
   txt('ENGINES: COLD',x+4,y+50,'600 11px Orbitron,system-ui,sans-serif','#9fb6cc','left',2);
   for(let i=0;i<4;i++){ctx.fillStyle='rgba(120,150,180,.22)';ctx.fillRect(x+150+i*34,y+40,28,11)}
   /* checklist (right) */
   const cx=930,cy=150;ctx.globalAlpha=ease(clamp((t-.3)/.4,0,1));ctx.fillStyle='rgba(4,10,24,.66)';rr(cx-16,cy-40,330,58+CHECK.length*40,10);ctx.fill();ctx.strokeStyle='rgba(93,255,176,.5)';ctx.lineWidth=1.5;ctx.stroke();
   txt('PREFLIGHT CHECKLIST',cx,cy-12,'700 13px Orbitron,system-ui,sans-serif','#5dffb0','left',2);
   CHECK.forEach((c,i)=>{const on=t>.75+i*.42,yy=cy+26+i*40;ctx.strokeStyle=on?'#5dffb0':'#4a5878';ctx.lineWidth=2;ctx.strokeRect(cx,yy-14,18,18);
    if(on){ctx.strokeStyle='#5dffb0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+3,yy-5);ctx.lineTo(cx+8,yy+1);ctx.lineTo(cx+16,yy-11);ctx.stroke()}
    txt(c,cx+30,yy,'600 15px "Exo 2",system-ui,sans-serif',on?'#e8f6ff':'#7d8aa6','left',.5)});
   /* Vera's line (bottom, full width) */
   const va=ease(clamp((t-.9)/.45,0,1));ctx.globalAlpha=va;const vy=650;ctx.fillStyle='rgba(4,10,24,.82)';rr(40,vy-30,1200,52,10);ctx.fill();ctx.fillStyle='#38e8ff';ctx.fillRect(40,vy-30,4,52);
   txt('VERA',60,vy+3,'800 14px Orbitron,system-ui,sans-serif','#38e8ff','left',3);
   txt('\u201C'+PF_LINE+'\u201D',140,vy+4,'italic 600 22px "Exo 2",system-ui,sans-serif','#ffffff','left',.3);
   ctx.globalAlpha=1;const vg=ctx.createRadialGradient(640,380,320,640,380,840);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');ctx.fillStyle=vg;ctx.fillRect(-400,-400,2080,1520)}
  function finish(){if(finished)return;finished=true;cancelAnimationFrame(raf);raf=0;clearTimeout(tm);tm=0;removeEventListener('resize',onResize);document.removeEventListener('keydown',onKey,true);
   const done=o.onDone;active=null;ov.remove();if(prevFocus&&prevFocus.focus&&document.contains(prevFocus)&&prevFocus!==document.body){try{prevFocus.focus({preventScroll:true})}catch(e){}}try{done&&done()}catch(e){console.error(e)}}
  function onKey(e){if(e.key===' '||e.key==='Spacebar'||e.key==='Enter'||e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}
  function onResize(){resize();if(reduced)render(PF_DUR)}
  const prevFocus=document.activeElement;resize();addEventListener('resize',onResize);document.addEventListener('keydown',onKey,true);
  ov.addEventListener('click',e=>{e.preventDefault();finish()});requestAnimationFrame(()=>{ov.style.opacity='1'});sk.focus({preventScroll:true});
  if(reduced){render(PF_DUR);tm=setTimeout(finish,RM_DUR*1000+400)}
  else{const loop=now=>{if(finished)return;if(t0==null)t0=now;const t=(now-t0)/1000;if(t>=PF_DUR){finish();return}render(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
  return {skip:finish,el:ov,duration:PF_DUR}}
 window.PW_GRAV={play(o){if(active)return active;o=o||{};active=o.key==='preflight'?createPreflight(o):create(o);return active},isActive:()=>!!active,duration:DUR,preflightLine:PF_LINE};
})();
