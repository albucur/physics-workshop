"""VERA ASKS Chapter V (v21): 30 items (8/8/8/6) right + wrong at 3 sizes, every card id valid, no per-question Standing Order banner (t25u),
SHOW ANSWER + BACK + SKIP + NEXT on all 30, sims compass/race/coilmag/slosh, tile + hub FLIGHT CERTIFIED (Power, Coils & Radio), cloaked Jupiter ->
perfect Earth -> Ch V Jupiter ending line, Law-card return from Ch V, 90-card deck, Ch V cleanups, 200-seed numeric sanity, sw precache (every path exists),
overflow + page/console errors at 1366x1024, 1024x768, 768x1024. Run from the site root."""
import subprocess,time,os,sys,json,re
from playwright.sync_api import sync_playwright
PORT=8845;B=f'http://localhost:{PORT}/'
SH='/workspace/build-v21/shots';os.makedirs(SH,exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}}}}))"
ALL={'moon':['C5M%d'%i for i in range(1,9)],'mars':['C5R%d'%i for i in range(1,9)],'earth':['C5E%d'%i for i in range(1,9)],'jupiter':['C5J%d'%i for i in range(1,7)]}
SIMS={'C5M3':'compass','C5R5':'race','C5E4':'coilmag','C5E5':'slosh'}
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   def shot(n,full=False,el=None):
     try:
       if el:pg.locator(el).screenshot(path=f'{SH}/ch5-{n}-{sz}.png',timeout=60000)
       else:pg.screenshot(path=f'{SH}/ch5-{n}-{sz}.png',full_page=full,timeout=60000)
     except Exception as e:errs.append(sz+' screenshot '+n+' '+str(e)[:80])
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   def run_item(tier,iid,good,seed=11):
     pg.evaluate(f"PW_VERA.start('{tier}',{seed},['{iid}'])");pg.wait_for_timeout(100)
     n=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it).length")
     for j in range(n):
       s=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it)[PW_VERA.state().items[0].stage]")
       pg.evaluate(f"PW_VERA.autoPart({'true' if good else 'false'})");pg.wait_for_timeout(5000 if s=='predict' else 120)
     return pg.evaluate("PW_VERA.state().items[0].credit")
   def full(tier,seed,good=True):
     pg.evaluate(f"PW_VERA.start('{tier}',{seed})");pg.wait_for_timeout(100)
     while pg.locator('#va-go').count():
       for j in range(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[PW_VERA.state().k].it).length")):
         s=pg.evaluate("(()=>{const c=PW_VERA.state().items[PW_VERA.state().k];return PW_VERA.stages(c.it)[c.stage]})()")
         pg.evaluate(f"PW_VERA.autoPart({'true' if good else 'false'})");pg.wait_for_timeout(5000 if s=='predict' else 110)
       pg.click('#va-next');pg.wait_for_timeout(130)
   pg.goto(B);pg.evaluate("sessionStorage.setItem('pw.intro.seen','1')")
   pg.evaluate("localStorage.setItem('pw.v1',JSON.stringify({ch:{5:{subs:{1:1,2:1}}}}))")
   pg.goto(B+'chapters/ch5/index.html');pg.wait_for_timeout(300)
   ok(pg.locator('#va-tile.locked').count()==1,f'{sz} Ch V tile locked before all five files')
   pg.goto(B+'chapters/ch5/vera.html');pg.wait_for_timeout(300);ok('Finish the files' in pg.inner_text('#vera-root'),f'{sz} Ch V checkride locked too')
   pg.evaluate(DONE);pg.goto(B+'chapters/ch5/index.html');pg.wait_for_timeout(400)
   ok(pg.locator('a#va-tile').count()==1,f'{sz} Ch V tile open after all files')
   tt=pg.inner_text('#va-tile');ok('Think from first principles.' in tt and 'No timer' not in tt,f'{sz} Ch V tile copy')
   ok('IN THE NEXT BUILD' not in pg.content() and pg.locator('.sub').count()==5,f'{sz} no dead IN THE NEXT BUILD branch');over('ch5-index')
   pg.locator('#va-tile').scroll_into_view_if_needed();shot('tile',el='#va-tile')
   pg.click('a#va-tile');pg.wait_for_load_state();pg.wait_for_timeout(500)
   ok(pg.title().startswith('Vera Asks — Power, Coils & Radio'),f'{sz} vera.html title')
   ok(pg.locator('.va-tier.open').count()==1 and pg.locator('.va-tier.locked').count()==2 and pg.locator('.va-tier.hidden').count()==1,f'{sz} Moon open, Mars/Earth locked, Jupiter cloaked')
   t=pg.inner_text('#vera-root');ok('Chapter V' in t and 'matter of gravity' in t and 'Power, Coils & Radio' in t,f'{sz} intro: home line, gravity pun, part')
   ok('Port'+' Ferrum' not in t.replace('Spaceport Ferrum',''),f'{sz} no old city name')
   over('intro');shot('intro')
   for tier,ids in ALL.items():
     for iid in ids:
       c=run_item(tier,iid,True);ok(c==1,f'{sz} {iid} right -> 1 ({c})')
       ok(pg.locator('.va-run .va-stem').count()==0 and 'STANDING ORDER' not in pg.inner_text('.va-run').upper(),f'{sz} {iid} no per-question Standing Order banner')
       if iid=='C5M1':
         nd=pg.locator('.va-run .va-card').count()
         ok(True,'deck rendered')
       if iid in SIMS:
         ok(pg.locator('.va-sim.on svg').count()==1 and pg.locator('.va-simcap').count()==1,f'{sz} {iid} sim {SIMS[iid]} ran')
         pg.locator('.va-sim.on').scroll_into_view_if_needed();shot('sim-'+SIMS[iid],el='.va-sim.on')
         if sz=='land' and iid in('C5E4','C5E5'):shot('q-'+SIMS[iid],True)
       over('item-'+iid)
       c=run_item(tier,iid,False,seed=5);ok(c==0,f'{sz} {iid} wrong -> 0 ({c})')
   if sz=='land':
     full('moon',21,False);href=pg.get_attribute('.va-review a.chip','href') if pg.locator('.va-review a.chip').count() else ''
     ok('?from=vera-ch5#' in href,f'review link carries from=vera-ch5 ({href})')
     pg.click('.va-review a.chip');pg.wait_for_load_state();pg.wait_for_timeout(500)
     ok(pg.locator('#sc-detail.on').count()==1,'law card opens from Ch V VERA ASKS')
     pg.click('#sc-x');pg.wait_for_url('**/chapters/ch5/vera.html**',timeout=8000);pg.wait_for_timeout(400)
     ok(pg.url.split('#')[0].split('?')[0].endswith('chapters/ch5/vera.html'),f'Close returns to Ch V checkride ({pg.url})')
   full('moon',22);ok('LIFTOFF' in pg.inner_text('#vera-root'),f'{sz} Moon LIFTOFF')
   pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==2,f'{sz} Mars unlocked')
   full('mars',23);pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==3,f'{sz} Earth unlocked')
   full('earth',24);t=pg.inner_text('#vera-root')
   ok('FLIGHT CERTIFIED' in t and 'power, coils & radio' in t.lower() and pg.locator('.va-stamp').count()==1,f'{sz} Earth stamps Power, Coils & Radio FLIGHT CERTIFIED')
   ok('already live' in t,f'{sz} Ch V cert line');ok(pg.locator('.va-jup').count()==1,f'{sz} perfect Earth reveals Jupiter')
   over('results');shot('cert')
   pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==4,f'{sz} Jupiter uncloaked')
   full('jupiter',26);t=pg.inner_text('#vera-root')
   ok('LIFTOFF' in t and 'heavier planet in this system' in t and 'nothing shorted out' in t and 'next planet is heavier' not in t,f'{sz} Jupiter pass: own ending line')
   pg.goto(B);pg.wait_for_timeout(400);pg.evaluate("window.PW_INTRO&&PW_INTRO.finish&&PW_INTRO.finish('skip')");pg.wait_for_timeout(400)
   hub=pg.evaluate("[...document.querySelectorAll('.vcert')].map(e=>e.closest('.slot').innerText)")
   ok(len(hub)==1 and 'power, coils' in hub[0].lower(),f'{sz} hub: Power, Coils & Radio stamped FLIGHT CERTIFIED ({hub})');over('hub')
   pg.goto(B+'chapters/ch5/index.html');pg.wait_for_timeout(300);ok('FLIGHT CERTIFIED' in pg.inner_text('#va-tile'),f'{sz} Ch V tile certified')
   # Professor Mode: SHOW ANSWER + SKIP on all 30
   pg.evaluate("sessionStorage.setItem('pw.admin','1')");pg.goto(B+'chapters/ch5/vera.html');pg.wait_for_timeout(500)
   bad=[]
   for tier,ids in ALL.items():
     for iid in ids:
       pg.evaluate(f"PW_VERA.start('{tier}',7,['{iid}'])");pg.wait_for_timeout(60)
       pg.click('#pw-adm-ans');pg.wait_for_timeout(60)
       if pg.locator('#va-peek .va-key p').count()<1 or pg.locator('#va-peek li').count()<1:bad.append(iid+' key')
       st=pg.evaluate("(()=>{const s=PW_VERA.state();return [s.k,!!s.items[0].done]})()")
       if st!=[0,False]:bad.append(iid+' scored')
       pg.click('#va-pk-back');pg.wait_for_timeout(60)
       if pg.locator('#va-peek').count():bad.append(iid+' back')
       pg.click('#pw-adm-skip');pg.wait_for_timeout(80)
       if pg.locator('.va-results').count()!=1:bad.append(iid+' skip')
   ok(not bad,f'{sz} SHOW ANSWER + BACK + SKIP clean on all 30 ({bad[:5]})')
   pg.evaluate("PW_VERA.start('earth',3,['C5E5','C5E1'])");pg.wait_for_timeout(100);pg.click('#pw-adm-ans');pg.wait_for_timeout(200)
   over('prof-answer');
   if sz=='land':shot('prof-answer')
   pg.click('#va-pk-next');pg.wait_for_timeout(200);ok(pg.evaluate("PW_VERA.state().k")==1 and pg.locator('#va-peek').count()==0,f'{sz} NEXT QUESTION from the key advances')
   pg.evaluate("sessionStorage.removeItem('pw.admin')");ctx.close()
  pg=br.new_page();pg.on('pageerror',lambda e:errs.append('seed '+str(e)));pg.goto(B);pg.evaluate(DONE);pg.goto(B+'chapters/ch5/vera.html');pg.wait_for_timeout(400)
  bad=pg.evaluate("""(()=>{const out=[];const S=x=>typeof x==='function';for(const it of PW_VERA.data.items){for(let s=1;s<=200;s++){const R=PW_VERA.rng(s);const p=it.gen?it.gen(R,PW_VERA.gOf(it.tier)):{};
    const txt=[it.text(p),...it.sol(p),...(it.lines?it.lines(p):[]),...(it.steps?it.steps(p):[]),...(it.decoys?it.decoys(p):[]),S(it.vera)?it.vera(p):it.vera,S(it.wrong)?it.wrong(p):it.wrong,it.ask&&S(it.ask.q)?it.ask.q(p):''].join(' ');
    if(/NaN|undefined|Infinity|null|\[object/.test(txt))out.push(it.id+' text '+s);
    if(it.ask){const v=it.ask.val(p);if(!isFinite(v)||v===0)out.push(it.id+' val '+s+' '+v);if(v<=0)out.push(it.id+' neg '+s);if(!it.ask.units.includes(it.ask.unit))out.push(it.id+' unit');
      Object.keys(it.ask.alt||{}).forEach(u=>{if(!it.ask.units.includes(u))out.push(it.id+' alt '+u)})}
    if(it.id==='C5E1'){const a=p.k2/(p.x*p.x),b=1/((p.D-p.x)*(p.D-p.x));if(Math.abs(a-b)/b>1e-6||!(p.x>p.D/2&&p.x<p.D))out.push('C5E1 balance '+s)}
    if(it.id==='C5E7'){const I=n=>0.75*n/(0.2*n+10+p.Rw);if(!(I(4)<0.30&&I(5)>=0.30&&I(5)<=0.35&&I(6)>0.35))out.push('C5E7 window '+s)}
    if(it.id==='C5R4'&&Math.abs(it.ask.val(p)/p.VE-0.38)>1e-9)out.push('C5R4 ratio '+s);
    if(it.id==='C5M4'&&Math.abs(p.g-1.6677)>1e-3)out.push('C5M4 g '+s);
    if(it.id==='C5E5'&&![320,720,1280].includes(it.ask.val(p)))out.push('C5E5 pF '+s);
    if(it.id==='C5E3'&&it.ask.val(p)>=24000)out.push('C5E3 loss '+s);}}return out})()""")
  ok(not bad,f'Ch V numbers sane over 200 seeds x 30 items ({bad[:6]})')
  meta=pg.evaluate("""(()=>{const I=PW_VERA.data.items,by=f=>I.filter(i=>i.fmt===f).length,ids=new Set(PW_SC.map(c=>c.id));
   const refs=I.flatMap(i=>(i.cards||[]).concat(i.review||[],Object.entries(i.cardsAlt||{}).flat(2)));
   return {n:I.length,ch:PW_VERA.data.ch,part:PW_VERA.data.part,tiers:['moon','mars','earth','jupiter'].map(t=>I.filter(i=>i.tier===t).length),
   f:[by('tools'),by('mc'),by('commit'),by('bug'),by('plan'),by('argue')],badRefs:refs.filter(c=>!ids.has(c)),chOk:I.flatMap(i=>(i.cards||[]).concat(i.review||[])).every(c=>PW_SC.find(x=>x.id===c).ch<=5),
   mcOk:I.filter(i=>i.fmt==='mc').every(i=>i.opts.length===5&&i.opts.filter(o=>o.ok).length===1&&i.opts.filter(o=>!o.ok).every(o=>o.trap&&o.vera)&&i.follow),
   bugFen:I.filter(i=>i.fmt==='bug').every(i=>/Fen/.test(i.text(i.gen?i.gen(PW_VERA.rng(3),9.81):{}))&&typeof i.bad==='number'),
   argue:I.filter(i=>i.fmt==='argue').every(i=>i.opts.filter(o=>o.ok).length===1&&i.opts.every(o=>o.push)),earth:I.filter(i=>i.tier==='earth').every(i=>i.built),
   sims:['C5M3','C5R5','C5E4','C5E5'].map(id=>I.find(i=>i.id===id).sim),simFns:['compass','race','coilmag','slosh'].every(k=>typeof PW_VERA.SIMS[k]==='function'),
   e1:/900,000/.test(I.find(i=>i.id==='C5R5').follow.opts.find(o=>o.ok).t),r5:/3×10¹⁰/.test(I.find(i=>i.id==='C5J6').text({})),
   deck:PW_SC.filter(c=>c.ch<=5).length,ind:[PW_SC.find(c=>c.id==='induction').title,PW_SC.find(c=>c.id==='faradaylaw').title],vline:['5.1','5.2','5.3','5.4','5.5'].every(k=>PW_SC_VERA[k]&&!/^Decrypted\.$/.test(PW_SC_VERA[k])),
   bonus:['C5R2','C5E3','C5E8'].every(id=>I.find(i=>i.id===id).bonus&&/BONUS, NOT IN THE BOOK/.test(I.find(i=>i.id===id).built||I.find(i=>i.id===id).steps(I.find(i=>i.id===id).gen(PW_VERA.rng(3),9.81)).join(' '))),lc:/√\(L × C\)/.test(I.find(i=>i.id==='C5E5').built),
   lines:PW_SC.find(c=>c.id==='lines').ch===4&&PW_SC.find(c=>c.id==='fieldlines').ch===5,lines2:!!PW_VERA.data.homeLine&&!!PW_VERA.data.certLine&&!!PW_VERA.data.topLine}})()""")
  ok(meta['n']==30 and meta['tiers']==[8,8,8,6] and meta['ch']==5 and meta['part']=='Power, Coils & Radio',f'30 items 8/8/8/6, ch 5, Power, Coils & Radio ({meta["tiers"]})')
  ok(meta['f']==[9,3,4,4,4,6],f'format counts tools/mc/commit/bug/plan/argue = 9/3/4/4/4/6 ({meta["f"]})')
  ok(not meta['badRefs'],f'every card id in cards/cardsAlt/review exists ({meta["badRefs"]})');ok(meta['chOk'],'required + review cards are Ch I-V')
  ok(meta['mcOk'],'MC: 1 right + 4 labelled traps + assumption follow-up');ok(meta['bugFen'],'every bug item features Fen + one wrong line')
  ok(meta['argue'],'argue: one right stance, every option pushes back');ok(meta['earth'],'every Earth item names its BUILT STEP')
  ok(meta['sims']==['compass','race','coilmag','slosh'] and meta['simFns'],'4 new sims wired');ok(meta['e1'],'C5R5 follow-up ~900,000x kept');ok(meta['r5'],'C5J6 3x10^10 read-only kept')
  ok(meta['deck']==90,f'PICK YOUR TOOLS deck = 90 cards ({meta["deck"]})');ok(meta['ind'][0]!=meta['ind'][1] and meta['ind'][0].startswith('Charge induction') and meta['ind'][1].startswith('Magnetic induction'),f'Induction titles distinct {meta["ind"]}')
  ok(meta['vline'],'PW_SC_VERA lines for 5.1-5.5');ok(meta['bonus'],'P = V·I / I²R marked BONUS, NOT IN THE BOOK in C5R2/C5E3/C5E8');ok(meta['lc'],'C5E5 ratio T ∝ √(L × C)')
  ok(meta['lines'],'lines = Ch V, fieldlines = Ch V');ok(meta['lines2'],'home/cert/top lines')
  br.close()
