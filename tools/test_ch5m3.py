"""Chapter V M3 (v17) test: V.4 The Bookbinder, V.5 The Field Becomes a Wave, the Chapter V wrap (chapter done, hub right arm, 13 archive records),
the V.2 Field Test copper-total fix and the VECTOR math tool. 3 sizes. Run from site/."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8836;B=f'http://localhost:{PORT}/'
os.makedirs('tools/shots/ch5m3',exist_ok=True)
OV=open('tools/overflow.js').read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,m):(R['pass'] if c else R['fail']).append(m)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
CODES={4:5,5:5}
PROG={'ch':{1:{'built':True,'subs':{2:True,3:True,4:True}},2:{'subs':{1:True,2:True,3:True,4:True}},3:{'subs':{1:True,2:True,3:True,4:True,5:True,6:True}},4:{'subs':{1:True,2:True,3:True,4:True,5:True}},5:{'subs':{1:True,2:True,3:True}}}}
STROKES="""(flip)=>{const I=PW_INDUCT;let t=I.state.last?I.state.last.t:0;for(let c=0;c<40&&I.charge()<100&&I.state.run;c++){for(let k=1;k<=16;k++){t+=16.7;I.drag(k*0.5,t)}if(flip)I.flip(true);for(let k=15;k>=0;k--){t+=16.7;I.drag(k*0.5,t)}I.flip(false)}return [I.charge(),I.state.t]}"""
RECS=['cavendish','backwards','overreach','stolen','boredLecture','absent1','gadgets','diary','gravityCold','coinBattery','maxwellSchool','smasherTeaser','units5']
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   shot=lambda n,full=False:pg.screenshot(path=f'tools/shots/ch5m3/{n}-{sz}.png',full_page=full)
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   def holo(k):
     pg.wait_for_timeout(500);ok(pg.locator('#sc-holo').count()==1,f'{sz} V.{k} LAW DECRYPTED hologram on win');shot(f'f{k}-holo');over(f'f{k}-holo')
     if pg.locator('#sc-file').count():pg.click('#sc-file');pg.wait_for_timeout(1200)
   pg.goto(B);pg.wait_for_timeout(400)
   if pg.locator('#intro').count():pg.evaluate("PW_INTRO.finish('skip')");pg.wait_for_timeout(400)
   pg.evaluate(f"localStorage.clear();localStorage.setItem('pw.v1',{json.dumps(json.dumps(PROG))})")
   pg.goto(B+'chapters/ch5/index.html');pg.wait_for_timeout(500)
   ok(pg.locator('a.sub.play').count()==5,f'{sz} picker: 5 playable files');shot('picker',True);over('picker')
   # V.2 Field Test copper-total fix
   pg.goto(B+'chapters/ch5/f2/index.html#field');pg.wait_for_timeout(600)
   pg.evaluate("PW_FT52.set('left',0.25);PW_FT52.set('right',0.25);PW_FT52.set('legs',1.5)")
   val=pg.evaluate("[...document.querySelectorAll('#ft-root label')][2].querySelector('.val').textContent");hd=pg.inner_text('#ft-root .readout')
   ok(val!='1.50 mm²' and 'BUDGET FULL' in hd and '3.60' in hd and abs(pg.evaluate('PW_FT52.used()')-3.6)<0.01,f'{sz} V.2 FT capped slider shows the capped value ({val} | {hd})');shot('f2-ft-cap');over('f2-ft-cap')
   for k in (4,5):
     pg.goto(B+f'chapters/ch5/f{k}/index.html');pg.wait_for_timeout(700)
     labs=[t.split('\n')[0].strip() for t in pg.locator('nav.tabs .tab').all_inner_texts()]
     ok(labs==['1 · STORY','2 · TOY','3 · SOURCE CODE','4 · FIELD TEST','5 · PATCH NOTES'],f'{sz} V.{k} tab order {labs}')
     n=pg.locator('#panels .panel').count();ok(n>=8,f'{sz} V.{k} story panels {n}')
     pg.evaluate("document.querySelectorAll('#panels img').forEach(i=>i.loading='eager')");pg.wait_for_timeout(1200)
     ok(pg.evaluate("[...document.querySelectorAll('#panels img')].every(i=>i.complete&&i.naturalWidth>0)"),f'{sz} V.{k} all story art loads')
     shot(f'f{k}-story');over(f'f{k}-story')
     pg.click('[data-s=code]');pg.wait_for_timeout(300);ok(pg.locator('#code-cards .sc-card.locked').count()==CODES[k],f'{sz} V.{k} {CODES[k]} cards ENCRYPTED before win')
     pg.click('[data-s=toy]');pg.wait_for_timeout(300);shot(f'f{k}-toy');over(f'f{k}-toy')
     if k==4:
       ok(pg.locator('.rotate-hint').is_visible()==(sz=='port'),f'{sz} V.4 rotate hint only in portrait')
       pg.evaluate('PW_INDUCT.start()');pg.evaluate('PW_INDUCT.drag(0,0)');r=pg.evaluate(f'({STROKES})(false)')
       ok(r[0]<5,f'{sz} V.4 symmetric strokes without FLIP: net ≈ 0 ({r[0]:.2f}% after 20 s)')
       ok(not pg.evaluate('PW_INDUCT.passed()[0]'),f'{sz} V.4 M1 fails without FLIP')
       pg.evaluate('PW_INDUCT.start()');pg.evaluate('PW_INDUCT.drag(0,100000)');r=pg.evaluate(f'({STROKES})(true)')
       ok(r[0]>=100 and r[1]<=15 and pg.evaluate('PW_INDUCT.passed()[0]'),f'{sz} V.4 M1 full with FLIP in {r[1]:.1f} s');shot('f4-m1');over('f4-m1')
       pg.evaluate('PW_INDUCT.go(1)');pg.wait_for_timeout(200)
       pg.evaluate("PW_INDUCT.wind('long')");pg.evaluate('PW_INDUCT.start()');pg.evaluate('PW_INDUCT.drag(0,200000)');r=pg.evaluate(f'({STROKES})(true)')
       ok(r[0]<100 and not pg.evaluate('PW_INDUCT.passed()[1]'),f'{sz} V.4 one long coil cannot fill in 12 s ({r[0]:.0f}%)')
       t=pg.evaluate("PW_INDUCT.test()");pg.evaluate("PW_INDUCT.wind('eight')");t2=pg.evaluate("PW_INDUCT.test()");ok(t['g']==0.35 and t2['g']==1.5,f'{sz} V.4 tests: long ×0.35, eight ×1.5')
       pg.evaluate('PW_INDUCT.start()');pg.evaluate('PW_INDUCT.drag(0,300000)');r=pg.evaluate(f'({STROKES})(true)')
       ok(r[0]>=100 and r[1]<=12,f'{sz} V.4 eight joined coils fill in {r[1]:.1f} s');shot('f4-m2');over('f4-m2')
       ok(pg.evaluate('PW_INDUCT.won()') and pg.evaluate('PW_INDUCT.stars()')==3,f'{sz} V.4 won, 3 stars');holo(4)
       # real two-pointer play on land: magnet drag + FLIP pad via touch
       pg.click('[data-s=field]');pg.wait_for_timeout(200)
       ok(not pg.evaluate("PW_FT54.valence('X',1)")['ok'] and pg.evaluate("PW_FT54.valence('X',2)")['ok'] and pg.evaluate("PW_FT54.valence('Y',3)")['ok'],f'{sz} V.4 FT charges X=2, Y=3')
       pg.evaluate('PW_FT54.timer(110)');r=pg.evaluate('PW_FT54.plate()');ok(not r['ok'] and 'Half the time' in pg.inner_text('#ft-root'),f'{sz} V.4 FT 2× timer: too thick + Vera hint')
       pg.evaluate('PW_FT54.timer(55)');r=pg.evaluate('PW_FT54.plate()');ok(r['ok'] and abs(r['g']-2.0)<0.05 and pg.evaluate('PW_FT54.stars()')==3,f'{sz} V.4 FT 55 min → {r["g"]} g, 3 stars')
       shot('f4-field');over('f4-field')
     if k==5:
       v=pg.evaluate('PW_TUNE.voice()');hum=[s for s in (0.92,1.0,1.07) if abs(s-v)>1e-6][0]
       r=pg.evaluate(f'PW_TUNE.dial({hum})');pg.wait_for_timeout(2300);ok(r['amp']>0.9 and not pg.evaluate('PW_TUNE.locked()') and 'carrier only' in pg.inner_text('#tune-root'),f'{sz} V.5 hum station: carrier only')
       r=pg.evaluate(f'PW_TUNE.dial({v}+0.03)');ok(r['amp']<0.3,f'{sz} V.5 off-peak signal weak ({r["amp"]:.2f})')
       pg.evaluate(f'PW_TUNE.dial({v}+0.002)');pg.wait_for_timeout(2400);ok(pg.evaluate('PW_TUNE.locked()') and 'GLOVE STICKY' in pg.inner_text('#tune-root'),f'{sz} V.5 voice locked, message shown');shot('f5-m1');over('f5-m1')
       ok(pg.evaluate('PW_TUNE.battery()')>=30,f'{sz} V.5 battery left ≥ 30 s')
       pg.evaluate('PW_TUNE.go(1)');pg.wait_for_timeout(200)
       ok(not pg.evaluate('PW_TUNE.pick(80,10)')['ok'],f'{sz} V.5 80 pF + 10 mH is off target')
       r=pg.evaluate('PW_TUNE.pick(10,10)');ok(r['ok'] and abs(r['T']-1.987)<0.01 and 'heat' in pg.inner_text('#tune-root'),f'{sz} V.5 10 pF + 10 mH on time but leaky')
       pg.wait_for_timeout(600);shot('f5-m2');over('f5-m2')
       r=pg.evaluate('PW_TUNE.pick(80,1.25)');ok(r['ok'] and r['decay']<0.2,f'{sz} V.5 best pair 80 pF + 1.25 mH')
       ok(pg.evaluate('PW_TUNE.won()') and pg.evaluate('PW_TUNE.stars()')==3,f'{sz} V.5 won, 3 stars');holo(5)
       pg.click('[data-s=field]');pg.wait_for_timeout(200)
       ok(not pg.evaluate('PW_FT55.forecast(1.28)')['ok'] and pg.evaluate('PW_FT55.forecast(2.56)')['ok'],f'{sz} V.5 FT one-way forecast fails, round trip passes')
       pg.evaluate('PW_FT55.gate(1.0,0.08)');ok(not pg.evaluate('PW_FT55.ping()')['caught'],f'{sz} V.5 FT wrong gate misses')
       pg.evaluate('PW_FT55.gate(2.0,1.0)');r=pg.evaluate('PW_FT55.ping()');ok(r['caught'] and not r['narrow'],f'{sz} V.5 FT wide gate: caught but too wide')
       pg.evaluate('PW_FT55.gate(2.52,0.08)');ok(pg.evaluate('PW_FT55.ping()')['narrow'],f'{sz} V.5 FT narrow gate catches the echo')
       r=[pg.evaluate(f"PW_FT55.speed('{x}',{v})") for x,v in (('a',300000),('b',0.341),('c',200000))]
       ok([x['label'] for x in r]==['radio / light','sound','an electromagnetic wave slowed by the cable'] and all(x['ok'] for x in r),f'{sz} V.5 FT three pulses identified')
       ok(pg.evaluate('PW_FT55.stars()')==3,f'{sz} V.5 FT 3 stars');shot('f5-field');over('f5-field')
     pg.wait_for_timeout(200);pg.click('[data-s=code]');pg.wait_for_timeout(300)
     ok(pg.locator('#code-cards button.sc-card').count()==CODES[k] and pg.locator('#code-cards .sc-card.locked').count()==0,f'{sz} V.{k} cards unlocked after win');shot(f'f{k}-code',True);over(f'f{k}-code')
     pg.click('[data-s=patch]');pg.wait_for_timeout(200);ok('ONLINE' in pg.inner_text('#part-state'),f'{sz} V.{k} part card ONLINE')
     if k==5:
       ok(pg.locator('#chapter-done').is_visible() and 'CHAPTER V COMPLETE' in pg.inner_text('#chapter-done'),f'{sz} V.5 CHAPTER V COMPLETE box shown')
       pg.locator('#chapter-done').scroll_into_view_if_needed();pg.wait_for_timeout(200);shot('f5-wrap');over('f5-wrap')
     shot(f'f{k}-patch',True);over(f'f{k}-patch')
   ok(pg.evaluate('PW_STORE.chapterDone(5)'),f'{sz} chapterDone(5) after all five')
   pg.goto(B+'index.html?x=2');pg.wait_for_timeout(600)
   if pg.locator('#intro').count():pg.evaluate("PW_INTRO.finish('skip')");pg.wait_for_timeout(400)
   ok('bt' in (pg.get_attribute('#suit .z[data-z=armR]','class') or ''),f'{sz} hub: right arm lit (Chapter V built)');shot('hub');over('hub')
   pg.goto(B+'archive/index.html');pg.wait_for_timeout(400)
   n=pg.evaluate(f"{json.dumps(RECS)}.filter(i=>document.querySelector('a.rec[href*=\"id='+i+'\"]')).length");ok(n==13,f'{sz} archive: 13 Chapter V records open ({n})')
   ok('self-taught genius' not in pg.inner_text('body'),f'{sz} archive: old Faraday placeholder row replaced');shot('archive',True);over('archive')
   for rid in ('diary','gravityCold','coinBattery','maxwellSchool','smasherTeaser','units5'):
     pg.goto(B+f'archive/record.html?id={rid}');pg.wait_for_timeout(500);ok(pg.locator('img').count()>0 and pg.evaluate("[...document.images].every(i=>i.complete&&i.naturalWidth>0)"),f'{sz} record {rid} opens with art');over('rec-'+rid)
   # VECTOR tool
   pg.goto(B+'source/index.html');pg.wait_for_timeout(600);pg.evaluate("PW_SCX.setScMode('lite')")
   vc=pg.evaluate("PW_SC.filter(c=>PW_SCX.toolsOf(c,PW_SCX.eqOf(c)).includes('vec')).map(c=>c.id)")
   ok(all(i in vc for i in ('newton2','newton3','gravity','recoil','coulomb','oersted','ampere','precession')) and not any(i in vc for i in ('pitch','volt','ohm','entropy','boyle')),f'{sz} VECTOR auto-attached to {len(vc)} vector cards, not to scalar ones')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='newton2'))");pg.wait_for_timeout(300)
   ok(pg.locator('#sc-body .chip.tool[data-tool=vec]').count()==1,f'{sz} LITE newton2 has the VECTOR chip')
   pg.click('#sc-body .chip.tool[data-tool=vec]');pg.wait_for_timeout(400)
   ok(pg.locator('#sc-tool[data-tool=vec] .vecsv').count()==2 and pg.locator('#sc-tool .katex-error').count()==0,f'{sz} VECTOR tool: two interactive diagrams, no KaTeX errors')
   t0=pg.inner_text('#sc-tool .v1v');b=pg.locator('#sc-tool .v1').bounding_box()
   pg.mouse.move(b['x']+b['width']*0.2,b['y']+b['height']*0.2);pg.mouse.down();pg.mouse.move(b['x']+b['width']*0.15,b['y']+b['height']*0.3,steps=4);pg.mouse.up()
   t1=pg.inner_text('#sc-tool .v1v');ok(t1!=t0 and 'angle' in t1 and 'x part -' in t1,f'{sz} VECTOR drag the tip: size, angle, x/y parts update ({t1})')
   b=pg.locator('#sc-tool .v2').bounding_box();pg.evaluate("document.getElementById('sc-tool')._set(null,[220,150],[290,150])");s0=pg.inner_text('#sc-tool .v2v')
   ok('sizes add' in s0,f'{sz} VECTOR tip-to-tail: same direction, sizes add ({s0})')
   pg.mouse.move(b['x']+b['width']*290/300,b['y']+b['height']*0.5);pg.mouse.down();pg.mouse.move(b['x']+b['width']*220/300,b['y']+b['height']*0.2,steps=4);pg.mouse.up()
   s1=pg.inner_text('#sc-tool .v2v');ok(s1!=s0 and 'sizes add' not in s1,f'{sz} VECTOR drag B: resultant changes ({s1})')
   ok(pg.locator('#sc-tool .deepv').count()==0,f'{sz} VECTOR LITE: no ∇ note');shot('vector-lite');over('vector-lite')
   pg.evaluate("PW_SCX.closeTool();PW_SCX.setScMode('deep');PW_VAULT.show(PW_SC.find(c=>c.id==='maxwell'))");pg.wait_for_timeout(400)
   ok(pg.locator('#sc-body .katex-error').count()==0 and pg.locator('#sc-body .chip.tool[data-tool=vec]').count()==1 and pg.locator('#sc-body .chip.op[data-op=cu]').count()==1,f'{sz} DEEP maxwell: four equations, ∇× key, VECTOR chip')
   pg.click('#sc-body .chip[data-k=E]');pg.wait_for_timeout(200);ok(pg.locator('#sc-body .symmsg .vlink').count()==1,f'{sz} DEEP: tapping E offers the vector explainer')
   pg.click('#sc-body .symmsg .vlink');pg.wait_for_timeout(300);ok(pg.locator('#sc-tool[data-tool=vec] .deepv').count()==1,f'{sz} VECTOR DEEP: ∇·/∇× note shown');shot('vector-deep');over('vector-deep')
   pg.evaluate("PW_SCX.closeTool();PW_VAULT.show(PW_SC.find(c=>c.id==='entropy'))");pg.wait_for_timeout(200);ok(pg.locator('#sc-body .chip.tool[data-tool=vec]').count()==0,f'{sz} scalar card (entropy): no VECTOR chip')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='gravity'))");pg.wait_for_timeout(300)
   tv=pg.locator('#sc-body .eq .t-vec');ok(tv.count()>=1,f'{sz} DEEP gravity: r̂ is tappable');
   if tv.count():
     tv.first.click(force=True);pg.wait_for_timeout(300);ok(pg.locator('#sc-tool[data-tool=vec]').count()==1 or pg.locator('#sc-body .symmsg .vlink').count()==1,f'{sz} tap r̂ in the equation: VECTOR (or its symbol with the vector link)')
   pg.evaluate("PW_SCX.closeTool&&PW_SCX.closeTool();PW_SCX.setScMode('lite')")
   ctx.close()
  br.close()
finally:srv.terminate()
sw=open('sw.js').read();ok("CACHE='pw-v18'" in sw and "[1,2,3,4,5].flatMap" in sw,'sw pw-v18 precaches all five Chapter V files')
for k in (1,2,3,4,5):
  for f in ('index.html','story.js','toys.js','field.js'):ok(os.path.exists(f'chapters/ch5/f{k}/{f}'),f'exists ch5/f{k}/{f}')
ok("PW_BUILD='build v18'" in open('assets/js/admin.js').read(),'build label v17')
R['errors']=errs;json.dump(R,open('tools/shots/ch5m3/results.json','w'),indent=1,ensure_ascii=False)
print('PASS',len(R['pass']),'FAIL',len(R['fail']));[print('FAIL',f) for f in R['fail']]
print('OVERFLOW',json.dumps(R['overflow'],ensure_ascii=False)[:2500]);print('ERR',errs[:10])
