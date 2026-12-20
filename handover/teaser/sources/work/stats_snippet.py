# ---------- holo stat flashes (top-right window sky of ch8/p53) ----------
STATS=[('8','SYSTEMS'),('364','STORIES'),('83','EXPERIMENTS'),('135','LAWS DECRYPTED'),('26','GIANTS OF PHYSICS')]
STAT0=CUES['V8']+0.1;STATD=1.5
SX0,SY0,SX1,SY1=1560,20,2260,300;SW_,SH_=SX1-SX0,SY1-SY0;SCX=(SX0+SX1)/2
def stat_layer(i,lt,f):
  num,lab=STATS[i]
  if lt<0.28:
    a=lt/0.28; a*= 0.45+0.55*(((f*7919)%7)/6.0) if lt<0.2 else 1
  elif lt>STATD-0.22: a=max(0,(STATD-lt)/0.22)*(0.6+0.4*(((f*31)%5)/4.0))
  else: a=1.0
  a*=0.94+0.06*math.sin(lt*21)*math.sin(lt*6.7)
  if a<=0.01:return None
  sc=1.0+0.10*max(0,1-lt/0.3)**2
  im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
  fn=font(FO,int(118*sc),800);fl=font(FO,int(50*sc),700)
  glowtext(im,(SCX,SY0+88),num,fn,(214,250,255,255),CY,20)
  glowtext(im,(SCX,SY0+205),lab,fl,(150,240,255,255),CY,12)
  lw=d.textlength(lab,font=fl)
  bx0=SCX-lw/2-46;bx1=SCX+lw/2+46;yy=SY0+205
  for bx,sg in ((bx0,1),(bx1,-1)):
    d.line([bx,yy-22,bx,yy+22],fill=CY+(220,),width=4);d.line([bx,yy-22,bx+sg*22,yy-22],fill=CY+(220,),width=4);d.line([bx,yy+22,bx+sg*22,yy+22],fill=CY+(220,),width=4)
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
  i=int((t-STAT0)//STATD)
  if t<STAT0 or i>4:return
  img=stat_layer(i,t-STAT0-i*STATD,f)
  if img is None:return
  r=fr[SY0:SY1,SX0:SX1].astype(np.float32);al=img[...,3:4]/255
  fr[SY0:SY1,SX0:SX1]=(r*(1-al)+img[...,:3]*al).astype(np.uint8)