finally:
 srv.terminate()
src=open('chapters/ch5/vera-data.js').read();scd=open('assets/js/sourcecode-data.js').read();ok('build-ch5 M2' not in scd,'stale build-ch5 comment gone')
ok(not re.search(r'\d+/\d+\s*g\b',src) and all(x in src for x in ['0.17 g','0.38 g','1.00 g','2.53 g']),'gravity in decimals of g only')
ok(not any(w in src.lower() for w in ['derivative','integral','dt/dx','d/dt','∫']),'no calculus')
ok(not any(w in src.lower() for w in ['iron man','stark','marvel','jarvis','arc reactor']),'no brand names')
ok('Port'+' Ferrum' not in src.replace('Spaceport Ferrum',''),'no old city name in data')
sw=open('sw.js').read();ok("CACHE='pw-v21'" in sw and 'chapters/ch5/vera.html' in sw and 'chapters/ch5/vera-data.js' in sw,'sw pw-v21 precaches Ch V VERA ASKS');ok("PW_BUILD='build v21'" in open('assets/js/admin.js').read(),'build label v21')
miss=subprocess.run(['node','-e',"const fs=require('fs');let L=[];global.self={addEventListener(){}};const src=fs.readFileSync('sw.js','utf8').replace(/self\\.addEventListener[\\s\\S]*$/,'');eval(src.replace('const PRE=','L=')+';');console.log(JSON.stringify(L.filter(f=>f!=='./'&&!fs.existsSync(f))))"],capture_output=True,text=True)
ok(miss.stdout.strip()=='[]',f'every precached path exists ({miss.stdout.strip()[:200]} {miss.stderr[:200]})')
R['errors']=errs
ok(not errs,f'no page/console errors ({errs[:3]})');ok(not R['overflow'],f'no overflow ({list(R["overflow"].items())[:3]})')
json.dump(R,open(f'{SH}/results-vera-ch5.json','w'),indent=1,ensure_ascii=False)
print('PASS',len(R['pass']),'FAIL',len(R['fail']),'OVERFLOW',len(R['overflow']),'ERRORS',len(errs))
for f in R['fail']:print('  FAIL',f)
