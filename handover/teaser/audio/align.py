
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
mono=x.reshape(-1,2).mean(1)
n=2048;h=128; fps=sr/h
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr)
def bf(lo,hi):
    b=np.log1p(10*S[:,(fr>=lo)&(fr<hi)]); d=np.maximum(0,np.diff(b,axis=0)).sum(1); return d
full=bf(0,20000); low=bf(30,150)
def env(d,t0,t1):
    return d[int(t0*fps):int(t1*fps)]
# tempo from full flux autocorr with parabolic interp, using 8-30s
f=full-full.mean(); ac=np.correlate(f,f,'full')[len(f)-1:]
lags=np.arange(len(ac))/fps
m=(lags>0.6)&(lags<0.75); k=np.where(m)[0][np.argmax(ac[m])]
a,b,c=ac[k-1],ac[k],ac[k+1]; off=0.5*(a-c)/(a-2*b+c); T=(k+off)/fps
print("beat",T,"BPM",60/T)
# for half-beat
m=(lags>0.3)&(lags<0.37); k=np.where(m)[0][np.argmax(ac[m])]
print("half-beat peak lag", lags[k])
# alignment: correlate onset env of outgoing region [xs, xs+C] vs incoming [Tin + (xs - X?) ...]
# outgoing source time t <-> incoming source time Tin + (t - xs) + delta. Find delta maximizing correlation.
def align(sig, xs, C, Tin, dmax=0.4):
    A=env(sig,xs,xs+C); A=A-A.mean()
    best=[]
    for d in np.arange(-dmax,dmax,1/fps):
        B=env(sig,Tin+d,Tin+d+C)
        if len(B)<len(A): continue
        B=B[:len(A)]-B[:len(A)].mean()
        best.append((np.dot(A,B)/np.linalg.norm(A)/np.linalg.norm(B), d))
    best.sort(reverse=True)
    return best[0], [b for b in best if abs(b[1])<0.01][0]
for sig,name in [(full,"full"),(low,"low")]:
  for xs,C in [(27.0,3.0),(26.5,3.5),(27.5,2.5)]:
    for Tin in [4.50,5.17,5.84,6.52,7.19,7.86]:
        (c,d),(c0,d0)=align(sig,xs,C,Tin)
        print(f"{name} xs={xs} C={C} Tin={Tin}: best shift {d:+.3f}s corr {c:.2f} | corr at 0 shift {c0:.2f}")
