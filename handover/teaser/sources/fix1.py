
s=open('assets/js/teaser.js',encoding='utf-8').read()
a=" document.body.appendChild(el);vid=$('#tvid');\n  const play="
assert s.count(a)==1
s=s.replace(a," document.body.appendChild(el);vid=el.querySelector('#tvid');\n  const root=el,v=vid,$=x=>root.querySelector(x);\n  const play=")
# inside build use local v instead of vid
i=s.index("const root=el,v=vid"); j=s.index("/* open({autoplay")
body=s[i:j]
import re
body=re.sub(r'\bvid\b','v',body.replace('const root=el,v=vid','const root=el,v=VIDX')).replace('VIDX','vid')
s=s[:i]+body+s[j:]
a2="const o=opts,node=el;"
assert s.count(a2)==1
s=s.replace(a2,"const o=opts,node=el,vv=vid;")
a3="const gone=()=>{try{vid.removeAttribute('src');vid.load()}catch(e){}node.remove();if(el===node){el=null;vid=null;opts=null}"
assert s.count(a3)==1
s=s.replace(a3,"const gone=()=>{try{vv.removeAttribute('src');vv.load()}catch(e){}node.remove();if(el===node){el=null;vid=null;opts=null}")
a4="try{vid.pause()}catch(e){}\n  try{if(document.fullscreenElement)"
assert s.count(a4)==1
s=s.replace(a4,"try{vid.pause()}catch(e){}\n  try{if(document.fullscreenElement)")
open('assets/js/teaser.js','w',encoding='utf-8').write(s)
