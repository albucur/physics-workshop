"""v23 Chapter VI test: picker, 5 files (story art, toys + Field Tests via mission hooks, patch notes), chapter done, hub unlock, Archive records, SOURCE CODE Ch VI cards. 3 sizes. Run from site root."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8856;B=f'http://localhost:{PORT}/'
SH='/workspace/v23-shots';os.makedirs(SH,exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE5="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}}}}))"
HOOK={1:('PW_RIVER','PW_FT61'),2:('PW_TRAIN','PW_FT62'),3:('PW_ADDER','PW_FT63'),4:('PW_CONE','PW_FT64'),5:('PW_GEO','PW_FT65')}
ok(subprocess.run("grep -rIil 'not in the boo[k]' --exclude-dir=.git .",shell=True,capture_output=True,text=True).stdout.strip()=='','no old outside-the-book label')
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)))
   def shot(n,full=False):
     try:pg.screenshot(path=f'{SH}/{n}-{sz}.png',full_page=full,timeout=60000)
     except Exception as e:errs.append(sz+' shot '+n+' '+str(e)[:80])
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   pg.goto(B+'chapters/ch6/index.html');pg.evaluate(DONE5);pg.goto(B+'chapters/ch6/index.html');pg.wait_for_timeout(500)
   ok(pg.locator('.sub').count()==5,f'{sz} picker 5 cards');ok('STRETCH' in pg.inner_text('#subs'),f'{sz} STRETCH chip');shot('ch6-picker');over('picker')
   for k in range(1,6):
    pg.goto(B+f'chapters/ch6/f{k}/index.html');pg.wait_for_timeout(700)
    n=pg.evaluate(f"(window.CH6_F{k}_STORY||[]).length");ok(n>=6 and pg.locator('.panel').count()==n,f'{sz} VI.{k} story {n} panels')
    pg.evaluate("document.querySelectorAll('.panel img').forEach(i=>i.loading='eager')");pg.wait_for_timeout(900)
    bad=pg.evaluate("[...document.querySelectorAll('.panel img')].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src)");ok(not bad,f'{sz} VI.{k} art loads {bad}')
    if k in(1,5):shot(f'ch6-f{k}-story')
    over(f'f{k}-story')
    pg.evaluate("document.querySelector('#tab-toy').click()");pg.wait_for_timeout(200);t,f=HOOK[k];pg.wait_for_timeout(400);over(f'f{k}-toy')
    ok(pg.evaluate(f"!!{t}.sim()&&!!document.querySelector('#tab-toy')&&[...document.querySelectorAll('canvas')].some(c=>c.width>=900&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v>0))"),f'{sz} VI.{k} canvas sim drawn')
    if k==1:ok(pg.evaluate("typeof PW_RIVER.sim().get==='function'"),f'{sz} VI.1 river sim live')
    if k==2:ok(abs(pg.evaluate("(()=>{const s=PW_TRAIN.sim();s.set(0.6);return s.readout().dp})()")-250.2)<1,f'{sz} VI.2 platform gap 250 ns at 0.6c')
    if k==3:ok(pg.evaluate("(()=>{const s=PW_ADDER.sim();s.reset();let v=0;for(let i=0;i<6;i++)v=s.stage();return v>0.999&&v<1})()"),f'{sz} VI.3 six stages stay below c')
    if k==4:
     pg.locator('#cone-root canvas').scroll_into_view_if_needed();pg.wait_for_timeout(150);bb=pg.locator('#cone-root canvas').bounding_box();sx=bb['width']/900;sy=bb['height']/420
     pg.mouse.move(bb['x']+575*sx,bb['y']+400*sy);pg.mouse.down();pg.mouse.move(bb['x']+700*sx,bb['y']+90*sy,steps=6);pg.mouse.up();pg.wait_for_timeout(150)
     ok(pg.evaluate("PW_CONE.sim().get(0)")=='future',f'{sz} VI.4 drag token A into FUTURE')
     ok(pg.evaluate("(()=>{const s=PW_CONE.sim(),E=['future','past','elsewhere','future','elsewhere','past','elsewhere','future'];'ABCDEFGH'.split('').forEach((x,i)=>s.drop(x,E[i]));return PW_CONE.answer(0,E.map((_,j)=>s.get(j))).pass})()"),f'{sz} VI.4 sorted map passes')
    if k==5:
     pg.evaluate("PW_GEO.go(1)");pg.wait_for_timeout(200)
     r=pg.evaluate("(()=>{const s=PW_GEO.sim(),a=s.tri([0,0],[8,0],[0,4]),b=s.tri([8,0],[8,4],[0,4]);return [[a,b].sort((x,y)=>x-y),PW_GEO.params(1).s]})()")
     ok(r[0][0]==180 and r[0][1]==r[1] and r[1]>180,f'{sz} VI.5 triangles read 180 and {r}')
     ok(not pg.evaluate("(()=>{const p=PW_GEO.params(1);return PW_GEO.answer(1,[((p.x+4)%8)+','+((p.y+2)%4)]).pass&&Math.abs(((p.x+4)%8)-p.x)>1})()"),f'{sz} VI.5 far mark rejected')
    shot(f'ch6-f{k}-toy')
    m=pg.evaluate(f"{t}.state().pass.length");wrong=pg.evaluate(f"{t}.answer(0,['-999','-999','-999','-999','-999','-999','-999','-999']).pass");ok(not wrong,f'{sz} VI.{k} toy rejects a wrong answer')
    for i in range(m):ok(pg.evaluate(f"{t}.solve({i}).pass"),f'{sz} VI.{k} toy M{i+1} solvable')
    ok(pg.evaluate(f"!!PW_STORE.chapter(6).subs[{k}]"),f'{sz} VI.{k} toy win sets subs[{k}]');ok(pg.inner_text('#part-state')=='ONLINE',f'{sz} VI.{k} part ONLINE')
    pg.wait_for_timeout(300)
    if k==1:shot('ch6-law-decrypted')
    pg.evaluate("(document.querySelector('#sc-holo .x,#sc-holo button')||{click(){}}).click();document.querySelector('#tab-ft').click()");pg.wait_for_timeout(200)
    m=pg.evaluate(f"{f}.state().pass.length")
    if k==4:
     pg.wait_for_timeout(300);ok(pg.evaluate("(()=>{const s=PW_FT64.sim();s.set('SEND',32.5);return PW_FT64.answer(0,[s.get(0),s.get(1)]).pass})()"),f'{sz} VI.4 field dial+stamp passes');shot('ch6-f4-field')
     ok(not pg.evaluate("(()=>{PW_FT64.go(4);const s=PW_FT64.sim();s.set('TOO LATE',318);return PW_FT64.answer(4,[s.get(0),s.get(1)]).pass})()"),f'{sz} VI.4 field E rejects 318 (news is 20:18)')
    for i in range(m):ok(pg.evaluate(f"{f}.solve({i}).pass"),f'{sz} VI.{k} field M{i+1} solvable')
    ok(pg.evaluate(f"(PW_STORE.chapter(6).ft||{{}})[{k}]>=1"),f'{sz} VI.{k} field stars saved')
    pg.evaluate("document.querySelector('.tab[data-s=patch]').click()");ok(pg.locator('.patch .pn').count()>=2,f'{sz} VI.{k} patch notes');over(f'f{k}-patch')
   ok(pg.evaluate("PW_STORE.chapterDone(6)"),f'{sz} chapterDone(6)');ok(pg.locator('#chapter-done').is_visible(),f'{sz} CHAPTER VI COMPLETE box');shot('ch6-done')
   pg.goto(B+'archive/index.html');pg.wait_for_timeout(600);txt=pg.inner_text('body')
   ok(all(x in txt for x in['Fitzgerald vs the shrinking rapier','Universal Time Company','CASE CLOSED: Fizeau']),f'{sz} archive Ch VI records');shot('archive')
   for rid,to,title in [('mercury','mercuryClosed','CASE CLOSED'),('gravityCold','gravityCold6','UPDATE')]:
    pg.goto(B+f'archive/record.html?id={rid}');pg.wait_for_timeout(400);lk=pg.locator(f'a.xlink[data-to={to}]')
    ok(lk.count()==1,f'{sz} archive {rid} cross-link');
    if lk.count():lk.click();pg.wait_for_timeout(500);ok(title in pg.inner_text('#rh') and pg.locator('a.xlink[data-to='+rid+']').count()==1,f'{sz} archive {to} opens + links back')
   shot('archive-xlink')
   pg.goto(B+'source/index.html');pg.wait_for_timeout(800);ok(pg.evaluate("PW_SC.filter(c=>c.ch===6).length")==14,f'{sz} 14 Ch VI cards');shot('source',True)
   pg.goto(B+'index.html');pg.wait_for_timeout(800)
   if pg.locator('#ijump').count():pg.click('#ijump');pg.wait_for_timeout(500)
   ok(pg.evaluate("(window.PW_CHAPTERS||[]).find(c=>c.n===6).status")=='open',f'{sz} hub Ch VI open');shot('hub')
   ctx.close()
  br.close()
finally:srv.terminate()
R['errors']=errs
print(json.dumps({'pass':len(R['pass']),'fail':R['fail'],'overflow':R['overflow'],'errors':errs[:20]},indent=1,ensure_ascii=False))
sys.exit(1 if R['fail'] or errs else 0)
