
p='/workspace/teaser-build/work/render.py';s=open(p).read()
a="STAT_TIMES=STAT_S,STAT_E=STAT_E"
assert s.count(a)==1
s=s.replace(a,"STAT_TIMES=[CUES['V8']+_v8[k]-0.04 for k in ('p8','p364','p83','p135','p26')],STAT_E=[CUES['V8']+_v8[k]-0.04 for k in ('p364','p83','p135','p26')]+[CUES['V8']+_v8['pend']+0.25]")
assert s.count("json.dump(dict(CUES=CUES,")==1
s=s.replace("json.dump(dict(CUES=CUES,","_v8=json.load(open(TB+'work/v8phrases.json'))\njson.dump(dict(CUES=CUES,",1)
open(p,'w').write(s);print('fixed')
