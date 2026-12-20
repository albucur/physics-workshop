exec(open('scout.py').read().split("pages=sys.argv[1:]")[0])
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  ctx=br.new_context(viewport={'width':1280,'height':720});pg=ctx.new_page()
  pg.goto(B+'chapters/ch3/f6/index.html#toy');pg.wait_for_timeout(1500)
  pg.screenshot(path=OUT+'/c36-r1.png',full_page=True)
  # try to reach round 2 by search
  found=None
  import itertools
  for d in [x/100 for x in range(20,201,5)]:
    for L in [x/100 for x in range(50,301,10)]:
      pg.evaluate(f"PW_YOUNG.set({{d:{d},L:{L}}})")
      res=pg.evaluate("PW_YOUNG.measure()")
      if res['ok']: found=(d,L,res);break
    if found:break
  print('r1',found, pg.evaluate("PW_YOUNG.round()"))
  pg.wait_for_timeout(1200)
  print('after', pg.evaluate("PW_YOUNG.round()"))
  found=None
  for d in [x/100 for x in range(20,201,5)]:
      pg.evaluate(f"PW_YOUNG.set({{d:{d}}})")
      res=pg.evaluate("PW_YOUNG.measure()")
      if res['ok']: found=(d,res);break
  print('r2',found, pg.evaluate("PW_YOUNG.round()"))
  pg.wait_for_timeout(1200)
  pg.evaluate("PW_YOUNG.go(3)");pg.wait_for_timeout(500)
  print('now', pg.evaluate("PW_YOUNG.round()"), pg.evaluate("JSON.stringify(PW_YOUNG.state.done)"))
  pg.screenshot(path=OUT+'/c36-r3.png',full_page=True)
finally: srv.kill()
