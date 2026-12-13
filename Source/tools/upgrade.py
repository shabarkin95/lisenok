from pathlib import Path
import json,re
P=Path
s=P('../../before.js').read_text()
def sub(a,b,t):
 global s
 i=s.index(a);s=s[:i]+t+s[s.index(b,i):]
sub(';[6,10,11','const B=', '')
sub('function img(key)','const worlds=',"""function asset(k){return (k<1000?'art/':'plates/')+k+'.webp'}
function img(k){return '<img draggable="false" alt="" src="'+asset(k)+'">'}
const speaker='<svg class="soundSymbol" aria-label="Послушать" viewBox="0 0 28 28"><path d="M3 11H8L15 5V23L8 17H3Z" fill="currentColor"/><path d="M18 10Q22 14 18 18M21 6Q29 14 21 22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>'
""")
s=s.replace("const boardPic=n=>'boards/","const boardPic=n=>'murals/").replace("if(!db.sound||!arr.length)return","if(db.narrator===false||!arr.length)return").replace("audio.src='male/","audio.src='narration/")
s=s.replace("if(!db.music||!db.sound", "if(!db.music")
s=s.replace("B(db.sound?'🔊':'🔇','db.sound=!db.sound;save();silence();nav();tone()','round'),B('⚙','settings()','round')","B(db.narrator===false?'<span class=\"muted\">'+speaker+'</span>':speaker,'toggleVoice(false)','round'),B(img(1211),'settings()','round')")
s=s.replace("function settings(){","""function toggleVoice(inSettings=true){
 db.narrator=db.narrator===false;silence();save();if(inSettings)settings();else nav()
 if(db.narrator)say('cues0')
}
function settings(){""")
s=s.replace("row(B(db.sound?'Звук включён':'Без звука'","row(B(db.narrator===false?'Включить диктора':'Выключить диктора','toggleVoice()','go'),B(db.sound?'Выключить эффекты':'Включить эффекты'").replace("db.music?'Музыка включена'","db.music?'Выключить музыку'")
s=s.replace("s.age===4&&mode===1","s.age===4&&mode===1")
s=s.replace("if(typeof chosen[0]==='string'&&!images[chosen[0]]&&[2,4,5].includes(mode))mode=1","if(l>=90&&[2,4,5].includes(mode))mode=1")
s=s.replace("if(mode===8&&typeof chosen[0]==='string'&&!images[chosen[0]])mode=1","if(mode===7&&l>38)mode=6")
s=s.replace("typeof c[0]==='string'&&!images[c[0]]?", "l>=90||mode===1?")
s=s.replace("ic=k===3?62:k===1?22:levels[k][1][0][0]","ic=cover(k)")
s=s.replace('function map(from){',"""function cover(k){
 const covers={1:22,3:62,9:1291,15:116,19:1010,21:1025,25:1043,31:1052,37:1045,39:92,43:1277,44:1302,49:1,50:1104,54:1133,57:1135,58:1092,59:1095,60:1150,62:1160,65:1167,68:1168,69:1292,74:1191,76:1201,77:1204,80:1225,81:1226+4,89:1210,90:1197,91:1255,92:38,93:2012,94:2016,95:2011,96:2018,97:2023,98:1197,99:2030,100:1338,101:1320,102:1325,103:1327,104:2038,105:1331,107:1217,108:1259,113:1193,114:1336,116:1346,117:1348,118:1353,119:1359}
 return covers[k]??levels[k][1][0][0]
}
function map(from){""")
s=s.replace("let moving=null","let moving=null")
sub('let moving=null','function printWorld',P('../../room.txt').read_text())
s=s.replace("tab?'':heroNames[j]+'<br>'","(tab?decorNames[j]:heroNames[j])+'<br>'")
sub("const furniture=","const key=", """const furniture=[1106,1105,1265,1109,1263,1218,1193,1261,1107,1104,1197,1258,1264,1255,1219,1266,1267,1268,1269,1274,1270,1374]
const decorNames=['Кровать','Стул','Книжный шкаф','Цветок','Мишка','Пианино','Телескоп','Матрёшка','Диван','Часы','Краски','Шарик','Змей','Пазл','Скрипка','Лампа','Сундук','Письменный стол','Кресло','Паровоз','Глобус','Лошадка']
""")
s=s.replace("'🔊'","speaker").replace("'🔉'","speaker").replace('🎲 ','').replace('⭐','★').replace('🔒','·').replace(" · ·"," ·").replace('🎁','Бонус').replace('🪙','мон.')
s=s.replace("pattern=shuffle(['🟡','🔴','🔵','🟢','🔴','🟢'])","pattern=shuffle([2003,2000,2002,2001,2000,2001])")
s=s.replace("pattern.join(' ')","pattern.map(img).join('')").replace("['🟡','🔴','🔵','🟢'].map(k=>B(k,`putBlock('${k}')`))","[2003,2000,2002,2001].map(k=>B(img(k),`putBlock(${k})`,'bead'))").replace("$('line').textContent=pattern.slice(0,++cursor).join(' ')","$('line').innerHTML=pattern.slice(0,++cursor).map(img).join('')")
s=s.replace("walls.includes(j)?'🌲':j===pos?'🦊':j===24?'🏠':'·'","walls.includes(j)?img(2):j===pos?img(1370):j===24?img(1186):'·'")
s=s.replace("const styles=","const styles=")
m=json.load(open('../../map.json'))
m.update({'🎯':1370,'🎀':1149,'🚠':1259,'🎈':1368,'🌲':2,'🎨':1197,'🔭':1193})
for t,k in m.items():
 if ord(t[0])>5000:s=s.replace("'"+t+"'",str(k))
s=s.replace("const rides=[", "const rides=[")
s=s.replace('discovery-2026-2','discovery-2026-3').replace("...range(12).map(boardPic),...Object.values(images).map(id=>'icons/'+id+'.webp')","...range(13).map(boardPic),...range(375).map(j=>asset(1000+j)),...range(54).map(j=>asset(2000+j))").replace("=>'male/'+name","=>'narration/'+name").replace('около 30 МБ','около 50 МБ')
s=s.replace("if(!db.sound)return notice('Включи звук в настройках')","if(!db.sound)return notice('Включи эффекты в настройках')")
s=s.replace("if(rides[w])","if(rides[w])")
P('atlas.js').write_text(s)
