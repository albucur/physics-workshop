
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
src=x.reshape(-1,2); L=len(src)/sr
T=0.6734
def beat_near(t,p=0.0):
    # snap to beat grid; grid unknown phase -> use detected kick beats
    return t
def stitch(Tin, xf_start, xf_len, passes=2, fade_curve="eqp"):
    out = src.copy(); out_start = 0
    seams=[]
    for k in range(1,passes):
        inc = src[int(round(Tin*sr)):]
        s = int(round(xf_start*sr))  # crossfade start, measured in source time of outgoing pass
        # position in out where outgoing pass's source time xf_start occurs
        # outgoing pass begins in out at out_start
        pos = out_start + s
        C = int(round(xf_len*sr))
        t = np.linspace(0,1,C,endpoint=False)[:,None]
        fo = np.cos(t*np.pi/2); fi = np.sin(t*np.pi/2)
        a = out[pos:pos+C]*fo
        b = inc[:C]*fi
        m=min(len(a),len(b))
        new = np.concatenate([out[:pos], a[:m]+b[:m], inc[m:]])
        seams.append(pos/sr)
        out = new
        out_start = pos - int(round(Tin*sr))
    return out, seams
def rms_prof(y, t0, t1, hop=0.25):
    mo=y.mean(1); r=[]
    for t in np.arange(t0,t1,hop):
        seg=mo[int(t*sr):int((t+hop)*sr)]
        r.append((t,20*np.log10(np.sqrt(np.mean(seg**2))+1e-12)))
    return r
if __name__=="__main__":
    import sys
    for Tin, xs, C in [(5.17,27.0,3.0),(5.17,26.5,3.5),(5.17,27.5,2.5),(5.84,27.0,3.0),(4.50,27.0,3.0),(6.52,27.0,3.0),(7.86,28.0,2.0),(5.17,28.0,2.0)]:
        y,seams=stitch(Tin,xs,C)
        seam_end = xs+C
        prof=rms_prof(y, xs-3, seam_end+5)
        print(f"\nTin={Tin} xfade {xs}->{xs+C} ({C}s) seam starts at out {seams[0]:.2f}")
        print(" ".join(f"{t:.2f}:{v:.1f}" for t,v in prof))
