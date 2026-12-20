
import re,glob
tot=0
for d in sorted(glob.glob('/workspace/physics-workshop/chapters/ch*/f*/story.js')):
  s=open(d).read()
  starts=[m.start() for m in re.finditer(r'^\s*\{',s,re.M)]
  panels=[]
  for i,st in enumerate(starts):
    seg=s[st:starts[i+1] if i+1<len(starts) else len(s)]
    if 'lines:' in seg: panels.append(seg)
  noimg=[p for p in panels if not re.search(r'\bimg:',p)]
  tot+=len(panels)
  if noimg or len(panels)!=s.count('lines:'):
    print(d,len(panels),s.count('lines:'),'noimg',len(noimg))
    for p in noimg: print('   ',p[:200].replace('\n',' '))
print('total panels',tot)
