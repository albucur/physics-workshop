
import numpy as np, wave
flux = np.load("flux.npy"); sr=44100; h=512; fps=sr/h
f = flux - flux.mean()
ac = np.correlate(f, f, 'full')[len(f)-1:]
lags = np.arange(len(ac))/fps
for lo,hi in [(0.3,1.0),(1.0,2.5),(2.5,6),(6,12)]:
    m=(lags>=lo)&(lags<hi)
    idx=np.where(m)[0]
    # local maxima
    lm=[i for i in idx if ac[i]>=ac[i-1] and ac[i]>=ac[i+1]]
    lm=sorted(lm,key=lambda i:-ac[i])[:5]
    print(lo,hi,[(round(lags[i],3), round(60/lags[i],1), round(ac[i]/ac[0],3)) for i in lm])
# onset peaks
pk=[i for i in range(1,len(flux)-1) if flux[i]>flux[i-1] and flux[i]>=flux[i+1] and flux[i]>0.5*flux.std()]
print("onsets:", " ".join(f"{i/fps:.2f}" for i in pk))
# low-frequency onset (kick) 
w=wave.open("src.wav"); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
mono=x.reshape(-1,2).mean(1)
n=2048
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr)
def band_flux(lo,hi):
    b=np.log1p(10*S[:,(fr>=lo)&(fr<hi)]); d=np.maximum(0,np.diff(b,axis=0)).sum(1); return d
for name,(lo,hi) in {"kick":(30,150),"mid":(150,2000),"high":(4000,16000)}.items():
    d=band_flux(lo,hi); d=d-d.mean()
    a=np.correlate(d,d,'full')[len(d)-1:]
    m=(lags>0.3)&(lags<1.0); i=np.where(m)[0][np.argmax(a[m])]
    m2=(lags>1.0)&(lags<4.5); j=np.where(m2)[0][np.argmax(a[m2])]
    print(name,"beat",round(lags[i],3),round(60/lags[i],1),"long",round(lags[j],3))
