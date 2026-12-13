import json,pathlib,re
P=pathlib.Path
old=json.loads(P('course.js').read_text().split('=',1)[1])
items='''🍁 🌰 🍐 🍎 🍂 🪺 🕸️ 🐚 🪵 🕳️ 🌱 🍒 🍑 🍋 🧅 🧄 🎃 🍅 🍆 🥛 🍞 🍯 🧀 🥚 🧺
🦈 🐡 🐠 🐟 🎣 🐬 🐋 🦭 🦦 🐙 🦀 🦐 🦞 🦪 🪸 🪼 🐢 🦑 🪷 🌿 🐸 🫧 🦢 🐧 🦌
🦁 🦓 🦘 🐨 🦜 🐊 🦇 🐒 🐍 🐫 🦎 🦂 🌵 🦕 🦖 🦣 🐼 redp leopard 🐘 🦒 🐱 🐶 🐰 🐲
🚜 🚚 🛞 🪣 🧹 ⛵ 🚤 🛶 🚢 ⛴️ 🗑️ ♻️ 🚰 🚯 🧴 🚋 🚇 🚌 🚲 ✈️ 🚦 🦺 112 🛑 ⛑️
🪞 🔑 🪟 🚪 🕰️ 🪑 🛏️ 🛋️ 🗄️ 🪴 📺 📻 📱 💻 🖨️ 🥄 🍴 ☕ 🥣 🫖 🧱 🧶 📄 pane 📏
🧥 👕 👖 🧣 🧢 🥾 👟 🩴 👢 🧦 🔨 🪛 🔧 📏2 🖌️ 🪥 🧼 🚿 🧻 🧽 🧤 🎒 ✏️ 🧵 🎀
🖐️ 🦶 🦵 💪 👄 👁️ 👂 👃 👅 🤚 🫀 🫁 🧠 🦷 🩸 🦴 💀 🥦 🤝 👏 😄 😢 😠 😮 😨
🧑‍⚕️ 🩺 🌡️ 🚑 🏥 🧑‍🏫 📚 🏫 👷 📐 🏗️ 🏠 🧑‍🚒 🚒 🛟 🚁 🧑‍🔬 🔬 🔭 🧪 🧲 🧑‍🎨 🎨 🖼️ 📷
🎤 🎭 🎬 🎪 🧑‍🍳 🍳 🍲 🎂 🥖 🧑‍💻 🤖 ⚙️ ⌨️ 🖱️ 🧑‍✈️ 🚂 🚕 🧭 🎹 🎻 🥁 🎺 🪗 🖍️ 🩰
⚽ 🏀 🏐 🏒 🏉 🎿 ⛸️ 🏂 🛷 🥌 🏊 🚣 🏄 🤽 🏃 ⏱️ 🏁 🥇 🤸 ribbon ⭕ 🤸‍♀️ 🧘 🛴 🛼
🛹 🚶 💃 🪩 🎵 🧩 🌉 🗼 🎈 ⛺ 🔦 🪆 🥞 🧸 🪁 shelf lamp chest desk armchair 🌐 🪙 🏆 👑 train
💧 ❄️ 🧊 🧂 💎 🟠 ⚫ 🪨 💡 📅 ☀️ 🌧️ 🌨️ 🌫️ 🌩️ 🏖️ ⛄ 🌅 🌇 🌃 ♨️ ☁️ 🌈 ⚡ 🌪️
🌬️ 🌊 🏞️ 🌋 🏔️ Урал Алтай taiga 🌾 🏜️ desert iceberg island 🗺️ Байкал Волга Нева Ладога Амур Белое Чёрное Балтика Азовское Охотское Камчатка
Москва Минск Пекин Астана Ереван Казань Сочи Петербург Владивосток Карелия Кавказ 🌌 ⭐ 🌍 🪐 Марс Юпитер Меркурий ☄️ Астероид 🌠 🛰️ 📡 🚀 🪂
Союз Восток МКС Гагарин Терешкова Леонов dogs april 1957 observatory 🌑 🌓 🌕 🌗 🌙 👋 🫶 😴 airballoon 📖 🦊 🦄 🦉 🎁 horse'''
m={}
for j,line in enumerate(items.splitlines()):
 assert len(line.split())==25
 for i,t in enumerate(line.split()):m[t]=1000+j*25+i
m.update(dict(zip('🐝 🐜 🐞 🦋 🦟 🐄 🐎 🐑 🐐 🐖 🐣 🐶 🐱 🐰 🐷 🐓 🦆 🪿 🦃 🐔'.split(),range(121,141))))
m.update({'Белка и Стрелка':1356,'12 апреля':1357,'🏝️':1312,'🌻':65,'🌳':1,'🌲':2,'🎀':1244,'🖌️':1138,'✂️':1139,'🐿️':23,'🐯':34,'🦔':27,'🦌':26,'🧣':1128,'🐻':21,'🍄':40,'🌷':62,'🚠':1317})
special={}
for j,(n,cards) in enumerate(old):
 for i,card in enumerate(cards):
  key=card[0]
  if type(key)==int:continue
  if key in m:card[0]=m[key]
  else:
   if key not in special:special[key]=2000+len(special)
   card[0]=special[key]
for j,i,v in [(32,3,1049),(33,1,1311),(48,2,1307),(48,0,1311),(56,4,1123),(84,1,1244),(113,0,1375),(115,1,1067),(110,3,1068),(48,1,1310),(69,2,1251),(119,4,1359),(22,3,1033),(45,2,1282)]:old[j][1][i][0]=v
print(special)
P('../../spec.json').write_text(json.dumps(special,ensure_ascii=False));P('../../map.json').write_text(json.dumps(m,ensure_ascii=False))
P('collection.js').write_text('const levels='+json.dumps(old,ensure_ascii=False,indent=1)+';')
