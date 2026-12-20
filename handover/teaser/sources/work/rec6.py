
import sys,time,json,math
src=open('/workspace/teaser-build/work/rec.py').read().split("which=sys.argv[1]")[0]
src=src.replace("PORT=8873","PORT=8875").replace("SEG=[]","SEG=[]")
exec(src)
DOORJS="""(()=>{const s=PW_DEMON.sim,med=PW_DEMON.median();let want=false,bad=false;
for(const m of s.mols){const ke=m.vx*m.vx+m.vy*m.vy,hot=ke>med;const dx=m.x-450;
if(Math.abs(dx)<34&&m.y>146&&m.y<284){const toward=(dx<0&&m.vx>0)||(dx>0&&m.vx<0);if(!toward)continue;
if((hot&&dx<0)||(!hot&&dx>0))want=true;else bad=true}}return want&&!bad})()"""
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  def ctxinit(r): r.pg.goto(B+'index.html?intro=off');r.pg.evaluate(ALL)
  # cannon
  r=R(br,'cannon');ctxinit(r);r.pg.goto(B+'chapters/ch3/f2/index.html#toy');r.pg.wait_for_timeout(1200)
  r.pg.add_style_tag(content='#mount-root canvas{max-width:800px!important;height:auto!important;display:block;margin:0 auto}')
  r.pg.wait_for_timeout(300);r.scrollto_el('#mount-root canvas',8);r.pg.wait_for_timeout(500);r.mark()
  sp=r.pg.locator('#mount-root label:has-text("Speed") input')
  r.slider(sp,7.0,5.4,0.9);r.clickel('#mount-root button:has-text("FIRE")',0.5);r.wait(1.7)
  r.slider(sp,5.4,7.73,1.0);r.clickel('#mount-root button:has-text("FIRE")',0.5);r.wait(2.0)
  r.slider(sp,7.73,8.8,0.8);r.clickel('#mount-root button:has-text("FIRE")',0.5);r.wait(2.4)
  print('cannon errs',r.errs, r.pg.evaluate("PW_MOUNT.state.m1"));r.done()
  # demon
  r=R(br,'demon');ctxinit(r);r.pg.goto(B+'chapters/ch4/f4/index.html#toy');r.pg.wait_for_timeout(1200)
  r.scrollto_el('#demon-root canvas',60);r.pg.wait_for_timeout(500);r.mark()
  b=r.pg.locator('#demon-root button:has-text("HOLD TO OPEN DOOR")').first.bounding_box()
  r.move(b['x']+b['width']/2,b['y']+b['height']/2,0.6)
  r.pg.mouse.down();time.sleep(0.15);r.pg.mouse.up()
  t0=time.time();isdown=False
  while time.time()-t0<7.5:
    w=r.pg.evaluate(DOORJS)
    if w and not isdown: r.pg.mouse.down();isdown=True
    elif not w and isdown: r.pg.mouse.up();isdown=False
    time.sleep(0.012)
  if isdown: r.pg.mouse.up()
  r.wait(0.6);print('demon gap',r.pg.evaluate("PW_DEMON.gap()"));r.done()
  # dice
  r=R(br,'dice');ctxinit(r);r.pg.goto(B+'chapters/ch8/f1/index.html#toy');r.pg.wait_for_timeout(1200)
  r.scrollto_el('#dice-root canvas',60);r.pg.wait_for_timeout(500);r.mark()
  r.clickel('#dice-root button:has-text("BIG TRAY")',0.7);r.wait(5.4);r.done()
  br.close()
finally:
  srv.kill()
json.dump(SEG,open('/workspace/teaser-build/clips/act3new-segs.json','w'),indent=1,default=str);print(json.dumps(SEG,default=str))
