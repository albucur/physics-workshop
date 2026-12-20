
import numpy as np,subprocess,glob
from PIL import Image
W,H=1280,720
A=sorted(glob.glob('/workspace/teaser-build/clips/gwframes/f*.png'))
def rd(p): return np.asarray(Image.open(p).convert('RGB'))
p=subprocess.run(['ffmpeg','-loglevel','error','-i','/workspace/teaser-build/clips/act5b.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
B=np.frombuffer(p,np.uint8).reshape(-1,H,W,3)
enc=lambda out:subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','30','-i','-','-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-r','30',out],stdin=subprocess.PIPE)
e1=enc('/workspace/teaser-build/preview/checkride-gravity-well-only.mp4')
for f in A: e1.stdin.write(rd(f).tobytes())
e1.stdin.close();e1.wait()
N=12;xs=np.arange(W)[None,:,None].astype(np.float32)
e2=enc('/workspace/teaser-build/preview/act5-checkride-preview.mp4')
for f in A[:-N]: e2.stdin.write(rd(f).tobytes())
for i in range(N):
  k=(i+1)/(N+1);k=k*k*(3-2*k);bx=k*(W+120)-60
  a=rd(A[len(A)-N+i]).astype(np.float32);b=B[i].astype(np.float32).copy()
  b[::3]*=0.82
  m=(xs<bx).astype(np.float32);o=b*m+a*(1-m)
  d=np.abs(xs-bx);g=np.exp(-d/26)*0.9+np.exp(-d/3)*1.2
  o=o+g*np.array([60,230,255],np.float32)[None,None,:]
  e2.stdin.write(np.clip(o,0,255).astype(np.uint8).tobytes())
for fr in B[N:]: e2.stdin.write(fr.tobytes())
e2.stdin.close();e2.wait();print('ok',len(A),len(B))
