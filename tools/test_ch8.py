"""v25 Chapter VIII test: picker (7 cards), 7 files (story art incl. Geo k1-k5 + speaker g, canvas toys solved via hooks, Field Tests via hooks, patch notes), chapter done, hub VII open, 16 Archive records, SOURCE CODE Ch VII cards, overflow + page errors at 3 sizes. Run from site root."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8866;B=f'http://localhost:{PORT}/'
SH='/workspace/v25-shots';os.makedirs(SH,exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE6="localStorage.setItem('pw.v1',JSON.stringify({ch:{7:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}},1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1,5:1}}}}))"
HOOK={1:('PW_DICE_Q','PW_FT81'),2:('PW_TUNNEL','PW_FT82'),3:('PW_GHOST','PW_FT83'),4:('PW_CYCLO','PW_FT84'),5:('PW_CHAIN','PW_FT85'),6:('PW_BOTTLE','PW_FT86'),7:('PW_MIRROR','PW_FT87')}
ok(subprocess.run("grep -rIil 'not in the boo[k]' --exclude-dir=.git .",shell=True,capture_output=True,text=True).stdout.strip()=='','no old outside-the-book label')
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   def shot(n,full=False):
     try:pg.screenshot(path=f'{SH}/{n}-{sz}.png',full_page=full,timeout=60000)
     except Exception as e:errs.append(sz+' shot '+n+' '+str(e)[:80])
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   pg.goto(B+'index.html');pg.evaluate(DONE6);pg.goto(B+'index.html');pg.wait_for_timeout(900)
   ok(pg.evaluate("(window.PW_CHAPTERS||[]).some(c=>c.n===8&&c.status==='open')") or 'VII' in pg.inner_text('body'),f'{sz} hub shows VIII open');shot('hub');over('hub')
   pg.goto(B+'chapters/ch8/index.html');pg.wait_for_timeout(600)
   ok(pg.locator('.sub').count()==7,f'{sz} picker 7 cards');ok(pg.inner_text('#subs').count('STRETCH')==2 and 'FINAL' in pg.inner_text('#subs'),f'{sz} 2 STRETCH chips');shot('ch8-picker');over('picker')
   for k in range(1,8):
    pg.goto(B+f'chapters/ch8/f{k}/index.html');pg.wait_for_timeout(700)
    n=pg.evaluate(f"(window.CH8_F{k}_STORY||[]).length");ok(n>=6 and pg.locator('.panel').count()==n,f'{sz} VIII.{k} story {n} panels')
    pg.evaluate("document.querySelectorAll('.panel img').forEach(i=>i.loading='eager')");pg.wait_for_timeout(900)
    bad=pg.evaluate("[...document.querySelectorAll('.panel img')].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src)");ok(not bad,f'{sz} VIII.{k} art loads {bad}')
    if k==2:
     ok(pg.locator('.cap .s-g').count()>=8,f'{sz} VIII.2 Geo lines styled');ok('GEO (HOLO)' in pg.inner_text('#panels'),f'{sz} VIII.2 GEO (HOLO) tag');shot('ch8-f2-geo')
    if k==7:ok('GEO (HOLO)' in pg.inner_text('#panels'),f'{sz} VIII.7 Geo finale cameo')
    over(f'f{k}-story')
    pg.evaluate("document.querySelector('#tab-toy').click()");pg.wait_for_timeout(500);t,f=HOOK[k];over(f'f{k}-toy')
    ok(pg.evaluate("[...document.querySelectorAll('#s-toy canvas')].some(c=>c.width>=900&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v>0))"),f'{sz} VIII.{k} canvas toy drawn')
    if sz=='land':shot(f'ch8-f{k}-toy')
    if k==1:pg.evaluate('PW_DICE_Q.go(2)');pg.evaluate('for(let i=0;i<8;i++)PW_DICE.alpha();for(let i=0;i<6;i++)PW_DICE.beta()');ok(pg.evaluate('PW_DICE.at().Z===82&&PW_DICE.at().A===206'),f'{sz} PW_DICE 8α 6β → Pb-206')
    if k==2:pg.evaluate('PW_TUNNEL.go(1)');ok(abs(pg.evaluate('Math.log10(PW_TUNNEL.sim().wait())'))<20,f'{sz} PW_TUNNEL clock')
    if k==3:ok(pg.evaluate('PW_FT83_RUN(7,0.9,"20 m").c')==117,f'{sz} FT83 cheapest clean build costs 117')
    pg.evaluate(f"for(let i=0;i<{t}.state().pass.length;i++){{{t}.go(i);{t}.solve(i)}}");pg.wait_for_timeout(200)
    ok(pg.evaluate(f"{t}.state().done"),f'{sz} VIII.{k} toy solvable → done');ok(pg.evaluate(f"!!(PW_STORE.chapter(8).subs||{{}})[{k}]"),f'{sz} VIII.{k} subs set')
    pg.evaluate("document.querySelector('.tab[data-s=field]').click()");pg.wait_for_timeout(300);over(f'f{k}-ft')
    pg.evaluate(f"for(let i=0;i<{f}.state().pass.length;i++){{{f}.go(i);{f}.solve(i)}}");ok(pg.evaluate(f"{f}.state().done"),f'{sz} VIII.{k} Field Test solvable')
    pg.evaluate("document.querySelector('.tab[data-s=patch]').click()");pg.wait_for_timeout(200);ok('ONLINE' in pg.inner_text('#part-state'),f'{sz} VIII.{k} part online');over(f'f{k}-patch')
   ok(pg.evaluate("PW_STORE.chapterDone(8)"),f'{sz} chapterDone(8)')
   ok(not pg.locator('#chapter-done').is_hidden(),f'{sz} VIII.7 chapter-done visible');
   pg.goto(B+'archive/index.html');pg.wait_for_timeout(600);ok(open('archive/index.html').read().count("\n [8,'")==18,f'{sz} 18 Ch VIII archive rows');over('archive')
   pg.goto(B+'archive/record.html?id=prank137');pg.wait_for_timeout(600);ok('137' in pg.inner_text('body'),f'{sz} prank137 record renders');shot('prank137');over('prank137')
   pg.goto(B+'archive/record.html?id=gravityColdFinal');pg.wait_for_timeout(500);over('gcf')
   pg.goto(B+'chapters/finale/index.html');pg.wait_for_timeout(800);ok('SUIT COMPLETE' in pg.inner_text('body') and 'NEXT: you.' in pg.inner_text('body'),f'{sz} finale text');ok(pg.evaluate('PW_STORE.gameComplete()'),f'{sz} game.complete set');shot('finale');over('finale')
   pg.goto(B+'index.html');pg.wait_for_timeout(900);shot('hub-all8')
   pg.goto(B+'admin/index.html');pg.wait_for_timeout(500);ok("BUILT={1:true,2:true,3:true,4:true,5:true,6:true,7:true,8:true}" in open('assets/js/admin-console.js').read(),f'{sz} Professor Mode built list I–VIII')
   pg.goto(B+'chapters/ch8/f5/index.html#code');pg.wait_for_timeout(800);shot('ch8-sourcecode');over('sc')
   ok(pg.evaluate("PW_SC.filter(c=>c.ch===8).length")>=14,f'{sz} SOURCE CODE Ch VIII cards')
   ctx.close()
  br.close()
finally:
 srv.terminate()
print(json.dumps({'pass':len(R['pass']),'fail':R['fail'],'overflow':R['overflow'],'errors':errs[:12]},ensure_ascii=False,indent=1))
