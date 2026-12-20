
import numpy as np, wave
def load(fn):
    w=wave.open(fn); sr=w.getframerate(); ch=w.getnchannels()
    x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
    return x.reshape(-1,ch), sr
y,sr=load("decoded_full.wav")
mono=y.mean(1)
print("decoded dur", len(y)/sr, "sample peak dBFS", 20*np.log10(np.abs(y).max()), "clipped samples", int((np.abs(y)>=0.9999).sum()))
seams=np.load("seams_5.npy")
def rms(a): return 20*np.log10(np.sqrt(np.mean(a**2))+1e-12)
# body reference: median 0.25s RMS over 10..25 s
body=np.median([rms(mono[int(t*sr):int((t+.25)*sr)]) for t in np.arange(10,25,.25)])
print("body median RMS (10-25s):", round(body,1))
for i,(a,b) in enumerate(seams):
    c=(a+b)/2
    print(f"\nSeam {i+1}: crossfade {a:.3f} -> {b:.3f} (output)")
    vals=[]
    for t in np.arange(a-4, b+4, 0.25):
        v=rms(mono[int(t*sr):int((t+.25)*sr)]); vals.append(v)
        mark = " <xf" if a-0.01<=t<b else ""
        print(f"  {t:7.2f} {v:6.1f}{mark}")
    vals=np.array(vals)
    print(f"  min {vals.min():.1f} max {vals.max():.1f}; windows below -20 dB: {(vals<-20).sum()}")
    # sample discontinuity check: max sample step
    seg=y[int((a-4)*sr):int((b+4)*sr)]
    print("  max |sample-to-sample jump| in window:", round(np.abs(np.diff(seg,axis=0)).max(),3))
# overall quiet check
allr=np.array([rms(mono[int(t*sr):int((t+.25)*sr)]) for t in np.arange(0,len(mono)/sr-3.0,.25)])
tt=np.arange(0,len(mono)/sr-3.0,.25)
low=tt[allr<-20]
print("\nwindows < -20 dBFS RMS before final fade (excl. intro 0-8s):", [round(t,2) for t in low if t>8])
print("intro windows < -20:", [ (round(t,2), round(v,1)) for t,v in zip(tt,allr) if t<=8 and v<-20])
# final fade profile
print("\nfinal 4 s:")
for t in np.arange(len(mono)/sr-4, len(mono)/sr, 0.25):
    print(f"  {t:7.2f} {rms(mono[int(t*sr):int((t+.25)*sr)]):6.1f}")
