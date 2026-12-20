
import os,time
from playwright.sync_api import sync_playwright
out='/workspace/teaser-build/clips/gwframes';os.makedirs(out,exist_ok=True)
with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  pg=br.new_page(viewport={'width':1280,'height':720})
  pg.goto('file:///workspace/teaser-build/checkride-intro/gravity-well.html?manual=1');pg.evaluate('GW.ready')
  N=int(21.0*30)
  for f in range(N):
    pg.evaluate('GW.renderAt(%f)'%(f/30));pg.screenshot(path=f'{out}/f{f:04d}.png')
  br.close()
print('done')
