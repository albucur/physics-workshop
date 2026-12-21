/* Professor Mode console: save-code viewer (read-only), device tools, jump list. Spec: content-scripts/ADMIN-MODE.md section 4. */
(function(){
 const $=id=>document.getElementById(id), R8=['','I','II','III','IV','V','VI','VII','VIII','IX','3.5','5.5'];
 if(!window.PW_ADMIN){$('denied').hidden=false;return}
 $('main').hidden=false;
 const real=PW_ADMIN_API.real;
 const LC={1:4,2:4,3:6,4:5,5:5,6:5,7:7,8:7,10:4,11:5};
 const ORD=[1,2,3,10,4,5,11,6,7,8]; /* v33: curriculum order */
 const CHN=n=>(window.PW_CH?PW_CH(n):PW_CHAPTERS[n-1]);
 const TITLES={1:['Strings & Atoms','The Old Rulebook & the Lever','Eureka! & the War Machines','Alexandria Mirror Lab'],
  2:['The Sky\u2019s Rulebook','Slow-Motion Gravity','Shots & Ships','The Star Messenger'],
  3:['Three Laws and a Bad Roommate','The Apple Question','Gravity\u2019s Receipts','Pressure Points','White Light, Hidden Palette','Wave vs Bullet'],
  4:['Hot or Not','The Cannon Borer','The Engine Law','Crowd Physics','Rainbow Fingerprints'],
  10:['Energy that never dies','Circles need a pull','Springs fight back','Spin and balance'],
  11:['Stored lightning','Loops and junctions','The pitch that shifts','Images from glass','Sound you can see'],
  8:["Rays From Nowhere", "Through the Wall", "The Ghost Particle", "Smashing It on Purpose", "The Chain", "The Sun's Recipe", "Full-Suit Diagnostics"]};
 const BUILT={1:true,2:true,3:true,4:true,5:true,6:true,7:true,8:true,10:true,11:true}; /* v25: all eight chapters built */
 /* lessons actually on the site (Chapter III is built one file at a time) */
 const ONSITE={1:4,2:4,3:6,4:5,5:5,6:5,7:7,8:7,10:4,11:5};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const st=n=>n?'\u2605'.repeat(n)+'\u2606'.repeat(Math.max(0,3-n)):'\u2013';
 let ROWS=null;
 async function rows(){
  if(ROWS)return ROWS;
  try{const t=await (await fetch('../archive/index.html')).text();const m=t.match(/const R=\[([\s\S]*?)\n\];/);
   ROWS=m?(new Function('return ['+m[1]+']'))():[]}catch(e){ROWS=[]}
  return ROWS;
 }
 function doneLesson(p,n,k){const c=((p.ch||{})[n])||{};return n===1&&k===1?!!c.built:!!(c.subs||{})[k]}
 function online(p,n){for(let k=1;k<=LC[n];k++)if(!doneLesson(p,n,k))return false;return true}
 function parse(text){
  const d=PW_SAVE.decode(text);if(!d.ok)return d;
  let j={};try{const s=String(text).normalize('NFKC').replace(/[\s\u00a0\u200b-\u200d\u2060\ufeff]+/g,'').replace(/[\u2010-\u2015\u2212]/g,'-');
   const m=s.match(/PWS(\d+)\.([A-Za-z0-9\-_+/]+=*)\.([0-9a-fA-F]{6})/i);j=JSON.parse(PW_SAVE.b64d(m[2].replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')))}catch(e){}
  d.raw=j;return d;
 }
 const ERR={empty:'Nothing pasted.',format:'That does not look like a save code (it should start with PWS1.).',checksum:'The checksum does not match: a character was changed or lost.',version:'This code is from a newer version of the site.'};
 function when(t){if(typeof t!=='number')return '<span class="dim">not in this code</span>';const d=new Date(t*1000);return esc(d.toLocaleString())+' <span class="dim">('+esc(d.toISOString())+')</span>'}
 async function report(d){
  const p=d.p,out=[];let done=0,tot=0,parts=0;
  out.push('<p class="ok"><b>VALID PWS1 code.</b></p><div class="kv"><b>Saved</b><span>'+when(d.t)+'</span></div>');
  const rs=await rows();
  for(const n of ORD){
   const c=((p.ch||{})[n])||{},toy=c.toy||{},ft=c.ft||{},ex=c.ex||{};let h='',dn=0;
   for(let k=1;k<=LC[n];k++){const ok=doneLesson(p,n,k);if(ok)dn++;
    h+='<tr><td>'+R8[n]+'.'+k+(TITLES[n]?' \u00b7 '+esc(TITLES[n][k-1]):'')+'</td><td class="'+(ok?'ok':'dim')+'">'+(ok?'done':'not done')+'</td><td>'+st(toy[k]|0)+'</td><td>'+st(ft[k]|0)+'</td><td>'+(ex[k]?'\u2713':'\u2013')+'</td></tr>'}
   const on=online(p,n);if(on)parts++;done+=dn;tot+=LC[n];
   out.push('<div class="chh"><span>CHAPTER '+R8[n]+(CHN(n)?' \u00b7 '+esc(CHN(n).part):'')+(BUILT[n]?'':' <span class="dim">(not built on the site yet)</span>')+'</span><span class="'+(on?'ok':'dim')+'">'+dn+'/'+LC[n]+(on?' \u00b7 ONLINE':'')+'</span></div>'+
    '<table class="t"><tr><th>LESSON</th><th>STATUS</th><th>TOY</th><th>FIELD TEST</th><th>'+(window.PW_EXPERT_LABEL||'EXPERT')+'</th></tr>'+h+'</table>');
  }
  out.splice(1,0,'<div class="kv"><b>Lessons</b><span>'+done+' of '+tot+'</span><b>Parts online</b><span>'+parts+' of '+ORD.length+'</span></div>');
  const unl=rs.filter(r=>r[4]&&(r[0]===1?online(p,1):!!(((p.ch||{})[r[0]]||{}).subs||{})[r[5]]));
  const sealed=rs.filter(r=>r[4]).length-unl.length;
  out.push('<h3>ARCHIVE RECORDS UNLOCKED ('+unl.length+')</h3>'+(unl.length?'<div class="jl">'+unl.map(r=>'<span style="opacity:1;border-style:solid">'+R8[r[0]]+' \u00b7 '+esc(r[2])+'</span>').join('')+'</div>':'<p class="dim">None yet.</p>')+(rs.length?'<p class="dim">'+sealed+' with content still sealed.</p>':'<p class="dim">Archive list could not be loaded (offline?).</p>'));
  const led=d.raw&&(d.raw.ledger!==undefined?d.raw.ledger:(d.raw.p&&d.raw.p.ledger));
  out.push('<h3>THE LEDGER</h3>'+(led!==undefined?'<pre class="led">'+esc(JSON.stringify(led,null,1))+'</pre>':'<p class="dim">Not stored in this save format. (The Ledger is a story device, not progress.)</p>'));
  return out.join('');
 }
 let cur=null;
 $('dec').onclick=async()=>{
  const d=parse($('code').value);cur=null;$('ext').hidden=true;
  if(!d.ok){$('rep').innerHTML='<p class="bad"><b>NOT VALID.</b> '+esc(ERR[d.err]||d.err)+'</p>';return}
  cur=d;$('rep').innerHTML=await report(d);$('ext').hidden=false;
 };
 $('clr').onclick=()=>{$('code').value='';$('rep').innerHTML='';$('ext').hidden=true;cur=null};
 $('load').onclick=()=>{
  if(!cur)return;
  if(!confirm('Replace THIS device\u2019s saved progress with the decoded code? Current progress is backed up first.'))return;
  real.backup.call(PW_STORE);real.write.call(PW_STORE,cur.p);$('undo').hidden=false;dev();$('rep').insertAdjacentHTML('afterbegin','<p class="ok"><b>Loaded into this device.</b> Undo is available.</p>')};
 $('undo').onclick=()=>{real.restoreBackup.call(PW_STORE);$('undo').hidden=true;dev()};
 $('reset').onclick=()=>{
  if(!confirm('Reset ALL saved progress on this device? A backup is kept for one undo.'))return;
  real.backup.call(PW_STORE);real.reset.call(PW_STORE);$('undo2').hidden=false;dev()};
 $('undo2').onclick=()=>{real.restoreBackup.call(PW_STORE);$('undo2').hidden=true;dev()};
 function dev(){const ch=PW_STORE.raw().ch||{},k=Object.keys(ch).filter(n=>Object.keys(ch[n]||{}).length);
  $('dev').innerHTML='<p class="dim">'+(k.length?'Progress saved for chapter'+(k.length>1?'s ':' ')+k.map(n=>R8[n]||n).join(', ')+'.':'No saved progress on this device.')+' Writes are '+(PW_ADMIN_API.writes()?'<b class="bad">ON</b>':'OFF')+'.</p>'}
 dev();
 (async function(){
  let h='';
  for(const n of ORD){
   const c=CHN(n);
   h+='<h3>CHAPTER '+R8[n]+(c?' \u00b7 '+esc(c.part):'')+'</h3><div class="jl">';
   if(BUILT[n]){h+='<a href="../chapters/ch'+n+'/index.html">Chapter page</a>';for(let k=1;k<=(ONSITE[n]||LC[n]);k++)h+='<a href="../chapters/ch'+n+'/f'+k+'/index.html">'+R8[n]+'.'+k+'</a>'}
   else h+='<span>not built yet</span>';
   h+='</div>';
  }
  const rs=await rows();
  h+='<h3>LAB ARCHIVE</h3><div class="jl"><a href="../archive/index.html">Archive index</a>'+rs.filter(r=>r[4]).map(r=>'<a href="../archive/record.html?id='+encodeURIComponent(r[4])+'">'+esc(r[2])+'</a>').join('')+'</div>';
  $('jump').innerHTML=h;
 })();
})();
