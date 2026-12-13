import torch,json,subprocess,sys,time
from pathlib import Path
torch.set_num_threads(1)
model=torch.package.PackageImporter('ru.pt').load_pickle('tts_models','model')
path=Path('old/magic-forest/male')
def say(t,p):
 if p.exists():return
 a=model.apply_tts(text=t,speaker='aidar',sample_rate=24000,put_accent=False,put_yo=False)
 subprocess.run(['ffmpeg','-loglevel','error','-y','-threads','1','-f','f32le','-ar','24000','-i','-','-af','asetrate=25500,aresample=24000,atempo=0.93,highpass=f=85,treble=g=2,alimiter=limit=0.95','-b:a','56k',str(p)],input=a.numpy().tobytes(),check=True)
 print(t,flush=True)
for f in sys.argv[1:]:
 for j,t in enumerate(Path(f).read_text().splitlines()):
  if t:say(t,path/f'{f}{j}.mp3')
