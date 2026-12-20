
import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
L=json.load(open('/workspace/teaser-build/vo/lines.json'));D='/workspace/teaser-build/vo/final';os.makedirs(D,exist_ok=True)
def go(k):
  sp,t=L[k];v,p=('en-US-AvaMultilingualNeural','-2Hz') if sp=='V' else ('en-US-AndrewMultilingualNeural','+2Hz')
  for i in range(3):
    r=subprocess.run(['/workspace/tts-venv/bin/edge-tts','--voice',v,'--rate=+4%','--pitch='+p,'--text',t,'--write-media',f'{D}/{k}.mp3'],capture_output=True,text=True)
    if r.returncode==0 and os.path.getsize(f'{D}/{k}.mp3')>1000: return k+' ok'
  return k+' FAIL '+r.stderr[-200:]
with ThreadPoolExecutor(6) as ex:
  for x in ex.map(go,L): print(x)
