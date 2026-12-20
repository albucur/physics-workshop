
import numpy as np,subprocess,json,sys,math,os,time
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import re
W,H=2560,1440;FPS=30;A='/workspace/physics-workshop/assets/art/';TB='/workspace/teaser-build/'
FE='/usr/share/fonts/truetype/sand-box/google/Exo 2/Exo2-VariableFont_wght.ttf'
FO='/usr/share/fonts/truetype/sand-box/google/Orbitron/Orbitron-VariableFont_wght.ttf'
FM='/usr/share/fonts/truetype/sand-box/google/Michroma/Michroma-Regular.ttf'
def font(p,s,w=None):
  f=ImageFont.truetype(p,s)
  if w:
    try:f.set_variation_by_axes([w])
    except Exception:pass
  return f
CY=(34,211,238);AM=(245,158,11)
D=json.load(open(TB+'vo/final/dur.json'));L=json.load(open(TB+'vo/lines.json'))
PREVIEW_ONLY=len(sys.argv)>1 and sys.argv[1]=='preview'
# ---------- overlays ----------
def rgba_crop(im):
  bb=im.getbbox();return (im.crop(bb),bb[0],bb[1]) if bb else (im,0,0)
def pill(text,col=CY,size=34,dot=None):
  text=text.replace('·','•')
  f=font(FO,size,700);d0=ImageDraw.Draw(Image.new('RGBA',(10,10)));tw=d0.textlength(text,font=f)
  extra=0
  if dot:fd=font(FO,int(size*0.8),800);extra=d0.textlength(dot,font=fd)+60
  w=int(tw+64+extra);h=int(size*2.1);im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  d.rounded_rectangle([0,0,w-1,h-1],radius=12,fill=(4,10,24,200),outline=col+(255,),width=3)
  d.rectangle([0,0,8,h-1],fill=col+(255,))
  d.text((32,h/2),text,font=f,fill=(235,245,255,255),anchor='lm')
  if dot:
    x=32+tw+30;d.ellipse([x,h/2-9,x+18,h/2+9],fill=(93,255,176,255));d.text((x+30,h/2),dot,font=fd,fill=(93,255,176,255),anchor='lm')
  return im
def wrap(text,f,maxw):
  d0=ImageDraw.Draw(Image.new('RGBA',(10,10)));words=text.split();lines=[];cur=''
  for w_ in words:
    t=(cur+' '+w_).strip()
    if d0.textlength(t,font=f)<=maxw:cur=t
    else:lines.append(cur);cur=w_
  lines.append(cur);return lines
def caption(sp,text,maxw):
  f=font(FE,46,600);fc=font(FO,26,800);chip='VERA' if sp=='V' else 'AVRAM';col=CY if sp=='V' else AM
  d0=ImageDraw.Draw(Image.new('RGBA',(10,10)));cw=int(d0.textlength(chip,font=fc)+36)
  lines=wrap(text,f,maxw-cw-80);lh=58;tw=max(d0.textlength(l,font=f) for l in lines)
  w=int(cw+tw+80);h=int(lh*len(lines)+36);im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  d.rounded_rectangle([0,0,w-1,h-1],radius=18,fill=(4,10,24,196))
  d.rounded_rectangle([18,18,18+cw,18+44],radius=8,fill=col+(255,));d.text((18+cw/2,40),chip,font=fc,fill=(4,10,24,255),anchor='mm')
  for i,l in enumerate(lines):d.text((cw+46,18+i*lh+lh/2),l,font=f,fill=(255,255,255,255),anchor='lm')
  return im
def glowtext(im,xy,text,f,col,glow,blur=18,anchor='mm'):
  g=Image.new('RGBA',im.size);ImageDraw.Draw(g).text(xy,text,font=f,fill=glow+(255,),anchor=anchor);g=g.filter(ImageFilter.GaussianBlur(blur))
  im.alpha_composite(g);im.alpha_composite(g);ImageDraw.Draw(im).text(xy,text,font=f,fill=col,anchor=anchor)
