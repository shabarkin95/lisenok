from pathlib import Path
p=Path('atlas.js')
s=p.read_text()
s=s.replace("function store(tab=0){","""const styles=['🧢','🧣','🎀','🎒','🦺','👑']
function wardrobe(){
 s.gear??=[]
 modal('Гардероб · '+s.money+' 🪙',grid(styles.map((v,j)=>B(img(v)+(s.gear.includes(j)?s.wear===j?'Снять':'Надеть':(50+j*25)+' 🪙'),'equip('+j+')','tile stock')),3),'store()')
}
function equip(j,confirmed=false){
 let price=50+j*25
 if(!s.gear.includes(j)){
 if(price>s.money)return notice('Ещё '+(price-s.money)+' 🪙')
 if(!confirmed)return modal('Новый аксессуар','<div class="bigPic">'+img(styles[j])+'</div>'+B('Купить за '+price+' 🪙','equip('+j+',true)','go'),'wardrobe()')
 s.money-=price;s.gear.push(j)
 }
 s.wear=s.wear===j?null:j;map()
}
function store(tab=0){""")
s=s.replace("B('Мебель','store(1)',tab?'go':'')","B('Мебель','store(1)',tab?'go':''),B('Гардероб','wardrobe()')")
s=s.replace('${avatar()}</div>','${avatar()}${s.wear==null?\'\':\'<div class="wear style\'+s.wear+\'">\'+img(styles[s.wear])+\'</div>\'}</div>',1)
s=s.replace("if(moving===v&&v===5)return piano();","if(moving===v&&v===5)return piano();if(moving===v&&v===6)return starsGame();if(moving===v&&v===2)return atlas();")
s=s.replace("if(mode===5&&l>3)mode=6","if(mode===5&&l>3)mode=6")
s=s.replace("let size=mode===8?","if(mode===8&&typeof chosen[0]==='string'&&!images[chosen[0]])mode=1\n let size=mode===8?")
s=s.replace("option=shuffle([chosen,...shuffle(pool.filter(c=>c[0]!==chosen[0])).slice(0,size-1)])","option=shuffle([chosen,...shuffle(pool.filter(c=>c[0]!==chosen[0])).slice(0,size-1)])")
s=s.replace("if(mode===9)$('play')","if(mode===9)$('play')")
s=s.replace("s.visits[Math.floor(l/10)]++;save();quiz()", "s.visits[Math.floor(l/10)]++;save();quiz()")
s=s.replace("if(s.seconds%1200===0)","if(s.seconds%1200===0)")
s=s.replace("return modal('Тренировка','<h2>'+score()", "return modal('Тренировка','<h2>'+score()")
s=s.replace("let size=mode===8?", "let size=mode===8?")
s=s.replace("if(!r.a", "if(!r.a")
s=s.replace("if(w===11)say('cues16')","if(w===11)say('cues16')")
s=s.replace("const cards", "const cards")
s=s.replace('w=Math.floor((next()<0?119:next())/10);map()\nif(\'serviceWorker',"""w=Math.floor((next()<0?119:next())/10);map()
if('serviceWorker""")
p.write_text(s)
