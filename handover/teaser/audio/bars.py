
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
mono=x.reshape(-1,2).mean(1)
n=4096;h=512; ft=h/sr
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr)
C=np.zeros((len(S),12))
for k in range(1,len(fr)):
    if 50<fr[k]<3000:
        C[:,int(round(12*np.log2(fr[k]/440.0)))%12]+=S[:,k]
C/=np.linalg.norm(C,axis=1,keepdims=True)+1e-9
# self-similarity matrix coarse print every 0.25s? too big. Instead compute for lag candidates the mean similarity
def ssm_lag(lag):
    d=int(round(lag/ft)); 
    return np.mean(np.sum(C[:-d]*C[d:],1))
print("chroma similarity vs lag:")
for lag in np.arange(0.5,15,0.25):
    print(f"{lag:5.2f} {ssm_lag(lag):.3f}", end="   ")
    if round(lag*4)%8==0: print()
print()
# low freq spectrum: bass note per 0.5s
print("bass note per 0.5s (40-250Hz peak):")
names="C C# D D# E F F# G G# A A# B".split()
for s in np.arange(0,29.6,0.5):
    seg=S[int(s/ft):int((s+0.5)/ft)].mean(0)
    m=(fr>40)&(fr<250); k=np.where(m)[0][np.argmax(seg[m])]
    f0=fr[k]; midi=69+12*np.log2(f0/440)
    print(f"{s:4.1f}:{names[int(round(midi))%12]}{int(round(midi))//12-1}({f0:.0f}Hz)", end="  ")
    if round(s*2)%8==7: print()
