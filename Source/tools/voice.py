import torch,json,subprocess
torch.set_num_threads(3)
model=torch.package.PackageImporter('ru.pt').load_pickle('tts_models','model')
def say(t,path):
 a=model.apply_tts(text=t,speaker='xenia',sample_rate=24000,put_accent=True,put_yo=True)
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','24000','-i','-','-b:a','64k',path],input=a.numpy().tobytes(),check=True)
say('Это с+осна.','demo.mp3')
from pathlib import Path
lines=[s.split('|') for s in Path('words').read_text().splitlines()]
path=Path('old/magic-forest')
(path/'data.js').write_text('const entries='+json.dumps(lines,ensure_ascii=False).replace('+','')+';')
extra=['Покажи, где','Посмотри на кусочек. Где вся картинка?','Запомни картинку. Потом найди её.','Собери картинку. Нажми на две части, чтобы поменять их местами.','В лесу не трогай и не пробуй грибы. По картинке нельзя узнать, безопасен ли гриб.','Что здесь лишнее?','Отлично!','Попробуем ещё раз!','Кто был на картинке?','Что было на картинке?','Выбери другую часть.','Ура! Путь открыт!','Начать игру','Познакомиться','Дальше','На карту','Открой сундук после пяти заданий.','Привет! Нажми на деревья, чтобы начать путешествие.','Деревья','Животные','Грибы','Цветы']
for j,t in enumerate([n+'. '+f for n,f in lines]+['Где '+n.lower()+'?' for n,f in lines]+extra):
 out=str(path/f'speech/{j}.mp3')
 if not Path(out).exists():say(t,out)
