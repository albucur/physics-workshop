"""v22 patch test: static intro gate, hub giants line + labels on top, no old outside-the-book label, PICK YOUR TOOLS chapter/topic tabs +
cross-chapter toolbelt + single scroller, VECTOR chip, ellipse MATH TOOL + drag cues, LITE one-card DEEP CODE preview. 3 sizes. Run from site root."""
import subprocess,time,os,sys,json,re
from playwright.sync_api import sync_playwright
PORT=8850;B=f'http://localhost:{PORT}/'
SH='/workspace/v22-shots';os.makedirs(SH,exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
DONE="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}}}}))"
# static: no old outside-the-book label anywhere outside .git
hits=subprocess.run("grep -rIil 'not in the boo[k]' --exclude-dir=.git .",shell=True,capture_output=True,text=True).stdout.split()
ok(not hits,f'no old outside-the-book label anywhere ({hits})')
ok('BONUS' not in open('assets/js/sourcecode.js').read(),'BONUS label stripped (v33)')
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' and 'audio' not in m.text.lower() else None)
   def shot(n,full=False):
     try:pg.screenshot(path=f'{SH}/{n}-{sz}.png',full_page=full,timeout=60000)
     except Exception as e:errs.append(sz+' shot '+n+' '+str(e)[:80])
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   # ---- 6 static intro gate
   pg.goto(B);pg.wait_for_timeout(1200)
   ok(pg.locator('#intro.gated').count()==1,f'{sz} intro opens static (gated)')
   ok(pg.locator('#iengage').is_visible() and pg.locator('#ijump').is_visible(),f'{sz} gate shows ENGAGE + JUMP TO WORKSHOP')
   ok(not pg.locator('#iskip').is_visible(),f'{sz} skip hidden on the gate')
   ok(pg.evaluate("PW_INTRO.now()")==0,f'{sz} nothing plays before ENGAGE')
   shot('intro-gate');over('intro-gate')
   pg.click('#ijump');pg.wait_for_timeout(600);ok(pg.locator('#intro').count()==0 and pg.evaluate("window.PW_INTRO_DONE")=='jump',f'{sz} JUMP goes straight to the Workshop')
   pg.goto(B+'?intro=on');pg.wait_for_timeout(800);pg.evaluate('PW_INTRO.engage()');pg.wait_for_timeout(1500)  # v26: the gate button plays the teaser (tools/test_teaser.py); the coded intro stays as the offline fallback
   ok(pg.locator('#intro.gated').count()==0 and pg.evaluate("PW_INTRO.now()")>0.8,f'{sz} ENGAGE starts the intro')
   ok(pg.locator('#isound').inner_text().strip()=='♪ SOUND ON' and pg.evaluate("!(JSON.parse(localStorage.getItem('pw.ui.v1')||'{}').muted)"),f'{sz} ENGAGE turns sound ON')
   ok(pg.locator('#iskip').is_visible(),f'{sz} SKIP visible during playback')
   if sz=='land':shot('intro-playing')
   pg.click('#iskip');pg.wait_for_timeout(600);ok(pg.locator('#intro').count()==0 and pg.evaluate("window.PW_INTRO_DONE")=='skip',f'{sz} SKIP still works during playback')
   # ---- 3/4 hub
   sub=pg.inner_text('.sub');ok('Eight systems' in sub and 'Twenty-six giants' in sub and 'shoulders' in sub,f'{sz} hub line: {sub}')
   g=pg.evaluate("""[...document.querySelectorAll('.slot')].map(s=>{const l=s.querySelector('.lab').getBoundingClientRect(),i=s.querySelector('.icw svg').getBoundingClientRect(),f=s.querySelector('.ft').getBoundingClientRect(),r=s.getBoundingClientRect();
      return {lab:l.bottom<=i.top+0.5,top:l.top-r.top<40,foot:i.bottom<=f.top+0.5||f.height===0,inb:i.bottom<=r.bottom}})""")
   ok(len(g)==8 and all(x['lab'] and x['top'] and x['foot'] and x['inb'] for x in g),f'{sz} tile labels on top, icons never cut into text {g if not all(x["lab"] and x["top"] and x["foot"] for x in g) else ""}')
   shot('hub',True);over('hub')
   pg.evaluate(DONE);pg.goto(B+'?intro=off');pg.wait_for_timeout(400);shot('hub-done',True)
   # ---- 1/2 PICK YOUR TOOLS
   pg.goto(B+'chapters/ch5/vera.html');pg.wait_for_timeout(500)
   iid=pg.evaluate("PW_VERA.data.items.find(i=>i.fmt==='tools'&&i.cards.length>=2).id")
   pg.evaluate(f"PW_VERA.start(PW_VERA.data.items.find(i=>i.id==='{iid}').tier,7,['{iid}'])");pg.wait_for_timeout(300)
   nt=pg.locator('.va-chtab').count();ok(nt==5,f'{sz} {nt} chapter tabs')
   vis=pg.evaluate("[...document.querySelectorAll('.va-deck .dk')].filter(d=>d.offsetParent!==null).map(d=>d.dataset.ch)")
   ok(vis==['5'],f'{sz} one chapter on screen at a time ({vis})')
   ok(pg.locator('.va-chtab.on').get_attribute('data-ch')=='5',f'{sz} opens on the checkride chapter')
   ok(pg.locator('.va-tptab').count()>=2,f'{sz} topic tabs shown')
   pg.locator('.va-deck .dk[data-ch="5"] .va-card').first.click()
   pg.click('.va-chtab[data-ch="1"]');pg.wait_for_timeout(100)
   ok(pg.evaluate("[...document.querySelectorAll('.va-deck .dk')].filter(d=>d.offsetParent!==null).map(d=>d.dataset.ch)")==['1'],f'{sz} switch to chapter I')
   pg.locator('.va-deck .dk[data-ch="1"] .va-card').nth(1).click();pg.click('.va-chtab[data-ch="3"]');pg.locator('.va-deck .dk[data-ch="3"] .va-card').first.click()
   b5=pg.locator('.va-chtab[data-ch="5"] .n').inner_text();b1=pg.locator('.va-chtab[data-ch="1"] .n').inner_text()
   ok(b5=='1' and b1=='1' and pg.locator('.va-pill').count()==3 and 'TOOLBELT · 3' in pg.inner_text('.va-picked'),f'{sz} selections tracked across chapters (badges {b1},{b5}, pills {pg.locator(".va-pill").count()})')
   tp=pg.locator('.va-tptab').nth(1);tn=tp.inner_text();tp.click();pg.wait_for_timeout(80)
   vt=pg.evaluate("[...document.querySelectorAll('.va-deck .dtp')].filter(d=>d.offsetParent!==null).map(d=>d.dataset.tp)")
   ok(vt==[tn] or len(vt)==1,f'{sz} topic tab filters ({tn} -> {vt})')
   pg.locator('.va-tptab').first.click()
   sc=pg.evaluate("""(()=>{const bad=[];document.querySelectorAll('.va-part, .va-part *, .va-main, .va-run').forEach(e=>{const cs=getComputedStyle(e);if(/(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+2)bad.push(e.className)});return bad})()""")
   ok(not sc,f'{sz} no inner vertical scroller in PICK YOUR TOOLS ({sc})')
   pg.locator('.va-picked').scroll_into_view_if_needed();pg.locator('.va-part').first.scroll_into_view_if_needed();shot('pick-tools');shot('pick-tools-full',True);over('pick-tools')
   pg.locator('.va-pill').first.click();ok(pg.locator('.va-pill').count()==2,f'{sz} tapping a pill removes the pick')
   pg.evaluate("document.querySelectorAll('.va-card.on').forEach(x=>x.classList.remove('on'))");pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(300)
   ok(pg.evaluate("PW_VERA.state().items[0].parts[0].ok")==True,f'{sz} right tools still accepted')
   ok(pg.locator('.va-chtabs:visible').count()==0 and pg.evaluate("[...document.querySelectorAll('.va-deck .dk')].every(d=>d.offsetParent!==null)"),f'{sz} after lock: tabs gone, chosen cards from all chapters shown')
   if sz=='land':shot('pick-tools-locked',True)
   # ---- 8/9/7 Law card chips + tools
   pg.goto(B+'?intro=off');pg.evaluate("sessionStorage.setItem('pw.admin','1');localStorage.setItem('pw.scmode','lite')")
   vid=pg.evaluate("""(()=>{return null})()""")
   pg.goto(B+'source/index.html#kepler1');pg.wait_for_timeout(600)
   ok(pg.locator('#sc-body .chip.tool[data-tool="ellipse"]').count()==1,f'{sz} kepler1 has the ELLIPSE tool chip')
   pg.click('#sc-body .chip.tool[data-tool="ellipse"]');pg.wait_for_timeout(300)
   ok(pg.locator('#sc-tool[data-tool="ellipse"] .cue').is_visible() and 'Drag' in pg.inner_text('#sc-tool .cue'),f'{sz} ellipse pop-up has a drag cue')
   v0=pg.inner_text('#sc-tool .val');bb=pg.locator('#sc-tool .ellsv .hp').bounding_box()
   pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);pg.mouse.down();sv=pg.locator('#sc-tool .ellsv').bounding_box();pg.mouse.move(sv['x']+sv['width']*0.15,sv['y']+sv['height']*0.7,steps=6);pg.mouse.up();pg.wait_for_timeout(100)
   v1=pg.inner_text('#sc-tool .val');ok(v1!=v0 and '= 2.00 = 2a' in v1,f'{sz} dragging the planet changes r1/r2, sum stays 2a ({v1})')
   bb=pg.locator('#sc-tool .ellsv .hf').bounding_box();pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);pg.mouse.down();pg.mouse.move(sv['x']+sv['width']*0.2,bb['y']+bb['height']/2,steps=5);pg.mouse.up();pg.wait_for_timeout(100)
   e1=pg.evaluate("document.getElementById('sc-tool')._get().e");ok(e1>0.6,f'{sz} dragging the empty focus stretches the ellipse (e={e1:.2f})')
   pg.locator('#sc-tool .ellsv').scroll_into_view_if_needed();shot('ellipse-tool');over('ellipse-tool')
   pg.evaluate("PW_SCX.closeTool()")
   # VECTOR chip on a vector card
   cid=pg.evaluate("PW_SC.find(c=>PW_SCX.toolsOf(c,PW_SCX.eqOf(c)).includes('vec')&&c.ch<=5).id")
   pg.evaluate(f"PW_VAULT.hide();PW_VAULT.show(PW_SC.find(c=>c.id==='{cid}'))");pg.wait_for_timeout(300)
   ch=pg.locator('#sc-body .chip.tool[data-tool="vec"]');ok(ch.count()==1 and ch.inner_text().startswith('VECTOR'),f'{sz} vector chip reads VECTOR ({cid}: {ch.inner_text() if ch.count() else None})')
   if sz=='land':shot('law-vector-chip')
   ch.click();pg.wait_for_timeout(300);ok(pg.locator('#sc-tool .vecsv .vt').text_content()=='v' and 'Drag' in pg.inner_text('#sc-tool .cue'),f'{sz} v stays inside the VECTOR pop-up; drag cue shown')
   if sz=='land':shot('vector-tool')
   pg.evaluate("PW_SCX.closeTool()")
   for t in ['sin','ln']:
     pg.evaluate(f"PW_SCX.mathTool('{t}')");pg.wait_for_timeout(200);ok(pg.locator('#sc-tool .cue').is_visible() and 'Drag' in pg.inner_text('#sc-tool .cue'),f'{sz} {t} pop-up has a drag cue')
     if sz in('land','port'):shot(t+'-tool')
     pg.evaluate("PW_SCX.closeTool()")
   # ---- 10 LITE one-card DEEP CODE preview
   did=pg.evaluate("PW_SC.find(c=>c.eqFull&&c.eq).id")
   pg.evaluate(f"PW_VAULT.hide();PW_VAULT.show(PW_SC.find(c=>c.id==='{did}'))");pg.wait_for_timeout(300)
   ok(pg.locator('#sc-body .deepbtn').count()==1 and pg.locator('#sc-body .eq.deep').count()==0,f'{sz} LITE card shows the in-card DEEP CODE button ({did})')
   shot('lite-card')
   pg.click('#sc-body .deepbtn');pg.wait_for_timeout(300)
   ok(pg.locator('#sc-body .eq.deep').count()==1 and pg.locator('#sc-body .peekbar').count()==1 and pg.evaluate("PW_SCX.scMode()")=='lite',f'{sz} button opens this card in DEEP CODE; switch stays LITE')
   ok(pg.locator('.sc-mode button[data-m="lite"].on').count()>=1,f'{sz} the page switch still says LITE')
   shot('deep-preview')
   pg.click('#sc-body .peekback');pg.wait_for_timeout(250)
   ok(pg.locator('#sc-body .deepbtn').count()==1 and pg.locator('#sc-body .eq.deep').count()==0,f'{sz} BACK returns to the LITE card')
   pg.click('#sc-body .deepbtn');pg.wait_for_timeout(200);pg.click('#sc-x');pg.wait_for_timeout(250)
   ok(pg.locator('#sc-detail.on').count()==1 and pg.locator('#sc-body .deepbtn').count()==1,f'{sz} closing the DEEP preview returns to the LITE card (not out of the card)')
   shot('lite-returned')
   pg.click('#sc-x');pg.wait_for_timeout(200);ok(pg.locator('#sc-detail.on').count()==0,f'{sz} second close leaves the card')
   # lesson tab too (sctab)
   pg.goto(B+'chapters/ch4/f1/index.html#code');pg.wait_for_timeout(600)
   lc=pg.evaluate("(()=>{const cs=PW_SC.filter(c=>c.ch===4&&c.sub===1&&c.eqFull);return cs.length?cs[0].id:null})()")
   if lc:
     pg.evaluate(f"PW_SCTAB.show(PW_SC.find(c=>c.id==='{lc}'))");pg.wait_for_timeout(300);pg.click('#sc-body .deepbtn');pg.wait_for_timeout(200)
     ok(pg.locator('#sc-body .peekbar').count()==1,f'{sz} lesson tab: DEEP preview opens');pg.keyboard.press('Escape');pg.wait_for_timeout(200)
     ok(pg.locator('#sc-detail.on').count()==1 and pg.locator('#sc-body .deepbtn').count()==1,f'{sz} lesson tab: Escape returns to LITE card')
   ctx.close()
  br.close()
finally:
 srv.terminate()
print(json.dumps({'pass':len(R['pass']),'fail':R['fail'],'overflow':R['overflow'],'errors':errs[:20]},indent=1,ensure_ascii=False))
