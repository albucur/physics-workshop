"""v20 Milestone 1 (owner t17u-t23u): Law card Close returns to VERA ASKS; Professor Mode SHOW ANSWER (back / next / toggle);
Jupiter's own ending line; Pre-Flight Briefing checklist + distractions + crew & Spaceport Ferrum strip; gravity pun at the top of Vera's intro;
Port Ferrum -> Spaceport Ferrum; Ch V card id fieldlines; tile copy. Overflow at 3 sizes. Run from the site root."""
import subprocess,time,os,sys,json,re
from playwright.sync_api import sync_playwright
PORT=8840;B=f'http://localhost:{PORT}/'
SH='/workspace/build-v20/shots';os.makedirs(SH,exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}}}}))"
CREW=['v-stern','fen-eager','u-torque','u-slick','u-glare','u-ferrum']
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   def shot(n,full=False,el=None):
     try:
       if el:pg.locator(el).screenshot(path=f'{SH}/{n}-{sz}.png',timeout=60000)
       else:pg.screenshot(path=f'{SH}/{n}-{sz}.png',full_page=full,timeout=60000)
     except Exception as e:errs.append(sz+' screenshot '+n+' '+str(e)[:80])
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   def steps(good):
     for j in range(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[PW_VERA.state().k].it).length")):
       s=pg.evaluate("(()=>{const c=PW_VERA.state().items[PW_VERA.state().k];return PW_VERA.stages(c.it)[c.stage]})()")
       pg.evaluate(f"PW_VERA.autoPart({'true' if good else 'false'})");pg.wait_for_timeout(5200 if s=='predict' else 120)
   def full(tier,seed,good=True):
     pg.evaluate(f"PW_VERA.start('{tier}',{seed})");pg.wait_for_timeout(100)
     while pg.locator('#va-go').count():
       steps(good);pg.click('#va-next');pg.wait_for_timeout(150)
   pg.goto(B);pg.evaluate("sessionStorage.setItem('pw.intro.seen','1')");pg.evaluate(DONE)
   # ---- tile copy (t22u/t23u)
   for ch in (2,3):
     pg.goto(B+f'chapters/ch{ch}/index.html');pg.wait_for_timeout(300);tt=pg.inner_text('#va-tile')
     ok('Think from first principles.' in tt and 'No timer' not in tt and 'Units, always' not in tt,f'{sz} Ch {ch} tile copy: think from first principles')
   # ---- briefing + intro (Ch III and Ch II)
   for ch in (3,2):
     pg.goto(B+f'chapters/ch{ch}/vera.html');pg.wait_for_timeout(500)
     ok(pg.locator('details.va-brief[open]').count()==1,f'{sz} ch{ch} briefing open on first visit')
     pun=pg.inner_text('.va-home .va-pun')
     ok('matter of gravity' in pun and 'rocketry' in pun and '0.17 g' in pun and 'Jupiter' not in pun,f'{sz} ch{ch} gravity pun at top of Vera intro (Jupiter stays cloaked)')
     hb=pg.evaluate("(()=>{const a=document.querySelector('.va-home .va-pun').getBoundingClientRect(),b=document.querySelector('.va-tiers').getBoundingClientRect();return a.bottom<=b.top})()")
     ok(hb,f'{sz} ch{ch} pun sits above the planet cards')
     bt=pg.inner_text('.va-brief')
     cert=pg.evaluate("[...document.querySelectorAll('.va-brief section')].find(s=>/CERTIFICATION/.test(s.textContent)).innerText")
     ok('gravity' not in cert.lower(),f'{sz} ch{ch} certification panel stays clean (no pun)')
     ok('Good pilots follow checklists:' in bt and 'scratch paper' in bt and 'step by step' in bt and 'before you lock it in' in bt and 'Units on every answer' in bt,f'{sz} ch{ch} checklist copy')
     ok('Good pilots ignore distractions' in bt and 'SOURCE CODE deck' in bt,f'{sz} ch{ch} distractions copy')
     ok('Jupiter' not in bt,f'{sz} ch{ch} briefing keeps Jupiter secret')
     bc=pg.inner_text('.va-brief .va-bcheck');ok('PILOT' in bc.upper() and 'Good pilots follow checklists:' in bc,f'{sz} ch{ch} Pilot checklist stays on the briefing (t25u)')
     st=pg.inner_text('.va-home .va-stem');ok(st.lower().count('good pilots follow checklists')==1 and 'units' in st,f'{sz} ch{ch} stem')
     pg.wait_for_function("[...document.querySelectorAll('.va-crew img')].every(i=>i.complete)",timeout=10000)
     nat=pg.evaluate("[...document.querySelectorAll('.va-crew img')].map(i=>[i.dataset.zoom,i.naturalWidth,Math.round(i.getBoundingClientRect().width)])")
     ok([x[0] for x in nat]==CREW and all(x[1]>0 for x in nat),f'{sz} ch{ch} crew strip: 6 thumbnails loaded {nat}')
     ok(all(x[2]<=64 for x in nat),f'{sz} ch{ch} crew thumbnails stay small')
     for nm in ['Vera','Fen','Torque','Mister Slick','The Glare','Spaceport Ferrum']:ok(nm in pg.inner_text('.va-crew'),f'{sz} ch{ch} crew blurb {nm}')
     over(f'ch{ch}-intro')
     if ch==3:
       shot('briefing',el='.va-brief');shot('intro-top')
       pg.click('.va-crew img[data-zoom="u-torque"]');pg.wait_for_timeout(250)
       ok(pg.locator('.va-zoom').count()==1 and 'SPACEPORT FERRUM' in pg.inner_text('.va-zoom figcaption'),f'{sz} Torque thumbnail opens the lightbox')
       nw=pg.evaluate("document.querySelector('.va-zoom img').naturalWidth");ok(nw==480,f'{sz} lightbox art 480 px ({nw})')
       pg.keyboard.press('Escape');pg.wait_for_timeout(100)
   ok(pg.locator('#pw-adm-ans').count()==0 and pg.locator('#pw-adm-skip').count()==0,f'{sz} no SHOW ANSWER / SKIP outside Professor Mode')
   pg.evaluate("PW_VERA.start('moon',3)");pg.wait_for_timeout(200);ok(pg.locator('#pw-adm-ans').count()==0,f'{sz} no SHOW ANSWER in a normal run')
   if sz=='land':
     # ---- Moon pass still says the next planet is heavier
     pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(300)
     full('moon',22);t=pg.inner_text('#vera-root');ok('LIFTOFF' in t and 'next planet is heavier' in t,f'{sz} Moon pass keeps "next planet is heavier"')
     # ---- Law card from VERA ASKS -> Close returns to the checkride
     full('moon',21,False);ok(pg.locator('.va-review a.chip').count()>0,f'{sz} failed run lists REVIEW THESE CARDS')
     href=pg.get_attribute('.va-review a.chip','href');ok('?from=vera-ch3#' in href,f'{sz} review link carries from=vera-ch3 ({href})')
     cid=href.split('#')[1]
     pg.click('.va-review a.chip');pg.wait_for_load_state();pg.wait_for_timeout(500)
     ok('source/index.html' in pg.url and pg.locator('#sc-detail.on').count()==1,f'{sz} law card opens from VERA ASKS')
     ok(pg.inner_text('#vault-back').strip()=='◀ VERA ASKS',f'{sz} vault back link points at VERA ASKS')
     pg.click('#sc-x');pg.wait_for_url('**/chapters/ch3/vera.html**',timeout=8000);pg.wait_for_timeout(500)
     ok(pg.url.split('#')[0].endswith('chapters/ch3/vera.html') and pg.locator('#vera-root').count()==1,f'{sz} Close returns to the VERA ASKS checkride ({pg.url})')
     # Escape path, direct (no referrer) load
     pg.goto(B+f'source/index.html?from=vera-ch2#{cid}');pg.wait_for_timeout(500);pg.keyboard.press('Escape')
     pg.wait_for_url('**/chapters/ch2/vera.html**',timeout=8000);ok(pg.url.endswith('chapters/ch2/vera.html'),f'{sz} Escape (no referrer) also returns to VERA ASKS')
     # direct Source Code browsing unaffected
     pg.goto(B+f'source/index.html#{cid}');pg.wait_for_timeout(500);ok(pg.locator('#sc-detail.on').count()==1,f'{sz} direct deep link opens the card')
     pg.click('#sc-x');pg.wait_for_timeout(500)
     ok('source/index.html' in pg.url and pg.locator('#sc-detail.on').count()==0 and pg.locator('#cards .sc-card').count()>20,f'{sz} direct card closes to the Source Code deck')
     pg.locator('.sc-card:not(.locked)').first.click();pg.wait_for_timeout(300);pg.click('#sc-x');pg.wait_for_timeout(400)
     ok('source/index.html' in pg.url and pg.locator('#sc-detail.on').count()==0,f'{sz} tapped card closes to the deck')
     pg.goto(B+f'source/index.html?from=vera-ch3');pg.wait_for_timeout(400);pg.locator('.sc-card:not(.locked)').first.click();pg.wait_for_timeout(300);pg.click('#sc-x');pg.wait_for_timeout(400)
     ok('source/index.html' in pg.url and pg.locator('#sc-detail.on').count()==0,f'{sz} with from=vera, a card tapped in the deck still closes to the deck')
   # ---- Professor Mode SHOW ANSWER
   pg.evaluate("sessionStorage.setItem('pw.admin','1')");pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(500)
   ok(pg.locator('#pw-adm-ans').count()==1 and not pg.locator('#pw-adm-ans').is_visible(),f'{sz} SHOW ANSWER hidden on planet screen')
   pg.click('.va-tier[data-t="moon"]');pg.wait_for_timeout(300)
   ab=pg.locator('#pw-adm-bar #pw-adm-ans')
   ok(ab.is_visible() and pg.locator('#pw-adm-skip').is_visible(),f'{sz} SHOW ANSWER beside SKIP QUESTION in the ribbon')
   bb=ab.bounding_box();ok(bb and bb['y']<40 and bb['x']+bb['width']<=w,f'{sz} SHOW ANSWER inside the ribbon')
   ab.click();pg.wait_for_timeout(700)
   st=pg.evaluate("(()=>{const s=PW_VERA.state();return [s.k,!!s.items[0].done,s.items[0].credit,s.alt]})()")
   pk=pg.locator('#va-fb #va-peek')
   ok(pk.count()==1 and 'ANSWER KEY' in pk.inner_text() and pk.locator('details[open]').count()==1 and pk.locator('.va-key p').count()>=1,f'{sz} SHOW ANSWER opens the key in #va-fb')
   ok(st==[0,False,0,0] and pg.locator('#va-go').is_enabled(),f'{sz} preview does not score or lock ({st})')
   ok(ab.inner_text().strip()=='HIDE ANSWER',f'{sz} ribbon label flips to HIDE ANSWER')
   over('prof-answer');shot('prof-answer')
   try:pk.screenshot(path=f'{SH}/prof-answer-box-{sz}.png',timeout=60000)
   except Exception as e:errs.append('shot '+str(e)[:60])
   pg.click('#va-pk-back');pg.wait_for_timeout(900)
   iv=pg.evaluate("(()=>{const r=document.querySelector('.va-title').getBoundingClientRect();return r.bottom>0&&r.top<innerHeight})()")
   ok(pg.locator('#va-peek').count()==0 and iv and ab.inner_text().strip()=='SHOW ANSWER',f'{sz} BACK TO QUESTION closes it and scrolls to the question')
   ab.click();pg.wait_for_timeout(200);ab.click();pg.wait_for_timeout(200);ok(pg.locator('#va-peek').count()==0,f'{sz} ribbon toggle closes')
   ab.click();ab.click();ab.click();pg.wait_for_timeout(200);ok(pg.locator('#va-peek').count()==1 and pg.locator('#va-pk-next').count()==1,f'{sz} toggling never duplicates')
   pg.click('#va-pk-next');pg.wait_for_timeout(300)
   st=pg.evaluate("(()=>{const s=PW_VERA.state();return [s.k,!!s.items[0].skipped]})()")
   ok(st==[1,True] and pg.locator('#va-peek').count()==0 and ab.inner_text().strip()=='SHOW ANSWER' and pg.locator('#va-go').is_enabled(),f'{sz} NEXT QUESTION advances cleanly ({st})')
   ab.click();pg.wait_for_timeout(200);steps(True)
   cr=pg.evaluate("PW_VERA.state().items[1].credit");ok(cr==1 and pg.locator('#va-peek').count()==0 and pg.locator('#va-next').count()==1,f'{sz} answering after a preview scores normally ({cr})')
   ab.click();pg.wait_for_timeout(200);ok(pg.locator('#va-peek').count()==1 and pg.locator('.va-feed:not(.va-peek)').count()==1,f'{sz} preview also works after the answer is locked')
   while pg.locator('#va-go').count() or pg.locator('#va-pk-next').count():
     if not pg.locator('#va-peek').count():ab.click();pg.wait_for_timeout(120)
     pg.click('#va-pk-next');pg.wait_for_timeout(200)
   ok(pg.locator('.va-results').count()==1 and not ab.is_visible(),f'{sz} last NEXT reaches results; SHOW ANSWER hidden there')
   if sz=='land':
     # every item of Ch II + III builds a key without errors
     for ch in (3,2):
       pg.goto(B+f'chapters/ch{ch}/vera.html');pg.wait_for_timeout(400)
       ids=pg.evaluate("PW_VERA.data.items.map(i=>[i.tier,i.id])");bad=[]
       for tier,iid in ids:
         pg.evaluate(f"PW_VERA.start('{tier}',7,['{iid}'])");pg.wait_for_timeout(60);pg.click('#pw-adm-ans');pg.wait_for_timeout(60)
         n=pg.locator('#va-peek .va-key p').count()
         if n<1 or pg.locator('#va-peek li').count()<1:bad.append(iid)
       ok(not bad and len(ids)>=23,f'ch{ch}: SHOW ANSWER key for all {len(ids)} items {bad}')
     # deck: lines + fieldlines coexist
     pg.evaluate("PW_VERA.start('moon',7,[PW_VERA.data.items.find(i=>i.fmt==='tools').id])");pg.wait_for_timeout(200)
     ok(pg.locator('.va-card[data-id="lines"]').count()==1 and pg.locator('.va-card[data-id="fieldlines"]').count()==1,'deck shows both lines (IV.5) and fieldlines (V.4)')
     ids=pg.evaluate("PW_SC.map(c=>c.id)");ok(len(ids)==len(set(ids)),f'SOURCE CODE ids unique ({len(ids)})')
     ok(pg.evaluate("PW_SC.find(c=>c.id==='fieldlines').title")=='Lines of force' and pg.evaluate("PW_SC.find(c=>c.id==='lines').ch")==4,'fieldlines = Lines of force; lines = Ch IV')
     # Jupiter ending line
     pg.click('#pw-adm-x') if False else None
     pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(300);full('jupiter',26);t=pg.inner_text('#vera-root')
     ok('LIFTOFF' in t and 'heavier planet in this system' in t and 'next planet is heavier' not in t,f'Jupiter pass: own ending line')
     shot('jupiter-pass')
     pg.goto(B+'chapters/ch2/vera.html');pg.wait_for_timeout(300);full('jupiter',27);t=pg.inner_text('#vera-root')
     ok('Cleared Jupiter' in t and 'next planet is heavier' not in t,f'Ch II Jupiter pass: own ending line')
   pg.evaluate("sessionStorage.removeItem('pw.admin')");ctx.close()
  br.close()
