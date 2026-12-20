
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
src=x.reshape(-1,2); mono=src.mean(1)
T,p=np.load("grid.npy"); print("grid T,p",T,p,"BPM",60/T)
beats=np.arange(p,30,T)
def rms(a): return 20*np.log10(np.sqrt(np.mean(a**2))+1e-12)
hop=int(0.25*sr)
def prof(y,t0,t1):
    mo=y.mean(1); out=[]
    for t in np.arange(t0,t1,0.25):
        out.append(rms(mo[max(0,int(t*sr)):int((t+0.25)*sr)]))
    return np.array(out)
n=2048;h=128; fps=sr/h
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
flux=np.maximum(0,np.diff(np.log1p(10*S),axis=0)).sum(1)
def onset_align(xs,C,Tin):
    A=flux[int(xs*fps):int((xs+C)*fps)]; B=flux[int(Tin*fps):int(Tin*fps)+len(A)]
    A=A-A.mean(); B=B-B.mean()
    best=(-9,0)
    for d in range(-int(0.4*fps),int(0.4*fps)):
        BB=flux[int(Tin*fps)+d:int(Tin*fps)+d+len(A)]
        if len(BB)<len(A): continue
        BB=BB-BB.mean(); c=np.dot(A,BB)/np.linalg.norm(A)/np.linalg.norm(BB)
        if c>best[0]: best=(c,d/fps)
    c0=np.dot(A,B)/np.linalg.norm(A)/np.linalg.norm(B)
    return best, c0
def make(Tin, xs, E, curve="eqp"):
    C=E-xs
    inc=src[int(round(Tin*sr)):]
    pos=int(round(xs*sr)); Cn=int(round(E*sr))-pos
    t=np.linspace(0,1,Cn,endpoint=True)[:,None]
    if curve=="eqp": fo=np.cos(t*np.pi/2); fi=np.sin(t*np.pi/2)
    else: fo=1-t; fi=t
    seg=src[pos:pos+Cn]*fo + inc[:Cn]*fi
    return np.concatenate([src[:pos], seg, inc[Cn:]])
rows=[]
for bi in range(5,13):
    Tin=beats[bi]
    for E in [29.882, 30.0]:
      for nb in [3,4,5,6]:
        xs = E - nb*T
        # beat alignment: (xs - Tin) should be integer beats
        k=(xs-Tin)/T; mis=abs(k-round(k))*T
        y=make(Tin,xs,E)
        seam_end = E
        pr=prof(y, xs-2, seam_end+6)
        # dip: min over window from xs to seam_end+4 relative to median body level (~ -14.5)
        tt=np.arange(xs-2, seam_end+6, 0.25)
        m=(tt>=seam_end-1.0)&(tt<=seam_end+4.0)
        dip=pr[m].min()
        body=np.median(prof(y,10,25))
        (c,d),c0=onset_align(xs,E-xs,Tin)
        rows.append((bi,Tin,xs,E,nb*T,mis,dip,body,d,c))
print("beat Tin    xs     E    C    beatmis  minRMS  body  onsetBestShift corr")
for r in rows:
    print(f"{r[0]:3d} {r[1]:6.3f} {r[2]:6.3f} {r[3]:6.3f} {r[4]:5.2f} {r[5]*1000:6.0f}ms {r[6]:6.1f} {r[7]:6.1f} {r[8]:+.3f} {r[9]:.2f}")
