import re,sys,subprocess
files=subprocess.run(['rg','-l','--glob','!assets/vendor/**','--glob','!tools/**','--glob','!docs/**','--glob','!art-sources/**','--glob','!refs/**','-g','*.css','-g','*.html','-g','*.js',r"font(-size)?:[^;}]*\d+px"],capture_output=True,text=True).stdout.split()
decl=re.compile(r"(font(?:-size)?:)([^;}\"']*)")
px=re.compile(r"(\d+(?:\.\d+)?)px")
def r(m):
    v=float(m.group(1))/16; return ('%.4f'%v).rstrip('0').rstrip('.')+'rem'
n=0
for f in files:
    s=open(f).read()
    t=decl.sub(lambda m:m.group(1)+px.sub(r,m.group(2)),s)
    if t!=s:
        n+=1;open(f,'w').write(t)
print(n,'files',files)
