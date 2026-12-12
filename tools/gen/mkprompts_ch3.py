import re,json
s=open('docs/plans/ch3-script.md').read()
P={}
for m in re.finditer(r"^- \*\*(p\d+|a\d+)\*\* \((lab|historical)\): (.+)$",s,re.M):P[m.group(1)]=(m.group(2),m.group(3).strip())
# table extras
L=open('/workspace/build-ch2/prompts/L1.txt').read();H=open('/workspace/build-ch2/prompts/H1.txt').read()
LH=L[:L.index('panel one (upper left):')]
HH=H[:H.index('panel one (upper left):')]
HH=HH.replace('set in medieval and Renaissance Europe and the medieval Arab world','set in 17th- and 18th-century England, France, the Netherlands, Switzerland and Lapland, and 1800 London')
HH=HH.replace('GALILEO always matches the Galileo model reference at the stated age.','NEWTON always matches the Newton model reference at the stated age: long brown hair (no wig) when young, a long white wig when old.')
assert 'Lapland' in HH and 'NEWTON' in HH
rows=re.findall(r"^\| \*\*(H\d|L\d)\*\*.*?\| (.+?) \| (.+?) \| (.+?) \| (.+?) \|$",s,re.M)
extra={'a1':"three late-17th-century scientists side by side, each frowning toward a fourth figure in shadow at the edge: a thin, sharp-featured Englishman with his own dark hair, a German in a huge dark curly wig, and a Dutchman with a long curly wig holding a lens; dramatic side light",
'a2':"Vera at a lab desk arranging glowing cyan blocks like a price list: a tiny feather-light block, a stack of blocks, a lightning-shaped block; Avram holding a small brass gram weight in his palm, curious",
'a3':"a cold-case board in the lab: a hologram of a small planet's elliptical orbit that slowly turns around a bright Sun, drawn as several faint rotated copies like petals; one red string leads from it to an empty glowing frame; Avram studying it like a detective"}
safety={'p27':' No people hurt, no ships hit, no blood.','p38':' NO people, calm, not frightening.','p3':' No blood, no injuries, the scuffle is over.'}
names=['panel one (upper left)','panel two (upper right)','panel three (lower left)','panel four (lower right)']
sheets={}
for r in rows:
    sh=r[0];cells=r[1:];ids=[]
    for c in cells:
        m=re.match(r"(p\d+|a\d+)",c.strip())
        ids.append(m.group(1) if m else None)
    sheets[sh]=ids
print(sheets)
for sh,ids in sheets.items():
    if sh=='H0':continue
    head=LH if sh[0]=='L' else HH
    parts=[]
    for nm,i in zip(names,ids):
        if i is None:
            parts.append(f"{nm}: the empty holographic lab at night, the red-and-silver suit standing in its bay, no people.");continue
        t=P[i][1] if i in P else extra[i]
        if i in ('p17','p48'):t+=" Vera shows a rare small half-smile."
        if i=='p40':t+=" Vera does not smile."
        t+=safety.get(i,'')
        parts.append(f"{nm}: {t}")
    open(f'prompts/{sh}.txt','w').write(head+' '.join(parts))
h0=HH.replace(' NEWTON always matches the Newton model reference at the stated age: long brown hair (no wig) when young, a long white wig when old.','')+"A character model sheet of Isaac Newton at four ages, each on a plain neutral background. panel one (upper left): Isaac Newton at about 12: thin farm boy, straight brown hair, plain clothes, three-quarter view. panel two (upper right): Newton at about 23: long straight brown hair to the shoulders, no wig, white shirt, dark waistcoat. panel three (lower left): Newton at about 45: long brown hair beginning to grey, dark coat, serious. panel four (lower right): Newton at about 70: long white wig, rich dark coat, stern."
open('prompts/H0.txt','w').write(h0)
json.dump(sheets,open('prompts/sheets.json','w'))
missing=[i for ids in sheets.values() for i in ids if i and i not in P and i not in extra]
print('missing',missing, len(P))
