"""Add Chapter IV lesson K's archive records + R rows. Usage: python3 addarch4.py K"""
import sys,re;K=int(sys.argv[1]);sys.argv=['x'];exec(open('gen4.py').read().split("if __name__")[0])
t=sec(K);i=t.index('LAB ARCHIVE record');rec=block(t[i:],'LAB ARCHIVE','js').rstrip().rstrip(',')
rows=re.findall(r'`(\[4,.+?\]),?`',g(t,r'`R` rows?: (.+)\n'));ids=re.findall(r"^ (\w+):\{type",rec,re.M);print(ids,len(rows))
p='site/archive/records.js';s=open(p).read()
k=s.index('\n};\n/* which sub-file');s=s[:k]+',\n'+rec+s[k:]
j=s.index('window.ARCHIVE_UNLOCK=');e=s.index('};',j);s=s[:e]+','+','.join(f"{x}:[4,{K}]" for x in ids)+s[e:];open(p,'w').write(s)
p='site/archive/index.html';s=open(p).read()
if K==2: s=re.sub(r" \[4,'DELETED SCENE','Count Rumford[^\n]*\n",'',s)
m=re.search(r"\n \[4,'HOLO-RECORD','Maxwell",s);s=s[:m.start()]+'\n'+''.join(' '+r+',\n' for r in rows).rstrip('\n')+s[m.start():]
open(p,'w').write(s)
