"""Chapter V M2 lesson test (kept as a regression in v17): V.1 Sparks & Fluids, V.2 Frog Legs & the Pile, V.3 The Compass Twitch.
Hub tile, picker, tabs, story art, toys (all missions via hooks), Field Tests, SOURCE CODE cards, archive records, overflow, precache list. Run from site/."""
import subprocess,time,os,sys,json,re
from playwright.sync_api import sync_playwright
PORT=8835;B=f'http://localhost:{PORT}/'
os.makedirs('tools/shots/ch5m2',exist_ok=True)
OV=open('tools/overflow.js').read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,m):(R['pass'] if c else R['fail']).append(m)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
CODES={1:5,2:5,3:4};STORY={1:9,2:9,3:None}
AUTOTAP="window.__at=setInterval(()=>{const s=PW_MOTOR.state;if(!s.run||s.stalled)return;const t=PW_MOTOR.nextFlipIn();let j=s.flip;while(90+180*j<=s.phi)j++;if(s.pend!=null&&!s.tapped[s.pend])PW_MOTOR.tap();else if(t<25&&!s.tapped[j])PW_MOTOR.tap()},2)"
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   shot=lambda n,full=False:pg.screenshot(path=f'tools/shots/ch5m2/{n}-{sz}.png',full_page=full)
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   def holo(k):
     pg.wait_for_timeout(500);ok(pg.locator('#sc-holo').count()==1,f'{sz} V.{k} LAW DECRYPTED hologram on win');shot(f'f{k}-holo');over(f'f{k}-holo')
     if pg.locator('#sc-file').count():pg.click('#sc-file');pg.wait_for_timeout(1200)
   pg.goto(B);pg.wait_for_timeout(400)
   if pg.locator('#intro').count():pg.evaluate("PW_INTRO.finish('skip')");pg.wait_for_timeout(400)
   pg.evaluate("localStorage.clear();localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:true,2:true,3:true,4:true}},3:{subs:{1:true,2:true,3:true,4:true,5:true,6:true}},4:{subs:{1:true,2:true,3:true,4:true,5:true}}}}))")
   pg.goto(B+'index.html?x=1');pg.wait_for_timeout(500)
   if pg.locator('#intro').count():pg.evaluate("PW_INTRO.finish('skip')");pg.wait_for_timeout(400)
   ok(pg.locator('.slot.open').count()==5,f'{sz} hub: 5 chapters open');shot('hub');over('hub')
   pg.goto(B+'chapters/ch5/index.html');pg.wait_for_timeout(500)
   ok(pg.locator('a.sub.play').count()==5 and pg.locator('a.sub.soon').count()==0,f'{sz} picker: V.1–V.5 all playable (v17)');shot('picker',True);over('picker')
   ok(pg.evaluate("[...document.images].every(i=>i.complete&&i.naturalWidth>0)"),f'{sz} picker images load')
   for k in (1,2,3):
     pg.goto(B+f'chapters/ch5/f{k}/index.html');pg.wait_for_timeout(700)
     labs=[t.split('\n')[0].strip() for t in pg.locator('nav.tabs .tab').all_inner_texts()]
     ok(labs==['1 · STORY','2 · TOY','3 · SOURCE CODE','4 · FIELD TEST','5 · PATCH NOTES'],f'{sz} V.{k} tab order {labs}')
     n=pg.locator('#panels .panel').count();ok(n>=8,f'{sz} V.{k} story panels {n}')
     pg.evaluate("window.scrollTo(0,1e6)");pg.wait_for_timeout(600);pg.evaluate("document.querySelectorAll('#panels img').forEach(i=>i.loading='eager')");pg.wait_for_timeout(800)
     ok(pg.evaluate("[...document.querySelectorAll('#panels img')].every(i=>i.complete&&i.naturalWidth>0)"),f'{sz} V.{k} all story art loads')
     pg.evaluate("window.scrollTo(0,0)");shot(f'f{k}-story');over(f'f{k}-story')
     pg.click('[data-s=code]');pg.wait_for_timeout(300);ok(pg.locator('#code-cards .sc-card.locked').count()==CODES[k],f'{sz} V.{k} {CODES[k]} cards ENCRYPTED before win')
     pg.click('[data-s=toy]');pg.wait_for_timeout(300);shot(f'f{k}-toy');over(f'f{k}-toy')
     if k==1:
       ok(pg.evaluate('PW_COULOMB.setN(2)')['pass']==False,f'{sz} V.1 cannot lock n before measuring')
       for d in (3,7,15):pg.evaluate(f'PW_COULOMB.measure({d})')
       ok(pg.evaluate('PW_COULOMB.readings()')==0 and pg.evaluate('PW_COULOMB.measure(9)') is None,f'{sz} V.1 three readings then empty')
       ok(not pg.evaluate('PW_COULOMB.setN(1.0)')['pass'],f'{sz} V.1 n=1 misses');ok(pg.evaluate('PW_COULOMB.setN(2.0)')['pass'],f'{sz} V.1 n=2 passes')
       pg.evaluate('PW_COULOMB.go(1)');ok(not pg.evaluate('PW_COULOMB.predict(4,40*5/4)')['pass'],f'{sz} V.1 linear guess at 4 cm fails')
       ok(pg.evaluate('PW_COULOMB.predict(4,62.5)')['pass'] and pg.evaluate('PW_COULOMB.predict(12,6.94)')['pass'],f'{sz} V.1 predictions 62.5° and 6.9° pass')
       pg.evaluate('PW_COULOMB.go(2)');shot('f1-m3');over('f1-m3')
       r=[pg.evaluate(f"PW_COULOMB.act('{a}')") for a in ('near','on','away')];ok(r[-1]['leaves']==0 and 'walked back' in r[-1]['msg'],f'{sz} V.1 rod away while grounded: collapse + explanation')
       pg.evaluate('PW_COULOMB.reset3()');r=[pg.evaluate(f"PW_COULOMB.act('{a}')") for a in ('near','on','off','away')];ok(r[-1]['done'] and r[-1]['leaves']>0,f'{sz} V.1 hands-off charge: leaves + (vitreous)')
       ok(pg.evaluate('PW_COULOMB.won()') and pg.evaluate('PW_COULOMB.stars()')==3,f'{sz} V.1 won, 3 stars');holo(1)
       pg.click('[data-s=field]');pg.wait_for_timeout(200)
       res=[pg.evaluate(f'(PW_FT51.set({b},{d}),PW_FT51.load({b}))') for b,d in ((1,2.0),(2,8.0),(3,2.67))];ok(all(x['ok'] for x in res) and pg.evaluate('PW_FT51.stars()')==3,f'{sz} V.1 FT three balls float, 3 stars')
       ok(pg.evaluate('(PW_FT51.set(2,6),PW_FT51.load(2))')['state']=='low',f'{sz} V.1 FT 0.005 N at 6 cm: too low')
       shot('f1-field');over('f1-field')
     if k==2:
       pg.evaluate('PW_PILE.cells(6);PW_PILE.gauge(0.10)');r=pg.evaluate('PW_PILE.connect()');ok(r['state']=='LIT' and abs(r['I']-0.349)<0.002 and r['copper']==1,f'{sz} V.2 6 cells + 0.10 mm²: 0.349 A, copper 1/5 {r}')
       shot('f2-m1');over('f2-m1')
       pg.evaluate('PW_PILE.go(1)');I=pg.evaluate('PW_PILE.bench(6)');ok(abs(I-1.0)<=0.021,f'{sz} V.2 bench 6 V → {I} A');pg.evaluate('PW_PILE.bench(12)');pg.evaluate('PW_PILE.bench(3)')
       ok(pg.evaluate('PW_PILE.bench(9)') is None,f'{sz} V.2 three bench readings only')
       ok(not pg.evaluate('PW_PILE.setR(7)')['pass'] and pg.evaluate('PW_PILE.setR(6.0)')['pass'],f'{sz} V.2 resistance 6.0 Ω')
       ok(not pg.evaluate('PW_PILE.predict(0.5)')['pass'] and pg.evaluate('PW_PILE.predict(1.0)')['pass'],f'{sz} V.2 rewound coil: same 1.0 A')
       ok(pg.evaluate('PW_PILE.won()') and pg.evaluate('PW_PILE.stars()')==3,f'{sz} V.2 won, 3 stars');holo(2);shot('f2-m2');over('f2-m2')
       pg.evaluate('PW_PILE.go(0);PW_PILE.cells(6);PW_PILE.gauge(0.25)');ok(pg.evaluate('PW_PILE.connect()')['state']=='BURNOUT',f'{sz} V.2 6 cells + 0.25: BURNOUT')
       pg.evaluate('PW_PILE.cells(5);PW_PILE.gauge(0.10)');ok(pg.evaluate('PW_PILE.connect()')['state']=='DIM',f'{sz} V.2 5 cells + 0.10: DIM')
       pg.click('[data-s=field]');pg.wait_for_timeout(200)
       r=pg.evaluate('PW_FT52.test()');ok(not r['ok'] and 'left' in r['hot'],f'{sz} V.2 FT start: left wire HOT, not ok')
       for l,a in (('right',0.25),('left',0.25),('legs',0.41)):pg.evaluate(f"PW_FT52.set('{l}',{a})")
       pg.evaluate('PW_FT52.forecast(2.85)');r=pg.evaluate('PW_FT52.test()');ok(r['ok'] and pg.evaluate('PW_FT52.stars()')==3,f'{sz} V.2 FT all limbs ≥ 2.85 A, 3 stars {r}')
       pg.evaluate("PW_FT52.set('legs',1.5)");ok(pg.evaluate('PW_FT52.used()')<=3.6001,f'{sz} V.2 FT copper budget capped')
       shot('f2-field');over('f2-field')
     if k==3:
       if sz=='land':
         pg.evaluate(AUTOTAP)
         for L in (0,1,2):
           pg.evaluate(f'PW_MOTOR.go({L});PW_MOTOR.start({L})');t0=time.time()
           while time.time()-t0<40 and not pg.evaluate(f'PW_MOTOR.passed()[{L}]'):pg.wait_for_timeout(500)
           ok(pg.evaluate(f'PW_MOTOR.passed()[{L}]'),f'{sz} V.3 level {L+1} held ({time.time()-t0:.0f}s, {pg.evaluate("PW_MOTOR.accuracy()")}% on beat)')
           if L==2:shot('f3-l3')
         pg.evaluate('clearInterval(window.__at)')
         ok(pg.evaluate('PW_MOTOR.won()') and pg.evaluate('PW_MOTOR.stars()')==3,f'{sz} V.3 won, 3 stars ({pg.evaluate("PW_MOTOR.accuracy()")}%)');holo(3)
       else:
         pg.evaluate('PW_MOTOR.go(0);PW_MOTOR.start(0)');pg.wait_for_timeout(4500);ok(pg.evaluate('PW_MOTOR.stalled()'),f'{sz} V.3 no taps: STALL');shot('f3-stall');over('f3-stall')
         pg.evaluate('PW_STORE.sub(5,3)');pg.reload();pg.wait_for_timeout(700)
       r=pg.evaluate("PW_MOTOR.go(0),PW_MOTOR.start(0),PW_MOTOR.tap()");ok(r['grade'] in ('off','early','late','on'),f'{sz} V.3 tap graded')
       pg.click('[data-s=field]');pg.wait_for_timeout(200)
       x0=pg.evaluate('PW_FT53.state.x0');d=pg.evaluate('PW_FT53.state.dir')
       th=pg.evaluate(f'PW_FT53.theta({x0})');ok(abs(th-21.8)<0.05,f'{sz} V.3 FT 21.8° straight above ({th:.2f})')
       lo,hi=(x0-1,x0+1) if 1<=x0<=9 else ((x0+1,x0+1.5) if x0<1 else (x0-1.5,x0-1));a=pg.evaluate(f'PW_FT53.read({lo})');b=pg.evaluate(f'PW_FT53.read({hi})');ok(a['side']==b['side'] and abs(pg.evaluate(f'PW_FT53.theta({x0}+1)')-4.6)<0.1,f'{sz} V.3 FT same side both sides, 4.6° at 1 m')
       pg.evaluate(f'PW_FT53.read({x0})');r=pg.evaluate(f"PW_FT53.mark({x0+0.1},'{d}')");ok(r['ok'] and pg.evaluate('PW_FT53.stars()')==3,f'{sz} V.3 FT found the cable, 3 stars')
       shot('f3-field');over('f3-field')
     pg.wait_for_timeout(200);pg.click('[data-s=code]');pg.wait_for_timeout(300)
     ok(pg.locator('#code-cards button.sc-card').count()==CODES[k] and pg.locator('#code-cards .sc-card.locked').count()==0,f'{sz} V.{k} cards unlocked after win');shot(f'f{k}-code',True);over(f'f{k}-code')
     pg.click('[data-s=patch]');pg.wait_for_timeout(200);ok('ONLINE' in pg.inner_text('#part-state'),f'{sz} V.{k} part card ONLINE');shot(f'f{k}-patch',True);over(f'f{k}-patch')
     ok(pg.evaluate(f'!!PW_STORE.chapter(5).subs[{k}]'),f'{sz} V.{k} saved in ch[5].subs')
   ok(not pg.evaluate('PW_STORE.chapterDone(5)'),f'{sz} Chapter V not complete with 3 of 5')
   pg.goto(B+'archive/index.html');pg.wait_for_timeout(400)
   n=pg.evaluate("['cavendish','backwards','overreach','stolen','boredLecture','absent1','gadgets'].filter(i=>document.querySelector('a.rec[href*=\"'+i+'\"]')).length");ok(n==7,f'{sz} archive: 7 Chapter V records open ({n})');shot('archive',True);over('archive')
   for rid in ('cavendish','stolen','gadgets'):
     pg.goto(B+f'archive/record.html?id={rid}');pg.wait_for_timeout(500);ok(pg.locator('img').count()>0 and pg.evaluate("[...document.images].every(i=>i.complete&&i.naturalWidth>0)"),f'{sz} record {rid} opens with art');over('rec-'+rid)
   pg.goto(B+'source/index.html');pg.wait_for_timeout(500);ok(pg.locator('#cards .sc-card[data-id=coulomb]:not(.locked)').count()==1,f'{sz} vault: coulomb decrypted');
   pg.click('#filters button[data-t=Electricity]');pg.wait_for_timeout(300);shot('vault-electricity');over('vault-electricity')
   pg.evaluate("PW_SCX.setScMode('deep');PW_VAULT.show(PW_SC.find(c=>c.id==='oersted'))");pg.wait_for_timeout(300);ok(pg.locator('#sc-body .katex-error').count()==0 and pg.locator('#sc-body .chip.op[data-op=oi]').count()==1,f'{sz} vault DEEP: Ampère loop law with ∮ key');shot('vault-oersted-deep');over('vault-oersted-deep')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='motor'))");pg.wait_for_timeout(200);ok(pg.locator('#sc-body .chip.tool[data-tool=sin]').count()==1,f'{sz} motor card gets the sin tool')
   ctx.close()
  br.close()
finally:srv.terminate()
sw=open('sw.js').read();ok("CACHE='pw-v23'" in sw and "chapters/ch5/f'+k" in sw and "assets/art/ch5/p'" in sw,'sw pw-v23 precaches Chapter V (f1–f3 + art)')
for k in (1,2,3):
  for f in ('index.html','story.js','toys.js','field.js'):ok(os.path.exists(f'chapters/ch5/f{k}/{f}'),f'exists ch5/f{k}/{f}')
ok(all(os.path.exists(f'assets/art/ch5/p{i}.jpg') for i in range(1,44)) and all(os.path.exists(f'assets/art/ch5/a{i}.jpg') for i in range(1,7)),'all precached ch5 art exists')
ok("PW_BUILD='build v23'" in open('assets/js/admin.js').read(),'build label v17')
R['errors']=errs;json.dump(R,open('tools/shots/ch5m2/results.json','w'),indent=1,ensure_ascii=False)
print('PASS',len(R['pass']),'FAIL',len(R['fail']));[print('FAIL',f) for f in R['fail']]
print('OVERFLOW',json.dumps(R['overflow'],ensure_ascii=False)[:2500]);print('ERR',errs[:10])