def title_frame0():
  im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im);fm=font(FM,176)
  # soft bottom vignette behind the text
  ys=np.arange(H,dtype=np.float32);g=np.clip((ys-500)/620,0,1);g=g*g*(3-2*g)*0.80*255
  gr=np.zeros((H,W,4),np.uint8);gr[...,0]=3;gr[...,1]=7;gr[...,2]=18;gr[...,3]=g[:,None].astype(np.uint8)
  im=Image.fromarray(gr,'RGBA');d=ImageDraw.Draw(im)
  top=d.textbbox((0,0),'BUILD THE SUIT',font=fm,anchor='mt');inkh=top[3]-top[1]
  y=720-top[1]  # ink top lands on y=720 (vertical median)
  glowtext(im,(W/2,y),'BUILD THE SUIT',fm,(255,255,255,255),CY,22,anchor='mt')
  d=ImageDraw.Draw(im);tw=d.textlength('BUILD THE SUIT',font=fm);ub=720+inkh+34
  d.rectangle([W/2-tw/2,ub,W/2+tw/2,ub+8],fill=CY+(255,))
  d.text((W/2,ub+92),'8 systems. 26 giants of physics. Stand on their shoulders.',font=font(FE,58,500),fill=(235,242,255,255),anchor='mm')
  d.text((W/2,ub+172),'ENTER THE PHYSICS WORKSHOP',font=font(FO,34,700),fill=CY+(255,),anchor='mm')
  return im
# ---- closing hologram title ----
from PIL import ImageChops
HX0,HY0,HX1,HY1=140,330,W-140,780;HW,HH=HX1-HX0,HY1-HY0;HTY=520
def holo_prep():
  m=Image.new('L',(W,H),0);dm=ImageDraw.Draw(m);fm=font(FM,176)
  dm.text((W/2,HTY),'BUILD THE SUIT',font=fm,fill=255,anchor='mm');tw=dm.textlength('BUILD THE SUIT',font=fm)
  u=Image.new('L',(W,H),0);ImageDraw.Draw(u).rectangle([W/2-tw/2,HTY+128,W/2+tw/2,HTY+134],fill=255)
  cr=lambda i:np.asarray(i.crop((HX0,HY0,HX1,HY1)),np.float32)/255
  M=cr(m);U=cr(u)
  bl=lambda i,r:np.asarray(i.filter(ImageFilter.GaussianBlur(r)).crop((HX0,HY0,HX1,HY1)),np.float32)/255
  both=ImageChops.lighter(m,u)
  return dict(M=M,U=U,B1=bl(both,14),B2=bl(both,42))
HOLO=None
def holo_frame(t,t0):
  global HOLO
  if HOLO is None:HOLO=holo_prep()
  Hh=HOLO;lt=t-t0;f=int(round(t*FPS));rows=np.arange(HH,dtype=np.float32)
  h=((f*2654435761)&0xffffffff)/4294967296.0
  fl=0.93+0.07*math.sin(t*23)*math.sin(t*7.3)
  if h<0.07:fl*=0.7
  if lt<0.7:fl*=0.25+0.75*min(1,lt/0.7)*(0.55+0.45*(((f*7919)%13)/12.0))
  M=Hh['M'].copy();U=Hh['U'].copy()
  # occasional horizontal glitch band
  if h>0.93:
    r0=int(((f*37)%300)+40);dx=int(10*(1 if f%2 else -1));M[r0:r0+26]=np.roll(M[r0:r0+26],dx,axis=1)
  sh=7
  Mr=np.roll(M,-sh,axis=1);Mc=np.roll(M,sh,axis=1)
  # scanlines drifting downward + slow bright sweep
  sl=0.66+0.34*(0.5+0.5*np.sin((rows-f*1.6)*2*math.pi/8.0))
  sweep=np.exp(-((rows-(((t-t0)*0.45)%1.7-0.25)*HH)/26.0)**2)*0.55
  core=np.clip(M*(sl[:,None]+sweep[:,None]),0,1)
  ua=Hh['U']*(0.8+0.2*math.sin(t*9))*(0.75+0.25*sl[:,None])
  al_core=core*0.95;al_c=Mc*0.42*sl[:,None];al_m=Mr*0.40*sl[:,None]
  al_b=np.clip(Hh['B1']*0.75+Hh['B2']*0.5,0,1)*0.8
  col=lambda r,g,b:np.array([r,g,b],np.float32)
  P=(al_b[...,None]*col(34,211,238)+al_c[...,None]*col(0,235,255)+al_m[...,None]*col(255,50,200)+al_core[...,None]*col(232,252,255)+ua[...,None]*col(34,211,238))
  A=np.clip(al_b+al_c+al_m+al_core+ua,0,1)
  rgb=np.where(A[...,None]>1e-3,P/np.maximum(A[...,None],1e-3),0)
  rgb=np.clip(rgb,0,255)*np.minimum(1,P.sum(-1,keepdims=True)/np.maximum(A[...,None]*255,1e-3)*0+1)
  out=np.concatenate([np.clip(rgb,0,255),(A*255*min(1,fl))[...,None]],axis=-1)
  return out
