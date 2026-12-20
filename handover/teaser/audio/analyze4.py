
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
st=x.reshape(-1,2); mono=st.mean(1)
n=2048;h=256
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr); fps=sr/h
def bf(lo,hi):
    b=np.log1p(10*S[:,(fr>=lo)&(fr<hi)]); return np.maximum(0,np.diff(b,axis=0)).sum(1)
kick=bf(30,150); full=bf(0,22050)
for name,d in [("kick",kick),("full",full)]:
    dd=d-d.mean(); ac=np.correlate(dd,dd,'full')[len(dd)-1:]
    lags=np.arange(len(ac))/fps
    m=(lags>0.55)&(lags<0.8); i=np.where(m)[0]
    # parabolic interpolation
    k=i[np.argmax(ac[i])]; a,b,c=ac[k-1],ac[k],ac[k+1]; off=0.5*(a-c)/(a-2*b+c)
    T=(k+off)/fps
    print(name,"period",round(T,4),"BPM",round(60/T,2))
# beat phase via kick comb
T=0.6734*fps
best=None
for p in np.arange(0,T,0.1):
    s=sum(kick[int(round(p+j*T))] for j in range(int((len(kick)-p)/T)))
    if best is None or s>best[0]: best=(s,p)
ph=best[1]/fps
beats=np.array([ph+j*0.6734 for j in range(60) if ph+j*0.6734<30])
print("kick beats:", " ".join(f"{b:.2f}" for b in beats))
# RMS 0.1s + low band energy + per-channel
print("\n t    rms  low(<200Hz) rms  high(>4k) rms")
hop=int(0.1*sr)
def rmsdb(a): return 20*np.log10(np.sqrt(np.mean(a**2))+1e-12)
F=np.fft.rfft(mono)
low=np.fft.irfft(F*((np.fft.rfftfreq(len(mono),1/sr)<200)),len(mono))
high=np.fft.irfft(F*((np.fft.rfftfreq(len(mono),1/sr)>4000)),len(mono))
for i in range(0,len(mono),hop):
    t=i/sr
    print(f"{t:5.1f} {rmsdb(mono[i:i+hop]):6.1f} {rmsdb(low[i:i+hop]):6.1f} {rmsdb(high[i:i+hop]):6.1f}")
