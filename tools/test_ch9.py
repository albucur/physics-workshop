"""v27 Chapter IX test: hub 9th tile, File IX picker, IX.1 timeline + Kill One Law, IX.2 rulings, IX.3 Kill One System, IX.4 ALL-UP TEST (every item solvable, full tier runs), IX.5 blueprints + Avram card persistence + save code.
Checks console errors, page errors, HTTP >= 400, broken images, horizontal overflow. 4 viewports. Run from site root with /workspace/pw-venv."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8877;B=f'http://localhost:{PORT}/'
SH='/workspace/ch9-preview/verify';os.makedirs(SH,exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[];bad=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'ipad-1024x768':(1024,768,True),'ipad-1180x820':(1180,820,True),'ipad-port-768x1024':(768,1024,True),'desktop-1440x900':(1440,900,False)}
DONE8="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1,5:1}},7:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}},8:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}}}}));localStorage.setItem('pw.ui.v1',JSON.stringify({teaserSeen:true}));sessionStorage.setItem('pw.intro.seen','1')"
OVF="(()=>{const W=innerWidth;const o=[];if(document.documentElement.scrollWidth>W+1)o.push('page '+document.documentElement.scrollWidth+'>'+W);document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>0&&r.right>W+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('.tabs')&&!e.closest('[hidden]'))o.push(e.tagName+'.'+(e.className||'')+' r='+Math.round(r.right))});return o.slice(0,5)})()"
IMG="(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await new Promise(r=>setTimeout(r,700));return [...document.querySelectorAll('img')].filter(i=>i.offsetParent!==null||i.closest('.sec:not([hidden])')).filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src)})()"
ok(subprocess.run("grep -rIil 'not in the boo[k]' --exclude-dir=.git chapters/ch9 assets index.html sw.js",shell=True,capture_output=True,text=True).stdout.strip()=='','no forbidden outside-the-book label')
sw=open('sw.js').read();ok("CACHE='pw-v28'" in sw and 'chapters/ch9/f1/toy.js' in sw,'sw pw-v28 precaches Ch IX');ok("build v28" in open('assets/js/admin.js').read(),'admin build v28')
import re
arts=re.findall(r"'([a-z0-9-]+)'\]\.map\(n=>'assets/art/ch9/'",sw)
names=re.search(r"\.\.\.\[([^\]]*)\]\.map\(n=>'assets/art/ch9/'",sw).group(1)
missing=[n for n in re.findall(r"'([^']+)'",names) if not os.path.exists('assets/art/ch9/'+n+'.jpg')]
ok(not missing and len(re.findall(r"'([^']+)'",names))==34,f'34 Ch IX jpgs precached and present {missing}')
for f in re.findall(r"'(chapters/ch9/[^']+)'",sw):ok(os.path.exists(f),'precache file exists '+f)
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h,touch) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=touch,service_workers='block');pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' pageerror '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   pg.on('response',lambda r,sz=sz:bad.append(sz+' '+str(r.status)+' '+r.url) if r.status>=400 else None)
   def shot(n,full=False):pg.screenshot(path=f'{SH}/{n}-{sz}.png',full_page=full)
   def check(n):
     o=pg.evaluate(OVF)
     if o:R['overflow'][n+'@'+sz]=o
     ok(not o,f'{sz} {n} no horizontal overflow')
     b=pg.evaluate(IMG);ok(not b,f'{sz} {n} images load {b[:3]}')
   pg.goto(B+'index.html');pg.evaluate(DONE8);pg.goto(B+'index.html');pg.wait_for_timeout(900)
   ok(pg.locator('.slot').count()==9 and pg.locator('#tile-ix').count()==1,f'{sz} hub has 9 tiles incl IX');check('hub');shot('01-hub',True)
   pg.click('#tile-ix');pg.wait_for_timeout(700);ok('/chapters/ch9/index.html' in pg.url,f'{sz} IX tile opens File IX')
   ok(pg.locator('.sub').count()==5,f'{sz} picker 5 cards');ok('LOCKED' in pg.inner_text('#subs'),f'{sz} IX.4 locked before IX.1-3');check('picker');shot('02-picker',True)
   # IX.1
   pg.goto(B+'chapters/ch9/f1/index.html');pg.wait_for_timeout(800)
   pg.evaluate('PW_FLIGHT.scrub(70)');ok(pg.evaluate('PW_FLIGHT.state().cur')==2,f'{sz} scrub T+1:10 → Max-Q lane')
   pg.evaluate('PW_FLIGHT.scrub(150)');ok(pg.evaluate('PW_FLIGHT.state().cur')==1,f'{sz} scrub T+2:30 → staging lane')
   pg.evaluate('PW_FLIGHT.scrub(510)');ok(pg.evaluate('PW_FLIGHT.state().cur')==5,f'{sz} scrub T+8:30 → SECO lane')
   pg.locator('.lane').nth(3).click();pg.wait_for_timeout(300);ok(pg.evaluate('PW_FLIGHT.state().cur')==3,f'{sz} tap lane 4');ok(pg.locator('.scchips a').count()==6,f'{sz} stage 4 system check chips')
   check('f1-flight');shot('03-f1-flight')
   pg.click('#tab-toy');pg.wait_for_timeout(300)
   pg.locator('.brk').nth(2).click();pg.wait_for_timeout(200);ok(pg.locator('.pred .opt').count()==3,f'{sz} prediction step shows 3 options')
   ok(pg.locator('.pred .btn.amber').is_disabled(),f'{sz} flip disabled before predicting')
   pg.locator('.pred .opt',has_text='straight line').click();pg.locator('.pred .btn.amber').click();pg.wait_for_timeout(2500)
   ok(pg.evaluate('PW_KOL.state().right')==1,f'{sz} gravity prediction scored');ok('never stop not crashing' in pg.inner_text('#kol'),f'{sz} gravity caption');check('f1-kol');shot('04-f1-kol-gravity')
   pg.evaluate("PW_KOL.select('radio');PW_KOL.predict(0);PW_KOL.flip()");pg.wait_for_timeout(2400);ok(pg.locator('.ov.dead').count()==1,f'{sz} radio dead-screen overlay');shot('05-f1-kol-radio')
   pg.evaluate("PW_KOL.select('aristotle');PW_KOL.predict(0);PW_KOL.flip()");pg.wait_for_timeout(500);ok('It was never running' in pg.inner_text('#kol'),f'{sz} Aristotle easter egg');ok(pg.evaluate('PW_KOL.state().won')==False,f'{sz} Aristotle does not count')
   pg.evaluate('PW_KOL.solveAll()');pg.wait_for_timeout(2500);ok(pg.evaluate('PW_KOL.state().won'),f'{sz} 9/9 breakers → won');ok('Please stop' in pg.inner_text('#kol'),f'{sz} Vera 9/9 stamp');ok(pg.evaluate('!!PW_STORE.chapter(9).subs[1]'),f'{sz} IX.1 sub saved');shot('06-f1-kol-done')
   pg.evaluate("document.querySelector('.tab[data-s=patch]').click()");pg.wait_for_timeout(200);ok('ONLINE' in pg.inner_text('#part-state'),f'{sz} IX.1 part online');ok(pg.locator('#flog-patch .fl').count()==10,f'{sz} failure log 10 cards');check('f1-patch')
   # IX.2
   pg.goto(B+'chapters/ch9/f2/index.html');pg.wait_for_timeout(700);check('f2-story');pg.click('#tab-toy');pg.wait_for_timeout(300)
   ok(pg.locator('.ruling').count()==8,f'{sz} 8 rulings');pg.locator('#r5 .opt',has_text='pure thinking').click();pg.wait_for_timeout(300)
   ok('GEO (HOLO)' in pg.inner_text('#r5'),f'{sz} v9.6 Geo glitch-laugh cameo');shot('07-f2-rulings')
   pg.evaluate('PW_REF.solveAll()');ok(pg.evaluate('PW_REF.state().won'),f'{sz} IX.2 all rulings → won');check('f2-rulings')
   pg.evaluate("document.querySelector('.tab[data-s=patch]').click()");pg.wait_for_timeout(200);ok('FULL-STACK DIAGNOSTICS' in pg.inner_text('#s-patch') and 'ONLINE' in pg.inner_text('#part-state'),f'{sz} suit card online');check('f2-patch')
   # IX.3
   pg.goto(B+'chapters/ch9/f3/index.html');pg.wait_for_timeout(700);check('f3-story');pg.click('#tab-toy');pg.wait_for_timeout(300)
   pg.locator('.brk4 .brk').nth(2).click();pg.locator('#kos .pred .opt',has_text='HEAT').click();pg.locator('#kos .btn.amber').click();pg.wait_for_timeout(500)
   ok(pg.locator('.dstamp').count()==1,f'{sz} DENIED stamp');pg.locator('#kos .btn',has_text='NEXT DOMINO').click();pg.locator('#kos .btn',has_text='NEXT DOMINO').click();pg.wait_for_timeout(1900)
   ok(pg.evaluate("PW_KOS.state().dark").__len__()==2,f'{sz} breaker 3 darkens heat + power');ok('I read Chapter IV' in pg.inner_text('#kos'),f'{sz} A/C workshop gag');shot('08-f3-ac-dead',True)
   pg.locator('.brk4 .brk').nth(1).click();pg.locator('#kos .pred .opt',has_text='THRUST').click();pg.locator('#kos .btn.amber').click();pg.wait_for_timeout(300)
   pg.locator('#kos .btn',has_text='NEXT DOMINO').click();pg.locator('#kos .btn',has_text='NEXT DOMINO').click();pg.wait_for_timeout(1900)
   ok('Consensus Labs' in pg.inner_text('#kos') and 'I named the ox Thrust' in pg.inner_text('#kos'),f'{sz} Fen vibe pitch + ox gag on breaker 2');shot('08b-f3-fen-pitch',True)
   pg.evaluate('PW_KOS.solveAll()');pg.wait_for_timeout(1900);ok(pg.evaluate('PW_KOS.state().won'),f'{sz} IX.3 4 stamped + 3 undo → won');ok('forecast' in pg.inner_text('#kos'),f'{sz} candles scene');check('f3-toy');shot('09-f3-done')
   pg.evaluate("document.querySelector('.tab[data-s=patch]').click()");pg.wait_for_timeout(200);check('f3-patch')
   # IX.4
   pg.goto(B+'chapters/ch9/index.html');pg.wait_for_timeout(500);ok('LOCKED' not in pg.inner_text('#subs'),f'{sz} IX.4 unlocked after IX.1-3')
   pg.goto(B+'chapters/ch9/vera.html');pg.wait_for_timeout(900);check('f4-home');shot('10-allup-home')
   for tier in ['moon','mars','earth']:
     pg.evaluate(f"PW_VERA.start('{tier}',5)");pg.wait_for_timeout(100)
     for i in range(pg.evaluate("PW_VERA.state().items.length")):
       for j in range(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[PW_VERA.state().k].it).length")):
         pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(110)
       if i==0 and tier=='mars':check('f4-run');shot('11-allup-run')
       nx=pg.locator('#va-next')
       if nx.count():nx.click();pg.wait_for_timeout(100)
     pg.wait_for_timeout(300)
   ok(pg.evaluate("!!(PW_STORE.chapter(9).vera||{}).cert"),f'{sz} ALL-UP TEST Earth certifies');shot('12-allup-cert')
   if sz=='desktop-1440x900':
     ids=pg.evaluate("PW_VERA.data.items.map(i=>i.id+':'+i.tier)")
     for it in ids:
       iid,tier=it.split(':');pg.evaluate(f"PW_VERA.start('{tier}',7,['{iid}'])");pg.wait_for_timeout(60)
       for j in range(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it).length")):pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(60)
       ok(pg.evaluate("PW_VERA.state().items[0].credit")==1,f'item {iid} solvable for full credit')
     ok(len(ids)==20,f'20 ALL-UP items ({len(ids)})')
     sc=pg.evaluate("(()=>{const ids=new Set(PW_SC.map(c=>c.id));return PW_VERA.data.items.flatMap(i=>(i.cards||[]).concat(i.review||[])).filter(x=>!ids.has(x))})()");ok(not sc,f'all card ids exist {sc}')
   # IX.5
   pg.goto(B+'chapters/ch9/f5/index.html');pg.wait_for_timeout(700);pg.locator('.bp').nth(1).click();pg.wait_for_timeout(200);ok('Neptune' in pg.inner_text('#bpview'),f'{sz} dark matter blueprint opens');check('f5-blue');shot('13-f5-blueprints',True)
   pg.click('#tab-toy');pg.wait_for_timeout(300);ok('GEO (HOLO)' in pg.inner_text('#geo'),f'{sz} Geo zoom-out');pg.locator('#closer .picks .btn',has_text='COLD FUSION').click();pg.wait_for_timeout(200)
   pg.locator('#closer .btn',has_text='TRICK: SCREEN').click();pg.locator('#closer .btn',has_text='STAMP').click();pg.wait_for_timeout(900)
   ok(pg.evaluate("PW_STORE.chapter(9).card.pick")==3,f'{sz} Avram card saved (COLD FUSION)');ok('COLD FUSION' in pg.inner_text('.ucard') and 'AVRAM' in pg.inner_text('.ucard'),f'{sz} card titled COLD FUSION, signed AVRAM');ok('STILL OPEN.' in pg.inner_text('#closer'),f'{sz} STILL OPEN last frame');check('f5-closer');shot('14-f5-card',True)
   pg.reload();pg.wait_for_timeout(700);pg.click('#tab-toy');pg.wait_for_timeout(200);ok('COLD FUSION' in pg.inner_text('.ucard'),f'{sz} card persists after reload')
   code=pg.evaluate("PW_SAVE?PW_SAVE.encode():''") if pg.evaluate("!!window.PW_SAVE") else None
   pg.goto(B+'index.html');pg.wait_for_timeout(800);code=pg.evaluate("PW_SAVE.encode()");dec=pg.evaluate(f"PW_SAVE.decode('{code}')")
   ok(dec['ok'] and dec['p']['ch']['9']['card']['pick']==3 and 'IX.5' in dec['files'],f'{sz} save code carries Ch IX + card')
   ok('INTEGRATED' in pg.inner_text('#tile-ix'),f'{sz} hub IX tile INTEGRATED');check('hub-done');shot('15-hub-done',True)
   ctx.close()
  br.close()
finally:
 srv.terminate()
print(json.dumps({'pass':len(R['pass']),'fail':R['fail'],'overflow':R['overflow'],'errors':errs[:15],'http_bad':bad[:15]},ensure_ascii=False,indent=1))