finally:
  srv.terminate()
# ---- repo checks
rg=subprocess.run(['rg','-n','Port Ferrum','--glob','!tools/test_v20m1.py','.'],capture_output=True,text=True).stdout
left=[l for l in rg.splitlines() if re.search(r'(?<!Space)Port Ferrum',l)]
ok(not left,f'no "Port Ferrum" left ({left[:3]})')
sw=open('sw.js').read();ok("CACHE='pw-v23'" in sw and all(n in sw for n in ['u-torque','u-slick','u-glare','u-ferrum']),'sw pw-v23 precaches the universe art')
ok(all(os.path.getsize(f'assets/art/vera/{n}.jpg')<65000 for n in ['u-torque','u-slick','u-glare','u-ferrum']),'universe art under 65 KB each')
ok('arrive in the next build' not in open('chapters/ch4/index.html').read(),'Ch IV stale banner removed')
ok('scratch' not in open('assets/js/vera-asks.js').read().lower(),'engine still has no scratch pad')
R['errors']=errs
ok(not errs,f'no page errors ({errs[:3]})')
ok(not R['overflow'],f'no overflow ({list(R["overflow"].items())[:3]})')
json.dump(R,open(f'{SH}/results-v20m1.json','w'),indent=1,ensure_ascii=False)
print('PASS',len(R['pass']),'FAIL',len(R['fail']))
for f in R['fail']:print('  FAIL',f)
