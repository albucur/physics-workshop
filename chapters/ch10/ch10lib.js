/* Chapter 3.5 (internal ID 10, folder chapters/ch10) shared helpers: copy of ch8lib.js (quiz + stage) without the Geo/finale bits,
   plus speaker f = FEN and small instrument helpers (telemetry strip, bench layout, number+unit inputs, segmented pickers, OVERDRIVE).
   Each fN/index.html sets window.CH10_K. Displayed chapter number: 3.5. The learner name comes from PW_LEARNER (default Avi). */
window.CH10=(function(){
 const N=10,K=()=>window.CH10_K,R='3.5';
 function el(tag,attrs,html){const e=document.createElement(tag);if(attrs)for(const a in attrs)e.setAttribute(a,attrs[a]);if(html!=null)e.innerHTML=html;return e}
 function win(stars){const k=K();PW_STORE.sub(N,k);PW_STORE.best(N,'toy',k,stars);window.dispatchEvent(new CustomEvent('pw-built'))}
 function ft(stars){const k=K();PW_STORE.best(N,'ft',k,stars);window.dispatchEvent(new CustomEvent('pw-ft'))}
 function ex(n){const k=K();PW_STORE.best(N,'ex',k,n||1);window.dispatchEvent(new CustomEvent('pw-ft'))}
 function slider(parent,label,min,max,step,val,fmt,on){const L=el('label');L.innerHTML=label+' ';const r=el('input',{type:'range',min,max,step,value:val});const v=el('span',{class:'val'});
  const upd=()=>{v.textContent=fmt(+r.value);on&&on(+r.value)};r.addEventListener('input',upd);L.appendChild(r);L.appendChild(v);parent.appendChild(L);upd();
  return {get:()=>+r.value,set(x){r.value=x;upd()},input:r,label:L}}
 /* slider with fine-tune buttons for touch: [−] [====] [+] */
 function fine(parent,label,min,max,step,val,fmt,on){const w=el('div',{class:'fine'});parent.appendChild(w);const m=btn(w,'−','fbtn',()=>s.set(Math.max(min,+(s.get()-step).toFixed(6))));
  const s=slider(w,label,min,max,step,val,fmt,on);w.appendChild(s.label);const p=btn(w,'+','fbtn',()=>s.set(Math.min(max,+(s.get()+step).toFixed(6))));m.setAttribute('aria-label','Decrease '+label);p.setAttribute('aria-label','Increase '+label);return s}
 function btn(parent,txt,cls,fn){const b=el('button',{class:'btn '+(cls||''),type:'button'},txt);b.onclick=fn;parent.appendChild(b);return b}
 function canvas(parent,w,h){const c=el('canvas',{class:'cv',width:w,height:h});parent.appendChild(c);return [c,c.getContext('2d')]}
 function missions(root,names,build){const bar=el('div',{class:'mtabs'});root.appendChild(bar);const body=el('div');root.appendChild(body);let cur=0;const bs=names.map((n,i)=>{const b=el('button',{type:'button'},(/^[A-Z]{2,}/.test(n)&&i>=3?'':'M'+(i+1)+' · ')+n);b.onclick=()=>go(i);bar.appendChild(b);return b});
  function go(i){cur=i;bs.forEach((b,j)=>b.classList.toggle('on',j===i));body.innerHTML='';build(i,body)}
  return {go,mark(i){bs[i].classList.add('ok')},cur:()=>cur,tabs:bs}}
 function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
 const vsay=(box,t)=>{let v=box.querySelector(':scope > .vsay');if(!v){v=el('div',{class:'vsay'});box.appendChild(v)}v.innerHTML='<b>VERA</b>'+t;return v};
 /* telemetry strip: cells of LABEL / value, monospace */
 function tele(parent,keys){const w=el('div',{class:'tele'});parent.appendChild(w);const cells={};keys.forEach(k=>{const c=el('div',{class:'tcell'},'<span class="tl">'+k[1]+'</span><span class="tv" data-k="'+k[0]+'">—</span>');w.appendChild(c);cells[k[0]]=c.querySelector('.tv')});
  return {set(k,v,cls){const c=cells[k];if(!c)return;c.textContent=v;c.className='tv'+(cls?' '+cls:'')},el:w}}
 /* two-column instrument bench (landscape), stacked in portrait */
 function bench(parent){const b=el('div',{class:'bench'});const L=el('div',{class:'bl'}),Rt=el('div',{class:'br'});b.appendChild(L);b.appendChild(Rt);parent.appendChild(b);return {L,R:Rt,el:b}}
 function seg(parent,label,opts,cur,on){const w=el('div',{class:'seg',role:'group','aria-label':label});if(label)w.appendChild(el('span',{class:'sl'},label));const bs=opts.map(o=>{const b=el('button',{type:'button',class:'sb'},o[1]);b.onclick=()=>{set(o[0]);on&&on(o[0])};w.appendChild(b);return [o[0],b]});
  function set(v){cur=v;bs.forEach(([k,b])=>b.classList.toggle('on',k===v))}set(cur);parent.appendChild(w);return {get:()=>cur,set}}
 function num(s){const x=parseFloat(String(s==null?'':s).replace(/\s|,/g,'').replace(/[^0-9eE.+\-]/g,''));return isFinite(x)?x:NaN}
 /* number + unit input: returns {get:()=>({v,u}), input, unit} */
 function numUnit(parent,label,units,size){const L=el('label',{class:'nu'});L.innerHTML=label+' ';const i=el('input',{type:'text',inputmode:'decimal',size:size||'7',autocomplete:'off'});L.appendChild(i);let u=null;
  if(units&&units.length>1){u=el('select',{'aria-label':'Unit'});u.appendChild(el('option',{value:''},'unit…'));units.forEach(x=>u.appendChild(el('option',{value:x},x)));L.appendChild(u)}else if(units&&units.length===1)L.appendChild(el('span',{class:'val'},units[0]));
  parent.appendChild(L);return {get:()=>({v:num(i.value),u:u?u.value:(units?units[0]:'')}),input:i,unit:u,set(v,unit){i.value=v;if(u&&unit)u.value=unit}}}
 const near=(x,a,rel)=>isFinite(x)&&Math.abs(x-a)<=Math.abs(a)*rel+1e-12;
 function fx(x,dp){return (+x).toFixed(dp==null?2:dp)}
 function page(){
  const $=id=>document.getElementById(id),k=K();
  const tabs=[...document.querySelectorAll('.tab')];
  function show(name){tabs.forEach(t=>t.classList.toggle('on',t.dataset.s===name));document.querySelectorAll('.sec').forEach(s=>s.hidden=(s.id!=='s-'+name));history.replaceState(null,'','#'+name);window.scrollTo(0,0);window.dispatchEvent(new CustomEvent('ch10-show',{detail:name}))}
  tabs.forEach(t=>t.onclick=()=>show(t.dataset.s));
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
  const LN=(window.PW_LEARNER?PW_LEARNER.get():'Avi').toUpperCase();
  const grid=$('panels'),WHO={n:'',a:LN,v:'VERA',f:'FEN'};
  (window['CH10_F'+k+'_STORY']||[]).forEach((p,i)=>{const d=el('article',{class:'panel'});const art=el('div',{class:'art-placeholder has-img'});
   const im=new Image();im.src=p.img;im.alt=p.alt||'';im.loading=i>1?'lazy':'eager';art.appendChild(im);
   if(p.stamp){const s=el('span',{class:'stamp '+p.stamp+(p.stampSmall?' small':'')},p.stamp);art.appendChild(s);if(p.stampChip)art.appendChild(el('span',{class:'stamp-chip'},p.stampChip))}
   if(p.overlay)art.appendChild(el('div',{class:'holo-ov'},p.overlay));
   d.appendChild(art);const c=el('div',{class:'cap'});c.innerHTML=(p.lines||[]).map(l=>'<p class="ln s-'+l[0]+'">'+(WHO[l[0]]?'<b>'+WHO[l[0]]+'</b> ':'')+l[1]+'</p>').join('');d.appendChild(c);grid.appendChild(d)});
  function refresh(){const c=PW_STORE.chapter(N),on=!!(c.subs||{})[k];
   $('part-card').classList.toggle('online',on);$('part-state').textContent=on?'ONLINE':'OFFLINE';$('part-msg').textContent=on?window.CH10_CARD[1]:window.CH10_CARD[2];
   $('tab-toy').classList.toggle('done',on);
   const ts=(c.toy||{})[k]||0,fs=(c.ft||{})[k]||0;$('toy-stars').textContent=(ts?stars(ts):'')+(((c.ex||{})[k])?' '+'✦'.repeat((c.ex||{})[k]):'');$('ft-stars').textContent=fs?stars(fs):'';
   const cd=$('chapter-done');if(cd)cd.hidden=!PW_STORE.chapterDone(N)}
  window.addEventListener('pw-built',refresh);window.addEventListener('pw-ft',refresh);refresh();
  const h=location.hash.slice(1);show(['story','toy','field','patch','code'].includes(h)?h:'story');
  window.addEventListener('hashchange',()=>{let x=location.hash.slice(1);if(x==='sourcecode')x='code';if(['story','toy','field','patch','code'].includes(x))show(x)});
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../../sw.js').catch(()=>{});
 }
 /* canvas sim helper: pointer coords in canvas units, rAF loop that stops when the canvas leaves the page */
 function stage(box,w,h){const [cv,ctx]=canvas(box,w||900,h||420);cv.classList.add('drag','nosel');
  const P=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}};
  let last=performance.now();const loop=f=>{const step=t=>{if(!cv.isConnected)return;const dt=Math.min(0.05,Math.max(0,(t-last)/1000));last=t;f(dt,t);requestAnimationFrame(step)};requestAnimationFrame(step)};
  return {cv,ctx,P,loop}}
 /* instrument drawing kit (crisp line-art bench look) */
 const C={navy:'#08112a',grid:'rgba(120,160,230,.10)',line:'#2c4a80',steel:'#aeb9c9',steelD:'#6d7a8f',brass:'#d4a94a',brassD:'#8f6a22',clay:'#8a8f98',cyan:'#3be3ff',amber:'#ffb84a',ok:'#5dffb0',bad:'#ff6b7a',ink:'#e8f1ff',dim:'#8196bb'};
 const MONO='600 15px ui-monospace,"SF Mono",Menlo,Consolas,monospace';
 function bg(ctx,w,h){ctx.clearRect(0,0,w,h);ctx.fillStyle=C.navy;ctx.fillRect(0,0,w,h);ctx.strokeStyle=C.grid;ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=w;x+=40){ctx.moveTo(x+.5,0);ctx.lineTo(x+.5,h)}for(let y=0;y<=h;y+=40){ctx.moveTo(0,y+.5);ctx.lineTo(w,y+.5)}ctx.stroke()}
 function txt(ctx,s,x,y,col,al,font){ctx.fillStyle=col||C.ink;ctx.font=font||MONO;ctx.textAlign=al||'left';ctx.textBaseline='alphabetic';ctx.fillText(s,x,y)}
 function bars(ctx,x,y,w,h,list,max){/* list: [label, value, colour, outline?] vertical meter bars */const n=list.length,bw=(w-(n-1)*14)/n;ctx.strokeStyle=C.line;ctx.lineWidth=1;
  list.forEach((b,i)=>{const bx=x+i*(bw+14),v=Math.max(0,Math.min(1,b[1]/max));ctx.strokeStyle=C.line;ctx.strokeRect(bx+.5,y+.5,bw,h);
   if(b[3]){ctx.strokeStyle=b[2];ctx.lineWidth=2;ctx.strokeRect(bx+2,y+h-v*h+1,bw-3,v*h-2);ctx.lineWidth=1}else{ctx.fillStyle=b[2];ctx.globalAlpha=.85;ctx.fillRect(bx+2,y+h-v*h,bw-3,v*h);ctx.globalAlpha=1}
   for(let t=1;t<10;t++){ctx.strokeStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.moveTo(bx,y+h*t/10+.5);ctx.lineTo(bx+6,y+h*t/10+.5);ctx.stroke()}
   txt(ctx,b[0],bx+bw/2,y+h+18,C.dim,'center','700 12px ui-monospace,Menlo,monospace')})}
 function dial(ctx,cx,cy,r,v,max,label,unit,red){/* arc gauge 210°..-30°, needle, optional red line */const a0=Math.PI*0.75,a1=Math.PI*2.25,ang=x=>a0+(a1-a0)*Math.max(0,Math.min(1.05,x/max));
  ctx.lineWidth=2;ctx.strokeStyle=C.line;ctx.beginPath();ctx.arc(cx,cy,r,a0,a1);ctx.stroke();
  for(let i=0;i<=10;i++){const a=ang(max*i/10);ctx.strokeStyle=i%5?C.steelD:C.steel;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*(r-(i%5?6:11)),cy+Math.sin(a)*(r-(i%5?6:11)));ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.stroke()}
  if(red!=null){ctx.strokeStyle=C.bad;ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,r-3,ang(red),a1);ctx.stroke()}
  const a=ang(v);ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*(r-8),cy+Math.sin(a)*(r-8));ctx.stroke();ctx.fillStyle=C.brass;ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fill();ctx.lineWidth=1;
  txt(ctx,label,cx,cy+r*0.55,C.dim,'center','700 12px ui-monospace,Menlo,monospace');txt(ctx,unit,cx,cy+r*0.55+17,C.ink,'center','700 14px ui-monospace,Menlo,monospace')}
 function lerp(a,b,u){return a+(b-a)*u}
 const rnd=(a,b,s)=>{const n=Math.round((b-a)/s);return +(a+s*Math.floor(Math.random()*(n+1))).toFixed(6)};
 return {N,R,el,win,ft,ex,slider,fine,btn,canvas,missions,stars,vsay,tele,bench,seg,num,numUnit,near,fx,page,stage,C,MONO,bg,txt,bars,dial,lerp,rnd};
})();
