
import json
P='/workspace/teaser-build/work/'
src=open(P+'render.py').read()
def rep(s,a,b):
    assert s.count(a)==1,(a[:60],s.count(a))
    return s.replace(a,b)
src=rep(src,"'Eight systems. Twenty-six giants of physics. Stand on their shoulders.'","'8 systems. 26 giants of physics. Stand on their shoulders.'")
src=rep(src,"FEED 02 · EIGHT SYSTEMS","FEED 02 · 8 SYSTEMS")
src=rep(src,"  sp,text=L[k];band=s['kind']=='clip'\n","  sp,text=L[k];band=s['kind']=='clip'\n  text=text.replace('eight','8').replace('Eight','8').replace('Twenty-six','26').replace('twenty-six','26')\n")
stats=open('/workspace/teaser-build/work/stats_snippet.py').read()
src=rep(src,"# ---------- frame sources ----------",stats+"# ---------- frame sources ----------")
src=rep(src,"comp_holo(fr,t) if s['kind']=='close' else None;lastfr=fr","comp_holo(fr,t) if s['kind']=='close' else None;comp_stats(fr,t,f);lastfr=fr")
src=rep(src,"json.dump(dict(CUES=CUES,END=END,ACT_CHIMES=ACT_CHIMES,FC_TIME=FC_TIME,CLOSE_CHIMES=CLOSE_CHIMES)","json.dump(dict(CUES=CUES,END=END,ACT_CHIMES=ACT_CHIMES,FC_TIME=FC_TIME,CLOSE_CHIMES=CLOSE_CHIMES,STAT_TIMES=[CUES['V8']+0.1+i*1.5 for i in range(5)])")
open(P+'render.py','w').write(src)
mx=open(P+'mix.py').read()
mx=rep(mx,"out=mus+voice*0.9+fx",open('/workspace/teaser-build/work/ping_snippet.py').read()+"out=mus+voice*0.9+fx")
open(P+'mix.py','w').write(mx)
print('patched')
