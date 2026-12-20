
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  pg=br.new_page(viewport={'width':1024,'height':768},device_scale_factor=2)
  pg.goto('file:///workspace/teaser-build/checkride-intro/gravity-well.html?manual=1');pg.evaluate('GW.ready');pg.evaluate('GW.renderAt(9.6)');pg.screenshot(path='/workspace/teaser-build/verify/gw43.png');br.close()
