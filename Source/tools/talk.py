from piper import PiperVoice
import json,subprocess
v=PiperVoice.load("voice.onnx")
for i,t in enumerate(json.load(open("list.json"))):
 b=b''.join(c.audio_int16_bytes for c in v.synthesize(t))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(v.config.sample_rate),'-i','-','-b:a','56k',f'game/audio/{i}.mp3'],input=b,check=True)
