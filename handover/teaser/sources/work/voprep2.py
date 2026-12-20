
import json,subprocess,os
L=json.load(open('/workspace/teaser-build/vo/lines.json'));D='/workspace/teaser-build/vo/final'
out={}
for k in ['V5','V6a']:
  # trim silence both ends, loudnorm to -16 LUFS (two-pass-ish single), 48k stereo wav
  tmp=f'{D}/{k}_t.wav'
  subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{D}/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,areverse','-ar','48000','-ac','1',tmp])
  r=subprocess.run(['ffmpeg','-hide_banner','-i',tmp,'-af','loudnorm=I=-16:TP=-2:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
  j=json.loads(r[r.rindex('{'):r.rindex('}')+1])
  subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-af',f"loudnorm=I=-16:TP=-2:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000",'-ar','48000','-ac','1',f'{D}/{k}.wav'])
  d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/{k}.wav'],capture_output=True,text=True).stdout)
  out[k]=round(d,3)
json.dump(out,open(f'{D}/dur.json','w'));print(out)
