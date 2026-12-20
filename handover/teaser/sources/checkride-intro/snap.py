
import sys,time,os,subprocess
from playwright.sync_api import sync_playwright
ts=[float(x) for x in sys.argv[1].split(',')]
out=sys.argv[2]; os.makedirs(out,exist_ok=True)
with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  pg=br.new_page(viewport={'width':1280,'height':720})
  errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('console:'+m.text) if m.type=='error' else None)
  t0=time.time();pg.goto('file:///workspace/teaser-build/checkride-intro/gravity-well.html?manual=1');pg.evaluate('GW.ready');print('ready',round(time.time()-t0,2))
  for t in ts:
    a=time.time();pg.evaluate('GW.renderAt(%f)'%t);pg.screenshot(path=f'{out}/t{t:05.2f}.png');print(t,round(time.time()-a,3))
  print('errs',errs);br.close()
