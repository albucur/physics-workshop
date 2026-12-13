/* VERA ASKS gravity-well splash (v29). Adapted from the Checkride intro (gravity-well.html) into a light, skippable, reusable module.
   PW_GRAV.play({key:'moon'|'mars'|'earth'|'jupiter', name, g, gEarth, onDone}) -> {skip()}: ~2.5 s full-screen overlay, then onDone() exactly once.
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
 window.PW_GRAV={play(o){if(active)return active;active=create(o||{});return active},isActive:()=>!!active,duration:DUR};
})();
