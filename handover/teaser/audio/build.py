
import numpy as np, wave, sys
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
src=x.reshape(-1,2)
T=0.67675; p=0.105
beats=p+np.arange(0,60)*T
Tin=beats[8]            # 5.519 s
E=beats[44]             # 29.882 s, last beat before the 30.0 s end
xs=E-6*T                # 25.822 s, 6-beat crossfade
PASSES=int(sys.argv[1]) if len(sys.argv)>1 else 5
FINAL_FADE=3.0
def eqp(n):
    t=np.linspace(0,1,n,endpoint=True)[:,None]
    return np.cos(t*np.pi/2), np.sin(t*np.pi/2)
out=src[:int(round(E*sr))].copy()
seams=[]   # (crossfade start in output, crossfade end in output)
pass_starts=[0.0]  # output time where each pass's source time 0 would be
for k in range(1,PASSES):
    # outgoing pass k-1: its source time xs maps to output time
    pos=int(round((pass_starts[-1]+xs)*sr))
    inc=src[int(round(Tin*sr)):int(round(E*sr))]
    Cn=int(round(E*sr))-int(round(xs*sr))
    fo,fi=eqp(Cn)
    seg=out[pos:pos+Cn]*fo[:len(out)-pos] + inc[:Cn]*fi
    out=np.concatenate([out[:pos], seg, inc[Cn:]])
    seams.append((pos/sr,(pos+Cn)/sr))
    pass_starts.append(pos/sr - Tin)
# final fade
Fn=int(round(FINAL_FADE*sr))
t=np.linspace(0,1,Fn,endpoint=True)[:,None]
out[-Fn:]*=np.cos(t*np.pi/2)
# normalize peak to -1.0 dBFS
peak=np.abs(out).max()
target=10**(-1.0/20)
gain=target/peak
out*=gain
print(f"Tin={Tin:.3f} xs={xs:.3f} E={E:.3f} C={E-xs:.3f} passes={PASSES}")
print("seams (xfade start->end, output time):", [(round(a,3),round(b,3)) for a,b in seams])
print("duration", len(out)/sr, "peak before norm", 20*np.log10(peak), "gain dB", 20*np.log10(gain))
o=wave.open(f"loop_{PASSES}.wav","wb"); o.setnchannels(2); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); o.close()
np.save(f"seams_{PASSES}.npy", np.array(seams))
