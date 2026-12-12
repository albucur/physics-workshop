import re,json,html
S=open('docs/plans/ch5-script.md').read().split('\n')
site='site/'
def rd(p):return open(site+p).read()
def wr(p,s):open(site+p,'w').write(s)
# records
r=rd('archive/records.js');i=r.index("   ['v','That’s why it’s called the Coil Drive.']]}]},\n};")+len("   ['v','That’s why it’s called the Coil Drive.']]}]},\n")
add=open('extract/4-lab.js').read()+open('extract/5-lab.js').read()
if 'gravityCold:{' not in r: r=r[:i]+add+r[i:]
r=r.replace("window.ARCHIVE_UNLOCK={","window.ARCHIVE_UNLOCK={diary:[5,4],gravityCold:[5,4],coinBattery:[5,4],maxwellSchool:[5,5],smasherTeaser:[5,5],units5:[5,5],",1) if 'diary:[5,4]' not in r else r
wr('archive/records.js',r)
# archive rows
rows=[]
for n in (662,820):
    l=S[n];rows+=re.findall(r"`(\[5,[^`]*\],)`",l)
print(len(rows))
a=rd('archive/index.html')
old=" [5,'RIVALRY FILE','Faraday, the self-taught genius','No maths, all intuition, and Maxwell turns it into equations.'],\n"
assert old in a
a=a.replace(old,''.join(' '+x+'\n' for x in rows))
wr('archive/index.html',a)
# picker
p=rd('chapters/ch5/index.html');p=re.sub(r"(href:'f[45]/index.html'[^}]*state:)'soon'",r"\1'play'",p);wr('chapters/ch5/index.html',p)
# sw
w=rd('sw.js');w=w.replace("...[1,2,3].flatMap","...[1,2,3,4,5].flatMap").replace("pw-v16","pw-v17");wr('sw.js',w)
ad=rd('assets/js/admin.js');wr('assets/js/admin.js',ad.replace("build v16","build v17"))
# index pages
t=rd('chapters/ch5/f3/index.html')
meta={4:dict(title='The Bookbinder',small='HOLO-FILE V.4 · INDUCTION',h2='No school, no money, no lab, and the most important discovery of the century',toyh2='Toy: Shake the Magnet',root='induct-root',icon='regen',ft='Plating Shop',tag='CASE FILE',card=["REGEN CHARGER Mk I","Regen Charger Mk I installed. Every step pushes a magnet through a coil and tops up the cell. Not free; just smart.","Fill the battery by hand in 20 seconds and rewire Faraday's coils to bring this part online."]),
 5:dict(title='The Field Becomes a Wave',small='HOLO-FILE V.5 · FIELDS AND WAVES',h2='Invisible rubber bands, a boy with a pin and thread, and the moment light turned out to be electric',toyh2='Toy: Tune the Station',root='tune-root',icon='radio',ft='Moon Ping',tag='FORECAST',card=["RADIO LINK Mk I","Radio Link Mk I installed. Antenna fin on the helmet, tuned to the lab. No more shouting across the hangar.","Tune in the voice station and build a two-sphere oscillator on time to bring this part online."])}
def grab(k,key):
    i=next(n for n,l in enumerate(S) if l.startswith(f'### V.{k} TOY') or l.startswith(f'### V.{k} FIELD TEST'))
    return None
def find(prefix,start):
    for n in range(start,len(S)):
        if S[n].startswith(prefix):return S[n]
for k in (4,5):
    m=meta[k];st=next(n for n,l in enumerate(S) if l.startswith(f'## V.{k} '))
    lead=re.search(r"Lead: \*(.*?)\*",find('Toy `<h2>`',st)).group(1)
    drum=re.search(r"\*(.*)\*",find("**Drummer's tie-in.**",st).split('**',2)[2]).group(1)
    scen=re.search(r"\*(.*)\*",find('**Scenario.**',st)).group(1)
    patch=open(f'extract/{k}-patch.html').read().rstrip()
    s=t
    s=s.replace('<title>Holo-file V.3 — The Compass Twitch</title>',f'<title>Holo-file V.{k} — {m["title"]}</title>')
    s=s.replace('<small>HOLO-FILE V.3 · ELECTROMAGNETISM</small>The Compass Twitch',f'<small>{m["small"]}</small>{m["title"]}')
    s=s.replace('A bored class, a twitching needle and the birth of the motor',m['h2'])
    s=s.replace('Toy: Motor Rhythm',m['toyh2'])
    s=re.sub(r'<p class="lead">.*?</p>','<p class="lead">'+html.escape(lead)+'</p>',s,1)
    s=s.replace('<div id="motor-root"></div>',f'<div id="{m["root"]}"></div>')
    s=re.sub(r"<b>Drummer's tie-in\.</b> .*?</div></div>","<b>Drummer's tie-in.</b> "+html.escape(drum,quote=False)+"</div></div>",s,1)
    s=re.sub(r'Field Test: Hidden Cable <span class="chip">CASE FILE</span>',f'Field Test: {m["ft"]} <span class="chip">{m["tag"]}</span>',s)
    s=re.sub(r'<div class="ftscen">.*?</div>','<div class="ftscen">'+html.escape(scen)+'</div>',s,1)
    i=s.index('<h2 class="hd">Patch notes');j=s.index('  <div class="pcard"')
    s=s[:i]+patch+'\n'+s[j:]
    s=s.replace('COIL DRIVE Mk I · <span id="part-state">',m['card'][0]+' · <span id="part-state">')
    s=re.sub(r'window\.CH5_K=3;window\.CH5_CARD=\[.*?\];',f'window.CH5_K={k};window.CH5_CARD='+json.dumps(m['card'],ensure_ascii=False)+';',s)
    s=s.replace("PW_ICON('coil')",f"PW_ICON('{m['icon']}')")
    if k==4:
        s=s.replace('<a class="btn primary" href="../index.html" style="text-decoration:none">Back to File V ▶</a>','<a class="btn primary" href="../f5/index.html" style="text-decoration:none">Next: V.5 ▶</a>')
    else:
        s=s.replace('  <div class="nextrow"><a class="btn primary" href="../index.html" style="text-decoration:none">Back to File V ▶</a></div>',
 '  <div class="chapter-done" id="chapter-done" hidden><b class="hd">CHAPTER V COMPLETE ✓</b><span>POWER SYSTEMS + COIL DRIVE + RADIO LINK ONLINE. The suit makes, stores and steers its own power, moves its arms and talks to the lab. Next: Chapter VI, light has a speed (needs the next part of the book).</span><a class="btn primary" href="../../../index.html" style="text-decoration:none">◀ Back to the suit</a></div>\n  <div class="nextrow"><a class="btn primary" href="../index.html" style="text-decoration:none">Back to File V ▶</a></div>')
    import os;os.makedirs(site+f'chapters/ch5/f{k}',exist_ok=True)
    wr(f'chapters/ch5/f{k}/index.html',s)
    import shutil;shutil.copy(f'extract/{k}-story.js',site+f'chapters/ch5/f{k}/story.js')
print('ok')
