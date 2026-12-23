import sys,subprocess,time
sys.path.insert(0,'/workspace/teaser/src')
from segs import *
def run(k,nk,out):
    N=int(TOTAL*FPS); a=N*k//nk; b=N*(k+1)//nk
    p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
      '-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p','-threads','1',out],stdin=subprocess.PIPE)
    t0=time.time()
    for f in range(a,b):
        p.stdin.write(frame(f/FPS).tobytes())
    p.stdin.close(); p.wait(); print(k,'done',time.time()-t0,flush=True)
if __name__=='__main__':
    run(int(sys.argv[1]),int(sys.argv[2]),sys.argv[3])
