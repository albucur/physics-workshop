import json,html
d=json.load(open('tools/gen/ch2data.json'))
for k in '1234':
    x=d[k]; st=x['story']
    if k=='4':
        st=st.replace("stamp:'LEGEND'}","stamp:'LEGEND',stampSmall:true,stampChip:'the muttered line'}")
        assert 'stampSmall' in st
    open(f'f{k}/story.js','w').write(st.strip()+'\n')
    fth=x['fth'] if isinstance(x['fth'],list) else eval(x['fth'])
    card=x['card'] if isinstance(x['card'],list) else eval(x['card'])
    title=x['title']; small=x['small']; last = k=='4'
    done = '<div class="chapter-done" id="chapter-done" hidden><b class="hd">CHAPTER II COMPLETE ✓</b><span>All four files are done. The suit can track orbits, time a fall, aim a throw and see moons. Next: Chapter III, Newton. That needs the next part of the book.</span></div>' if last else ''
    nxt = f'<a class="btn primary" href="../f{int(k)+1}/index.html" style="text-decoration:none">Next: file II.{int(k)+1} ▶</a>' if not last else '<a class="btn primary" href="../index.html" style="text-decoration:none">Next: file II menu ▶</a>'
    page=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#060b18">
<link rel="icon" href="data:,">
<title>Holo-file II.{k} — {html.escape(title)}</title>
<link rel="stylesheet" href="../../../assets/css/shared.css">
<link rel="stylesheet" href="../ch2.css">
</head>
<body>
<div class="wrap">
 <div class="top">
  <a class="back" href="../index.html">◀ File II</a>
  <h1 class="hd"><small>{html.escape(small)}</small>{html.escape(title)}</h1>
 </div>
 <nav class="tabs">
  <button class="tab on" data-s="story">1 · STORY</button>
  <button class="tab" data-s="toy" id="tab-toy">2 · TOY<span class="stars" id="toy-stars"></span></button>
  <button class="tab" data-s="field" id="tab-ft">3 · FIELD TEST<span class="stars" id="ft-stars"></span><small>OPTIONAL</small></button>
  <button class="tab" data-s="patch">4 · PATCH NOTES</button>
 </nav>

 <section class="sec" id="s-story">
  <h2 class="hd">{html.escape(x['h2'])}</h2>
  <div class="panels" id="panels"></div>
  <div class="nextrow"><button class="btn primary" data-go="toy">Next: the toy ▶</button></div>
 </section>

 <section class="sec" id="s-toy" hidden>
  <h2 class="hd">{html.escape(x['toyh2'])}</h2>
  <p class="lead">{x['toylead']}</p>
  <div id="toy-root"></div>
  <div class="drum"><div class="em">🥁</div><div><b>Drummer's tie-in.</b> {x['drum']}</div></div>
  <div class="nextrow"><button class="btn primary" data-go="field">Field Test (optional) ▶</button></div>
 </section>

 <section class="sec" id="s-field" hidden>
  <h2 class="hd">Field Test: {html.escape(fth[0])} <span class="chip">{html.escape(fth[1])}</span></h2>
  <div class="ftscen">{x['ftlead']}</div>
  <div id="ft-root"></div>
  <div class="nextrow"><button class="btn primary" data-go="patch">Patch notes ▶</button></div>
 </section>

 <section class="sec" id="s-patch" hidden>
  {x['patch'].strip()}
  <div class="pcard" id="part-card">
   <div class="pic" id="part-ic"></div>
   <div><b class="hd">{html.escape(card[0])} · <span id="part-state">OFFLINE</span></b><span id="part-msg"></span></div>
  </div>
  {done}
  <div class="nextrow">{nxt}</div>
 </section>
</div>
<script src="../../../assets/js/store.js"></script>
<script src="../../../assets/js/icons.js"></script>
<script>window.CH2_K={k};window.CH2_CARD={json.dumps(card,ensure_ascii=False)};document.getElementById('part-ic').innerHTML=PW_ICON('target')</script>
<script src="../ch2lib.js"></script>
<script src="story.js"></script>
<script src="toys.js"></script>
<script src="field.js"></script>
<script>CH2.page()</script>
</body>
</html>
'''
    open(f'f{k}/index.html','w').write(page)
print('ok')
