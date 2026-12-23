import numpy as np, subprocess, sys
sys.path.insert(0,'/workspace/teaser/src')
from segs import VSTART, CHIMES, TOTAL
SR=48000
def dec(f,ch):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True)
    return np.frombuffer(r.stdout,np.float32).reshape(-1,ch).copy()
N=int(TOTAL*SR); out=np.zeros((N,2),np.float32)
m=dec('/workspace/teaser-audio.mp3',2)
mus=np.zeros((N,2),np.float32)
XF=1.0
def place(t0,s0,s1,fin,fout):
    seg=m[int(s0*SR):int(s1*SR)].copy(); n=len(seg)
    env=np.ones(n,np.float32)
    if fin: k=int(XF*SR); env[:k]=np.sin(np.linspace(0,np.pi/2,k))
    if fout: k=int(XF*SR); env[-k:]=np.cos(np.linspace(0,np.pi/2,k))
    a=int(t0*SR); b=min(N,a+n); mus[a:b]+=seg[:b-a]*env[:b-a,None]
place(0,0,30.0,False,True); place(29,8,30.0,True,True); place(50,8,30.0,True,True); place(71,8,30.0,True,True); place(92,8,30.0,True,False)
# end fade 3s
k=int(3.0*SR); mus[-k:]*=np.linspace(1,0,k)[:,None]**1.5
# voices
voice=np.zeros(N,np.float32); duck=np.zeros(N,np.float32)
for kname,t in VSTART.items():
    v=dec(f'/workspace/teaser/vo/{kname}.wav',1)[:,0]
    rms=np.sqrt((v**2).mean()); v=v*(0.12/rms)
    a=int(t*SR); voice[a:a+len(v)]+=v; duck[a:a+len(v)]=1
# smooth duck env (attack 0.15, release 0.4) via moving windows
def smooth(x,w):
    w=int(w*SR); c=np.cumsum(np.concatenate([[0],x])); return (c[w:]-c[:-w])/w
d2=np.convolve(duck,np.ones(1),'same')
pad=int(0.35*SR)
dil=np.maximum.reduce([np.roll(duck,s) for s in range(-int(0.2*SR),pad,int(0.05*SR))])
e=np.concatenate([np.zeros(int(0.1*SR)),smooth(dil,0.2)])[:N]
if len(e)<N: e=np.concatenate([e,np.zeros(N-len(e))])
mrms=np.sqrt((m**2).mean())
mus*= (0.10/mrms)  # music base level relative to voice 0.12
gain=1-e*(1-10**(-16/20))
mus*=gain[:,None]
# chimes
ch=np.zeros(N,np.float32)
tt=np.arange(int(0.9*SR))/SR
chime=(np.sin(2*np.pi*1046.5*tt)*0.6+np.sin(2*np.pi*1568*tt)*0.35+np.sin(2*np.pi*2093*tt)*0.15)*np.exp(-tt*5)*np.minimum(1,tt/0.005)
for t in CHIMES:
    a=int(t*SR); b=min(N,a+len(chime)); ch[a:b]+=chime[:b-a]*0.05
# soft hum swell under title (8.8s)
th=np.arange(int(2.5*SR))/SR
hum=(np.sin(2*np.pi*110*th)+0.5*np.sin(2*np.pi*220.5*th))*np.sin(np.pi*th/2.5)**2*0.05
a=int(8.6*SR); ch[a:a+len(hum)]+=hum
out=mus+voice[:,None]+ch[:,None]*np.array([0.9,1.0])
out/=max(1e-6,np.abs(out).max())/0.9
out.astype(np.float32).tofile('/workspace/teaser/mix.f32')
print('ok',N/SR)
sp=duck>0
def db(x): return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
print('voice rms in speech',round(db(voice[sp]),1),'music rms in speech',round(db(mus[sp].mean(1)),1),'music rms no speech',round(db(mus[~sp][:int(90*SR)].mean(1)),1))
