
import re,io
def sub(path, pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1, (path, a[:60], s.count(a))
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)

sub('index.html',[
 ('<link rel="stylesheet" href="assets/css/intro.css">','<link rel="stylesheet" href="assets/css/intro.css">\n<link rel="stylesheet" href="assets/css/teaser.css">'),
 ('<div class="hbtns"><button id="savebtn"','<div class="hbtns"><button id="watchintro" type="button" title="Play the Build the Suit teaser again">▶ WATCH INTRO</button><span class="sep">·</span><button id="savebtn"'),
 ('<div class="bg" style="background-image:url(assets/art/intro/lab.jpg)"></div>','<div class="bg" style="background-image:url(assets/video/teaser-poster.jpg)"></div>'),
 ('<img class="shot on" src="assets/art/intro/lab.jpg" alt="The holo-lab at night, the unfinished suit on its stand">','<img class="shot on" src="assets/video/teaser-poster.jpg" alt="Build the Suit: Vera, Avram and the unfinished suit in the holo-lab">'),
 ('▶ ENGAGE <small>intro · sound on</small></button><button class="ib" id="ijump" type="button">JUMP TO WORKSHOP ›</button>','▶ WATCH THE TEASER <small>3 min · full sound</small></button><button class="ib" id="ijump" type="button">SKIP TO WORKSHOP ›</button>'),
 ('<script src="assets/js/intro.js"><'+'/script>','<script src="assets/js/teaser.js"><'+'/script>\n<script src="assets/js/intro.js"><'+'/script>'),
])
sub('assets/css/intro.css',[
 ('#intro.gated .title{opacity:1!important;bottom:calc(30% - 20px)}','#intro.gated .title{display:none}'),
 ('@media (orientation:portrait){#intro.gated .title{bottom:auto;top:calc(12vh + 56.25vw - 120px)}}','/* v26: the gate shows the teaser poster (title card baked in), so the HTML title stays hidden until the coded fallback intro runs */'),
])
sub('assets/js/intro.js',[
 ("  if(q==='on')return true;\n","  if(q==='on')return true;\n  if(ui().teaserSeen)return false; /* v26: seen or skipped once: straight to the Workshop; replay with the hub's WATCH INTRO */\n"),
 ("ov.addEventListener('pointerdown',()=>unlock(),{once:false});","ov.addEventListener('pointerdown',()=>{if(!gated)unlock()},{once:false});"),
 ("setui({introSeen:true,introVer:1});","setui({introSeen:true,introVer:1,teaserSeen:true,teaserVer:1});"),
 ("const bE=$('#iengage'),bJ=$('#ijump');\n if(bE)bE.addEventListener('click',e=>{e.stopPropagation();engage()});",
  "const bE=$('#iengage'),bJ=$('#ijump');\n /* v26: the gate's primary button plays the 3-minute teaser (this tap is the gesture that lets it start with sound).\n    If the video cannot load (offline first visit), fall back to the coded 40 s intro below. */\n function teaser(){const T=window.PW_TEASER;if(!T){engage();return}\n  T.open({autoplay:true,fallback:true,onclose:why=>{if(why==='error')engage();else finish(why==='end'?'teaser':'teaser-'+why)}})}\n if(bE)bE.addEventListener('click',e=>{e.stopPropagation();teaser()});"),
])
sub('sw.js',[
 ("const CACHE='pw-v25';","const CACHE='pw-v26';"),
 ("'assets/css/intro.css','assets/css/save.css','assets/js/intro.js',","'assets/css/intro.css','assets/css/teaser.css','assets/js/teaser.js','assets/video/teaser-poster.jpg','assets/css/save.css','assets/js/intro.js',"),
 ("r.headers.has('range')||/\\/audio\\//.test(r.url))return;","r.headers.has('range')||/\\/(audio|video)\\//.test(r.url))return;"),
])
sub('assets/js/admin.js',[("const PW_BUILD='build v25';","const PW_BUILD='build v26';")])
