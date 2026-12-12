
import json,re,os,glob
os.chdir('/workspace/physics-workshop')
F={int(k):v for k,v in json.load(open('/tmp/ch8.json')).items()}
# records
arch=''.join(F[k]['arch'].rstrip().rstrip(',')+',\n' for k in F if F[k]['arch'])
rec=open('archive/records.js').read()
if 'v25 Chapter VIII' not in rec:
    rec+="\n/* ===== v25 Chapter VIII (18 records) ===== */\nObject.assign(window.ARCHIVE_RECORDS,{\n"+arch+"});\n"
    rec+="""/* v25 cross-links back to earlier chapters */
(function(A){const L=(k,l)=>{if(A[k])A[k].links=(A[k].links||[]).concat(l)};
L('gravityColdFinal',[{t:'‹ ORIGINAL FILE (V.4)',id:'gravityCold'},{t:'‹ REOPENED (VI.5)',id:'gravityCold6'}]);
L('gravityCold6',[{t:'FINAL REVIEW IN VIII.7 ›',id:'gravityColdFinal'}]);
L('admiralty',[{t:'‹ SEE ALSO: CHAPTER VII · RUTHERFORD',id:'kayak'}]);
if(A.smasherTeaser)L('smasherTeaser',[{t:'PAID OFF IN VIII.4 ›',id:'admiralty'}]);
L('otherHalf',[{t:'‹ SEE ALSO: ANDROMEDA (VII)',id:'andromeda'}]);
L('caseBoard',[{t:'‹ MERCURY (VI.5)',id:'mercuryClosed'},{t:'OPEN: THE MIRROR PARTNER ›',id:'otherHalf'},{t:'OPEN: NEARLY WHOLE NUMBERS ›',id:'integerMass'}]);
})(window.ARCHIVE_RECORDS);
"""
    open('archive/records.js','w').write(rec)
ai=open('archive/index.html').read()
rows=[r for k in F for r in F[k]['rows']]
old=re.search(r"\n \[8,'HOLO-RECORD','Rutherford\\u2019s gold-foil surprise'.*?\n \[8,'DELETED SCENE','Fermi\\u2019s first chain reaction','A very quiet room in Chicago.'\]",ai)
if old:
    new='\n'+'\n'.join(' '+r for r in rows)
    new=new.rstrip(',')
    ai=ai[:old.start()]+new+ai[old.end():]
    open('archive/index.html','w').write(ai)
print('rows',len(rows),bool(old))
# store
st=open('assets/js/store.js').read()
st=st.replace("7:[1,2,3,4,5,6,7]};","7:[1,2,3,4,5,6,7],8:[1,2,3,4,5,6,7]};")
if 'markComplete' not in st:
    st=st.replace("    backup(){","    /* v25: game.complete once every chapter I–VIII is done (old saves: false) */\n    gameComplete(){return !!(this.get().game||{}).complete},\n    markComplete(){for(let n=1;n<=8;n++)if(!this.chapterDone(n))return false;const s=this.get();s.game=Object.assign({},s.game||{},{complete:true});save(s);return true},\n    backup(){")
open('assets/js/store.js','w').write(st)
ch=open('assets/js/chapters.js').read()
ch=re.sub(r" \{n:8,roman:'VIII'.*?\}\n"," {n:8,roman:'VIII',part:'Core',people:'Becquerel · Curie · Rutherford · Gamow · Fermi · Yukawa',status:'open',icon:'core',zone:'spine',subs:7}\n",ch)
open('assets/js/chapters.js','w').write(ch)
# admin console
ac=open('assets/js/admin-console.js').read()
ac=ac.replace("const BUILT={1:true,2:true,3:true,4:true};","const BUILT={1:true,2:true,3:true,4:true,5:true,6:true,7:true,8:true}; /* v25: all eight chapters built */")
ac=ac.replace("const ONSITE={1:4,2:4,3:6,4:5,5:5,6:5,7:7};","const ONSITE={1:4,2:4,3:6,4:5,5:5,6:5,7:7,8:7};")
ac=ac.replace("4:['Hot or Not','The Cannon Borer','The Engine Law','Crowd Physics','Rainbow Fingerprints']};","4:['Hot or Not','The Cannon Borer','The Engine Law','Crowd Physics','Rainbow Fingerprints'],\n  8:"+json.dumps([F[k]['title'] for k in range(1,8)],ensure_ascii=False)+"};")
open('assets/js/admin-console.js','w').write(ac)
# versions
for f in ['sw.js','assets/js/admin.js']+glob.glob('tools/test_*.py'):
    s=open(f).read();s2=s.replace("pw-v24","pw-v25").replace("build v24","build v25")
    if s2!=s:open(f,'w').write(s2)
sw=open('sw.js').read()
if 'chapters/ch8/' not in sw:
    sw=sw.replace(" 'assets/js/vera-config.js',"," 'chapters/ch8/index.html','chapters/ch8/ch8.css','chapters/ch8/ch8lib.js','chapters/finale/index.html','chapters/ch8/vera.html','chapters/ch8/vera-data.js',\n ...[1,2,3,4,5,6,7].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch8/f'+k+'/'+f)),\n ...Array.from({length:53},(_,i)=>'assets/art/ch8/p'+(i+1)+'.jpg'),\n ...Array.from({length:6},(_,i)=>'assets/art/ch8/a'+(i+1)+'.jpg'),\n 'assets/js/vera-config.js',",1)
    open('sw.js','w').write(sw)
