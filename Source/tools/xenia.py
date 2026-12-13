import torch,json,subprocess,sys,time
from pathlib import Path
torch.set_num_threads(1)
torch.set_grad_enabled(False)
model=torch.package.PackageImporter('ru.pt').load_pickle('tts_models','model')
path=Path('old/magic-forest/narration')
def say(t,p):
 if p.exists():return
 a=model.apply_tts(text=t,speaker='xenia',sample_rate=24000,put_accent=True,put_yo=True)
 subprocess.run(['ffmpeg','-loglevel','error','-y','-threads','1','-f','f32le','-ar','24000','-i','-','-af','atempo=0.96,highpass=f=85,alimiter=limit=0.95','-b:a','56k',str(p)],input=a.numpy().tobytes(),check=True)
 print(t,flush=True)
count=0
for f in sys.argv[2:]:
 for j,t in enumerate(Path(f).read_text().splitlines()):
  out=path/f"{f}{j}.mp3"
  if j%2==int(sys.argv[1]) and (not out.exists() or out.stat().st_size<1200):
   out.unlink(missing_ok=True);say(t,out);count+=1
   if count==43:sys.exit(0)
