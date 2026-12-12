
import re,json,os
s=open('docs/plans/ch8-script.md').read()
secs=re.split(r'\n## VIII\.(\d) ',s)
F={}
for i in range(1,len(secs),2):
    k=int(secs[i]);t=secs[i+1]
    if k>7: continue
    t=t.split('\n## 6.')[0]
    d={}
    d['title']=re.match(r'"([^"]+)"',t).group(1)
    d['small']=re.search(r'Header small line: \x60([^\x60]+)\x60',t).group(1)
    d['h2']=re.search(r'Story \x60<h2>\x60: \*\*(.+?)\*\*',t).group(1)
    d['hook']=re.search(r'Picker hook: \*(.+?)\*\n',t).group(1)
    blocks=re.findall(r'\x60\x60\x60(js|html)\n(.*?)\n\x60\x60\x60',t,re.S)
    d['story']=blocks[0][1]
    d['patch']=[b for l,b in blocks if l=='html'][0]
    arch=[b for l,b in blocks[1:] if l=='js']
    d['arch']=arch[0] if arch else ''
    d['rows']=re.findall(r'\x60(\[8,.*?\],)\x60',t)
    m=re.search(r'### VIII\.\d TOY: "([^"]+)" \(\x60toys\.js\x60, root \x60#([\w-]+)\x60\)\nToy \x60<h2>\x60: \*\*(.+?)\*\*\. Lead: \*(.+?)\*\n',t)
    d['toyname'],d['root'],d['toyh2'],d['toylead']=m.groups()
    d['drum']=re.search(r'\*\*Drummer.s tie-in\.\*\* \*(.+?)\*',t).group(1)
    m=re.search(r'### VIII\.\d FIELD TEST: "([^"]+)" \(([A-Z ]+)\)',t);d['ftname'],d['ftchip']=m.groups()
    d['ftscen']=re.search(r'\*\*Scenario\.\*\* \*(.+?)\*\n',t).group(1)
    m=re.search(r'Part card: \x60(.+?)\x60 · online \x60(.+?)\x60 · offline \x60(.+?)\x60',t);d['card']=list(m.groups())
    F[k]=d
json.dump(F,open('/tmp/ch8.json','w'),ensure_ascii=False)
for k in F: print(k,F[k]['title'],F[k]['root'],F[k]['ftname'],len(F[k]['rows']),F[k]['card'][0])
