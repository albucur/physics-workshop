
import subprocess,time,sys,os,json
sys.argv=['x'];exec(open('/workspace/teaser-build/work/rec36.py').read().split('SEG=[]')[0])
SEG=[]
exec('class R:'+open('/workspace/teaser-build/work/rec36.py').read().split('class R:')[1].split('try:')[0])
VERA="(()=>{const s=JSON.parse(localStorage.getItem('pw.v1'));s.ch[8].subs={1:1,2:1,3:1,4:1,5:1,6:1,7:1,8:1};s.ch[8].vera={tiers:{moon:{runs:1,best:5,cleared:true,perfect:true},mars:{runs:1,best:4,cleared:true,perfect:true}}};localStorage.setItem('pw.v1',JSON.stringify(s))})()"
marks=[]
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  r=R(br,'act5b');r.pg.goto(B+'index.html?intro=off');r.pg.evaluate(ALL);r.pg.evaluate(VERA)
  r.pg.goto(B+'chapters/ch8/vera.html');r.pg.wait_for_timeout(1500)
  print('ready',r.pg.evaluate("!!document.querySelector('.va-tier[data-t=earth].open')"))
  r.pg.evaluate("void(document.querySelector('.va-tier[data-t=earth]').onclick=()=>PW_VERA.start('earth',7,['C8E6','C8E1']))")
  r.pg.evaluate("(()=>{const e=document.querySelector('.va-tiers');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-150)})()");r.pg.wait_for_timeout(400)
  r.pg.mouse.move(300,650);r.mx,r.my=300,650
  t=lambda:time.time()-r.t0
  a=t()
  r.move(*[(b['x']+b['width']/2,b['y']+b['height']/2) for b in [r.pg.locator('.va-tier[data-t=moon]').bounding_box()]][0],0.6);r.wait(0.3)
  b=r.pg.locator('.va-tier[data-t=mars]').bounding_box();r.move(b['x']+b['width']/2,b['y']+b['height']/2,0.5);r.wait(0.3)
  r.clickel('.va-tier[data-t=earth]',0.5);r.wait(0.5);marks.append((a,t()))
  r.pg.evaluate("(()=>{const e=document.querySelector('.va-deck')||document.querySelector('.va-part');window.scrollTo(0,e.closest('.va-part').getBoundingClientRect().top+scrollY-20)})()");r.wait(0.5)
  a=t()
  for ch in ['3','6','8']:
    r.clickel('.va-chtab[data-ch="%s"]'%ch,0.45);r.wait(0.35)
  r.clickel('.va-card[data-id="massdefect"]',0.5);r.wait(0.35)
  r.clickel('.va-card[data-id="fusion"]',0.5);r.wait(0.7)
  r.clickel('#va-go',0.5);r.wait(0.9);marks.append((a,t()))
  r.pg.evaluate("PW_VERA.autoPart(true)");r.wait(0.3);r.pg.click('#va-next');r.wait(0.6)
  r.pg.evaluate("(()=>{const e=document.querySelector('.va-predict');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-60)})()");r.wait(0.4)
  a=t()
  r.clickel('.va-predict .va-opt[data-i="1"]',0.6);r.wait(0.3)
  r.clickel('#va-go',0.5);r.wait(0.3)
  r.pg.evaluate("(()=>{const e=document.querySelector('.va-sim');window.scrollTo({top:e.getBoundingClientRect().top+scrollY-200,behavior:'smooth'})})()")
  r.wait(3.6);marks.append((a,t()))
  r.pg.evaluate("PW_VERA.autoPart(true)");r.wait(0.4);r.pg.click('#va-next');r.wait(0.2);r.pg.evaluate('window.scrollTo(0,0)')
  a=t();r.move(900,500,0.5);r.wait(2.6);marks.append((a,t()))
  print('stamp',r.pg.evaluate("!!document.querySelector('.va-stamp')"))
  r.mark();r.done();br.close()
finally: srv.kill()
SEG[0]['marks']=marks;SEG[0]['video']=str(SEG[0]['video'])
print(json.dumps(SEG,default=str));json.dump(SEG,open('/workspace/teaser-build/clips/act5b-segs.json','w'),default=str)