# ---------- stills ----------
def cover(im,w,h):
  s=max(w/im.width,h/im.height);im=im.resize((math.ceil(im.width*s),math.ceil(im.height*s)),Image.LANCZOS)
  x=(im.width-w)//2;y=(im.height-h)//2;return im.crop((x,y,x+w,y+h))
BW,BH=int(W*1.08),int(H*1.08)
def still(path,dark=0.0):
  im=Image.open(path).convert('RGB')
  if abs(im.width/im.height-16/9)<0.02:out=cover(im,BW,BH)
  else:
    bg=cover(im,BW//4,BH//4).filter(ImageFilter.GaussianBlur(6)).resize((BW,BH),Image.BILINEAR).point(lambda v:int(v*0.42))
    s=BH/im.height;fg=im.resize((int(im.width*s),BH),Image.LANCZOS);bg.paste(fg,((BW-fg.width)//2,0));out=bg
  if dark:out=Image.blend(out,Image.new('RGB',out.size,(4,8,18)),dark)
  return out
# ---------- band background ----------
CR=(160,10,2400,1270)
def bandbg():
  im=Image.new('RGB',(W,H),(5,9,20));d=ImageDraw.Draw(im)
  for x in range(0,W,80):d.line([x,0,x,H],fill=(10,18,36))
  for y in range(0,H,80):d.line([0,y,W,y],fill=(10,18,36))
  x0,y0,x1,y1=CR;L_=60
  for (cx,cy,sx,sy) in [(x0-8,y0-4,1,1),(x1+8,y0-4,-1,1),(x0-8,y1+6,1,-1),(x1+8,y1+6,-1,-1)]:
    d.line([cx,cy,cx+sx*L_,cy],fill=CY,width=5);d.line([cx,cy,cx,cy+sy*L_],fill=CY,width=5)
  d.line([0,1282,W,1282],fill=(20,60,80),width=2);return np.asarray(im).copy()
BAND=bandbg()
# ---------- segments ----------
def seg_still(path,dur,label=None,wipe=0.4,dark=0.0,pan=0):
  return dict(kind='still',path=path,dur=dur,label=label,wipe=wipe,dark=dark,pan=pan)
def seg_clip(src,ss,dur,speed=1.0,layout='band',label=None,wipe=0.4,freeze=None):
  return dict(kind='clip',src=src,ss=ss,dur=dur,speed=speed,layout=layout,label=label,wipe=wipe,freeze=freeze)
segs=json.load(open(TB+'clips/act3new-segs.json'));RAW={s['name']:s for s in segs}
CARDX=float(os.environ.get('CARDX','1.0'))
MTRIM=float(os.environ.get('MTRIM','0.55'))
def V(k):return D[k]
v1s=1.0;a1s=v1s+V('V1')+0.4;m0=a1s+V('A1')+0.95
S=[]
def add_(sg,id_):sg['id']=id_;S.append(sg);return sg
add_(seg_still(A+'intro/lab.jpg',5.4,wipe=0),'lab0')
add_(seg_still(A+'intro/suit.jpg',m0-5.4,wipe=0.4,pan=1),'suit')
mont=[('intro/galileo.jpg','GALILEO'),('ch1/p24.jpg','CH I • ARCHIMEDES’ CLAW'),('ch2/p31.jpg','CH II • GALILEO’S MOON'),('intro/newton.jpg','NEWTON'),('ch3/p13.jpg','CH III • NEWTON’S CANNON'),('ch4/p11.jpg','CH IV • HEAT ENGINES'),('ch4/p37.jpg','CH IV • THE FOUNDRY'),('ch5/p23.jpg','CH V • AMPÈRE’S WIRES'),('ch5/p39.jpg','CH V • MAXWELL’S WAVES'),('intro/einstein.jpg','EINSTEIN'),('ch6/p37.jpg','CH VI • 1919 ECLIPSE'),('ch7/p23.jpg','CH VII • QUANTUM RADAR'),('ch8/p38.jpg','CH VIII • THE SUN’S ENGINE'),('ch8/p43.jpg','CH VIII • FUSION CORE')]
md=13.6/len(mont)+CARDX-MTRIM
for i,(p,l) in enumerate(mont):add_(seg_still(A+p,md,label=l,wipe=0.45 if i==0 else 0.22,pan=i),'mont0' if i==0 else 'mont%d'%i)
add_(seg_still(A+'ch7/k2.jpg',0.2+V('A2')+1.8,label='CH VII • GEO’S KAYAK CAMEO',wipe=0.25),'k2')
add_(seg_still(A+'ch2/p17.jpg',3.7+CARDX,label='FEED 03 • LAB EXPERIMENTS',pan=1),'stills')
add_(seg_still(A+'ch3/p34.jpg',3.8+CARDX,label='FEED 03 • LAB EXPERIMENTS',wipe=0.25,pan=2),'st2')
add_(seg_still(A+'ch6/p40.jpg',3.9+CARDX,label='FEED 03 • LAB EXPERIMENTS',wipe=0.25,pan=3),'st3')
c=RAW['cannon'];add_(seg_clip(c['video'],c['start']+1.6,6.4,1.35,label='III.2 • NEWTON’S CANNON'),'cannon')
add_(seg_clip(TB+'preview/ch3-f6-wave-vs-bullet.mp4',0.75,6.0,label='III.6 • WAVE VS BULLET',wipe=0.35),'wave')
c=RAW['demon'];add_(seg_clip(c['video'],c['start']+1.0,6.0,label='IV.4 • MAXWELL’S DEMON',wipe=0.35),'demon')
add_(seg_clip(TB+'preview/act3-toys-and-fieldtest.mp4',0.0,4.2,label='VI.5 • CURVED-SPACETIME BILLIARDS',wipe=0.35),'bill')
add_(seg_clip(TB+'preview/act3-toys-and-fieldtest.mp4',4.6,6.2,label='VII.5 • BOHR’S ELECTRON STAIRS',wipe=0.35),'stairs')
c=RAW['dice'];add_(seg_clip(c['video'],c['start']+0.4,6.2,label='VIII.1 • HALF-LIFE DICE',wipe=0.35),'dice')
add_(seg_clip(TB+'preview/act4-math-popups.mp4',0.0,17.5,label='SOURCE CODE • LIVE MATH',wipe=0.45),'math')
add_(dict(kind='freeze',path=TB+'clips/gwframes/f0000.png',dur=0.1+V('V6a')+0.5,wipe=0.45,label=None),'freeze')
add_(seg_clip(TB+'preview/act5-checkride-preview.mp4',0.0,21.0,layout='full',wipe=0),'gw')
add_(seg_clip(TB+'clips/act5b.mp4',0.0,377/30,label='CHECKRIDE • LIVE APP',wipe=0.4),'chk')
add_(seg_still(TB+'art/lab-extra-1.png',3.23,label='FEED 06 • ALL SYSTEMS',wipe=0.45),'lab1')
add_(seg_still(TB+'art/lab-extra-2.png',3.3,label='FEED 06 • ALL SYSTEMS',wipe=0.25,pan=1),'lab2')
add_(seg_still(A+'ch8/p53.jpg',0.5+V('V8')+1.2,wipe=0.3,pan=2),'p53')
add_(dict(kind='close',dur=0,wipe=0.5,label=None),'close')
t=0
for s in S:s['t0']=t;t+=s['dur']
T={s['id']:s['t0'] for s in S}
END=T['close']+0.5+V('V9')+2.0
S[-1]['dur']=END-S[-1]['t0']
M0=T['mont0']
CUES={'V1':v1s,'A1':a1s,'V2a':M0+0.5,'V2b':M0+4*md+0.1,'V2c':M0+9*md+0.1,'A2':T['k2']+0.2,
 'A3':T['stills']+0.4}
CUES['V3']=CUES['A3']+V('A3')+0.45
CUES.update({'V4a':T['cannon']+0.3,'V4b':T['wave']+0.3,'V4c':T['demon']+0.3,'V4d':T['bill']+0.2,'V4e':T['stairs']+0.3,'V4f':T['dice']+0.3,
 'A4':T['math']+0.3,'V5':T['math']+2.8,'V6a':T['freeze']+0.1})
CUES['V6b']=max(T['gw']+1.5,CUES['V6a']+V('V6a')+0.1)
CUES.update({'V6c':T['gw']+3.75,'V6d':T['gw']+8.0,'V7':T['gw']+13.3,'A5':T['chk']+0.6,'A6':T['lab1']+0.43,'V8':T['p53']+0.5,'V9':T['close']+0.5})
ACT_CHIMES=[M0,T['stills'],T['math'],T['freeze'],T['lab1']]
FC_TIME=T['gw']+13.8
# V9 phrase starts (Enter the workshop. | Build the Suit. | The physics is just the fabric.)
sd=subprocess.run(['ffmpeg','-hide_banner','-i',TB+'vo/final/V9.wav','-af','silencedetect=noise=-32dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
ends=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',sd)]
if len(ends)>=2:ph=[0.0]+ends[:2]
else:n1,n2,n3=len('Enter the workshop.'),len('Build the Suit.'),len('The physics is just the fabric.');tot=n1+n2+n3;ph=[0,D['V9']*n1/tot,D['V9']*(n1+n2)/tot]
CLOSE_CHIMES=[CUES['V9']+p-0.02 for p in ph]
print('V9 phrase offsets',ph)
for i,(k,s_) in enumerate(sorted(CUES.items(),key=lambda x:x[1])):pass
srt=sorted(CUES.items(),key=lambda x:x[1])
for (ka,sa),(kb,sb) in zip(srt,srt[1:]):
  if sa+V(ka)>sb:print('OVERLAP',ka,round(sa,2),round(sa+V(ka),2),kb,round(sb,2))
_v8=json.load(open(TB+'work/v8phrases.json'))
json.dump(dict(CUES=CUES,END=END,ACT_CHIMES=ACT_CHIMES,FC_TIME=FC_TIME,CLOSE_CHIMES=CLOSE_CHIMES,STAT_TIMES=[CUES['V8']+_v8[k]-0.04 for k in ('p8','p364','p83','p135','p26')],STAT_E=[CUES['V8']+_v8[k]-0.04 for k in ('p364','p83','p135','p26')]+[CUES['V8']+_v8['pend']+0.25]),open(TB+'work/timeline.json','w'),indent=1)
print('END',round(END,2),'close start',T['close'],'montage',M0,'k2',T['k2'])
if sys.argv[1:]==['plan']:sys.exit(0)
def layout_at(tt):
  for s in S:
    if s['t0']<=tt<s['t0']+s['dur']:return s
  return S[-1]
# ---------- overlay schedule ----------
OV=[]  # (t0,t1,img,x,y,fade)
def add(t0,t1,im,x,y,fade=0.15):
  im,bx,by=rgba_crop(im) if im.size==(W,H) else (im,0,0);OV.append((t0,t1,np.asarray(im).astype(np.float32),x+bx,y+by,fade))
for k,st in CUES.items():
  if k in ('V9','V8'):continue
  s=layout_at(st+0.05)
  if s['kind']=='clip' and s['layout']=='full':continue
  sp,text=L[k];band=s['kind']=='clip'
  text=text.replace('eight','8').replace('Eight','8').replace('Twenty-six','26').replace('twenty-six','26')
  im=caption(sp,text,1560 if band else 2050);x=(1440 if band else W//2)-im.width//2;y=(1361 if band else 1372)-im.height//2 if band else 1372-im.height
  if band:x=max(x,780)
  if band and x+im.width>W-40:x=W-40-im.width
  OV.append((st-0.12,st+D[k]+0.35,np.asarray(im).astype(np.float32),x,y,0.12))
# V8 caption beats (numerals), split at the '135 laws decrypted' phrase
V8S=CUES['V8'];V8SP=json.load(open(TB+'work/v8phrases.json'))
b1=(V8S-0.12, V8S+V8SP['p135']-0.05); b2=(V8S+V8SP['p135']-0.05, V8S+D['V8']+0.35)
for (ta,tb_),txt in ((b1,"Not anymore. 8 systems. 364 stories of discovery. 83 experiments."),(b2,"135 laws decrypted. 26 giants of physics. Stand on their shoulders to build the suit.")):
  im=caption('V',txt,2050);x=W//2-im.width//2;y=1372-im.height
  OV.append((ta,tb_,np.asarray(im).astype(np.float32),x,y,0.12))
# labels
prev=None
for s in S:
  if not s.get('label'):continue
  band=s['kind']=='clip'
  if band:
    im=pill(s['label'],size=26);OV.append((s['t0']+0.25,s['t0']+s['dur'],np.asarray(im).astype(np.float32),40,1361-im.height//2,0.15))
  else:
    act=s['label'].startswith('FEED');im=pill(s['label'],size=34,dot='ONLINE' if act else None)
    OV.append((s['t0']+(0.2 if s['wipe']<0.3 else 0.35),s['t0']+s['dur'],np.asarray(im).astype(np.float32),60,56,0.0 if not act else 0.15))
# act2 header pill
im=pill('FEED 02 · 8 SYSTEMS',col=AM,size=28,dot='ONLINE');OV.append((M0+0.1,T['k2'],np.asarray(im).astype(np.float32),60,150,0.15))
# title card
TL=title_frame0();ti,tx,ty=rgba_crop(TL);OV.append((-1,5.0,np.asarray(ti).astype(np.float32),tx,ty,'title'))
# closing
CB=still(A+'ch8/p53.jpg',dark=0.62)
HT0=S[-1]['t0']+0.3
for i,(txt,tc) in enumerate(zip(['Enter the workshop.','Build the Suit.','The physics is just the fabric.'],CLOSE_CHIMES)):
  im=Image.new('RGBA',(1800,110));glowtext(im,(900,55),txt,font(FE,66,600),(240,248,255,255),CY,10)
  OV.append((tc,999,np.asarray(im).astype(np.float32),W//2-900,850+i*120,('rise',tc)))
def comp(fr,t):
  for (t0,t1,img,x,y,fade) in OV:
    if not(t0<=t<t1):continue
    if fade=='title':a=1.0 if t<4.3 else max(0,1-(t-4.3)/0.7);dy=0
    elif isinstance(fade,tuple):u=min(1,(t-fade[1])/0.45);a=u;dy=int((1-u*u*(3-2*u))*40)
    else:a=1.0 if not fade else min(1,(t-t0)/fade,(t1-t)/fade);dy=0
    if a<=0:continue
    h,w=img.shape[:2];yy=y+dy;r=fr[yy:yy+h,x:x+w].astype(np.float32);al=img[...,3:4]*(a/255)
    fr[yy:yy+h,x:x+w]=(r*(1-al)+img[...,:3]*al).astype(np.uint8)
def comp_holo(fr,t):
  if t<HT0:return
  img=holo_frame(t,HT0);r=fr[HY0:HY1,HX0:HX1].astype(np.float32);al=img[...,3:4]/255
  fr[HY0:HY1,HX0:HX1]=(r*(1-al)+img[...,:3]*al).astype(np.uint8)
# ---------- holo stat flashes (top-right window sky of ch8/p53) ----------
STATS=[('8','SYSTEMS',40),('364','STORIES OF DISCOVERY',36),('83','EXPERIMENTS',40),('135','LAWS DECRYPTED',40),('26','GIANTS OF PHYSICS',40)]
V8SP=json.load(open(TB+'work/v8phrases.json'))
STAT_S=[CUES['V8']+V8SP[k]-0.04 for k in ('p8','p364','p83','p135','p26')]
STAT_E=[STAT_S[1],STAT_S[2],STAT_S[3],STAT_S[4],CUES['V8']+V8SP['pend']+0.25]
SX0,SY0,SX1,SY1=1560,20,2260,230;SW_,SH_=SX1-SX0,SY1-SY0;SCX=(SX0+SX1)/2
def stat_layer(i,lt,f,dur):
  num,lab,lsz=STATS[i]
  if lt<0.28:
    a=lt/0.28; a*= 0.45+0.55*(((f*7919)%7)/6.0) if lt<0.2 else 1
  elif lt>dur-0.22: a=max(0,(dur-lt)/0.22)*(0.6+0.4*(((f*31)%5)/4.0))
  else: a=1.0
  a*=0.94+0.06*math.sin(lt*21)*math.sin(lt*6.7)
  if a<=0.01:return None
  sc=1.0+0.10*max(0,1-lt/0.3)**2
  im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
  fn=font(FO,int(86*sc),800);fl=font(FO,int(lsz*sc),700)
  glowtext(im,(SCX,SY0+62),num,fn,(214,250,255,255),CY,20)
  glowtext(im,(SCX,SY0+152),lab,fl,(150,240,255,255),CY,12)
  lw=d.textlength(lab,font=fl)
  bx0=SCX-lw/2-46;bx1=SCX+lw/2+46;yy=SY0+152
  for bx,sg in ((bx0,1),(bx1,-1)):
    d.line([bx,yy-18,bx,yy+18],fill=CY+(220,),width=4);d.line([bx,yy-18,bx+sg*18,yy-18],fill=CY+(220,),width=4);d.line([bx,yy+18,bx+sg*18,yy+18],fill=CY+(220,),width=4)
  arr=np.asarray(im.crop((SX0,SY0,SX1,SY1))).astype(np.float32)
  rows=np.arange(SH_,dtype=np.float32)
  sl=0.78+0.22*(0.5+0.5*np.sin((rows-f*1.4)*2*math.pi/7.0))
  rgb=arr[...,:3];al=arr[...,3]/255*sl[:,None]*a
  sh=3;rc=np.roll(al,sh,axis=1);rm=np.roll(al,-sh,axis=1)
  out_a=np.clip(al+0.35*rc+0.3*rm,0,1)
  col=rgb*al[...,None]+np.array([0,235,255],np.float32)*(0.35*rc)[...,None]+np.array([255,60,210],np.float32)*(0.3*rm)[...,None]
  out_rgb=col/np.maximum(out_a[...,None],1e-3)
  return np.concatenate([np.clip(out_rgb,0,255),np.clip(out_a*255,0,255)[...,None]],axis=-1)
def comp_stats(fr,t,f):
  sid=layout_at(t)
  if sid['id'] not in ('p53','close'):return
  i=None
  for j in range(5):
    if STAT_S[j]<=t<STAT_E[j]: i=j
  if i is None:return
  img=stat_layer(i,t-STAT_S[i],f,STAT_E[i]-STAT_S[i])
  if img is None:return
  r=fr[SY0:SY1,SX0:SX1].astype(np.float32);al=img[...,3:4]/255
  fr[SY0:SY1,SX0:SX1]=(r*(1-al)+img[...,:3]*al).astype(np.uint8)
# ---------- frame sources ----------
class ClipReader:
  def __init__(s,seg):
    full=seg['layout']=='full';s.w,s.h=(W,H) if full else (CR[2]-CR[0],CR[3]-CR[1]);s.full=full
    s.p=subprocess.Popen(['ffmpeg','-loglevel','error','-ss',str(seg['ss']),'-i',seg['src'],'-vf',f"setpts=PTS/{seg['speed']},fps=30,scale={s.w}:{s.h}:flags=lanczos",'-t',str(seg['dur']+0.2),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    s.last=None
  def next(s):
    b=s.p.stdout.read(s.w*s.h*3)
    if len(b)==s.w*s.h*3:s.last=np.frombuffer(b,np.uint8).reshape(s.h,s.w,3)
    if s.full:return s.last.copy()
    fr=BAND.copy();fr[CR[1]:CR[3],CR[0]:CR[2]]=s.last;return fr
  def close(s):
    try:s.p.kill()
    except Exception:pass
cache={}
def still_frame(seg,t):
  if id(seg) not in cache:
    cache.clear();cache[id(seg)]=CB if seg['kind']=='close' else still(seg['path'],seg.get('dark',0))
  big=cache[id(seg)];u=(t-seg['t0'])/max(seg['dur'],0.01)
  z=1+0.065*u;bw,bh=BW/z,BH/z;px=[0,1,-1,0.6][seg.get('pan',0)%4];py=[-0.5,0.3,0.4,-0.3][seg.get('pan',0)%4]
  cx=BW/2+px*(BW-bw)/2*(u*2-1)*0.9;cy=BH/2+py*(BH-bh)/2*(u*2-1)*0.9
  return np.asarray(big.resize((W,H),Image.BILINEAR,box=(cx-bw/2,cy-bh/2,cx+bw/2,cy+bh/2))).copy()
XS=np.arange(W,dtype=np.float32)
def wipe(old,new,k):
  bx=int(k*(W+160))-80;o=new.copy()
  if bx<W:o[:,max(bx,0):]=old[:,max(bx,0):]
  a=max(0,bx-140);b=min(W,bx+140)
  if b>a:
    d=np.abs(XS[a:b]-bx);g=(np.exp(-d/30)*0.9+np.exp(-d/4)*1.3)[None,:,None]
    o[:,a:b]=np.clip(o[:,a:b].astype(np.float32)+g*np.array([60,230,255],np.float32),0,255).astype(np.uint8)
  return o
# ---------- main ----------
NF=int(round(END*FPS))
OUT=TB+'build-the-suit-teaser-final.mp4'
enc=['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-i',TB+'work/final_audio.wav','-map','0:v','-map','1:a',
 '-c:v','libx264','-preset','slow','-crf','22','-maxrate','2300k','-bufsize','4600k','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-movflags','+faststart','-shortest',OUT]
frames=None
if PREVIEW_ONLY:frames=[int(float(x)*FPS) for x in sys.argv[2].split(',')]
P=None if PREVIEW_ONLY else subprocess.Popen(enc,stdin=subprocess.PIPE)
cur=None;rdr=None;lastfr=None;prevlast=None;t_start=time.time()
want=set(frames) if frames else None
for f in range(NF):
  t=f/FPS;s=layout_at(t)
  if s is not cur:
    if rdr:rdr.close();rdr=None
    prevlast=lastfr;cur=s
    if s['kind']=='clip':
      if want is None or any(s['t0']*FPS<=x<(s['t0']+s['dur'])*FPS for x in want):rdr=ClipReader(s)
  if want is not None and f not in want and s['kind']!='clip':continue
  if s['kind']=='clip':
    if rdr is None:continue
    fr=rdr.next()
    if want is not None and f not in want:lastfr=fr;continue
  elif s['kind']=='freeze':
    if 'img' not in s:s['img']=np.asarray(Image.open(s['path']).convert('RGB').resize((W,H),Image.LANCZOS)).copy()
    fr=s['img'].copy()
  else:fr=still_frame(s,t)
  lt=t-s['t0']
  if s['wipe'] and lt<s['wipe'] and prevlast is not None:
    k=lt/s['wipe'];k=k*k*(3-2*k);fr=wipe(prevlast,fr,k)
  comp(fr,t);comp_holo(fr,t) if s['kind']=='close' else None;comp_stats(fr,t,f);lastfr=fr
  if P:P.stdin.write(fr.tobytes())
  else:
    Image.fromarray(fr).save(TB+f'verify/pre_{t:06.2f}.png')
  if f%300==0:print('frame',f,NF,round(time.time()-t_start,1),flush=True)
if P:P.stdin.close();P.wait()
print('done',time.time()-t_start)
