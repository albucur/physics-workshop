import re,glob,json,subprocess
R='/workspace/physics-workshop/'
tot={'story':0,'toys':0,'field':0}
det=[]
for c in range(1,9):
  s=t=f=0
  for d in sorted(glob.glob(R+f'chapters/ch{c}/f*/')):
    st=open(d+'story.js').read() if glob.glob(d+'story.js') else ''
    n=len(re.findall(r"^s*{img:",st,re.M)); n2=st.count("lines:")
    s+=n; det.append((d.split('chapters/')[1].rstrip('/'),n,n2))
  tot['story']+=s
  print('ch',c,'story panels',s)
print('panels vs lines mismatch',[x for x in det if x[1]!=x[2]])
