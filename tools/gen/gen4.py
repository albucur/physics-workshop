"""Generate Chapter IV lesson shells (index.html, story.js) and archive data from docs/plans/ch4-script.md."""
import re,sys,html,json
S=open('docs/plans/ch4-script.md').read()
SITE='site/'
def sec(k):
    a=S.index('## IV.%d "'%k); b=S.find('\n## IV.%d "'%(k+1),a+5)
    if b<0: b=S.index('\n## 6. CHAPTER-LEVEL',a)
    return S[a:b]
def block(t,start,lang):
    i=t.index(start); j=t.index('```'+lang,i)+len(lang)+3; e=t.index('```',j); return t[j:e].strip('\n')
def g(t,pat,flags=0):
    m=re.search(pat,t,flags); return m.group(1) if m else None
WHO={1:'Galileo · Boyle · Black',2:'Rumford · Mayer · Joule',3:'Carnot · Clausius · Kelvin',4:'Maxwell · Boltzmann · Brown · Einstein',5:'Wien · Bunsen · Kirchhoff · Fraunhofer'}
ROOT={1:'zero-root',2:'joule-root',3:'engine-root',4:'demon-root',5:'spec-root'}
ICON={1:'heat',2:'heat',3:'heat',4:'heat',5:'wave'}
def esc(s): return html.escape(s,quote=False).replace("'","&#x27;")
def md(s): # *x* / **x** -> html
    s=esc(s); s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s); s=re.sub(r'\*(.+?)\*',r'<i>\1</i>',s); return s
def lesson(k):
    t=sec(k)
    title=g(t,r'## IV\.\d "([^"]+)"'); stretch='STRETCH' in t.split('\n')[0]
    small=g(t,r'Header (?:small line: )?`([^`]+)`'); h2=g(t,r'Story `<h2>`: \*\*(.+?)\*\*'); hook=g(t,r'Picker hook: \*(.+?)\*\n')
    toyh=g(t,r'Toy `<h2>`: \*\*(.+?)\*\*'); lead=g(t,r'Toy `<h2>`: \*\*.+?\*\*\. Lead: \*(.+?)\*\n')
    drum=g(t,r"\*\*Drummer's tie-in\.\*\* \*(.+?)\*\n")
    ftname,ftchip=re.search(r'### IV\.\d FIELD TEST: "([^"]+)" \(([^)]+)\)',t).groups()
    scen=g(t,r'\*\*Scenario\.\*\* \*(.+?)\*\n')
    patch=block(t,'PATCH NOTES','html')
    pc=re.search(r'Part card: `([^`]+)` · online `([^`]+)` · offline `([^`]+)`',t).groups()
    story=block(t,'STORY (`','js')
    nxt=('<a class="btn primary" href="../f%d/index.html" style="text-decoration:none">Next: file IV.%d ▶</a>'%(k+1,k+1)) if k<5 else '<a class="btn primary" href="../index.html" style="text-decoration:none">Next: file IV menu ▶</a>'
    done=('<div class="chapter-done" id="chapter-done" hidden><b class="hd">CHAPTER IV COMPLETE ✓</b><span>HEAT MANAGEMENT + SPECTRAL SCANNER ONLINE. The suit reads its own temperature, pays its energy bills and reads the light of stars. Next: Chapter V, electricity (needs the next part of the book).</span><a class="btn primary" href="../../../index.html" style="text-decoration:none">◀ Back to the suit</a></div>\n  ' if k==5 else '')
    sch=' <span class="chip stretch">STRETCH</span>' if stretch else ''
    page=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#060b18">
<link rel="icon" href="data:,">
<title>Holo-file IV.{k} — {esc(title)}</title>
<link rel="stylesheet" href="../../../assets/css/shared.css">
<link rel="stylesheet" href="../ch4.css">
</head>
<body>
<div class="wrap">
 <div class="top">
  <a class="back" href="../index.html">◀ File IV</a>
  <h1 class="hd"><small>{esc(small)}{sch}</small>{esc(title)}</h1>
 </div>
 <nav class="tabs">
  <button class="tab on" data-s="story">1 · STORY</button>
  <button class="tab" data-s="toy" id="tab-toy">2 · TOY<span class="stars" id="toy-stars"></span></button>
  <button class="tab" data-s="field" id="tab-ft">3 · FIELD TEST<span class="stars" id="ft-stars"></span><small>OPTIONAL</small></button>
  <button class="tab" data-s="patch">4 · PATCH NOTES</button>
 </nav>

 <section class="sec" id="s-story">
  <h2 class="hd">{esc(h2)}</h2>
  <div class="panels" id="panels"></div>
  <div class="nextrow"><button class="btn primary" data-go="toy">Next: the toy ▶</button></div>
 </section>

 <section class="sec" id="s-toy" hidden>
  <h2 class="hd">{esc(toyh)}</h2>
  <p class="lead">{md(lead)}</p>
  <div id="{ROOT[k]}"></div>
  <div class="drum"><div class="em">🥁</div><div><b>Drummer's tie-in.</b> {md(drum)}</div></div>
  <div class="nextrow"><button class="btn primary" data-go="field">Field Test (optional) ▶</button></div>
 </section>

 <section class="sec" id="s-field" hidden>
  <h2 class="hd">Field Test: {esc(ftname)} <span class="chip">{esc(ftchip)}</span></h2>
  <div class="ftscen">{md(scen)}</div>
  <div id="ft-root"></div>
  <div class="nextrow"><button class="btn primary" data-go="patch">Patch notes ▶</button></div>
 </section>

 <section class="sec" id="s-patch" hidden>
{patch}
  <div class="pcard" id="part-card">
   <div class="pic" id="part-ic"></div>
   <div><b class="hd">{esc(pc[0])} · <span id="part-state">OFFLINE</span></b><span id="part-msg"></span></div>
  </div>
  {done}<div class="nextrow">{nxt}</div>
 </section>
</div>
<script src="../../../assets/js/store.js"></script>
<script src="../../../assets/js/admin.js"></script>
<script src="../../../assets/vendor/katex/katex.min.js"></script>
<script src="../../../assets/js/sourcecode-data.js"></script>
<script src="../../../assets/js/sourcecode.js"></script>
<script src="../../../assets/js/sctab.js"></script>
<script src="../../../assets/js/icons.js"></script>
<script>window.CH4_K={k};window.CH4_CARD={json.dumps(list(pc),ensure_ascii=False)};document.getElementById('part-ic').innerHTML=PW_ICON('{ICON[k]}')</script>
<script src="../ch4lib.js"></script>
<script src="story.js"></script>
<script src="toys.js"></script>
<script src="field.js"></script>
<script>CH4.page()</script>
</body>
</html>
'''
    import os; os.makedirs(SITE+'chapters/ch4/f%d'%k,exist_ok=True)
    open(SITE+'chapters/ch4/f%d/index.html'%k,'w').write(page)
    open(SITE+'chapters/ch4/f%d/story.js'%k,'w').write(story+'\n')
    return dict(k=k,title=title,stretch=stretch,hook=hook)
def archive():
    recs=[];rows=[];unl={}
    for k in range(1,6):
        t=sec(k); i=t.index('LAB ARCHIVE record')
        recs.append(block(t[i:],'LAB ARCHIVE','js'))
        r=g(t,r'`R` rows?: (.+)\n')
        for row in re.findall(r'`(\[4,.+?\],?)`',r): rows.append(row.rstrip(','))
    return recs,rows
if __name__=='__main__':
    ks=[int(x) for x in sys.argv[1:]] or range(1,6)
    for k in ks: print(lesson(k))
