from pathlib import Path
p=Path('atlas.js')
s=p.read_text()
s=s.replace('1107,1104,1197','1107,1383,1197').replace('1270,1374]','1270,1374,1376,1377,1378,1379,1380,1381,1382]').replace("'Лошадка']","'Лошадка','Ковёр','Картина','Пирамидка','Машинка','Атлас природы','Кукольный домик','Котёнок']")
s=s.replace('items:[0,1,2,4,15],positions','items:[0,1,2],positions')
s=s.replace('let s=db.users', 'db.narrator??=db.sound\nlet s=db.users')
s=s.replace('const furnishing=[[21,88,36],[50,88,14],[82,79,23]','const furnishing=[[20,89,35],[48,88,14],[83,80,24]').replace('[49,25,11]','[68,32,10]').replace('[53,81,25]','[53,80,26]').replace('[22,88,15]]','[22,88,15],[53,98,33],[50,43,20],[60,96,9],[42,96,11],[49,96,13],[71,88,18],[68,96,10]]')
s=s.replace('function room(){\n moving', '''function room(){
 if(!s.roomReady){
  s.items=[...new Set([...s.items,4,15,17,22,23])]
  s.stored=[]
  for(const [id,[x,y]] of Object.entries(s.positions))position(+id,x,y+furnishing[id][2]*.75)
  s.roomReady=true;save()
 }
 moving''')
s=s.replace("deg\">\x60+s.items.map(v=>","deg\">\x60+s.items.filter(v=>!s.stored.includes(v)).map(v=>")
s=s.replace('return `<button aria-label="${decorNames[v]}"','return `<button class="${v===22?\'rug\':\'\'}" aria-label="${decorNames[v]}"').replace('z-index:${Math.round(y)}','z-index:${v===22?1:Math.round(y)}')
s=s.replace("+'</div><small>Перетащи предмет или выбери его и нажми на новое место.</small>'+row(",'''+'</div><small>Перетащи предмет или выбери его и нажми на новое место.</small>'+row('<button id="shelve" hidden onclick="s.stored.push(moving);save();room()">Убрать</button>', ''')
s=s.replace("+'<h3>Сувениры · '", """+(s.stored.length?'<h3>В кладовой</h3>'+grid(s.stored.map(v=>B(img(furniture[v])+'Вернуть',`restoreItem(${v})`,'tile stock')),3):'')+'<h3>Сувениры · '""")
s=s.replace('function grab(e,v,b){','''function restoreItem(v){
 s.stored=s.stored.filter(k=>k!==v);delete s.positions[v];save();room()
}
function grab(e,v,b){
 if(!e.isPrimary)return''')
s=s.replace('b.style.zIndex=Math.round(y)','b.style.zIndex=v===22?1:Math.round(y)').replace('if(drag.moved){moving=null;save()}','''if(drag.moved){moving=null;$('shelve').hidden=true;document.querySelector('#home .pick')?.classList.remove('pick');save()}''')
s=s.replace('Math.max(m*3.56,y)','Math.max(v===22?m*1.52:m*3.56,y)')
s=s.replace(' moving=v;document',""" moving=v;$('shelve').hidden=false;$('shelve').textContent='Убрать в кладовую';document""")
s=s.replace("function store(tab=0){","function store(tab=0){").replace("tab?'В домике':","tab?s.stored?.includes(j)?'Вернуть':'В комнате':")
s=s.replace(' if(!tab)s.hero=j',' if(tab&&s.stored?.includes(j))return restoreItem(j)\n if(!tab)s.hero=j')
s=s.replace('range(375)','range(384)').replace("allowed(k)?'':' ·'","''")
s=s.replace('114:1336','114:2049').replace('91:1255','91:2005').replace('93:2012','93:2012').replace('95:2011','95:2011').replace('90:1197','90:2000')
s=s.replace("if(mode===7&&l>38)mode=6","if(mode===7&&[26,27,40,41].includes(l))mode=6\n if(mode===7&&l>38)mode=6")
s=s.replace('function nav(){','function nav(){').replace(" $('foot').innerHTML=[[",""" const tools=$('head').querySelectorAll('.round')
 tools[0].setAttribute('aria-label',db.narrator?'Выключить диктора':'Включить диктора')
 tools[1].setAttribute('aria-label','Настройки')
 $('foot').innerHTML=[[""")
s=s.replace("if(db.narrator)say('cues0')","if(db.narrator)say('cues0')")
s=s.replace('if(db.narrator===false||!arr.length)return','if(db.narrator===false||!arr.length)return')
s=s.replace("const sample=mode===9?","""const prompt=l===98&&mode===1?'<div class="sequence">'+[1,0,1].map(v=>img(v?[2002,2003,2001,2000,2002][idx]:chosen[0])).join('')+' ?</div>':''
 const sample=mode===9?""").replace("$('play').innerHTML=sample+grid","$('play').innerHTML=prompt+sample+grid")
p.write_text(s)
