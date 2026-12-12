/* VIII.3 toy "Missing Energy" (v25). Q = 1.00 MeV; ghost = Q − Eₑ; Ellis: average Eₑ 0.33 → 0.67 missing; 40-flash strip with 3 real pairs (≤10 µs). Hook PW_GHOST. */
(function(){const {el,btn,stage}=CH8;const E=[0.12,0.40,0.75,0.28,0.95];
function bars(box){const S=stage(box,900,240),c=S.ctx;S.loop(()=>{c.clearRect(0,0,900,240);E.forEach((e,i)=>{const y=20+i*42;c.fillStyle='#7ff0ff';c.fillRect(60,y,e*700,28);c.strokeStyle='#ffb84a';c.setLineDash([6,4]);c.strokeRect(60+e*700,y,(1-e)*700,28);c.setLineDash([]);c.fillStyle='#e5ecf6';c.font='14px sans-serif';c.fillText('#'+(i+1),20,y+19);c.fillText('e '+e.toFixed(2),66,y+19)})});return null}
function strip(box,st){/* v25 touch fix: 40 flashes laid out 46 canvas px apart on a 1920-wide canvas inside a horizontally scrollable strip, so each tap target is >= 44 CSS px even at 768 px portrait */
 const ctl=el('div',{class:'row'});box.appendChild(ctl);const {btn}=CH8;
 const wrap=el('div',{class:'stripscroll'});box.appendChild(wrap);
 const S=stage(wrap,1920,220),c=S.ctx;S.cv.style.width='1920px';S.cv.style.maxWidth='none';S.cv.style.touchAction='pan-x';
 const rd=el('p',{class:'readout'});box.appendChild(rd);
 let zoom=1;const setZoom=z=>{zoom=Math.max(1,Math.min(3,z));S.cv.style.width=(1920*zoom)+'px'};
 btn(ctl,'ZOOM −','',()=>setZoom(zoom-0.5));btn(ctl,'ZOOM +','',()=>setZoom(zoom+0.5));btn(ctl,'FIT ALL','',()=>{setZoom(1);wrap.scrollLeft=0});
 ctl.appendChild(el('span',{class:'val'},' swipe the strip sideways to see every flash'));
 const ts=[];for(let i=0;i<34;i++)ts.push({t:Math.round(1+i*1.74e3)/1e3,real:0});[[5,8],[17,23],[29,36]].forEach(([a,b])=>{});const real=[3,15,27];real.forEach(k=>ts.splice(k+1,0,{t:ts[k].t+0.006,real:1}));while(ts.length<40)ts.push({t:59+ts.length*0.01,real:0});
 ts.sort((a,b)=>a.t-b.t);let sel=null;st.pairs=[];st.bad=0;
 const X=i=>64+i*46;S.cv.addEventListener('pointerdown',e=>{const p=S.P(e);const i=Math.round((p.x-64)/46);if(i<0||i>=ts.length)return;if(sel===null){sel=i;return}const a=Math.min(sel,i),b=Math.max(sel,i);sel=null;if(b===a+1&&ts[b].real)st.pairs.push(a);else st.bad++});
 S.loop(()=>{c.clearRect(0,0,1920,220);ts.forEach((f,i)=>{c.fillStyle=st.pairs.includes(i)||st.pairs.includes(i-1)&&ts[i].real?'#5dffb0':(sel===i?'#ffb84a':'#7ff0ff');c.fillRect(X(i)-13,50,26,120)});rd.textContent='PAIRS FOUND '+st.pairs.length+' · FALSE PAIRS '+st.bad+' · tap a flash, then its partner (a real partner follows within 10 µs: it sits right next to it and glows twice)'});
 return {get:()=>st.pairs.length+'/'+st.bad,ts,state:()=>st}}
const S3={};
CH8.quiz('ghost-root',{hook:'PW_GHOST',missions:[
 {n:'What the Ghost Took',t:'Every decay releases <b>Q = 1.00 MeV</b>. The electron took the cyan share. Type what the ghost took in each.',sim:b=>bars(b),f:E.map((e,i)=>({l:'#'+(i+1),u:'MeV',a:()=>+(1-e).toFixed(2),tol:0.01})),ok:'Ghost shares logged.',v:'Q − electron. Every time.'},
 {n:'Ellis’s Heat',t:'10¹⁰ decays heat a lead block. The block receives only <b>3.3×10⁹ MeV</b> (the average electron, 0.33 MeV). Fill the ledger for the energy that never reached the lead, per decay. The two boxes must add up to what is missing.',f:[{l:'Carried off by something unseen',u:'MeV',a:()=>0.67,tol:0.02},{l:'Destroyed',u:'MeV',a:()=>0,tol:0.001}],ok:'Two-thirds of the energy left the building. Unseen, not destroyed.',v:'Bohr considered destroying it. Pauli refused. Try being Pauli.'},
 {n:'Two Flashes',t:'One minute of tank data, 40 flashes. Mark the <b>pairs</b>: a neutron flash following a positron flash within 10 µs.',sim:b=>strip(b,S3),f:[{l:'',sim:1,a:()=>'3/0'}],chk:v=>v[0]==='3/0',ok:'Three neutrinos caught out of trillions passing.',v:'Too slow. A real pair is fast.'}],
 win:{msg:'GHOST DETECTOR ONLINE. CORE 3/7.',vera:'Conservation survived. It usually does. Bet on it.'}});})();