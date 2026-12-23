import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np,subprocess,json
def ld(p,ch=2):
  b=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ac',str(ch),'-ar','48000','-'],capture_output=True).stdout
  return np.frombuffer(b,np.float32).reshape(-1,ch)
SR=48000
bedal=np.load('bed_al.npy'); N=len(bedal)
def pad(x): return x[:N] if len(x)>=N else np.vstack([x,np.zeros((N-len(x),2),np.float32)])
v4=pad(ld('v4_audio.wav')); m=pad(ld('orig_master.wav')); nw=pad(ld('new_final.wav'))
T=json.load(open(os.path.join(TEASER,'sources','work','timeline.json')))
NF={'A5':'A5_ten','A6':'A6_ten_b','V8':'V8_439'}
bedn=np.load('new_bed_raw.npy'); D=96
bn=np.zeros_like(bedn); bn[D:]=bedn[:-D]; bn*=1.2015314
def align(sig, ref, i):
  best=None
  for off in range(-200,201):
    x=sig[i+off:i+off+len(ref)]
    c=np.dot(x,ref)/np.sqrt(np.dot(x,x)*np.dot(ref,ref))
    if best is None or c>best[1]: best=(off,c)
  return best
resm=(m-bedal).mean(1); resn=(nw-bn).mean(1); res4=(v4-bedal).mean(1)
for k in ['A5','A6','V8']:
  o=ld(f'vo/{k}.wav',1)[:,0]; n=ld(f'newvo/{NF[k]}.wav',1)[:,0]
  i=int(round(T["CUES"][k]*SR))
  ao=align(resm,o,i); an=align(resn,n,i)
  print(k,'old in master',ao,' new in new_final',an)
  io=i+ao[0]; inn=i+an[0]
  L=max(len(o),len(n))+2400
  st=i-1200
  y=res4[st:st+L]
  Xo=np.zeros(L); Xn=np.zeros(L)
  so=io-st; sn=inn-st
  Xo[so:so+len(o)]=o; Xn[sn:sn+len(n)]=n
  A=np.stack([Xn,Xo],1)
  coef,_,_,_=np.linalg.lstsq(A,y,rcond=None)
  r=y-A@coef
  print('   v4 residual = %.3f*new + %.3f*old ; residual after fit rel %.1f dB'%(coef[0],coef[1], 20*np.log10(np.sqrt((r**2).mean())/np.sqrt((y**2).mean()))))
  out=[]
  W=SR
  for s in range(0,L-W,W//2):
    Aw=A[s:s+W]; yw=y[s:s+W]
    c,_,_,_=np.linalg.lstsq(Aw,yw,rcond=None); out.append((round((st+s)/SR,1),round(float(c[0]),2),round(float(c[1]),2)))
  print('   per 0.5s (t,new,old):',out)
print('===== using vo4/new_* clips')
for k in ['A5','A6','V8']:
  o=ld(f'vo/{k}.wav',1)[:,0]; n=ld(f'../vo4/new_{k}.wav',1)[:,0]
  i=int(round(T["CUES"][k]*SR))
  y0=res4
  best=None
  for off in range(-3000,3001):
    x=y0[i+off:i+off+len(n)]
    c=np.dot(x,n)/np.sqrt(np.dot(x,x)*np.dot(n,n))
    if best is None or c>best[1]: best=(off,c)
  print(k,'new clip align in v4',best)
  io=i+95; inn=i+best[0]
  L=max(len(o),len(n))+2400; st=i-1200
  y=res4[st:st+L]
  Xo=np.zeros(L); Xn=np.zeros(L)
  Xo[io-st:io-st+len(o)]=o; Xn[inn-st:inn-st+len(n)]=n
  A=np.stack([Xn,Xo],1)
  coef,_,_,_=np.linalg.lstsq(A,y,rcond=None)
  r=y-A@coef
  print('   v4 residual = %.3f*new + %.3f*old ; residual after fit rel %.1f dB'%(coef[0],coef[1], 20*np.log10(np.sqrt((r**2).mean())/np.sqrt((y**2).mean()))))
  out=[]
  for s in range(0,L-SR,SR//2):
    c,_,_,_=np.linalg.lstsq(A[s:s+SR],y[s:s+SR],rcond=None); out.append((round((st+s)/SR,1),round(float(c[0]),2),round(float(c[1]),2)))
  print('   per 0.5s (t,new,old):',out)
