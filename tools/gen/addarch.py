"""Add Chapter III lesson K's archive records + R rows, open the picker card, extend sw precache and admin ONSITE. Usage: python3 addarch.py K 'MORE RECORDS row or -'"""
import sys,re;K=int(sys.argv[1]);sys.argv=['x'];exec(open('gen3.py').read().split("if __name__")[0])
t=sec(K);i=t.index('LAB ARCHIVE record');rec=block(t[i:],'LAB ARCHIVE','js').rstrip().rstrip(',')
rows=re.findall(r'`(\[3,.+?\]),?`',g(t,r'`R`: (.+)\n'));ids=re.findall(r"^ (\w+):\{type",rec,re.M);print(ids,len(rows))
p='site/archive/records.js';s=open(p).read()
k=s.index('\n};\n/* which sub-file');s=s[:k]+',\n'+rec+s[k:]
s=re.sub(r"\};(\s*)$",'};\\1',s)
j=s.index('window.ARCHIVE_UNLOCK=');e=s.index('};',j);s=s[:e]+','+','.join(f"{x}:[3,{K}]" for x in ids)+s[e:];open(p,'w').write(s)
p='site/archive/index.html';s=open(p).read()
m=re.search(r" \[3,'MORE RECORDS'[^\n]*\n",s);new=''.join(' '+r+',\n' for r in rows)
s=s[:m.start()]+new+(m.group(0) if K<6 else '')+s[m.end():]
if K==5: s=s.replace("'Files III.5 and III.6','More records arrive with the next build: the candle, the light records and more.'","'File III.6','The last Chapter III records arrive with the next build.'")
open(p,'w').write(s)
p='site/chapters/ch3/index.html';L=open(p).read().split('\n')
for n,l in enumerate(L):
  if l.startswith(' {n:%d,'%K): L[n]=l.replace("state:'soon'","state:'play'")
open(p,'w').write('\n'.join(L))
p='site/sw.js';s=open(p).read();s=re.sub(r"\.\.\.\[[\d,]+\]\.flatMap\(k=>\['index.html','story.js','toys.js','field.js'\]\.map\(f=>'chapters/ch3/",'...['+','.join(str(x) for x in range(1,K+1))+"].flatMap(k=>['index.html','story.js','toys.js','field.js'].map(f=>'chapters/ch3/",s);open(p,'w').write(s)
p='site/assets/js/admin-console.js';s=open(p).read();s=re.sub(r"const ONSITE=\{1:4,2:4,3:\d\}",f"const ONSITE={{1:4,2:4,3:{K}}}",s);open(p,'w').write(s)
