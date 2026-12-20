
P='/workspace/teaser-build/work/'
s=open(P+'render.py').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:70],s.count(a)); s=s.replace(a,b)
# montage trim
rep("md=13.6/len(mont)+CARDX","md=13.6/len(mont)+CARDX-MTRIM")
rep("CARDX=float(os.environ.get('CARDX','1.0'))","CARDX=float(os.environ.get('CARDX','1.0'))\nMTRIM=float(os.environ.get('MTRIM','0.55'))")
# captions: split V8
rep("  if k=='V9':continue\n","  if k in ('V9','V8'):continue\n")
rep("# labels\n", r'''# V8 caption beats (numerals), split at the '135 laws decrypted' phrase
V8S=CUES['V8'];V8SP=json.load(open(TB+'work/v8phrases.json'))
b1=(V8S-0.12, V8S+V8SP['p135']-0.05); b2=(V8S+V8SP['p135']-0.05, V8S+D['V8']+0.35)
for (ta,tb_),txt in ((b1,"Not anymore. 8 systems. 364 stories of discovery. 83 experiments."),(b2,"135 laws decrypted. 26 giants of physics. Stand on their shoulders to build the suit.")):
  im=caption('V',txt,2050);x=W//2-im.width//2;y=1372-im.height
  OV.append((ta,tb_,np.asarray(im).astype(np.float32),x,y,0.12))
# labels
''')
# stats
rep("STATS=[('8','SYSTEMS'),('364','STORIES'),('83','EXPERIMENTS'),('135','LAWS DECRYPTED'),('26','GIANTS OF PHYSICS')]\nSTAT0=CUES['V8']+0.1;STATD=1.5",
"STATS=[('8','SYSTEMS',40),('364','STORIES OF DISCOVERY',36),('83','EXPERIMENTS',40),('135','LAWS DECRYPTED',40),('26','GIANTS OF PHYSICS',40)]\nV8SP=json.load(open(TB+'work/v8phrases.json'))\nSTAT_S=[CUES['V8']+V8SP[k]-0.04 for k in ('p8','p364','p83','p135','p26')]\nSTAT_E=[STAT_S[1],STAT_S[2],STAT_S[3],STAT_S[4],CUES['V8']+V8SP['pend']+0.25]")
rep("def stat_layer(i,lt,f):\n  num,lab=STATS[i]","def stat_layer(i,lt,f,dur):\n  num,lab,lsz=STATS[i]")
rep("elif lt>STATD-0.22: a=max(0,(STATD-lt)/0.22)","elif lt>dur-0.22: a=max(0,(dur-lt)/0.22)")
rep("fl=font(FO,int(40*sc),700)","fl=font(FO,int(lsz*sc),700)")
rep("""  i=int((t-STAT0)//STATD)
  if t<STAT0 or i>4:return
  img=stat_layer(i,t-STAT0-i*STATD,f)""","""  i=None
  for j in range(5):
    if STAT_S[j]<=t<STAT_E[j]: i=j
  if i is None:return
  img=stat_layer(i,t-STAT_S[i],f,STAT_E[i]-STAT_S[i])""")
rep("STAT_TIMES=[CUES['V8']+0.1+i*1.5 for i in range(5)]","STAT_TIMES=STAT_S,STAT_E=STAT_E")
open(P+'render.py','w').write(s)
print('ok')
