"""VERA ASKS (v18) test: engine + Chapter III checkride (Moon M1-M8, Mars R1-R6, Earth E1-E5, Jupiter J1-J3).
Tile lock, tier select + unlock chain, every item right (credit 1) and wrong (credit 0 + turbulence), hint cap, units/direction checks,
plan drag, sims, results, FLIGHT CERTIFIED (hub stamp, glasses-off smile once), Jupiter hidden until a perfect Earth run, Professor Mode unlock,
number sanity over 200 seeds per item, overflow at 3 sizes. Run from site/: python3 tools/test_vera.py"""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8831;B=f'http://localhost:{PORT}/'
SH='/workspace/build-vera3/shots';os.makedirs(SH,exist_ok=True);os.makedirs('tools/shots/vera',exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE3="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}}}}))"
ALL={'moon':['M1','M2','M3','M4','M5','M6','M7','M8'],'mars':['R1','R2','R3','R4','R5','R6'],'earth':['E1','E2','E3','E4','E5'],'jupiter':['J1','J2','J3','J4']}
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   def shot(n,full=False,key=False):
     try:
       pg.screenshot(path=f'tools/shots/vera/{n}-{sz}.png',full_page=full,timeout=60000)
       if key and sz in('land','port'):pg.screenshot(path=f'{SH}/{n}-{sz}.png',full_page=full,timeout=60000)
     except Exception as e:errs.append(sz+' screenshot '+n+' '+str(e)[:80])
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   pg.goto(B);pg.evaluate("sessionStorage.setItem('pw.intro.seen','1')")
   # ---- tile locked until all six files done
   pg.evaluate("localStorage.setItem('pw.v1',JSON.stringify({ch:{3:{subs:{1:1,2:1}}}}))")
   pg.goto(B+'chapters/ch3/index.html');pg.wait_for_timeout(300)
   ok(pg.locator('#va-tile.locked').count()==1 and pg.locator('a#va-tile').count()==0,f'{sz} tile locked before all files')
   pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(300);ok('Finish the files' in pg.inner_text('#vera-root'),f'{sz} checkride page locked too')
   pg.evaluate(DONE3);pg.goto(B+'chapters/ch3/index.html');pg.wait_for_timeout(300)
   ok(pg.locator('a#va-tile').count()==1,f'{sz} tile open after all six files');pg.locator('#va-tile').scroll_into_view_if_needed();shot('tile',key=True);over('ch3-index')
   pg.click('a#va-tile');pg.wait_for_load_state();pg.wait_for_timeout(400)
   # ---- tier select
   ok(pg.locator('.va-tier.open').count()==1 and pg.locator('.va-tier.locked').count()==2 and pg.locator('.va-tier.hidden').count()==1,f'{sz} tiers: Moon open, Mars/Earth locked, Jupiter hidden')
   gl=pg.eval_on_selector_all('.va-tier.open .gx, .va-tier.locked .gx','e=>e.map(x=>x.textContent)');ok(gl==['0.17 g','0.38 g','1.00 g'],f'{sz} gravity labels {gl}')
   ok(pg.locator('.va-home .va-stem').count()==1 and 'units' in pg.inner_text('.va-home .va-stem'),f'{sz} units stem on home')
   ok(pg.locator('.va-tier .va-planet').count()==3,f'{sz} planet icons');shot('tiers',key=True);over('tiers')
   # ---- every item: right then wrong
   def run_item(tier,iid,good,seed=11,hint=False):
     pg.evaluate(f"PW_VERA.start('{tier}',{seed},['{iid}'])");pg.wait_for_timeout(120)
     if hint:pg.click('#va-hint');pg.wait_for_timeout(80)
     n=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it).length")
     shook=False
     for j in range(n):
       st=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it)[PW_VERA.state().items[0].stage]")
       pg.evaluate(f"PW_VERA.autoPart({'true' if good else 'false'})")
       if not good and j==0:
         pg.wait_for_timeout(60);shook=shook or pg.evaluate("!!document.querySelector('.va-run.shake')")
       pg.wait_for_timeout(5200 if st=='predict' else 150)
     return pg.evaluate("PW_VERA.state().items[0].credit"),shook
   for tier,ids in ALL.items():
     for iid in ids:
       c,_=run_item(tier,iid,True);ok(c==1,f'{sz} {iid} right answer -> credit 1 ({c})')
       if iid in('M1','M2','M3','M4','M5','R4','E1','J1') and sz=='land':
         shot('fmt-'+iid,True,key=True)
       ok(pg.locator('.va-run .va-stem').count()==0,f'{sz} {iid} no per-question Standing Order banner (t25u)')
       if tier=='earth':ok(pg.locator('.va-built').count()==1,f'{sz} {iid} names its BUILT STEP')
       c,sh=run_item(tier,iid,False,seed=5);ok(c==0 and sh,f'{sz} {iid} wrong -> credit 0 + turbulence ({c},{sh})')
       if iid=='M1':shot('turbulence',True,key=True)
   c,_=run_item('moon','M6',True,hint=True);ok(c==0.5,f'{sz} hint caps credit at 0.5 ({c})')
   ok(pg.evaluate("PW_VERA.state().fuel")==75,f'{sz} hint costs 25 fuel')
   # units + direction + alt unit
   pg.evaluate("PW_VERA.start('mars',3,['R4'])");pg.wait_for_timeout(100);pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(5200)
   v=pg.evaluate("(()=>{const c=PW_VERA.state().items[0];return c.it.ask.val(c.p)})()")
   b=pg.locator('.va-part').last;b.locator('input').fill(str(round(v*1000)));b.locator('select').select_option('m/s');pg.click('#va-go');pg.wait_for_timeout(150)
   ok(pg.evaluate("PW_VERA.state().items[0].parts[1].ok")==True,f'{sz} R4 accepts m/s (converted from km/s)')
   pg.evaluate("PW_VERA.start('moon',3,['M1'])");pg.wait_for_timeout(100);pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(100)
   v=pg.evaluate("(()=>{const c=PW_VERA.state().items[0];return c.it.ask.val(c.p)})()");b=pg.locator('.va-part').last
   b.locator('input').fill(str(v));b.locator('select').first.select_option('m/s²');pg.click('#va-go');pg.wait_for_timeout(100)
   ok('direction' in b.inner_text().lower(),f'{sz} direction is required')
   b.locator('select.dir').select_option('down');pg.click('#va-go');pg.wait_for_timeout(100)
   ok(pg.evaluate("PW_VERA.state().items[0].parts[1].ok")==False,f'{sz} wrong direction is wrong')
   pg.evaluate("PW_VERA.start('moon',3,['M6'])");pg.wait_for_timeout(100);pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(100)
   v=pg.evaluate("(()=>{const c=PW_VERA.state().items[0];return c.it.ask.val(c.p)})()");b=pg.locator('.va-part').last
   b.locator('input').fill(str(v));pg.click('#va-go');pg.wait_for_timeout(100);ok('Units' in b.inner_text(),f'{sz} missing unit is refused')
   b.locator('select').select_option('kg');pg.click('#va-go');pg.wait_for_timeout(100);ok(pg.evaluate("PW_VERA.state().items[0].parts[1].ok")==False,f'{sz} wrong unit kind is wrong')
   # plan drag with a real pointer
   pg.evaluate("PW_VERA.start('mars',9,['R1'])");pg.wait_for_timeout(150)
   steps=pg.evaluate("PW_VERA.state().items[0].pool.map(x=>x.i)")
   for i in [1,0,2,3]:
     k=steps.index(i);pg.click(f'.va-step[data-k="{k}"]');pg.wait_for_timeout(40)
   g0=pg.locator('.va-sl .grip').nth(0).bounding_box();g1=pg.locator('.va-sl').nth(1).bounding_box()
   pg.mouse.move(g0['x']+5,g0['y']+5);pg.mouse.down();pg.mouse.move(g0['x']+5,g1['y']+g1['height']-4,steps=6);pg.mouse.up();pg.wait_for_timeout(100)
   order=pg.evaluate("PW_VERA.state().items[0].plan.map(x=>x.i)");ok(order==[0,1,2,3],f'{sz} drag reorders the plan ({order})')
   if sz=='land':shot('fmt-plan-drag',True,key=True)
   pg.click('#va-go');pg.wait_for_timeout(100);ok(pg.evaluate("PW_VERA.state().items[0].parts[0].ok")==True,f'{sz} dragged plan accepted')
   # ---- full runs: Moon -> Mars -> Earth (cert) -> perfect Earth -> Jupiter
   def full(tier,seed,good=True):
     pg.evaluate(f"PW_VERA.start('{tier}',{seed})");pg.wait_for_timeout(100)
     while pg.locator('#va-go').count():
       for j in range(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[PW_VERA.state().k].it).length")):
         st=pg.evaluate("(()=>{const c=PW_VERA.state().items[PW_VERA.state().k];return PW_VERA.stages(c.it)[c.stage]})()")
         pg.evaluate(f"PW_VERA.autoPart({'true' if good else 'false'})");pg.wait_for_timeout(5200 if st=='predict' else 120)
       pg.click('#va-next');pg.wait_for_timeout(150)
   full('moon',21,False);ok('NOT TODAY' in pg.inner_text('#vera-root'),f'{sz} failed Moon run -> NOT TODAY');ok(pg.locator('.va-review .chip').count()>0,f'{sz} review cards listed');shot('results-fail',key=True);over('results-fail')
   full('moon',22);ok('LIFTOFF' in pg.inner_text('#vera-root'),f'{sz} Moon LIFTOFF');shot('results-liftoff',key=True)
   pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==2,f'{sz} Mars unlocked after Moon')
   full('mars',23);pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==3,f'{sz} Earth unlocked after Mars')
   full('earth',24);t=pg.inner_text('#vera-root')
   ok('FLIGHT CERTIFIED' in t and pg.locator('.va-stamp').count()==1,f'{sz} Earth clear stamps FLIGHT CERTIFIED')
   ok(pg.evaluate("document.querySelector('.va-results .va-face').src.endsWith('v-smile.jpg')"),f'{sz} first certification: glasses off, rare smile')
   ok(pg.locator('.va-jup').count()==1,f'{sz} perfect Earth reveals Jupiter');shot('certification',key=True);over('certification')
   ok(pg.evaluate("PW_STORE.chapter(3).vera.cert===true"),f'{sz} cert saved')
   full('earth',25);ok(not pg.evaluate("document.querySelector('.va-results .va-face').src.endsWith('v-smile.jpg')"),f'{sz} smile stays rare (second clear: no smile)')
   pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==4 and pg.locator('.va-tier.hidden').count()==0,f'{sz} Jupiter visible and open');shot('tiers-jupiter',key=True)
   ok('2.53 g' in pg.inner_text('#vera-root'),f'{sz} Jupiter 2.53 g label')
   full('jupiter',26);ok('LIFTOFF' in pg.inner_text('#vera-root'),f'{sz} Jupiter run completes')
   pg.goto(B);pg.wait_for_timeout(400);pg.evaluate("window.PW_INTRO&&PW_INTRO.finish&&PW_INTRO.finish('skip')");pg.wait_for_timeout(400)
   ok(pg.locator('.vcert').count()==1,f'{sz} hub: Chapter III part stamped FLIGHT CERTIFIED');shot('hub-cert',key=True);over('hub')
   pg.goto(B+'chapters/ch3/index.html');pg.wait_for_timeout(300);ok('FLIGHT CERTIFIED' in pg.inner_text('#va-tile'),f'{sz} tile shows certified')
   # ---- professor mode unlocks every tier
   pg.evaluate("localStorage.setItem('pw.v1',JSON.stringify({ch:{3:{subs:{1:1}}}}));sessionStorage.setItem('pw.admin','1')")
   pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(300);ok(pg.locator('.va-tier.open').count()==4,f'{sz} Professor Mode opens all four tiers')
   pg.evaluate("sessionStorage.removeItem('pw.admin')")
   pg.evaluate("localStorage.removeItem('pw.v1');"+DONE3);pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(300)
   ok('CLOAKED' in pg.inner_text('#vera-root') and 'hidden' not in pg.inner_text('.va-tiers').lower(),f'{sz} Jupiter label reads CLOAKED')
   # deck overlap (owner fix): after locking the tools, the deck collapses and nothing overlaps the verdict
   for iid in ['M1','M6','M7']:
     pg.evaluate(f"PW_VERA.start('moon',4,['{iid}'])");pg.wait_for_timeout(120)
     n0=pg.locator('.va-deck .va-card').count();pb=pg.locator('.va-deckwrap > .va-deck').evaluate("d=>parseFloat(getComputedStyle(d).paddingBottom)")
     pg.evaluate("PW_VERA.autoPart(false)");pg.wait_for_timeout(500)
     n1=pg.locator('.va-deck .va-card').count();db=pg.locator('.va-deckwrap > .va-deck').bounding_box();vb=pg.locator('.va-verdict').first.bounding_box()
     ok(n0>20 and n1<=3 and db['y']+db['height']<=vb['y']+0.5 and pb>=18,f'{sz} {iid} deck collapses after lock ({n0}->{n1}), deck ends {db["y"]+db["height"]:.0f} <= verdict {vb["y"]:.0f}, bottom padding {pb}')
     if iid=='M1':shot('turbulence',True,key=True)
   # generic overlap scan: every item, every stage, no two visible blocks overlapping
   SCAN="""(()=>{const sel='.va-part,.va-verdict,.va-hintbox,.va-feed,.va-ctl,.va-stem,.va-q,.va-vera,.va-sim.on,.va-side';const els=[...document.querySelectorAll('#vera-root '+sel.split(',').join(',#vera-root '))].filter(e=>e.offsetParent!==null||e.closest('.va-side'));
     const bad=[];for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){const a=els[i],b=els[j];if(a.contains(b)||b.contains(a))continue;const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();
      if(x.width<2||y.width<2)continue;const ox=Math.min(x.right,y.right)-Math.max(x.left,y.left),oy=Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top);if(ox>2&&oy>2)bad.push((a.className||'')+' <> '+(b.className||''))}return bad})()"""
   ovl=[]
   for tier,ids in ALL.items():
     for iid in ids:
       pg.evaluate(f"PW_VERA.start('{tier}',6,['{iid}'])");pg.wait_for_timeout(100)
       n=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it).length")
       for j in range(n):
         st=pg.evaluate("(()=>{const c=PW_VERA.state().items[0];return PW_VERA.stages(c.it)[c.stage]})()")
         pg.evaluate("window.scrollTo(0,0)");r=pg.evaluate(SCAN);ovl+= [iid+' '+st+': '+x for x in r]
         pg.evaluate("PW_VERA.autoPart(false)");pg.wait_for_timeout(5200 if st=='predict' else 150)
       pg.evaluate("window.scrollTo(0,0)");ovl+=[iid+' feedback: '+x for x in pg.evaluate(SCAN)]
       shot('all-'+iid,True)
   ok(not ovl,f'{sz} no overlapping blocks in any format/stage ({ovl[:4]})')
   # portrait bar is horizontal
   pg.evaluate(DONE3);pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(200);pg.evaluate("PW_VERA.start('moon',1)");pg.wait_for_timeout(150)
   bb=pg.locator('.va-bar .tube').bounding_box();ok((bb['width']>bb['height'])==(sz=='port'),f'{sz} flight bar orientation ok')
   shot('run',True);over('run')
   ctx.close()
  # ---- number sanity (200 seeds per item)
  pg=br.new_page();pg.goto(B+'chapters/ch3/vera.html');pg.wait_for_timeout(300)
  bad=pg.evaluate("""(()=>{const out=[];for(const it of PW_VERA.data.items){for(let s=1;s<=200;s++){const R=PW_VERA.rng(s);const p=it.gen?it.gen(R,PW_VERA.gOf(it.tier)):{};
    const txt=[it.text(p),...it.sol(p),...(it.lines?it.lines(p):[]),...(it.steps?it.steps(p):[]),...(it.decoys?it.decoys(p):[])].join(' ');
    if(/NaN|undefined|Infinity|\\[object/.test(txt))out.push(it.id+' text '+s);
    if(it.ask){const v=it.ask.val(p);if(!isFinite(v)||v<=0)out.push(it.id+' val '+s+' '+v);}
    if(it.ask&&!it.ask.units.includes(it.ask.unit))out.push(it.id+' unit list');}}return out})()""")
  ok(not bad,f'numbers sane over 200 seeds x 23 items ({bad[:5]})')
  meta=pg.evaluate("(()=>{const I=PW_VERA.data.items;const by=f=>I.filter(i=>i.fmt===f).length;return {n:I.length,tools:by('tools'),mc:by('mc'),commit:by('commit'),bug:by('bug'),plan:by('plan'),argue:by('argue'),mcOk:I.filter(i=>i.fmt==='mc').every(i=>i.opts.length===5&&i.opts.filter(o=>o.ok).length===1&&i.follow),earthBuilt:I.filter(i=>i.tier==='earth').every(i=>i.built),cards:I.flatMap(i=>i.cards||[]).every(c=>PW_SC.some(x=>x.id===c))}})()")
  ok(meta['n']==23 and meta['plan']>=2 and all(meta[k]>=1 for k in('tools','mc','commit','bug','plan','argue')),f'23 items, every format, PLAN THE FLIGHT >=2 ({meta})')
  ok(meta['mcOk'],'MC: 1 right + 4 labelled traps + assumption follow-up');ok(meta['earthBuilt'],'every Earth item names a built step');ok(meta['cards'],'every required card exists in SOURCE CODE')
  cfg=pg.evaluate("PW_VERA.cfg.tiers.map(t=>[t.key,t.g,t.draw,t.pass])");ok(cfg==[['moon',0.17,5,4],['mars',0.38,4,3],['earth',1,3,2],['jupiter',2.53,3,2]],f'config tiers {cfg}')
finally:
 srv.terminate()
sw=open('sw.js').read();ok("CACHE='pw-v25'" in sw and 'vera-asks.js' in sw and 'assets/art/vera/' in sw,'sw pw-v25 precaches VERA ASKS')
ok("PW_BUILD='build v25'" in open('assets/js/admin.js').read(),'build label v20')
src=open('chapters/ch3/vera-data.js').read()+open('assets/js/vera-asks.js').read()
ok(not any(w in src.lower() for w in ['iron man','stark','marvel','jarvis','arc reactor']),'no forbidden brand names')
ok('scratch' not in open('assets/js/vera-asks.js').read().lower(),'no scratch pad')
print('PASS',len(R['pass']),'FAIL',len(R['fail']));print('OVERFLOW',len(R['overflow']));print('ERRORS',len(errs))
for f in R['fail']:print('FAIL:',f)
for k,v in R['overflow'].items():print('OVER:',k,str(v)[:200])
for e in errs[:20]:print('ERR:',e)
json.dump(R,open('tools/shots/vera/results.json','w'),indent=1,ensure_ascii=False)
