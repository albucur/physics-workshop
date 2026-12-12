"""build-ch5 M1: LITE / DEEP CODE switch test (vault + lesson SOURCE CODE tab), hub button order. Run from site/."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8825;B=f'http://localhost:{PORT}/'
os.makedirs('tools/shots/m1',exist_ok=True)
OV=open('tools/overflow.js').read()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[],'overflow':{},'ext':[]};errs=[]
def ok(c,m):(R['pass'] if c else R['fail']).append(m)
SIZES={'land':(1366,1024),'land-s':(1024,768),'port':(768,1024)}
PROG=json.dumps({'ch':{str(n):{'built':True,'subs':{str(k):True for k in range(1,6)}} for n in range(1,5)}})
SWEEP="""()=>{const X=PW_SCX,out=[];const body=document.getElementById('sc-body');
 for(const c of PW_SC){if(!c.eq)continue;X.detail(c,body);const eq=body.querySelector('.eq');
  out.push({id:c.id,err:body.querySelectorAll('.katex-error').length,chips:body.querySelectorAll('.chip[data-k]').length,ops:body.querySelectorAll('.chip.op').length,
   deep:!!body.querySelector('.deepnote'),same:!!body.querySelector('.samenote'),
   missing:[...eq.querySelectorAll('[class*="s-"]')].map(e=>[...e.classList].find(x=>x.indexOf('s-')===0)).filter(Boolean).map(x=>x.slice(2)).filter(k=>!body.querySelector('.chip[data-k="'+k+'"]'))})}
 return out}"""
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=True);pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   pg.on('request',lambda r:R['ext'].append(r.url) if not r.url.startswith(B) and not r.url.startswith('data:') else None)
   shot=lambda n,full=False:pg.screenshot(path=f'tools/shots/m1/{n}-{sz}.png',full_page=full)
   def over(n):
     r=pg.evaluate(OV)
     if r:R['overflow'][n+'@'+sz]=r
   pg.goto(B+'source/index.html');pg.evaluate(f"localStorage.clear();localStorage.setItem('pw.v1',{json.dumps(PROG)})");pg.reload();pg.wait_for_timeout(700)
   # default LITE
   ok(pg.locator('.sc-mode').count()==1,f'{sz} vault has one switch')
   ok(pg.locator('.sc-mode button').all_inner_texts()==['LITE','DEEP CODE'],f'{sz} switch labels LITE / DEEP CODE')
   ok(pg.get_attribute('.sc-mode','data-mode')=='lite' and pg.get_attribute('.sc-mode button[data-m=lite]','aria-pressed')=='true',f'{sz} default is LITE')
   ok(pg.evaluate("document.querySelector('.sc-mode').getBoundingClientRect().top<document.querySelector('#filters').getBoundingClientRect().top"),f'{sz} switch sits above the filters')
   ok(pg.locator('.sc-card.deepc').count()==0 and pg.locator('#cards .o-d').count()==0,f'{sz} LITE cards show simple equations')
   shot('vault-lite');over('vault-lite')
   bad=pg.evaluate("[...document.querySelectorAll('#cards .ce')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.closest('.sc-card').dataset.id)");ok(not bad,f'{sz} LITE card equations fit {bad}')
   sw=pg.evaluate(SWEEP);ok(all(x['err']==0 for x in sw),f'{sz} LITE: no KaTeX errors');ok(all(not x['missing'] for x in sw),f'{sz} LITE: every symbol has a chip')
   ok(all(x['ops']==0 and not x['deep'] for x in sw),f'{sz} LITE: no symbol key / deep notes')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='newton2'))");pg.wait_for_timeout(300)
   ok(pg.locator('#sc-body .deepbtn').count()==1 and 'SEE THIS CARD IN' in pg.inner_text('#sc-body'),f'{sz} LITE detail offers the in-card DEEP CODE button (v22)')
   shot('detail-newton2-lite');over('detail-lite');pg.evaluate("PW_VAULT.hide()")
   # flip to DEEP
   pg.click('.sc-mode button[data-m=deep]');pg.wait_for_timeout(500)
   ok(pg.evaluate("localStorage.getItem('pw.scmode')")=='deep' and pg.get_attribute('.sc-mode','data-mode')=='deep',f'{sz} DEEP stored + switch state')
   nd=pg.evaluate("[...document.querySelectorAll('#cards .sc-card:not(.locked)')].filter(d=>(PW_SC.find(c=>c.id===d.dataset.id)||{}).eqFull).length");ok(pg.locator('.sc-card.deepc').count()==nd and nd>=23,f'{sz} DEEP marks {nd} unlocked cards (of '+str(pg.evaluate("PW_SC.filter(c=>c.eqFull).length"))+' with a DEEP form)')
   bad=pg.evaluate("[...document.querySelectorAll('#cards .ce')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.closest('.sc-card').dataset.id)");ok(not bad,f'{sz} DEEP card equations fit {bad}')
   shot('vault-deep');over('vault-deep')
   sw=pg.evaluate(SWEEP);ok(all(x['err']==0 for x in sw),f'{sz} DEEP: no KaTeX errors {[x["id"] for x in sw if x["err"]]}')
   ok(all(not x['missing'] for x in sw),f'{sz} DEEP: every symbol has a chip {[(x["id"],x["missing"]) for x in sw if x["missing"]]}')
   ok(all(x['deep']==(x['id'] in pg.evaluate("PW_SC.filter(c=>c.eqFull).map(c=>c.id)")) for x in sw),f'{sz} DEEP note exactly on eqFull cards')
   ok(all(x['same'] for x in sw if not x['deep']),f'{sz} DEEP: other cards say "same in both"')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='newton2'))");pg.wait_for_timeout(300)
   ok(pg.locator('#sc-body .eq .o-d').count()>=2,f'{sz} DEEP newton2 shows dp/dt')
   pg.click('#sc-body .chip.op[data-op=d]');ok('tiny change' in pg.inner_text('#sc-body .symmsg'),f'{sz} symbol-key chip explains d')
   pg.locator('#sc-body .eq .o-d').first.click();ok('tiny change' in pg.inner_text('#sc-body .symmsg') and pg.locator('#sc-body .eq .o-d.on-sym').count()>=1,f'{sz} tapping d in the equation explains it')
   pg.locator('#sc-body .eq .s-p').first.click();ok('momentum' in pg.inner_text('#sc-body .symmsg'),f'{sz} tapping p (symFull) explains momentum')
   shot('detail-newton2-deep');over('detail-deep')
   for cid,op in [('gravity','dv'),('stefan','i'),('pitch','p'),('secondlaw','oi')]:
     pg.evaluate(f"PW_VAULT.show(PW_SC.find(c=>c.id==='{cid}'))");pg.wait_for_timeout(250)
     ok(pg.locator(f'#sc-body .chip.op[data-op={op}]').count()==1,f'{sz} {cid} symbol key has {op}')
     sc=pg.evaluate("(()=>{const d=document.querySelector('#sc-body .dbody');d.scrollTop=1e5;return d.scrollTop>0||d.scrollHeight<=d.clientHeight+1})()");ok(sc,f'{sz} {cid} detail scrolls')
     shot(f'detail-{cid}-deep');over(f'detail-{cid}')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='density'))");pg.wait_for_timeout(250);ok('Same in LITE' in pg.inner_text('#sc-body'),f'{sz} density says same in both')
   # flip while detail open
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='freefall'))");pg.evaluate("PW_SCX.setScMode('lite')");pg.wait_for_timeout(250)
   ok(pg.locator('#sc-body .eq .o-d').count()==0,f'{sz} open detail re-renders on switch');pg.evaluate("PW_SCX.setScMode('deep')");pg.evaluate("PW_VAULT.hide()")
   # ---- math tools on every card where the function appears (LITE + DEEP)
   for mode in ['lite','deep']:
     pg.evaluate(f"PW_SCX.setScMode('{mode}')");pg.wait_for_timeout(200)
     tl=pg.evaluate("Object.fromEntries(PW_SC.filter(c=>c.eq).map(c=>[c.id,PW_SCX.toolsOf(c,PW_SCX.eqOf(c))]))")
     for cid,t in [('slope','sin'),('refraction','sin'),('thinfilm','sin'),('polar','cos'),('rainbow','tan'),('rocket','ln'),('entropy','ln')]:
       ok(t in tl[cid],f'{sz} {mode}: {cid} gets the {t} tool {tl[cid]}')
     ok(tl['newton2']==['vec'] and not tl['density'],f'{sz} {mode}: no stray tools (newton2 only VECTOR, density none)')
     chips=pg.evaluate("(()=>{const b=document.getElementById('sc-body'),o={};for(const c of PW_SC){if(!c.eq)continue;PW_SCX.detail(c,b);o[c.id]=[...b.querySelectorAll('.chip.tool')].map(x=>x.dataset.tool)}return o})()")
     ok(all(chips[k]==v for k,v in tl.items()),f'{sz} {mode}: chips match detection')
   pg.evaluate("PW_SCX.setScMode('lite')")
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='polar'))");pg.wait_for_timeout(200);pg.click('#sc-body .chip.tool[data-tool=cos]');pg.wait_for_timeout(200)
   ok(pg.get_attribute('#sc-tool','data-tool')=='cos' and pg.locator('#sc-tool line.adj.dim').count()==0 and pg.locator('#sc-tool line.opp.dim').count()==1,f'{sz} cos tool highlights adjacent + hypotenuse')
   ok('cos' in pg.inner_text('#sc-tool .val'),f'{sz} cos value line');shot('tool-cos');over('tool-cos');pg.click('#sc-tool .btn')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='rainbow'))");pg.wait_for_timeout(200);pg.locator('#sc-body .eq .t-tan').first.click();pg.wait_for_timeout(200)
   ok(pg.get_attribute('#sc-tool','data-tool')=='tan' and pg.locator('#sc-tool line.hyp.dim').count()==1,f'{sz} tapping tan in the equation opens the tan tool');shot('tool-tan');over('tool-tan');pg.click('#sc-tool .btn')
   pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='rocket'))");pg.wait_for_timeout(200);pg.click('#sc-body .chip.tool[data-tool=ln]');pg.wait_for_timeout(300)
   ok(pg.get_attribute('#sc-tool','data-tool')=='ln' and pg.locator('#sc-tool .prow').count()==4,f'{sz} ln tool with 4 key properties')
   v0=pg.inner_text('#sc-tool .val');b=pg.locator('#sc-tool svg').bounding_box()
   pg.mouse.move(b['x']+b['width']*0.30,b['y']+b['height']*0.62);pg.mouse.down();pg.mouse.move(b['x']+b['width']*0.85,b['y']+b['height']*0.40,steps=5);pg.mouse.up();v1=pg.inner_text('#sc-tool .val')
   ok(v1!=v0,f'{sz} dragging on the ln graph moves the point ({v0!r} -> {v1!r})')
   mir=pg.evaluate("(()=>{const q=s=>document.querySelector('#sc-tool '+s);return [+q('.pt').getAttribute('cx'),+q('.pt').getAttribute('cy'),+q('.qd').getAttribute('cx'),+q('.qd').getAttribute('cy')]})()")
   ok(abs((mir[0]-105)-(195-mir[3]))<0.6 and abs((195-mir[1])-(mir[2]-105))<0.6,f'{sz} e^x point mirrors the ln point across y=x {mir}')
   shot('tool-ln');over('tool-ln');pg.click('#sc-tool .btn')
   pg.evaluate("PW_SCX.setScMode('deep')");pg.evaluate("PW_VAULT.show(PW_SC.find(c=>c.id==='entropy'))");pg.wait_for_timeout(200);pg.locator('#sc-body .eq .t-ln').first.click();pg.wait_for_timeout(200)
   ok(pg.get_attribute('#sc-tool','data-tool')=='ln',f'{sz} DEEP: tapping ln in S = k ln W opens the ln tool');pg.click('#sc-tool .btn');pg.evaluate("PW_VAULT.hide()")
   # lesson tab shares state
   pg.goto(B+'chapters/ch3/f1/index.html#code');pg.wait_for_timeout(900)
   ok(pg.is_visible('#s-code .sc-mode') and pg.get_attribute('#s-code .sc-mode','data-mode')=='deep',f'{sz} lesson tab switch remembers DEEP')
   ok(pg.locator('#code-cards .sc-card.deepc').count()>=1,f'{sz} lesson tab cards in DEEP')
   shot('tab-deep');over('tab-deep')
   pg.click('#s-code .sc-mode button[data-m=lite]');pg.wait_for_timeout(300)
   ok(pg.locator('#code-cards .sc-card.deepc').count()==0,f'{sz} lesson tab back to LITE');shot('tab-lite');over('tab-lite')
   pg.goto(B+'source/index.html');pg.wait_for_timeout(600);ok(pg.get_attribute('.sc-mode','data-mode')=='lite',f'{sz} vault picks up LITE from the tab')
   # hub order
   pg.goto(B);pg.wait_for_timeout(500)
   if pg.locator('#intro').count():pg.evaluate("PW_INTRO.finish('skip')");pg.wait_for_timeout(500)
   hrefs=pg.evaluate("[...document.querySelectorAll('a.arch')].map(a=>a.getAttribute('href'))");ok(hrefs==['source/index.html','archive/index.html'],f'{sz} hub: SOURCE CODE above LAB ARCHIVE {hrefs}')
   pg.locator('a.arch.src').scroll_into_view_if_needed();shot('hub-buttons');over('hub')
   ctx.close()
  br.close()
finally:srv.terminate()
R['errors']=errs;R['ext']=sorted(set(R['ext']))
json.dump(R,open('tools/shots/m1/results.json','w'),indent=1)
print('PASS',len(R['pass']),'FAIL',len(R['fail']));[print('FAIL',f) for f in R['fail']]
print('OVERFLOW',json.dumps(R['overflow'])[:1500]);print('ERR',errs[:10]);print('EXT',R['ext'][:10])
