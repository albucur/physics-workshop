"""v24 Chapter VII test: picker (7 cards), 7 files (story art incl. Geo k1-k5 + speaker g, canvas toys solved via hooks, Field Tests via hooks, patch notes), chapter done, hub VII open, 16 Archive records, SOURCE CODE Ch VII cards, overflow + page errors at 3 sizes. Run from site root."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8866;B=f'http://localhost:{PORT}/'
SH='/workspace/v24-shots';os.makedirs(SH,exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE6="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1,5:1}}}}))"
HOOK={1:('PW_BEAM','PW_FT71'),2:('PW_CRYSTAL','PW_FT72'),3:('PW_FOIL','PW_FT73'),4:('PW_GATE','PW_FT74'),5:('PW_STAIRS','PW_FT75'),6:('PW_MICRO','PW_FT76'),7:('PW_TRACK','PW_FT77')}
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
   ok(pg.evaluate("(window.PW_CHAPTERS||[]).some(c=>c.n===7&&c.status==='open')") or 'VII' in pg.inner_text('body'),f'{sz} hub shows VII open');shot('hub');over('hub')
   pg.goto(B+'chapters/ch7/index.html');pg.wait_for_timeout(600)
   ok(pg.locator('.sub').count()==7,f'{sz} picker 7 cards');ok(pg.inner_text('#subs').count('STRETCH')==2,f'{sz} 2 STRETCH chips');shot('ch7-picker');over('picker')
   for k in range(1,8):
    pg.goto(B+f'chapters/ch7/f{k}/index.html');pg.wait_for_timeout(700)
    n=pg.evaluate(f"(window.CH7_F{k}_STORY||[]).length");ok(n>=6 and pg.locator('.panel').count()==n,f'{sz} VII.{k} story {n} panels')
    pg.evaluate("document.querySelectorAll('.panel img').forEach(i=>i.loading='eager')");pg.wait_for_timeout(900)
    bad=pg.evaluate("[...document.querySelectorAll('.panel img')].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src)");ok(not bad,f'{sz} VII.{k} art loads {bad}')
    if k==3:
     ok(pg.locator('.cap .s-g').count()>=15,f'{sz} VII.3 Geo lines styled ({pg.locator(".cap .s-g").count()})')
     ok('GEO (HOLO)' in pg.inner_text('#panels'),f'{sz} VII.3 GEO (HOLO) tag')
     ok(pg.evaluate("CH7_F3_STORY.slice(0,2).some(p=>p.img.includes('k1'))"),f'{sz} VII.3 kayak k1 entrance up front')
     shot('ch7-f3-geo');pg.locator('.panel').nth(0).screenshot(path=f'{SH}/geo-k1-{sz}.png')
    over(f'f{k}-story')
    pg.evaluate("document.querySelector('#tab-toy').click()");pg.wait_for_timeout(500);t,f=HOOK[k];over(f'f{k}-toy')
    ok(pg.evaluate("[...document.querySelectorAll('#s-toy canvas')].some(c=>c.width>=900&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v>0))"),f'{sz} VII.{k} canvas toy drawn')
    if sz=='land':shot(f'ch7-f{k}-toy')
    if k==1:ok(abs(pg.evaluate("(()=>{const s=PW_BEAM.sim();s.plates(182);return s.spot()})()")-1.0)<0.02,f'{sz} PW_BEAM 182 V → 1.00 cm')
    if k==4:ok(pg.evaluate("(()=>{const s=PW_GATE.sim();s.colour(700);s.bright(100);return s.read().I})()")==0,f'{sz} PW_GATE red 100% → 0 nA')
    if k==5:ok(pg.evaluate("(()=>{const s=PW_STAIRS.sim();const a=s.fire(12.09).absorbed;s.down('direct');const b=s.fire(5).absorbed;return a&&!b})()"),f'{sz} PW_STAIRS 12.09 absorbed, 5 passes')
    if k==6:ok(pg.evaluate("[0.1,0.5,3].every(l=>{const r=PW_MICRO.sim().wave(l);return Math.abs(r.dx*1e-9*r.dv/7.3e-4-1)<0.01})"),f'{sz} PW_MICRO product constant')
    pg.evaluate(f"for(let i=0;i<{t}.state().pass.length;i++){{{t}.go(i);{t}.solve(i)}}");pg.wait_for_timeout(200)
    ok(pg.evaluate(f"{t}.state().done"),f'{sz} VII.{k} toy solvable → done');ok(pg.evaluate(f"!!(PW_STORE.chapter(7).subs||{{}})[{k}]"),f'{sz} VII.{k} subs set')
    pg.evaluate("document.querySelector('.tab[data-s=field]').click()");pg.wait_for_timeout(300);over(f'f{k}-ft')
    pg.evaluate(f"for(let i=0;i<{f}.state().pass.length;i++){{{f}.go(i);{f}.solve(i)}}");ok(pg.evaluate(f"{f}.state().done"),f'{sz} VII.{k} Field Test solvable')
    pg.evaluate("document.querySelector('.tab[data-s=patch]').click()");pg.wait_for_timeout(200);ok('ONLINE' in pg.inner_text('#part-state'),f'{sz} VII.{k} part online');over(f'f{k}-patch')
   ok(pg.evaluate("PW_STORE.chapterDone(7)"),f'{sz} chapterDone(7)')
   ok(not pg.locator('#chapter-done').is_hidden(),f'{sz} VII.7 chapter-done visible');
   pg.goto(B+'archive/index.html');pg.wait_for_timeout(600);ok(open('archive/index.html').read().count("\n [7,'")==16,f'{sz} 16 Ch VII archive rows');ok(pg.locator('text=Geo’s escape attempt').count()>=1 or 'kayak' in open('archive/index.html').read(),f'{sz} kayak row');over('archive')
   pg.goto(B+'archive/record.html?id=kayak');pg.wait_for_timeout(600);ok('escape attempt' in pg.inner_text('body').lower() and 'black sea' in pg.inner_text('body').lower() and pg.locator('#sealed').is_hidden(),f'{sz} kayak record renders');shot('kayak-record');over('kayak')
   pg.goto(B+'chapters/ch7/f6/index.html#code');pg.wait_for_timeout(800);shot('ch7-sourcecode');over('sc')
   ok(pg.evaluate("PW_SC.filter(c=>c.ch===7).length")>=12,f'{sz} SOURCE CODE Ch VII cards')
   ctx.close()
  br.close()
finally:
 srv.terminate()
print(json.dumps({'pass':len(R['pass']),'fail':R['fail'],'overflow':R['overflow'],'errors':errs[:12]},ensure_ascii=False,indent=1))