print('sw ch8', 'chapters/ch8/' in open('sw.js').read())
# picker
p=open('chapters/ch7/index.html').read()
p=p.replace('File VII — The Law of Quantum','File VIII — The Atomic Nucleus and Elementary Particles').replace('HOLO-FILE VII · THE LAW OF QUANTUM','HOLO-FILE VIII · THE NUCLEUS')
p=re.sub(r'<p class="lead">Chapter VII:.*?</p>','<p class="lead">Chapter VIII, the last file: atoms fall apart on their own, alphas walk through walls, a ghost particle steals energy, neutrons start chains, the Sun turns out to be a nuclear furnace, and the mirror is lopsided. One system: <span class="chip">CORE</span>, along the suit’s spine. Seven files, any order (VIII.3 and VIII.4 are STRETCH, VIII.7 is FINAL). Each brings a part online: <b>VIII.1</b> Radiation Counter, <b>VIII.2</b> Tunnel Gate, <b>VIII.3</b> Ghost Detector, <b>VIII.4</b> Particle Gun, <b>VIII.5</b> Rod Controller, <b>VIII.6</b> Star Core, <b>VIII.7</b> Full-Suit Diagnostics.</p>',p,flags=re.S)
who={1:'Becquerel · Marie Curie · Rutherford · Soddy',2:'Gamow · Gurney · Condon',3:'Chadwick · Ellis · Pauli · Fermi · Reines · Cowan',4:'Rutherford · Gamow · Cockcroft · Walton · Lawrence',5:'Fermi · Hahn · Meitner · Frisch · Bohr',6:'Atkinson · Houtermans · Bethe · Weizsäcker',7:'Yukawa · Lee · Yang · Wu · Eddington'}
img={1:'p4',2:'p10',3:'p21',4:'p27',5:'p36',6:'p44',7:'p45'}
subs=',\n'.join(" {n:%d,t:%s,who:'%s',q:%s,href:'f%d/index.html',img:'../../assets/art/ch8/%s.jpg',state:'play'%s}"%(k,json.dumps(F[k]['title'],ensure_ascii=False),who[k],json.dumps(F[k]['hook'],ensure_ascii=False),k,img[k],(',stretch:true' if k in(3,4) else '')+(',final:true' if k==7 else '')) for k in range(1,8))
p=re.sub(r'const SUBS=\[.*?\];','const SUBS=[\n'+subs+'];',p,flags=re.S)
p=p.replace('PW_STORE.chapter(7)','PW_STORE.chapter(8)').replace("'<h3>VII.'","'<h3>VIII.'").replace("(s.stretch?' <span class=\"chip stretch\">STRETCH</span>':'')","(s.stretch?' <span class=\"chip stretch\">STRETCH</span>':'')+(s.final?' <span class=\"chip stretch\">FINAL</span>':'')")
p=p.replace("PW_VERA_TILE(7,'VII',7,'va-tile-slot');","PW_VERA_TILE(8,'VIII',7,'va-tile-slot');")
p=p.replace('</div>\n<script src="../../assets/js/store.js">','<p id="suit-complete" hidden><a class="btn primary" href="../finale/index.html" style="text-decoration:none">SUIT COMPLETE ▶</a></p>\n</div>\n<script src="../../assets/js/store.js">',1)
p=p.replace("if('serviceWorker'","document.getElementById('suit-complete').hidden=!(PW_STORE.gameComplete&&PW_STORE.gameComplete()||PW_STORE.chapterDone(8));\nif('serviceWorker'",1)
open('chapters/ch8/index.html','w').write(p)
os.makedirs('chapters/finale',exist_ok=True)
open('chapters/finale/index.html','w').write('''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#060b18"><link rel="icon" href="data:,">
<title>SUIT COMPLETE — Build the Suit</title>
<link rel="preload" as="image" href="../../assets/art/ch8/p53.jpg">
<link rel="stylesheet" href="../../assets/css/shared.css">
<style>html,body{margin:0;height:100%;background:#060b18 url(../../assets/art/ch8/p53.jpg) center/cover no-repeat}
.fin{position:fixed;inset:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:0 16px 6vh;background:linear-gradient(transparent 55%,rgba(6,11,24,.85));text-align:center}
.fin h1{font:900 clamp(2.2rem,6vw,4.4rem) var(--head);letter-spacing:.14em;color:#e9fdff;text-shadow:0 0 24px rgba(59,227,255,.7);margin:0}
.fin p.nx{font:800 clamp(1.3rem,3vw,2rem) var(--head);letter-spacing:.2em;color:#ffb84a;margin:.4em 0 1em}
.fin .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
@media (orientation:portrait){html,body{background-position:68% center}}</style></head>
<body><div class="fin"><h1>SUIT COMPLETE</h1><p class="nx">NEXT: you.</p><p class="lead" style="max-width:640px">Fourteen systems, eight chapters, one book. Vera closed the tablet. The Ledger stays at AVRAM 15, VERA 2.</p>
<div class="row"><a class="btn primary" href="../../index.html" style="text-decoration:none">Replay any file ▶</a><a class="btn" href="../ch8/vera.html" style="text-decoration:none">Final checkride ▶</a><a class="btn" href="../../archive/index.html" style="text-decoration:none">Lab Archive</a></div></div>
<script src="../../assets/js/store.js"><\/script><script>if(window.PW_STORE&&PW_STORE.markComplete)PW_STORE.markComplete();if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../sw.js').catch(()=>{});<\/script>
</body></html>''')
v=open('chapters/ch7/vera.html').read().replace('Imaging Suite &amp; Quantum Chips checkride','Core checkride (final)').replace('◀ File VII','◀ File VIII').replace('Imaging Suite &amp; Quantum Chips</h1>','Core · Final Checkride</h1>').replace('ch7.css','../ch8/ch8.css')
open('chapters/ch8/vera.html','w').write(v)
print('ok')
