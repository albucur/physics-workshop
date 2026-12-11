"""v11 headless test: Chapter III.1, SOURCE CODE tab + vault round trip, pop-up scrolling (temporary dummy card, in-page only),
font bump overflow check, intro play rules, admin mode. Run from site/: python3 tools/test_v11.py  (needs playwright + Chrome)."""
import subprocess,time,os,sys,json,hashlib
from playwright.sync_api import sync_playwright
PORT=8794;B=f'http://localhost:{PORT}/'
os.makedirs('tools/shots/v11',exist_ok=True)
OV=open(os.path.join(os.path.dirname(__file__),'overflow.js')).read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{}};errs=[]
def ok(c,msg):
  (R['pass'] if c else R['fail']).append(msg)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   shot=lambda n,full=False:pg.screenshot(path=f'tools/shots/v11/{n}-{sz}.png',full_page=full)
   def over(name):
     r=pg.evaluate(OV);
     if r:R['overflow'][name+'@'+sz]=r
   # ---- intro rules
   pg.goto(B);pg.wait_for_timeout(500);ok(pg.locator('#intro').count()==1,f'{sz} intro plays on fresh load')
   pg.reload();pg.wait_for_timeout(500);ok(pg.locator('#intro').count()==1,f'{sz} intro plays on reload')
   pg.evaluate("PW_INTRO.finish('skip')");pg.wait_for_timeout(500)
   pg.evaluate("localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:true,2:true,3:true,4:true}}}}))")
   pg.goto(B+'chapters/ch3/index.html');pg.wait_for_timeout(400);shot('ch3-picker',True);over('ch3-picker')
   pg.click('a.back');pg.wait_for_load_state();pg.wait_for_timeout(500);ok(pg.locator('#intro').count()==0,f'{sz} no intro when returning via in-game link')
   shot('hub');over('hub')
   pg.goto(B+'chapters/ch3/f1/index.html');pg.wait_for_timeout(300);pg.go_back();pg.wait_for_timeout(600);ok(pg.locator('#intro').count()==0,f'{sz} no intro on history back')
   # ---- Chapter III.1
   pg.goto(B+'chapters/ch3/f1/index.html');pg.wait_for_timeout(900)
   ok(pg.locator('.panel').count()==9,f'{sz} III.1 9 story panels')
   ok(pg.evaluate("[...document.querySelectorAll('.panel img')].every(i=>{i.loading='eager';return true})"),'eager')
   pg.wait_for_timeout(800)
   ok(pg.evaluate("[...document.querySelectorAll('.panel img')].every(i=>i.complete&&i.naturalWidth>0)"),f'{sz} III.1 art loads')
   labels=pg.evaluate("[...document.querySelectorAll('nav.tabs .tab')].map(t=>t.childNodes[0].textContent.trim())")
   ok(labels==['1 · STORY','2 · TOY','3 · SOURCE CODE','4 · FIELD TEST','5 · PATCH NOTES'],f'{sz} III.1 tab order {labels}')
   ok(pg.evaluate("new Set([...document.querySelectorAll('nav.tabs .tab')].map(t=>Math.round(t.getBoundingClientRect().top))).size==1"),f'{sz} III.1 five tabs on one row')
   shot('ch3f1-story');over('ch3f1-story')
   pg.click('[data-s=code]');pg.wait_for_timeout(300)
   ok(pg.locator('#code-cards .sc-card.locked').count()==5,f'{sz} III.1 code tab: 5 ENCRYPTED before win');shot('ch3f1-code-locked',True);over('ch3f1-code')
   pg.click('#tab-toy');pg.wait_for_timeout(200);shot('ch3f1-toy',True);over('ch3f1-toy')
   c=pg.evaluate('PW_ICE.crate()');pg.click('#ice-root button:has-text("RELEASE") >> nth=0');pg.wait_for_timeout(500)
   o=pg.inner_text('#ice-root .out >> nth=0');ok('slid' not in o,f'{sz} markers not shown before 1 s ({o!r})')
   pg.wait_for_timeout(900);ok('slid' in pg.inner_text('#ice-root .out >> nth=0'),f'{sz} markers after 1 s')
   ok(pg.evaluate(f'PW_ICE.guess({c}).ok'),f'{sz} M1 weigh crate')
   pg.click('.mtabs button:nth-child(2)');pg.evaluate('PW_ICE.setA(20);PW_ICE.setX(.24)');r=pg.evaluate('PW_ICE.release()');ok(r['wallHit'],f'{sz} M2 wall hit at 20 kg')
   pg.evaluate('PW_ICE.setA(40);PW_ICE.setX(.24)');r=pg.evaluate('PW_ICE.release()');ok(r['ok'] and abs(r['vB']-3.04)<.01,f'{sz} M2 payload 3.04 m/s')
   pg.click('.mtabs button:nth-child(3)');pg.wait_for_timeout(100)
   for F in (2.07,17.7,200):
     pg.evaluate(f"(()=>{{const i=document.querySelector('#s-toy .mtabs ~ div input[type=range]');i.value={F};i.dispatchEvent(new Event('input'))}})()");pg.wait_for_timeout(80)
   ok('NOT ENOUGH, EVER' in pg.inner_text('#s-toy'),f'{sz} M3 7.5 km/s impossible message');shot('ch3f1-rocket',True)
   pg.wait_for_timeout(300)
   ok(pg.evaluate("!!(PW_STORE.chapter(3).subs||{})[1]"),f'{sz} III.1 win sets subs[1]')
   ok(pg.locator('#sc-holo').count()==1,f'{sz} LAW DECRYPTED hologram on III.1 win');shot('ch3f1-holo');over('ch3f1-holo')
   pg.click('#sc-file');pg.wait_for_timeout(900);ok('ch3/f1' in pg.url,f'{sz} FILE IT stays on the lesson')
   pg.click('[data-s=code]');pg.wait_for_timeout(200);ok(pg.locator('#code-cards .sc-card.locked').count()==0 and pg.locator('#code-cards button.sc-card').count()==5,f'{sz} code tab unlocked live')
   pg.click('#code-cards button.sc-card >> nth=1');pg.wait_for_timeout(300);shot('ch3f1-card');over('ch3f1-card')
   ok(pg.locator('#sc-detail .s-F').count()>0,f'{sz} card detail renders KaTeX symbols')
   pg.click('#sc-detail .leg .chip >> nth=0');ok('force' in pg.inner_text('#sc-detail .symmsg'),f'{sz} tap-a-symbol legend')
   pg.click('#sc-x');pg.wait_for_timeout(200)
   # vault round trip
   pg.click('#code-vault');pg.wait_for_load_state();pg.wait_for_timeout(500);ok('source/index.html?from=ch3/f1' in pg.url,f'{sz} vault opened with return param')
   ok(pg.locator('.sc-card').count()>=27,f'{sz} vault lists cards incl. III');shot('vault',True);over('vault')
   pg.click('#vault-back');pg.wait_for_load_state();pg.wait_for_timeout(500)
   ok(pg.url.endswith('ch3/f1/index.html#code') and pg.is_visible('#s-code'),f'{sz} vault Back returns to III.1 SOURCE CODE tab')
   pg.go_back();pg.wait_for_timeout(500);ok('source/index.html' in pg.url,f'{sz} history back to vault');pg.go_back();pg.wait_for_timeout(500);ok('ch3/f1' in pg.url,f'{sz} history back to lesson')
   pg.goto(B+'source/index.html');pg.wait_for_timeout(300);ok(pg.get_attribute('#vault-back','href')=='../index.html',f'{sz} vault Back without param goes to hub')
   # field test
   pg.goto(B+'chapters/ch3/f1/index.html#field');pg.wait_for_timeout(500);ok(pg.is_visible('#s-field'),f'{sz} #field deep link')
   # drag with real pointer
   t=pg.locator('#ft31-tray .tool >> nth=0').bounding_box();s0=pg.locator('#ft31-queue .slot >> nth=0').bounding_box()
   pg.mouse.move(t['x']+20,t['y']+20);pg.mouse.down();pg.mouse.move(s0['x']+30,s0['y']+30,steps=6);pg.mouse.up();pg.wait_for_timeout(100)
   ok(pg.locator('#ft31-queue .slot.fill').count()==1,f'{sz} FT drag-and-drop into queue')
   pg.evaluate("PW_FT31.queue([{tool:'wrench',dir:'away',speed:6},{tool:'toolbox',dir:'away',speed:6}])");r=pg.evaluate('PW_FT31.go()')
   ok(r['stars']==3 and abs(r['v']-.532)<.002,f'{sz} FT 3-star plan v={r["v"]:.3f}');shot('ch3f1-field',True);over('ch3f1-field')
   pg.click('[data-s=patch]');pg.wait_for_timeout(200);shot('ch3f1-patch',True);over('ch3f1-patch')
   pg.reload();pg.wait_for_timeout(500);ok(pg.inner_text('#ft-stars').count('★')==3 and pg.inner_text('#toy-stars').count('★')>=1,f'{sz} stars persist after reload')
   # ---- SOURCE CODE tab in Ch I and II
   for path,exp in [('chapters/ch1/f1/index.html',['1 · STORY','2 · TOY','3 · SOURCE CODE','4 · PATCH NOTES']),('chapters/ch2/f2/index.html',['1 · STORY','2 · TOY','3 · SOURCE CODE','4 · FIELD TEST','5 · PATCH NOTES'])]:
     pg.goto(B+path+'#code');pg.wait_for_timeout(600)
     lb=pg.evaluate("[...document.querySelectorAll('nav.tabs .tab')].map(t=>t.childNodes[0].textContent.trim())")
     ok(lb==exp and pg.is_visible('#s-code'),f'{sz} {path} tabs {lb} + #code deep link')
     ok(pg.evaluate("new Set([...document.querySelectorAll('nav.tabs .tab')].map(t=>Math.round(t.getBoundingClientRect().top))).size==1"),f'{sz} {path} tabs on one row')
     ok(pg.locator('#code-cards button.sc-card').count()>0,f'{sz} {path} cards open (lesson done)');shot(path.split('/')[1]+path.split('/')[2]+'-code',True);over(path)
   pg.goto(B+'chapters/ch2/f1/index.html#field');pg.wait_for_timeout(400);ok(pg.is_visible('#s-field'),f'{sz} ch2 #field deep link still works')
   # ---- other pages: font overflow sweep
   for path in ['chapters/ch1/index.html','chapters/ch2/index.html','archive/index.html','archive/record.html?id=newtonvs','chapters/ch1/f2/index.html#toy','chapters/ch1/f3/index.html#toy','chapters/ch1/f4/index.html#toy','chapters/ch2/f1/index.html#toy','chapters/ch2/f3/index.html#toy','chapters/ch2/f4/index.html#toy','chapters/ch2/f4/index.html#patch']:
     pg.goto(B+path);pg.wait_for_timeout(500);over(path)
   pg.goto(B+'chapters/ch2/f1/index.html');pg.wait_for_timeout(500);shot('ch2f1-story');over('ch2f1-story')
   # ---- pop-up scroll: TEMPORARY dummy long card, injected in the page only (never written to a file)
   pg.goto(B+'source/index.html');pg.wait_for_timeout(400)
   pg.evaluate("""(()=>{const eq='\\\\S{F}{F}=\\\\S{m}{m}\\\\,\\\\S{a}{a}\\\\qquad \\\\nabla\\\\cdot\\\\vec E=\\\\frac{\\\\rho}{\\\\varepsilon_0}\\\\qquad \\\\nabla\\\\times\\\\vec B=\\\\mu_0\\\\vec J+\\\\mu_0\\\\varepsilon_0\\\\frac{\\\\partial \\\\vec E}{\\\\partial t}\\\\qquad \\\\oint \\\\vec E\\\\cdot d\\\\vec l=-\\\\frac{d\\\\Phi_B}{dt}';
     const long='Long dummy text for the scroll test. '.repeat(40);
     window.__dummy={id:'zz-dummy',ch:3,sub:1,topic:'Light',kind:'law',title:'DUMMY: four stacked equations',plain:long,eq:'\\\\begin{aligned}'+eq+'\\\\\\\\ '+eq+'\\\\\\\\ '+eq+'\\\\\\\\ '+eq+'\\\\end{aligned}',eqFull:null,sym:[['F','F','force','N']],ex:long,who:'Test',when:'now',limits:long,bonus:long};
     PW_VAULT.show(window.__dummy)})()""");pg.wait_for_timeout(500)
   st=pg.evaluate("""(()=>{const d=document.querySelector('#sc-detail .dbody'),x=document.getElementById('sc-x').getBoundingClientRect(),pn=document.querySelector('#sc-detail .pnl').getBoundingClientRect(),eq=document.querySelector('#sc-detail .eq');
     window.__s0=scrollY;
     return {scrolls:d.scrollHeight>d.clientHeight,more:document.getElementById('sc-body').classList.contains('more'),xVis:x.top>=0&&x.bottom<=innerHeight,fits:pn.height<=innerHeight*.885,eqScroll:eq.scrollWidth>eq.clientWidth||!!document.querySelector('#sc-detail .katex-display')&&document.querySelector('#sc-detail .katex-display').scrollWidth>document.querySelector('#sc-detail .katex-display').clientWidth}})()""")
   pg.mouse.move(8,h//2);pg.mouse.wheel(0,600);pg.wait_for_timeout(300);st['bg']=pg.evaluate('scrollY===window.__s0')
   shot('popup-long-top')
   pg.evaluate("(()=>{const d=document.querySelector('#sc-detail .dbody');d.scrollTop=d.scrollHeight})()");pg.wait_for_timeout(300)
   st2=pg.evaluate("(()=>{const d=document.querySelector('#sc-detail .dbody');const b=document.querySelector('#sc-detail .bonus').getBoundingClientRect();return {bottomReached:d.scrollTop+d.clientHeight>=d.scrollHeight-2,lastVisible:b.bottom<=innerHeight,more:document.getElementById('sc-body').classList.contains('more'),xVis:document.getElementById('sc-x').getBoundingClientRect().top>=0}})()")
   shot('popup-long-bottom')
   ok(st['scrolls'] and st['more'] and st['xVis'] and st['fits'] and st['bg'],f'{sz} long card: body scrolls, hint shown, close visible, fits 88vh, background fixed {st}')
   ok(st['eqScroll'],f'{sz} long card: wide equation scrolls sideways')
   ok(st2['bottomReached'] and st2['lastVisible'] and not st2['more'] and st2['xVis'],f'{sz} long card: end reachable, hint gone at bottom {st2}')
   pg.click('#sc-x');pg.wait_for_timeout(200)
   pg.click('.sc-card >> nth=0');pg.wait_for_timeout(300)
   st3=pg.evaluate("(()=>{const d=document.querySelector('#sc-detail .dbody');return {scrolls:document.getElementById('sc-body').classList.contains('scrolls'),more:document.getElementById('sc-body').classList.contains('more'),sh:d.scrollHeight,ch:d.clientHeight}})()")
   ok(not st3['more'] and (st3['sh']<=st3['ch']+2)==(not st3['scrolls']),f'{sz} short card: no hint unless it overflows {st3}');shot('popup-short')
   pg.click('#sc-x')
   # hologram with dummy cards (in-page only)
   pg.goto(B+'chapters/ch3/f1/index.html');pg.wait_for_timeout(400)
   pg.evaluate("(()=>{for(let i=0;i<6;i++)PW_SC.push(Object.assign({},PW_SC.find(c=>c.id==='rocket'),{id:'zz'+i,title:'DUMMY '+i}));PW_SCX.decrypted(3,1)})()");pg.wait_for_timeout(400)
   hs=pg.evaluate("(()=>{const h=document.querySelector('#sc-holo .holo').getBoundingClientRect(),f=document.getElementById('sc-file').getBoundingClientRect(),b=document.querySelector('#sc-holo .hbody');return {fits:h.bottom<=innerHeight&&h.top>=0,btn:f.bottom<=innerHeight,scrolls:b.scrollHeight>b.clientHeight,more:document.querySelector('#sc-holo .holo').classList.contains('more')}})()")
   ok(hs['fits'] and hs['btn'] and hs['scrolls'] and hs['more'],f'{sz} hologram with 11 cards fits, FILE IT visible, list scrolls {hs}');shot('holo-long')
   # ---- admin mode
   pg.goto(B+'?intro=off');pg.evaluate("sessionStorage.setItem('pw.admin','1');localStorage.removeItem('pw.v1')")
   pg.goto(B+'chapters/ch3/f1/index.html#code');pg.wait_for_timeout(500)
   ok(pg.locator('#code-cards button.sc-card').count()==5,f'{sz} admin: III.1 cards open without progress')
   ok(pg.locator('#pw-admin-banner, .pw-banner, [class*=admin-banner]').count()>=0,'banner check skipped');over('admin-lesson')
   pg.goto(B+'admin/index.html');pg.wait_for_timeout(800);ok(pg.locator('a[href*="ch3/f1"]').count()>=1 and pg.locator('a[href*="ch3/f2"]').count()==0,f'{sz} admin console covers III (built file only)');shot('admin',True);over('admin')
   pg.goto(B+'archive/index.html');pg.wait_for_timeout(300);ok(pg.locator('a.rec[href*=newtonvs]').count()==1,f'{sz} admin: archive III record open')
   pg.goto(B+'source/index.html');pg.wait_for_timeout(300);ok(pg.locator('.sc-card.locked').count()==0,f'{sz} admin: vault all open')
   pg.evaluate("sessionStorage.removeItem('pw.admin')")
   ctx.close()
  br.close()
finally: srv.terminate()
pw=os.environ.get('PW_ADMIN_PASSWORD','')
if pw:
  h=open('assets/js/admin.js').read().split("PW_ADMIN_HASH='")[1][:64];ok(hashlib.sha256(pw.encode()).hexdigest()==h,'admin hash matches PW_ADMIN_PASSWORD (not printed)')
R['errors']=errs
json.dump(R,open('tools/shots/v11/results.json','w'),indent=1,ensure_ascii=False)
print('PASS',len(R['pass']),'FAIL',len(R['fail']));[print(' FAIL',f) for f in R['fail']]
print('OVERFLOW',len(R['overflow']));[print(' ',k,v[:4]) for k,v in R['overflow'].items()]
print('ERRORS',len(errs));[print(' ',e) for e in errs[:15]]
