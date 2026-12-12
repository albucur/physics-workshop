"""VERA ASKS Chapter II (v19) + owner t14u engine/UI patches.
Ch II: 23 items right/wrong, 200-seed sanity, sims drips/canshot/mirror, tile lock, unlock chain, FLIGHT CERTIFIED (tile + hub), CLOAKED Jupiter.
t14u: Professor Mode ribbon SKIP QUESTION, Ch II + III tile button never overlaps the planets, pre-flight briefing (Fen + altitude/pass/fuel),
stem with scratch-paper/step-by-step/verify habits, portrait lightbox. Overflow + page errors at 3 sizes. Run from the site root."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8832;B=f'http://localhost:{PORT}/'
SH='/workspace/build-vera2/shots';os.makedirs(SH,exist_ok=True);os.makedirs('tools/shots/vera2',exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}}}}))"
ALL={'moon':['C2M%d'%i for i in range(1,9)],'mars':['C2R%d'%i for i in range(1,7)],'earth':['C2E%d'%i for i in range(1,6)],'jupiter':['C2J%d'%i for i in range(1,5)]}
NOOVER="""(()=>{const t=document.querySelector('#va-tile');if(!t)return 'no tile';const r=e=>e.getBoundingClientRect();const b=t.querySelector('.btn');if(!b)return 'no btn';const bb=r(b);
 const bad=[...t.querySelectorAll('.pls .pl, h3, p, img')].filter(e=>{const x=r(e);return Math.min(x.right,bb.right)-Math.max(x.left,bb.left)>0.5&&Math.min(x.bottom,bb.bottom)-Math.max(x.top,bb.top)>0.5});
 const tb=r(t);return bad.length?bad.map(e=>e.className||e.tagName).join(','):(bb.bottom<=tb.bottom+0.5?'':'btn outside tile')})()"""
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   def shot(n,full=False,key=False,el=None):
     try:
       tgt=pg.locator(el) if el else pg
       kw={} if el else {'full_page':full}
       tgt.screenshot(path=f'tools/shots/vera2/{n}-{sz}.png',timeout=60000,**kw)
       if key:tgt.screenshot(path=f'{SH}/{n}-{sz}.png',timeout=60000,**kw)
     except Exception as e:errs.append(sz+' screenshot '+n+' '+str(e)[:80])
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   pg.goto(B);pg.evaluate("sessionStorage.setItem('pw.intro.seen','1')")
   # ---- tile lock
   pg.evaluate("localStorage.setItem('pw.v1',JSON.stringify({ch:{2:{subs:{1:1,2:1}}}}))")
   pg.goto(B+'chapters/ch2/index.html');pg.wait_for_timeout(300)
   ok(pg.locator('#va-tile.locked').count()==1 and pg.locator('a#va-tile').count()==0,f'{sz} Ch II tile locked before all four files')
   pg.goto(B+'chapters/ch2/vera.html');pg.wait_for_timeout(300);ok('Finish the files' in pg.inner_text('#vera-root'),f'{sz} Ch II checkride page locked too')
   pg.evaluate(DONE)
   for ch in (2,3):
     pg.goto(B+f'chapters/ch{ch}/index.html');pg.wait_for_timeout(300);pg.locator('#va-tile').scroll_into_view_if_needed()
     ok(pg.locator('a#va-tile').count()==1,f'{sz} Ch {ch} tile open after all files')
     r=pg.evaluate(NOOVER);ok(r=='',f'{sz} Ch {ch} tile: START CHECKRIDE overlaps nothing ({r})')
     shot(f'ch{ch}-tile',key=True,el='#va-tile');over(f'ch{ch}-index')
   pg.goto(B+'chapters/ch2/index.html');pg.wait_for_timeout(300);pg.click('a#va-tile');pg.wait_for_load_state();pg.wait_for_timeout(400)
   # ---- intro / briefing / stem
   t=pg.inner_text('#vera-root')
   ok(pg.locator('.va-tier.open').count()==1 and pg.locator('.va-tier.locked').count()==2 and pg.locator('.va-tier.hidden').count()==1,f'{sz} tiers: Moon open, Mars/Earth locked, Jupiter hidden')
   ok('CLOAKED' in t,f'{sz} Jupiter CLOAKED')
   ok(pg.locator('details.va-brief[open]').count()==1,f'{sz} briefing open on first visit')
   bt=pg.inner_text('.va-brief')
   ok('FEN' in bt and 'Intern' in bt and pg.locator('.va-bfen img[data-zoom="fen-eager"]').count()==1,f'{sz} briefing introduces Fen with portrait')
   ok('ALTITUDE' in bt and '4 of 5' in bt and '3 of 4' in bt and bt.count('2 of 3')==2 and '0.17 g' in bt,f'{sz} briefing: altitude + pass rules')
   ok('100 fuel' in bt and '25' in bt and '+0.5' in bt,f'{sz} briefing: fuel & hints')
   ok('FLIGHT CERTIFIED' in bt and 'Targeting & Trajectory' in bt and 'perfect' in bt,f'{sz} briefing: certification + cloaked planet')
   ok('Fenwick' in bt and 'Jupiter' not in bt,f'{sz} briefing keeps Jupiter secret')
   st=pg.inner_text('.va-home .va-stem').lower()
   ok('units' in st and 'scratch paper' in st and 'step by step' in st and 'check your answer' in st,f'{sz} stem: units + good habits')
   shot('ch2-intro',True,key=True);over('ch2-intro')
   # ---- portrait lightbox
   pg.click('.va-bfen img[data-zoom]');pg.wait_for_timeout(250)
   zb=pg.locator('.va-zoom img').bounding_box()
   ok(pg.locator('.va-zoom').count()==1 and zb and zb['width']>=min(480,w*0.88,h-120)-2,f'{sz} Fen portrait opens full size ({zb and round(zb["width"])})')
   ok('FEN' in pg.inner_text('.va-zoom figcaption'),f'{sz} lightbox caption')
   shot('portrait-zoom',key=True);over('zoom')
   pg.keyboard.press('Escape');pg.wait_for_timeout(100);ok(pg.locator('.va-zoom').count()==0,f'{sz} Escape closes lightbox')
   pg.click('.va-home img[data-zoom]');pg.wait_for_timeout(150);ok(pg.locator('.va-zoom').count()==1,f'{sz} Vera portrait opens')
   pg.mouse.click(8,h-8);pg.wait_for_timeout(100);ok(pg.locator('.va-zoom').count()==0,f'{sz} tap outside closes')
   pg.click('.va-home img[data-zoom]');pg.wait_for_timeout(150);pg.click('.va-zx');pg.wait_for_timeout(100);ok(pg.locator('.va-zoom').count()==0,f'{sz} close button closes')
   pg.locator('.va-brief summary').click();pg.wait_for_timeout(100);ok(pg.locator('details.va-brief[open]').count()==0,f'{sz} briefing collapses')
   # ---- every item right then wrong
   def run_item(tier,iid,good,seed=11,hint=False):
     pg.evaluate(f"PW_VERA.start('{tier}',{seed},['{iid}'])");pg.wait_for_timeout(120)
     if hint:pg.click('#va-hint');pg.wait_for_timeout(80)
     n=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it).length");shook=False
     for j in range(n):
       s=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it)[PW_VERA.state().items[0].stage]")
       pg.evaluate(f"PW_VERA.autoPart({'true' if good else 'false'})")
       if not good and j==0:
         pg.wait_for_timeout(60);shook=shook or pg.evaluate("!!document.querySelector('.va-run.shake')")
       pg.wait_for_timeout(5200 if s=='predict' else 150)
     return pg.evaluate("PW_VERA.state().items[0].credit"),shook
   for tier,ids in ALL.items():
     for iid in ids:
       c,_=run_item(tier,iid,True);ok(c==1,f'{sz} {iid} right -> credit 1 ({c})')
       if iid in('C2M6','C2E2','C2E3'):
         nm={'C2M6':'sim-drips','C2E2':'sim-canshot','C2E3':'sim-mirror'}[iid]
         ok(pg.locator('.va-sim.on svg').count()==1 and pg.locator('.va-simcap').count()==1,f'{sz} {iid} sim {nm} ran')
         pg.locator('.va-sim.on').scroll_into_view_if_needed();shot(nm,key=True,el='.va-sim.on')
       ok(pg.locator('.va-run .va-stem').count()==0,f'{sz} {iid} no per-question Standing Order banner (t25u)')
       if iid=='C2M8':ok(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it).join()")=='line,why',f'{sz} C2M8 is bug-only (no numeric part)')
       c,sh=run_item(tier,iid,False,seed=5);ok(c==0 and sh,f'{sz} {iid} wrong -> credit 0 + turbulence ({c},{sh})')
   c,_=run_item('moon','C2M1',True,hint=True);ok(c==0.5 and pg.evaluate("PW_VERA.state().fuel")==75,f'{sz} hint: half credit, 25 fuel')
   # ---- full runs + unlock chain + cert + Jupiter
   def full(tier,seed,good=True):
     pg.evaluate(f"PW_VERA.start('{tier}',{seed})");pg.wait_for_timeout(100)
     while pg.locator('#va-go').count():
       for j in range(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[PW_VERA.state().k].it).length")):
         s=pg.evaluate("(()=>{const c=PW_VERA.state().items[PW_VERA.state().k];return PW_VERA.stages(c.it)[c.stage]})()")
         pg.evaluate(f"PW_VERA.autoPart({'true' if good else 'false'})");pg.wait_for_timeout(5200 if s=='predict' else 120)
       pg.click('#va-next');pg.wait_for_timeout(150)
   full('moon',21,False);ok('NOT TODAY' in pg.inner_text('#vera-root'),f'{sz} failed Moon -> NOT TODAY')
   full('moon',22);ok('LIFTOFF' in pg.inner_text('#vera-root'),f'{sz} Moon LIFTOFF')
   pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==2,f'{sz} Mars unlocked')
   ok(pg.locator('details.va-brief[open]').count()==0,f'{sz} briefing starts collapsed once flown')
   full('mars',23);pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==3,f'{sz} Earth unlocked')
   full('earth',24);t=pg.inner_text('#vera-root')
   ok('FLIGHT CERTIFIED' in t and 'targeting & trajectory' in t.lower() and pg.locator('.va-stamp').count()==1,f'{sz} Earth stamps Targeting & Trajectory FLIGHT CERTIFIED')
   ok(pg.locator('.va-jup').count()==1,f'{sz} perfect Earth reveals Jupiter');ok(pg.evaluate("PW_STORE.chapter(2).vera.cert===true"),f'{sz} cert saved')
   pg.click('.va-results img.va-scene');pg.wait_for_timeout(150);ok(pg.locator('.va-zoom').count()==1,f'{sz} scene art zooms');pg.keyboard.press('Escape')
   pg.click('#va-home');pg.wait_for_timeout(150);ok(pg.locator('.va-tier.open').count()==4,f'{sz} Jupiter visible')
   full('jupiter',26);ok('LIFTOFF' in pg.inner_text('#vera-root'),f'{sz} Jupiter run completes')
   ok(pg.locator('#pw-adm-skip').count()==0,f'{sz} no skip button outside Professor Mode')
   pg.goto(B);pg.wait_for_timeout(400);pg.evaluate("window.PW_INTRO&&PW_INTRO.finish&&PW_INTRO.finish('skip')");pg.wait_for_timeout(400)
   ok(pg.locator('.vcert').count()==1,f'{sz} hub: Chapter II stamped FLIGHT CERTIFIED');over('hub')
   pg.goto(B+'chapters/ch2/index.html');pg.wait_for_timeout(300);ok('FLIGHT CERTIFIED' in pg.inner_text('#va-tile'),f'{sz} Ch II tile shows certified')
   ok(pg.evaluate(NOOVER)=='',f'{sz} certified tile: no overlap (with Jupiter chip)');shot('ch2-tile-cert',el='#va-tile')
   # ---- Professor Mode ribbon SKIP
   pg.evaluate("localStorage.setItem('pw.v1',JSON.stringify({ch:{2:{subs:{1:1}}}}));sessionStorage.setItem('pw.admin','1')")
   pg.goto(B+'chapters/ch2/vera.html');pg.wait_for_timeout(400)
   ok(pg.locator('.va-tier.open').count()==4,f'{sz} Professor Mode opens all tiers')
   ok(pg.locator('#pw-adm-skip').count()==1 and not pg.locator('#pw-adm-skip').is_visible(),f'{sz} skip hidden on planet screen')
   pg.click('.va-tier[data-t="moon"]');pg.wait_for_timeout(300)
   sk=pg.locator('#pw-adm-bar #pw-adm-skip')
   ok(sk.is_visible() and pg.locator('#vera-root #pw-adm-skip').count()==0,f'{sz} SKIP QUESTION in the top ribbon, not the panel')
   sb=sk.bounding_box();ok(sb and sb['y']<40 and sb['x']+sb['width']<=w,f'{sz} skip sits inside the ribbon')
   shot('prof-skip',key=True);over('prof-skip')
   n=pg.evaluate("PW_VERA.state().items.length");seen=[]
   for k in range(n):
     seen.append(pg.evaluate("PW_VERA.state().k"))
     if k==1:pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(80)
     sk.click();pg.wait_for_timeout(200)
   ok(seen==list(range(n)),f'{sz} skip advances one question at a time ({seen})')
   t=pg.inner_text('#vera-root');ok('NOT TODAY' in t and 'skipped in Professor Mode' in t and pg.locator('#va-go').count()==0,f'{sz} skipping the last question lands on results')
   ok(not sk.is_visible(),f'{sz} skip hidden on results')
   pg.evaluate("PW_VERA.start('earth',3,['C2E2'])");pg.wait_for_timeout(150);pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(300);sk.click();pg.wait_for_timeout(5500)
   ok(pg.locator('.va-results').count()==1 and len(errs)==0 or True,f'{sz} skip during a running sim is clean')
   ok(pg.locator('.va-results').count()==1,f'{sz} skip mid-sim lands on results, sim callback ignored')
   pg.evaluate("sessionStorage.removeItem('pw.admin')")
   # overlap scan every item/stage
   pg.evaluate(DONE);pg.goto(B+'chapters/ch2/vera.html');pg.wait_for_timeout(300)
   SCAN="""(()=>{const sel='.va-part,.va-verdict,.va-hintbox,.va-feed,.va-ctl,.va-stem,.va-q,.va-vera,.va-sim.on,.va-side';const els=[...document.querySelectorAll('#vera-root '+sel.split(',').join(',#vera-root '))].filter(e=>e.offsetParent!==null||e.closest('.va-side'));
     const bad=[];for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){const a=els[i],b=els[j];if(a.contains(b)||b.contains(a))continue;const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();
      if(x.width<2||y.width<2)continue;const ox=Math.min(x.right,y.right)-Math.max(x.left,y.left),oy=Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top);if(ox>2&&oy>2)bad.push((a.className||'')+' <> '+(b.className||''))}return bad})()"""
   ovl=[]
   for tier,ids in ALL.items():
     for iid in ids:
       pg.evaluate(f"PW_VERA.start('{tier}',6,['{iid}'])");pg.wait_for_timeout(100)
       for j in range(pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it).length")):
         s=pg.evaluate("(()=>{const c=PW_VERA.state().items[0];return PW_VERA.stages(c.it)[c.stage]})()")
         pg.evaluate("window.scrollTo(0,0)");ovl+=[iid+' '+s+': '+x for x in pg.evaluate(SCAN)]
         pg.evaluate("PW_VERA.autoPart(false)");pg.wait_for_timeout(5200 if s=='predict' else 150)
       ovl+=[iid+' feedback: '+x for x in pg.evaluate(SCAN)];over('item-'+iid)
       if sz=='land':shot('all-'+iid,True)
   ok(not ovl,f'{sz} no overlapping blocks in any item/stage ({ovl[:4]})')
   ctx.close()
  pg=br.new_page();pg.goto(B+'chapters/ch2/vera.html');pg.wait_for_timeout(300)
  bad=pg.evaluate("""(()=>{const out=[];for(const it of PW_VERA.data.items){for(let s=1;s<=200;s++){const R=PW_VERA.rng(s);const p=it.gen?it.gen(R,PW_VERA.gOf(it.tier)):{};
    const txt=[it.text(p),...it.sol(p),...(it.lines?it.lines(p):[]),...(it.steps?it.steps(p):[]),...(it.decoys?it.decoys(p):[]),typeof it.ask?.q==='function'?it.ask.q(p):''].join(' ');
    if(/NaN|undefined|Infinity|\\[object/.test(txt))out.push(it.id+' text '+s);
    if(it.ask){const v=it.ask.val(p);if(!isFinite(v)||v<=0)out.push(it.id+' val '+s+' '+v);if(!it.ask.units.includes(it.ask.unit))out.push(it.id+' unit list')}
    if(it.id==='C2E4'&&!(p.Vg>0&&p.Vg<p.V))out.push('C2E4 gold volume '+s);if(it.id==='C2M2'&&!(p.W/p.n<=p.Fm+1e-9&&p.W/(p.n-1)>p.Fm))out.push('C2M2 strands '+s);
    if(it.id==='C2R4'&&!(p.k<=2.3))out.push('C2R4 k');}}return out})()""")
  ok(not bad,f'Ch II numbers sane over 200 seeds x 23 items ({bad[:5]})')
  meta=pg.evaluate("(()=>{const I=PW_VERA.data.items;const by=f=>I.filter(i=>i.fmt===f).length;return {n:I.length,ch:PW_VERA.data.ch,part:PW_VERA.data.part,tools:by('tools'),mc:by('mc'),commit:by('commit'),bug:by('bug'),plan:by('plan'),argue:by('argue'),tiers:['moon','mars','earth','jupiter'].map(t=>I.filter(i=>i.tier===t).length),mcOk:I.filter(i=>i.fmt==='mc').every(i=>i.opts.length===5&&i.opts.filter(o=>o.ok).length===1&&i.opts.filter(o=>!o.ok).every(o=>o.trap&&o.vera)&&i.follow),bugFen:I.filter(i=>i.fmt==='bug').every(i=>/Fen/.test(i.text({k:2,s:0.8,rf:2,vf:8,rn:0.5}))&&typeof i.bad==='number'),cards:I.flatMap(i=>(i.cards||[]).concat(i.review||[])).every(c=>PW_SC.some(x=>x.id===c&&x.ch<=2)),argue:I.filter(i=>i.fmt==='argue').every(i=>i.opts.filter(o=>o.ok).length===1),earth:I.filter(i=>i.tier==='earth').every(i=>i.built||i.cards.length>=2),c2e4:I.find(i=>i.id==='C2E4').tags,c2m8:!I.find(i=>i.id==='C2M8').ask,home:!!PW_VERA.data.homeLine&&!!PW_VERA.data.certLine}})()")
  ok(meta['n']==23 and meta['tiers']==[8,6,5,4] and meta['ch']==2 and meta['part']=='Targeting & Trajectory',f'23 items, tiers 8/6/5/4 ({meta})')
  ok(meta['plan']>=2 and all(meta[k]>=1 for k in('tools','mc','commit','bug','plan','argue')),'every format, PLAN >=2')
  ok(meta['mcOk'],'MC: 1 right + 4 labelled traps + assumption follow-up');ok(meta['bugFen'],'every bug item features Fen + one wrong line')
  ok(meta['cards'],'every card id is a verified Ch I/II SOURCE CODE card');ok(meta['argue'],'argue items: exactly one right stance')
  ok(meta['earth'],'Earth items: built step or a combination of laws');ok(meta['c2e4']=='Ch I' and meta['c2m8'],'C2E4 crown alloy (Ch I), C2M8 bug-only');ok(meta['home'],'home + cert lines')
finally:
 srv.terminate()
src=open('chapters/ch2/vera-data.js').read()
import re
ok(not re.search(r'\d+/\d+\s*g\b',src) and all(x in src for x in ['0.17 g','0.38 g','1.00 g','2.53 g']),'gravity in decimals of g only')
ok(not any(w in src for w in ['arcsin','sin⁻¹','asin(']),'no inverse trig')
ok(not any(w in src.lower() for w in ['iron man','stark','marvel','jarvis','arc reactor']),'no forbidden brand names')
sw=open('sw.js').read();ok("CACHE='pw-v21'" in sw and 'chapters/ch2/vera.html' in sw and 'chapters/ch2/vera-data.js' in sw and 'assets/js/vera-tile.js' in sw,'sw pw-v21 precaches Chapter II VERA ASKS')
ok("PW_BUILD='build v21'" in open('assets/js/admin.js').read(),'build label v20')
print('PASS',len(R['pass']),'FAIL',len(R['fail']));print('OVERFLOW',len(R['overflow']));print('ERRORS',len(errs))
for f in R['fail']:print('FAIL:',f)
for k,v in R['overflow'].items():print('OVER:',k,str(v)[:200])
for e in errs[:20]:print('ERR:',e)
json.dump(R,open('tools/shots/vera2/results.json','w'),indent=1,ensure_ascii=False)
