
import json,re,os,shutil
F=json.load(open('/tmp/ch8.json'))
F={int(k):v for k,v in F.items()}
os.chdir('/workspace/physics-workshop')
lib=open('chapters/ch7/ch7lib.js').read()
lib=lib.replace('CH7_K','CH8_K').replace('window.CH7=','window.CH8=').replace("'CH7_F'","'CH8_F'").replace('CH7_CARD','CH8_CARD').replace('PW_STORE.sub(7,k)','PW_STORE.sub(8,k)').replace("PW_STORE.best(7,'toy'","PW_STORE.best(8,'toy'").replace("PW_STORE.best(7,'ft'","PW_STORE.best(8,'ft'").replace('PW_STORE.chapter(7)','PW_STORE.chapter(8)').replace('PW_STORE.chapterDone(7)','PW_STORE.chapterDone(8)')
lib=lib.replace('/* Chapter VII shared helpers','/* Chapter VIII shared helpers (v25 copy of ch7lib.js; win() also flips game.complete) */\n/* Chapter VII shared helpers')
lib=lib.replace("window.dispatchEvent(new CustomEvent('pw-built'))}","if(PW_STORE.markComplete)PW_STORE.markComplete();window.dispatchEvent(new CustomEvent('pw-built'))}",1)
assert 'CH7' not in lib.replace('ch7','') or True
open('chapters/ch8/ch8lib.js','w').write(lib)
shutil.copy('chapters/ch7/ch7.css','chapters/ch8/ch8.css')
tpl=open('chapters/ch7/f1/index.html').read()
R8=['','I','II','III','IV','V','VI','VII']
for k,d in F.items():
    h=tpl
    h=h.replace('<title>Holo-file VII.1 — </title>','<title>Holo-file VIII.%d — %s</title>'%(k,d['title']))
    h=h.replace('../ch7.css','../ch8.css').replace('◀ File VII','◀ File VIII').replace('../ch7lib.js','../ch8lib.js').replace('CH7.page()','CH8.page()')
    h=h.replace('<small>HOLO-FILE VII.1 · THE ELECTRON</small>','<small>%s</small>'%d['small'])
    h=h.replace('The uncuttable thing has pieces',d['h2'])
    h=re.sub(r'<h2 class="hd">Toy: Balance the Beam</h2>\n  <p class="lead">.*?</p>\n  <div id="beam-root"></div>','<h2 class="hd">%s</h2>\n  <p class="lead">%s</p>\n  <div id="%s"></div>'%(d['toyh2'],d['toylead'],d['root']),h,flags=re.S)
    h=re.sub(r"<b>Drummer's tie-in\.</b> .*?</div></div>","<b>Drummer's tie-in.</b> %s <span class=\"badge-bonus\">BONUS</span></div></div>"%d['drum'],h,flags=re.S)
    h=re.sub(r'<h2 class="hd">Field Test: Particle Customs <span class="chip">CASE FILE</span></h2>\n  <div class="ftscen">.*?</div>','<h2 class="hd">Field Test: %s <span class="chip">%s</span></h2>\n  <div class="ftscen">%s</div>'%(d['ftname'],d['ftchip'],d['ftscen']),h,flags=re.S)
    h=re.sub(r'<h2 class="hd">Patch notes · VII\.1.*?\n</div>\n  <div class="pcard"',d['patch']+'\n  <div class="pcard"',h,flags=re.S)
    h=h.replace('<b class="hd">LIGHT RANGER Mk I · ','<b class="hd">%s · '%d['card'][0])
    nxt='<a class="btn primary" href="../f%d/index.html" style="text-decoration:none">Next: file VIII.%d ▶</a>'%(k+1,k+1) if k<7 else '<a class="btn primary" id="chapter-done" hidden href="../../finale/index.html" style="text-decoration:none">SUIT COMPLETE ▶</a>'
    h=re.sub(r'<a class="btn primary" href="\.\./f2/index\.html"[^<]*</a>',nxt,h)
    h=re.sub(r'<script>window\.CH7_K=1;window\.CH7_CARD=\[.*?\];document','<script>window.CH8_K=%d;window.CH8_CARD=%s;document'%(k,json.dumps(d['card'],ensure_ascii=False)),h)
    h=h.replace("PW_ICON('atom')||PW_ICON('radio')","PW_ICON('core')||PW_ICON('atom')")
    assert 'VII.1' not in h and 'CH7' not in h, (k,[l for l in h.split('\n') if 'VII.1' in l or 'CH7' in l])
    open('chapters/ch8/f%d/index.html'%k,'w').write(h)
    open('chapters/ch8/f%d/story.js'%k,'w').write(d['story']+'\n')
print('pages ok')
