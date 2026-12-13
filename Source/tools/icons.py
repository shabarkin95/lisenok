from pathlib import Path
import shutil,json
folder=Path('old/magic-forest')
out=folder/'icons';out.mkdir(exist_ok=True)
icons={}
for line in Path('lessons').read_text().splitlines()+['|'+m for m in '🏆 ⭐ 🎒 🦊 🪙 🌲 🐻 🍄 🌷 🎯 🏠 🧩 📖 🛍️ 🎁 ⚙️ 🎓 🚀 🌐 🏅 🧸 🪁 🎹 🔭 🛏️ 🪑 🪴 🐰 🦉 🐧 🐯 🦄 🐲 🐱 🐶 🦔 🐼 🐿️ 🚜 🛶 🚂 🚲 🚗 🚎 🚠 🎈 🚢'.split()]:
 for c in line.split('|')[1:]:
  k=c.split(':')[0]
  if ord(k[0])<8000 or k.startswith('●'):continue
  name='-'.join(f'{ord(s):04x}' for s in k)
  for n in [name,name.replace('-fe0f','')]:
   src=Path('package/assets')/(n+'.webp')
   if src.exists():shutil.copy(src,out);icons[k]=n;break
  else:print(k,name)
(folder/'icons.js').write_text('const images='+json.dumps(icons,ensure_ascii=False))
print(len(icons))
