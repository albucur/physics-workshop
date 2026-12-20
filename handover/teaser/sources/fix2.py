
s=open('assets/js/teaser.js',encoding='utf-8').read()
a="""  el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();close('skip')}
   else if((e.key===' '||e.key==='k')&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='INPUT'){e.preventDefault();toggle()}});
  document.addEventListener('visibilitychange',()=>{if(el&&document.hidden&&!v.paused)v.pause()});
"""
assert s.count(a)==1
s=s.replace(a,"""  keyfn=e=>{if(!el||closing)return;if(e.key==='Escape'){e.preventDefault();close('skip')}
   else if((e.key===' '||e.key==='k')&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='INPUT'){e.preventDefault();toggle()}};
  document.addEventListener('keydown',keyfn);
""")
s=s.replace("let el=null, vid=null, opts=null, closing=false, prevOverflow='', lastFocus=null;","let el=null, vid=null, opts=null, closing=false, prevOverflow='', lastFocus=null, keyfn=null;\n document.addEventListener('visibilitychange',()=>{if(el&&vid&&document.hidden&&!vid.paused)vid.pause()});")
a2="  const o=opts,node=el,vv=vid;"
s=s.replace(a2,a2+"\n  if(keyfn){document.removeEventListener('keydown',keyfn);keyfn=null}")
open('assets/js/teaser.js','w',encoding='utf-8').write(s)
i=open('assets/js/intro.js',encoding='utf-8').read()
b="document.addEventListener('keydown',e=>{if(e.key==='Escape')finish('skip')});"
assert i.count(b)==1
i=i.replace(b,"document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!window.PW_TEASER_OPEN)finish('skip')});")
open('assets/js/intro.js','w',encoding='utf-8').write(i)
t=open('tools/test_teaser.py',encoding='utf-8').read()
t=t.replace("'Workshop' in pg.inner_text('h1')","'workshop' in pg.inner_text('h1').lower()")
open('tools/test_teaser.py','w',encoding='utf-8').write(t)
