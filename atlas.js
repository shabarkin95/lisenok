'use strict'
const $=id=>document.getElementById(id), box=$('box'), range=n=>Array.from({length:n},(_,i)=>i)
function shuffle(a){a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const B=(text,action,style='')=>`<button class="${style}" onclick="${action}">${text}</button>`
const grid=(rows,n=3)=>`<div class="grid" style="--n:${n}">${rows.join('')}</div>`
const row=(...items)=>'<div class="row">'+items.join('')+'</div>'
function asset(k){return (k<1000?'art/':'plates/')+k+'.webp'}
function img(k){return '<img draggable="false" alt="" src="'+asset(k)+'">'}
const speaker='<svg class="soundSymbol" aria-label="Послушать" viewBox="0 0 28 28"><path d="M3 11H8L15 5V23L8 17H3Z" fill="currentColor"/><path d="M18 10Q22 14 18 18M21 6Q29 14 21 22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>'
const worlds=['Волшебный лес','Солнечная ферма','Тайны воды','Вокруг планеты','Секреты природы','Мир вокруг меня','Человек и здоровье','Город профессий','Спорт и увлечения','Академия знаний','Большая география','Космическая экспедиция']
const quests=['Найди на прогулке два разных опавших листа. Сравни их края.','Посади луковицу и наблюдай за ростом зелени.','Найди на карте ближайшую реку. Спроси, куда она течёт.','Нарисуй животное, которому зимой помогает густая шерсть.','Три дня подряд отмечай погоду рисунком.','Найди дома по одному предмету из дерева, бумаги и ткани.','Покажи мимикой три эмоции. Пусть близкие угадают их.','Расспроси близкого человека, какие задачи он решает на работе.','Придумай движение и научи ему семью.','Посчитай окна в комнате и найди три круглых предмета.','Покажи на карте России, где ты живёшь.','Вместе со взрослым посмотри на Луну и нарисуй её форму.']
const awards=['Хранитель леса','Юный садовод','Капитан','Следопыт','Метеоролог','Мастер','Знаток здоровья','Изобретатель','Чемпион','Знаток','Географ','Космонавт']
const trophies=[2,65,1030,34,1297,1104,1160,1210,1272,1181,1338,1193]
const rides=['',1075,1082,1215,1259,1093,1093,1092,1093,1215,1368,1348]
const heroes=[1370,134,132,23,1066,26,133,27,1048,34,1371,1063,1210,1074,1348]
const heroNames=['Лисёнок','Зайчонок','Щенок','Белочка','Панда','Оленёнок','Котёнок','Ёжик','Пингвин','Тигрёнок','Единорог','Динозаврик','Робот','Дракончик','Ракета']
const costs=[0,150,200,250,300,350,250,300,450,500,700,800,900,1200,1500]
const furniture=[1106,1105,1265,1109,1263,1218,1193,1261,1107,1383,1197,1258,1264,1255,1219,1266,1267,1268,1269,1274,1270,1374,1376,1377,1378,1379,1380,1381,1382]
const decorNames=['Кровать','Стул','Книжный шкаф','Цветок','Мишка','Пианино','Телескоп','Матрёшка','Диван','Часы','Краски','Шарик','Змей','Пазл','Скрипка','Лампа','Сундук','Письменный стол','Кресло','Паровоз','Глобус','Лошадка','Ковёр','Картина','Пирамидка','Машинка','Атлас природы','Кукольный домик','Котёнок']
const key='openAtlas2026', old=JSON.parse(localStorage.getItem('forestAdventure.v1')||'null')
function profile(age=5,h=0){return {age,h,money:0,hero:0,owned:[0],items:[0,1,2,4,15,17,22,23],positions:{},wall:0,seen:{},likes:{},missions:[],finals:[],reviews:[],records:{},seconds:0,visits:worlds.map(()=>0)}}
let db=JSON.parse(localStorage.getItem(key)||'null')
if(db&&db.narrator===undefined&&!db.sound)db.music=false
if(!db){
 const first=profile()
 if(old){
  Object.assign(first,{money:old.money,hero:old.hero,owned:old.owned})
  old.levels.slice(0,4).forEach((v,j)=>{first.records[j]={stars:v.stars,best:v.best,first:v.first}})
  old.seen.forEach(n=>{let j=Math.floor(n/20),id=levels[j]?.[1].findIndex(x=>x[0]===n);if(id>=0)first.seen[j+'-'+id]=1})
 }
 db={users:[first],active:0,sound:old?.sound??true,music:old?.music??false}
}
db.narrator??=db.sound
let s=db.users[db.active],audio=new Audio(),ctx,toastId,walking=false,w=0,l=0,sceneId=0
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{notice('Не удалось сохранить игру. Проверь свободное место.')}}
function say(...arr){
 audio.pause();audio.onended=null
 if(db.narrator===false||!arr.length)return
 const id=arr.shift()
 audio.src='narration/'+id+'.mp3'
 audio.onended=()=>{if(arr.length)say(...arr)}
 audio.play().catch(()=>{})
}
function notice(text){let el=$('toast');(box.open?box:document.body).append(el);el.textContent=text;el.hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>el.hidden=true,2300)}
function silence(){audio.pause();audio.onended=null;let el=$('toast');document.body.append(el);el.hidden=true}
function modal(title,html,back='map()'){
 silence();sceneId++
 box.innerHTML='<div class="bar">'+B('‹',back,'round')+'<strong>'+title+'</strong>'+B('×','map()','round')+'</div>'+html
 box.classList.toggle("quiet",db.narrator===false)
 if(!box.open)box.showModal()
 box.scrollTop=0
}
box.oncancel=e=>{e.preventDefault();map()}
function tone(mult=1){
 if(!db.sound||!window.AudioContext)return
 ctx??=new AudioContext();ctx.resume()
 ;[392,494,587,784].forEach((f,i)=>{const a=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.1;a.frequency.value=f*mult;g.gain.setValueAtTime(.047,t);g.gain.exponentialRampToValueAtTime(.001,t+.42);a.connect(g).connect(ctx.destination);a.start(t);a.stop(t+.5)})
}
const rec=n=>s.records[n]??={stars:0,best:0}
const next=()=>levels.findIndex((e,j)=>!rec(j).stars)
const stars=()=>Object.values(s.records).reduce((a,r)=>a+r.stars,0)
const allowed=n=>n===0||!!rec(n-1).stars
const boardPic=n=>'murals/'+n+'.webp'
const avatar=()=>s.hero?img(heroes[s.hero]):fox
const coins=()=>img(1271)+s.money
function nav(){
 $('head').innerHTML=B(img(1270)+'<span>Миры</span>','hub()','chip')+`<div class="name"><small>МИР ${w+1} ИЗ 12</small><h1>${worlds[w]}</h1></div>`+row(B(coins(),'store()','chip'),B(db.narrator===false?'<span class="muted">'+speaker+'</span>':speaker,'toggleVoice(false)','round'),B(img(1211),'settings()','round'))
 const tools=$('head').querySelectorAll('.round')
 tools[0].setAttribute('aria-label',db.narrator?'Выключить диктора':'Включить диктора')
 tools[1].setAttribute('aria-label','Настройки')
 $('foot').innerHTML=[[1369,'Атлас','atlas()'],[1186,'Дом','room()'],[1370,'Играть','start()'],[1146,'Лавка','store()'],[1272,'Кубки','badges()']].map(([ic,t,a],j)=>B(img(ic)+t,a,'dock '+(j===2?'go':''))).join('')
}
function intro(k){
 w=k;map()
 modal(worlds[k],'<div class="panorama" style="background-image:url('+boardPic(k)+')"></div><p>'+intros[k]+'</p>'+row(B(speaker,'say("welcome'+k+'")'),B('На карту','map()','go'),B('К заданиям','start()')))
 say('welcome'+k)
}
function start(){
 let n=range(10).map(i=>10*w+i).find(i=>!rec(i).stars)
 if(n===undefined)return finale()
 stage(n)
}
function hub(){
 modal('Мир открытий · '+stars()+' ★',grid(worlds.map((t,j)=>B(`<div style="background-image:url(${boardPic(j)})"></div><b>${j+1}. ${t}</b><small>${allowed(j*10)?range(10).filter(i=>rec(10*j+i).stars).length+'/10':'· Только знакомство'}</small>`,'intro('+j+')','place')),innerWidth<620?2:3)+row(B('Свободная игра','freePlay()'),B('Мини-игры','arcade()')))
}
const vertical=matchMedia('(orientation:portrait)')
const coords=()=>vertical.matches?[[23,80],[72,79],[77,63],[27,63],[23,46],[72,47],[77,30],[27,30],[23,13],[72,13]]:[[14,69],[31,60],[49,72],[67,61],[84,69],[86,36],[68,28],[50,40],[32,28],[14,36]]
function line(a,b){let [x,y]=a,[u,v]=b;return `M${x} ${y} Q${(x+u)/2+(y-v)*.18} ${(y+v)/2+(u-x)*.18} ${u} ${v}`}
function cover(k){
 const covers={1:22,3:62,9:1291,15:116,19:1010,21:1025,25:1043,31:1052,37:1045,39:92,43:1277,44:1302,49:1,50:1104,54:1133,57:1135,58:1092,59:1095,60:1150,62:1160,65:1167,68:1168,69:1292,74:1191,76:1201,77:1204,80:1225,81:1230,89:1210,90:2000,91:2005,92:38,93:2012,94:2016,95:2011,96:2018,97:2023,98:1197,99:2030,100:1338,101:1270,102:2039,103:1327,104:2038,105:1331,107:1217,108:1259,113:1193,114:2049,116:1346,117:1348,118:1353,119:1359}
 return covers[k]??levels[k][1][0][0]
}
function map(from){
 silence();box.close();$('board').inert=false;walking=false;sceneId++
 const board=$('board'),points=coords(),current=next()
 let n=from??(Math.floor(current/10)===w?current%10:allowed(w*10+9)?9:0)
 $('scene').style.backgroundImage='url('+boardPic(w)+')'
 const path=points.slice(1).map((b,j)=>`<path id="road${j}" d="${line(points[j],b)}"/>`).join('')
 board.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><g id="roads">${path}</g></defs><g fill="none" stroke-linecap="round"><use href="#roads" stroke="#67452285" stroke-width="4.3"/><use href="#roads" stroke="#ffda91" stroke-width="3.6"/><use href="#roads" stroke="#fff9dd" stroke-dasharray=".6 2" stroke-width=".92"/></g></svg>`+points.map(([x,y],j)=>{
 const k=w*10+j,r=rec(k),t=levels[k][0],ic=cover(k)
 return `<button class="node ${current===k?'current':r.stars?'done':''}" style="left:${x}%;top:${y}%" onclick="stage(${k})">${img(ic)}<b>${k+1}</b><span>${t}${r.stars?' ✓':''}</span></button>`
 }).join('')+`<div id="pawn" style="--dx:${points[n][0]<50?25:-125}%;left:${points[n][0]}%;top:${points[n][1]}%">${avatar()}${s.wear==null?'':'<div class="wear style'+s.wear+'">'+img(styles[s.wear])+'</div>'}</div>`
 nav();save()
}
vertical.onchange=()=>{if(!box.open)map();else $('board').dataset.dirty='1'}
function walk(){
 const n=l%10
 map(n);walking=true
 let session=sceneId
 $('foot').innerHTML=B('Пропустить →','walking=false');$('head').innerHTML=''
 const p=$('pawn'),road=$('road'+n),length=road.getTotalLength(),start=performance.now()
 p.classList.add('walking');if(rides[w])p.innerHTML+='<div class="ride">'+img(rides[w])+'</div>'
 $('board').inert=true
 function move(t){
 if(session!==sceneId)return
 let u=Math.min(1,(t-start)/3000),v=u*u*(3-2*u),pt=road.getPointAtLength(length*v)
 p.style.setProperty('--dx',((coords()[n][0]<50?25:-125)*(1-v)+(coords()[n+1][0]<50?25:-125)*v)+'%');p.style.left=pt.x+'%';p.style.top=pt.y+'%'
 if(walking&&u<1)requestAnimationFrame(move)
 else{map(n+1);stage(l+1)}
 }
 requestAnimationFrame(move)
}
function stage(k){
 l=k;w=Math.floor(k/10)
 const [title,cards]=levels[k],r=rec(l)
 const warn=l===2||l===4
 modal((k+1)+' · '+title,'<section class="preview">'+grid(cards.map((c,j)=>B(img(c[0]),'study('+k+','+j+')','tile')),5)+'</section>'+
 (warn?'<small>В лесу не трогай и не пробуй грибы и ягоды. По картинке нельзя определить, безопасны ли они.</small>':'')+
 '<p>'+(r.stars?'★'.repeat(r.stars)+' · Рекорд '+r.best+'/20':allowed(l)?(r.a?.length||0)+' из 20 · Для победы нужно 18':'Сначала пройди «'+levels[l-1][0]+'»')+'</p>'+
 row(B('Познакомиться','study(l,0)'),B('О мире','intro(w)'),allowed(l)?B(r.a?.length?'Продолжить':r.stars?'Сыграть ещё':'Начать игру','begin()','go'):B('Свободная игра','begin(true)')))
 say('title'+k,...(warn?['cues13']:[]))
}
function study(k,j,back='stage('+k+')'){
 const [t,cards]=levels[k],c=cards[j],id=k+'-'+j
 s.seen[id]=1;save()
 modal(t+' · '+(j+1)+'/'+cards.length,'<div class="bigPic">'+img(c[0])+'</div><h2>'+c[1]+'</h2><p>'+c[2]+'</p>'+row(
 B(speaker,`say('${c[3]}','${c[4]}')`),B(s.likes[id]?'♥':'♡',`s.likes['${id}']=!s.likes['${id}'];study(${k},${j},'${back}')`),
 j>0?B('‹',`study(${k},${j-1},'${back}')`):'',B(j+1<cards.length?'Дальше →':'Готово',j+1<cards.length?`study(${k},${j+1},'${back}')`:back,'go')),back)
 say(c[3],c[4])
}
let run,free,q,idx,mode,cs,option,vo,locked,tiles,sel,correct,chosen
function begin(practice=false){
 free=practice;run=free?{}:rec(l)
 if(!run.a){run.a=[];run.err=[];run.order=levels[l][1].length===20?range(20):range(4).flatMap(()=>shuffle(range(5)));run.attempt=0}
 s.visits[Math.floor(l/10)]++;save();quiz()
}
const score=()=>run.a.filter(Boolean).length
const captions=['Найди','Найди по описанию','Где вся картинка?','Запомни картинку','Собери картинку','Что здесь лишнее?','Найди такую же картинку','Угадай по тени','Найди на полянке','Запомни все картинки']
function quiz(){
 if(run.a.length===20&&score()>=18)return finish()
 let retry=run.a.length===20
 q=retry?run.err[0]:run.a.length
 cs=levels[l][1];idx=run.order[q];chosen=cs[idx]
 mode=retry?0:cs.length===20?[0,0,2,3,4,0,6,0,1,4,0,2,0,3,4,5,0,2,3,4][q]:[0,2,3,1][Math.floor(q/5)]
 if(cs.length===5&&q>=5&&q<10)mode=[2,4,6,4,5][q-5]
 if([95,98].includes(l)&&q>=5&&!retry)mode=1
 if(l>=90&&[2,4,5].includes(mode))mode=1
 if(s.age===4&&mode===1&&l<90)mode=0
 if(mode===5&&l>3)mode=6
 let pool=cs
 if(mode===5){
  const other=l===0?1:0;pool=levels[other][1]
  if(pool.some(c=>c[0]===chosen[0]))mode=6
 }
 if(mode!==5)pool=cs
 if(!retry&&cs.length===5&&q===5&&l<90&&typeof chosen[0]==='number')mode=7
 if(!retry&&cs.length===5&&q===9&&l<90)mode=8
 if(!retry&&q===12&&s.age>=5&&l<90)mode=9
 if(!retry&&cs.length===20&&q===11)mode=7
 if(l===90||l===91||l===99)mode=retry||q<10?0:1
 if(mode===7&&[26,27].includes(l))mode=6
 if(mode===7&&l>38)mode=6
 let size=mode===8?5:mode===5?3:s.age===4?2:s.age===7?4:3
 option=shuffle([chosen,...shuffle(pool.filter(c=>c[0]!==chosen[0])).slice(0,size-1)])
 correct=option.indexOf(chosen);locked=false
 vo=[['cues1',chosen[3]],[chosen[4]],['cues2'],['cues3'],['cues5'],['cues7'],['cues20'],['welcome12'],['welcome13',chosen[3]],['welcome16']][mode]
 modal((free?'Тренировка · ':'')+levels[l][0]+' · '+(retry?'Повторение':(q+1)+'/20'),
 '<progress value="'+run.a.length+'" max="20"></progress><h3 id="ask">'+B(speaker,'say(...vo)','round')+' '+(mode===0?'Найди · '+chosen[1]:mode===1?chosen[2]:mode===8?'Найди · '+chosen[1]:captions[mode])+'</h3><section id="play"></section><div id="reply"></div>','stage(l)')
 if(mode===9)$('play').innerHTML=grid(option.map(c=>'<div class="memory">'+img(c[0])+'</div>'),option.length)+B('Запомнил!','recall()','go')
 else if(mode===3)$('play').innerHTML='<div class="bigPic">'+img(chosen[0])+'</div>'+B('Запомнил!','recall()','go')
 else if(mode===4){let n=s.age>5?3:2;tiles=shuffle(range(n*n));if(tiles.every((v,i)=>i===v))tiles.reverse();sel=-1;puzzle()}
 else choices()
 say(...vo)
}
function recall(){vo=[mode===9?'welcome17':'cues4'];$('ask').innerHTML=B(speaker,'say(...vo)','round')+(mode===9?' Что исчезло?':' Что было на картинке?');choices();say(...vo)}
function choices(){
 if(mode===8){
 $('play').innerHTML='<div class="hunt" style="background-image:url('+boardPic(Math.floor(l/10))+')">'+option.map((c,j)=>`<button class="choice" style="left:${[19,55,80,40,67][j]}%;top:${[39,24,41,70,75][j]}%" onclick="answer(${j})">${img(c[0])}</button>`).join('')+'</div>';return
 }
 const prompt=l===98&&mode===1?'<div class="sequence">'+[1,0,1].map(v=>img(v?[2002,2003,2001,2000,2002][idx]:chosen[0])).join('')+' ?</div>':''
 const sample=mode===9?grid(option.filter(c=>c!==chosen).map(c=>'<div class="memory">'+img(c[0])+'</div>'),option.length-1):[2,6,7].includes(mode)?'<div class="sample '+(mode===2?'zoom':mode===7?'shade':'')+'">'+img(chosen[0])+'</div>':''
 $('play').innerHTML=prompt+sample+grid(option.map((c,j)=>'<div>'+B(img(c[0]),'answer('+j+')','tile choice')+(l>=90||mode===1?B(speaker,`say('${c[3]}')`,'listen'):'')+'</div>'),option.length===4?2:option.length)
}
function puzzle(){
 let n=Math.sqrt(tiles.length)
 $('play').innerHTML=row('<div class="puzzle" style="--n:'+n+'">'+tiles.map((v,j)=>B(`<div style="width:${100*n}%;left:-${v%n*100}%;top:-${Math.floor(v/n)*100}%">${img(chosen[0])}</div>`,'swap('+j+')',sel===j?'pick':'')).join('')+'</div>','<div class="sample">'+img(chosen[0])+'</div>')+B('Проверить','answer(-1)')
}
function swap(j){
 if(locked)return
 if(sel===-1)sel=j
 else{[tiles[sel],tiles[j]]=[tiles[j],tiles[sel]];sel=-1}
 puzzle();if(tiles.every((v,k)=>v===k))answer(correct)
}
function answer(j){
 if(locked)return;locked=true
 const ok=j===correct,retry=run.a.length===20
 if(retry)run.err.shift()
 if(!ok){run.err.push(q);if(!free&&!s.reviews.includes(l+'-'+idx))s.reviews.push(l+'-'+idx)}
 else if(!free)s.reviews=s.reviews.filter(id=>id!==l+'-'+idx)
 run.a[q]=ok
 s.seen[l+'-'+idx]=1
 if(!retry&&run.a.length===20){run.first??=score();run.attempt=score()}
 const gift=!free&&!retry&&run.a.length%5===0, gain=free?0:(ok?2:0)+(gift?5:0)
 s.money+=gain;save()
 const buttons=document.querySelectorAll('.choice')
 buttons.forEach((b,k)=>{if(k===correct)b.classList.add('right');else if(k===j)b.classList.add('wrong');b.disabled=true})
 if(mode===4)$('play').innerHTML='<div class="sample">'+img(chosen[0])+'</div>'
 $('reply').innerHTML='<h3>'+(ok?'Верно!':'Давай запомним')+(gift?' Бонус':'')+(gain?' +'+gain+' мон.':'')+'</h3><p><b>'+chosen[1]+'.</b> '+chosen[2]+'</p>'+row(B(speaker,'say(chosen[3],chosen[4])'),B('Дальше →','advance()','go'))
 $('reply').scrollIntoView({block:'nearest'})
 if(ok)tone()
 say(ok?'cues'+(21+q%4):'cues10',chosen[3],chosen[4])
}
function advance(){
 if(run.a.length<20)return quiz()
 if(free)return modal('Тренировка','<h2>'+score()+' из 20</h2>'+B('На карту','map()'))
 if(score()<18){
 modal('Почти у цели!','<h2>'+score()+' из 20</h2><p>До следующего этапа осталось исправить '+(18-score())+'.</p>'+B('Повторить ошибки','quiz()','go'));say('cues12')
 }else finish()
}
function finish(){
 const count=score(),bonus=(!run.stars?40:0)+(count===20&&run.stars!==3?20:0)
 run.best=Math.max(count,run.best||0);run.stars=run.best-17;delete run.a;delete run.order;delete run.err
 s.money+=bonus;save();tone()
 modal(levels[l][0],'<h2>'+ '★'.repeat(count-17)+'</h2><h2>'+count+' из 20</h2><p>'+(bonus?'Награда +'+bonus+' мон.':'Этап пройден')+'</p>'+B(l%10===9?'Финал мира':'В путь!',l%10===9?'finale()':'walk()','go'))
 say('cues11')
}
let quizEnd
function finale(){
 if(!rec(w*10+9).stars)return start()
 if(s.finals.includes(w))return celebrate(0)
 quizEnd=shuffle(range(10)).slice(0,3)
 finalStep()
}
function finalStep(){
 if(!quizEnd.length){
 s.finals.push(w);s.money+=300;if(w===0&&!s.owned.includes(5))s.owned.push(5)
 save();return celebrate(300)
 }
 const choices=shuffle([quizEnd[0],...shuffle(range(11).map(x=>10*((x+w+1)%12)-w*10).filter(x=>x!==0)).slice(0,2)])
 const data=choices.map(k=>shuffle(levels[w*10+k][1])[0])
 const wanted=data[choices.indexOf(quizEnd[0])]
 if(data.filter(x=>x[0]===wanted[0]).length!==1)return finalStep()
 modal('Финал · '+worlds[w],'<h2>Собери экспедицию</h2><p>Найди экспонат для раздела «'+levels[w*10+quizEnd[0]][0]+'»</p><h3>'+wanted[1]+'</h3>'+grid(data.map((c,j)=>B(img(c[0]),choices[j]===quizEnd[0]?'quizEnd.shift();tone();finalStep()':'say("cues12");notice("Посмотри ещё раз")','tile'))))
 say('cues1',wanted[3])
}
function celebrate(n){
 modal(awards[w],'<div class="bigPic">'+img(trophies[w])+'</div><h2>'+worlds[w]+' пройден!</h2><p>'+(n?'Новый сувенир в домике · +300 мон.':'Сувенир в домике')+'</p>'+row(B('Кубки','badges()'),w<11?B('Следующий мир','intro(w+1)','go'):B('Диплом','diploma()','go')))
 tone();if(w===11)say('cues16');else if(n)say('welcome21')
}
function atlas(j=w){
 modal('Атлас · '+Object.keys(s.seen).length+' открытий',row(B('‹','atlas('+(j+11)%12+')'),worlds[j],B('›','atlas('+(j+1)%12+')'))+row(B('♥ Любимые','collection(0)'),B('Повторить','collection(1)'),B('Печать мира','printWorld('+j+')'))+range(10).map(i=>{
 const k=j*10+i
 return '<h3>'+levels[k][0]+'</h3>'+grid(levels[k][1].map((c,r)=>B(img(c[0])+(s.seen[k+'-'+r]?'★':'＋'),`study(${k},${r},'atlas(${j})')`,'tile')),5)
 }).join(''))
}
function collection(t){
 const list=t?s.reviews:Object.keys(s.likes).filter(k=>s.likes[k])
 modal(t?'Ещё раз':'Любимые',list.length?grid(list.map(id=>{const [k,j]=id.split('-');return B(img(levels[k][1][j][0]),`study(${k},${j},'collection(${t})')`,'tile')}),4):'<p>Здесь пока нет карточек.</p>','atlas()')
}
function freePlay(){modal('Тренировка без оценок','<p>Выбери тему в любом мире. Монеты и звёзды начисляются в путешествии.</p>'+worlds.map((t,j)=>'<details><summary>'+t+'</summary>'+grid(range(10).map(i=>B(img(cover(j*10+i))+levels[j*10+i][0],'l='+(j*10+i)+';begin(true)','topic')),2)+'</details>').join(''),'hub()')}
const styles=[1129,1128,1149,1146,1096,1273]
function wardrobe(){
 s.gear??=[]
 modal('Гардероб · '+s.money+' мон.',grid(styles.map((v,j)=>B(img(v)+(s.gear.includes(j)?s.wear===j?'Снять':'Надеть':(50+j*25)+' мон.'),'equip('+j+')','tile stock')),3),'store()')
}
function equip(j,confirmed=false){
 let price=50+j*25
 if(!s.gear.includes(j)){
 if(price>s.money)return notice('Ещё '+(price-s.money)+' мон.')
 if(!confirmed)return modal('Новый аксессуар','<div class="bigPic">'+img(styles[j])+'</div>'+B('Купить за '+price+' мон.','equip('+j+',true)','go'),'wardrobe()')
 s.money-=price;s.gear.push(j)
 }
 s.wear=s.wear===j?null:j;map()
}
function store(tab=0){
 const arr=tab?furniture:heroes,owned=tab?s.items:s.owned
 modal('Лавка · '+s.money+' мон.',row(B('Герои','store()',tab?'':'go'),B('Мебель','store(1)',tab?'go':''),B('Гардероб','wardrobe()'))+
 grid(arr.map((k,j)=>B(img(k)+((tab?decorNames[j]:heroNames[j])+'<br>')+'<small>'+(owned.includes(j)?tab?s.stored?.includes(j)?'Вернуть':'В комнате':s.hero===j?'✓ Со мной':'Выбрать':(tab?60+j*10:costs[j])+' мон.')+'</small>',`purchase(${j},${tab})`,'tile stock')),innerWidth<560?2:3))
}
function purchase(j,tab,yes=false){
 const owned=tab?s.items:s.owned,price=tab?60+j*10:costs[j]
 if(!owned.includes(j)){
  if(price>s.money)return notice('Нужно ещё '+(price-s.money)+' мон.')
  if(!yes)return modal('Покупка','<div class="bigPic">'+img(tab?furniture[j]:heroes[j])+'</div>'+B('Купить за '+price+' мон.',`purchase(${j},${tab},true)`,'go'),'store('+tab+')')
  s.money-=price;owned.push(j)
 }
 if(tab&&s.stored?.includes(j))return restoreItem(j)
 if(!tab)s.hero=j
 tone();save();if(tab)room();else map()
}
let moving=null,drag=null
const furnishing=[[20,89,35],[48,88,14],[83,80,24],[63,79,12],[32,95,10],[68,79,26],[52,82,16],[60,86,8],[30,83,35],[68,32,10],[49,90,10],[42,40,9],[69,31,10],[56,89,13],[89,83,12],[39,78,11],[82,86,19],[53,80,26],[16,80,21],[70,92,11],[54,55,12],[22,88,15],[53,98,33],[50,43,20],[60,96,9],[42,96,11],[49,96,13],[71,88,18],[68,96,10]]
function room(){
 if(!s.roomReady){
  s.items=[...new Set([...s.items,4,15,17,22,23])]
  s.stored=[]
  for(const [id,[x,y]] of Object.entries(s.positions))position(+id,x,y+furnishing[id][2]*.75)
  s.roomReady=true;save()
 }
 moving=null;drag=null
 modal('Моя комната · '+s.money+' мон.',`<div id="home" onclick="place(event)" style="--hue:${[0,48,107,208][s.wall]}deg">`+s.items.filter(v=>!s.stored.includes(v)).map(v=>{
 const [x,y]=s.positions[v]||furnishing[v],size=furnishing[v][2]
 return `<button class="${v===22?'rug':''}" aria-label="${decorNames[v]}" style="left:${x}%;top:${y}%;width:${size}%;z-index:${v===22?1:Math.round(y)}" onpointerdown="grab(event,${v},this)" onclick="event.stopPropagation();if(!drag?.moved)pick(${v},this)">${img(furniture[v])}</button>`
 }).join('')+'</div><small>Перетащи предмет или выбери его и нажми на новое место.</small>'+row('<button id="shelve" hidden onclick="s.stored.push(moving);save();room()">Убрать</button>', B('Изменить цвет','s.wall=(s.wall+1)%4;save();room()'),B('Мебель','store(1)','go'),B('Пианино','piano()'),B('Расставить заново','s.positions={};save();room()'))+(s.stored.length?'<h3>В кладовой</h3>'+grid(s.stored.map(v=>B(img(furniture[v])+'Вернуть',`restoreItem(${v})`,'tile stock')),3):'')+'<h3>Сувениры · '+s.finals.length+'/12</h3>'+grid(s.finals.map(k=>B(img(trophies[k]),'atlas('+k+')','tile')),5))
}
function restoreItem(v){
 s.stored=s.stored.filter(k=>k!==v);delete s.positions[v];save();room()
}
function grab(e,v,b){
 if(!e.isPrimary)return
 b.setPointerCapture(e.pointerId)
 const r=$('home').getBoundingClientRect()
 drag={x:e.clientX,y:e.clientY,a:parseFloat(b.style.left),h:parseFloat(b.style.top),moved:false}
 b.onpointermove=t=>{
 if(!b.hasPointerCapture(t.pointerId))return
 const dx=t.clientX-drag.x,dy=t.clientY-drag.y
 if(Math.hypot(dx,dy)<5&&!drag.moved)return
 drag.moved=true
 const [x,y]=position(v,drag.a+100*dx/r.width,drag.h+100*dy/r.height)
 b.style.left=x+'%';b.style.top=y+'%';b.style.zIndex=v===22?1:Math.round(y)
 }
 b.onpointerup=b.onpointercancel=()=>{b.onpointermove=null;if(drag.moved){moving=null;$('shelve').hidden=true;document.querySelector('#home .pick')?.classList.remove('pick');save()}}
}
function position(v,x,y){
 const m=furnishing[v][2]/2
 return s.positions[v]=[Math.min(100-m,Math.max(m,x)),Math.min(98,Math.max(v===22?m*1.52:m*3.56,y))]
}
function pick(v,el){
 if(moving===v&&v===5)return piano()
 if(moving===v&&v===6)return starsGame()
 if(moving===v&&v===2)return atlas()
 moving=v;$('shelve').hidden=false;$('shelve').textContent='Убрать в кладовую';document.querySelectorAll('#home button').forEach(e=>e.classList.toggle('pick',el===e))
}
function place(e){
 if(moving===null)return
 const r=$('home').getBoundingClientRect()
 position(moving,(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height)
 save();room()
}
function printWorld(j){
 modal(worlds[j],B('Сохранить в PDF или напечатать','print()','go')+range(10).map(i=>{
 const k=j*10+i
 return '<section class="sheet"><h2>'+levels[k][0]+'</h2>'+levels[k][1].map(c=>'<article><div>'+img(c[0])+'</div><p><b>'+c[1]+'.</b> '+c[2]+'</p></article>').join('')+'</section>'
 }).join(''),'atlas('+j+')')
}
function badges(){
 modal('Мои награды · '+stars()+' / 360',row(B('Мини-игры','arcade()'),B('Мой диплом','diploma()'))+
 grid(worlds.map((t,j)=>B(img(trophies[j])+'<b>'+(s.finals.includes(j)?awards[j]:t)+'</b><small>'+range(10).filter(i=>rec(10*j+i).stars).length+'/10 · '+(s.finals.includes(j)?'✓':rec(j*10+9).stars?'Финал':'К карте')+'</small>',`w=${j};map();if(rec(w*10+9).stars)finale()`,'tile stock')),innerWidth<520?2:3))
}
function diploma(){
 if(s.finals.length<12)return notice('Собери 12 сувениров. Уже есть '+s.finals.length+'.')
 modal('Диплом исследователя','<div class="certificate"><h2>Мир открытий</h2><div class="sample">'+avatar()+'</div><h2>Большое путешествие завершено!</h2><input placeholder="Имя исследователя" maxlength="24"><p>12 миров · 120 этапов · '+stars()+' звёзд</p>'+grid(trophies.map(ic=>'<div>'+img(ic)+'</div>'),6)+'</div>'+B('Печать или PDF','print()'),'badges()')
}
function toggleVoice(inSettings=true){
 db.narrator=db.narrator===false;silence();save();nav();if(inSettings)settings()
 if(db.narrator)say('cues0')
}
function settings(){
 modal('Настройки',row(B(db.narrator===false?'Включить диктора':'Выключить диктора','toggleVoice()','go'),B(db.sound?'Выключить эффекты':'Включить эффекты','db.sound=!db.sound;save();settings();tone()'),B(db.music?'Выключить музыку':'Включить музыку','db.music=!db.music;save();settings();melody()'))+'<h3>Кто играет?</h3>'+grid(db.users.map((u,j)=>B(img(heroes[u.h])+'<small>'+(j===db.active?'✓ ':'')+u.age+' '+(u.age===4?'года':'лет')+'</small>','switchUser('+j+')','tile')),4)+row(B('Новый игрок','setup(true)'),B('Как играть','intro(w)'),B('Возраст','setup(false)'),B('Для взрослых','gate()','go'))+'<p><button onclick="offline()">Скачать для игры без сети · около 45 МБ</button></p><span id="remaining"></span><p><small>Данные хранятся на этом устройстве в текущем браузере.</small></p>')
}
function setup(create){
 modal(create?'Новый исследователь':'Сложность по возрасту','<p>В четыре года — два варианта и больше наглядных подсказок. С шести лет — пазлы из девяти частей. В семь лет — до четырёх вариантов.</p>'+row(...[4,5,6,7].map(a=>B(a+(a===4?' года':' лет'),create?`db.users.push(profile(${a},db.users.length%heroes.length));switchUser(db.users.length-1)`:`s.age=${a};save();settings()`,s.age===a?'go':''))),'settings()')
}
function switchUser(j){db.active=j;s=db.users[j];w=Math.floor((next()<0?119:next())/10);map()}
function gate(){let a=6+Math.floor(Math.random()*4),b=4+Math.floor(Math.random()*5);modal('Для взрослых','<h2>'+a+' × '+b+' = ?</h2>'+row(...shuffle([a*b,a*b+3,a*b-4]).map(v=>B(v,v===a*b?'stats()':'map()'))),'settings()')}
function stats(){
 const j=s.visits.indexOf(Math.max(...s.visits))
 modal('Семейный кабинет','<p>В игре '+Math.floor(s.seconds/60)+' мин · Повторить '+s.reviews.length+' карточек</p>'+(s.visits[j]?'<p>Чаще начинаются занятия в мире «'+worlds[j]+'». Это наблюдение за выбором тем.</p>':'')+row(B('Повторить','collection(1)'),B('Возраст','setup(false)'))+
 worlds.map((t,k)=>'<details '+(k===w?'open':'')+'><summary>'+t+'</summary><p>Вместе вне экрана. '+quests[k]+'</p>'+B(s.missions.includes(k)?'✓ Выполнено':'Отметить задание · +15 мон.',`if(!s.missions.includes(${k})){s.missions.push(${k});s.money+=15;save();this.textContent='✓ Выполнено';tone()}`)+
 '<table><tr><th>Тема</th><th>Впервые</th><th>Лучший</th></tr>'+range(10).map(i=>{let k2=k*10+i,r=rec(k2);return '<tr><td>'+levels[k2][0]+'</td><td>'+(r.first??'—')+'</td><td>'+(r.best||'—')+'</td></tr>'}).join('')+'</table></details>').join(''),'settings()')
}
setInterval(()=>{if(!document.hidden){s.seconds+=10;save();if(s.seconds%1200===0)notice('Пора размяться и отдохнуть!')}},10000)
let deck,openCards,found,blocked
function arcade(){modal('Мастерская игр',grid(['Найди пары','Пианино','Узор из кубиков','Лабиринт','Собери урожай','Созвездие'].map((t,j)=>B(img([1255,1218,1120,1217,1024,2049][j])+t,['pairs()','piano()','blocks()','maze()','garden()','starsGame()'][j],'tile stock')),innerWidth<500?2:3),'badges()')}
function reward(){s.money+=10;save();tone();modal('Получилось!','<div class="bigPic">'+img(1373)+'</div><h2>+10 монет</h2>'+B('Ещё игры','arcade()','go'),'arcade()')}
function pairs(){
 const part=shuffle(levels[w*10][1]).slice(0,s.age<6?3:4)
 deck=shuffle([...part,...part]);openCards=[];found=0;blocked=false
 modal('Найди пары',grid(deck.map((c,j)=>B('?','flip('+j+',this)','tile cover')),part.length),'arcade()');say('cues15')
}
function flip(j,b){
 if(blocked||b.disabled)return
 b.disabled=true;b.innerHTML=img(deck[j][0]);openCards.push([j,b])
 if(openCards.length<2)return
 let [[a,one],[z,two]]=openCards;openCards=[]
 if(deck[a]===deck[z]){tone();found+=2;if(found===deck.length)reward()}
 else{blocked=true;let session=sceneId;setTimeout(()=>{if(session!==sceneId)return;[one,two].forEach(el=>{el.innerHTML='?';el.disabled=false});blocked=false},850)}
}
function piano(){modal('Пианино','<p>Попробуй сыграть «До · Ми · Соль · Ми · До»</p><div class="keys">'+['До','Ре','Ми','Фа','Соль','Ля','Си'].map((n,j)=>B(n,'playNote('+j+')')).join('')+'</div>','arcade()')}
function playNote(j){
 if(!db.sound)return notice('Включи эффекты в настройках')
 ctx??=new AudioContext();ctx.resume();let a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=[262,294,330,349,392,440,494][j];g.gain.value=.18;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+1);a.connect(g).connect(ctx.destination);a.start();a.stop(ctx.currentTime+1)
}
let pattern,cursor,mazePos
function blocks(){
 pattern=shuffle([2003,2000,2002,2001,2000,2001]);cursor=0
 modal('Повтори узор','<h2>'+pattern.map(img).join('')+'</h2><h2 id="line">…</h2>'+row(...[2003,2000,2002,2001].map(k=>B(img(k),`putBlock(${k})`,'bead'))),'arcade()')
}
function putBlock(k){if(k!==pattern[cursor])return notice('Попробуй другой цвет');$('line').innerHTML=pattern.slice(0,++cursor).map(img).join('');if(cursor===pattern.length)reward()}
function maze(pos=0){
 mazePos=pos
 let walls=[2,5,7,9,13,16,18,21]
 modal('Дойди до домика',grid(range(25).map(j=>B(walls.includes(j)?img(2):j===pos?img(1370):j===24?img(1186):'·',walls.includes(j)?'':`if(Math.abs(${j%5}-mazePos%5)+Math.abs(${Math.floor(j/5)}-Math.floor(mazePos/5))===1)${j===24?'reward()':'maze('+j+')'}`,'cell')),5),'arcade()')
}
function garden(){cursor=0;modal('Собери пять яблок',grid(shuffle([1003,1003,1003,1003,1003,1002,1002,1011,1012]).map(i=>B(img(i),i===1003?'this.disabled=true;this.style.opacity=.15;if(++cursor===5)reward()':'notice("Нужны яблоки")','tile')),3),'arcade()')}
function starsGame(){
 cursor=0
 modal('Большой Ковш · от 1 до 7','<div class="sky">'+[[8,28],[23,31],[37,42],[52,50],[58,74],[81,72],[89,42]].map(([x,y],j)=>`<button style="left:${x}%;top:${y}%" onclick="if(cursor===${j}){this.classList.add('go');if(++cursor===7)reward()}">${j+1}</button>`).join('')+'</div>','arcade()')
}
const intros=["Лисёнок нашёл волшебный атлас! Давай заполним его вместе. Сначала исследуем лес.", "Добро пожаловать на ферму! Откуда берётся хлеб? И кто живёт на птичьем дворе?", "Отправляемся к воде! Узнаем, кто живёт в реках России и в далёких морях.", "Нас ждут звери с разных концов планеты. От тундры до жаркой пустыни!", "Почему идёт дождь? Давай разгадаем тайны природы.", "Заглянем домой и выйдем на улицу. Сколько интересного рядом!", "Давай узнаем, как устроено наше тело. И как заботиться о себе и друзьях.", "Мы в городе профессий. Кем тебе хочется побыть сегодня?", "На стадионе и в мастерской можно найти любимое занятие!", "Пора в академию! Нас ждут буквы, числа и хитрые загадки.", "Путешествуем по карте. Узнаем больше о России и соседних странах!", "Три, два, один! Мы летим к звёздам. Посмотрим на Землю из космоса!"]
let note=0
function melody(){
 if(!db.music||document.hidden||!window.AudioContext||!audio.paused)return
 ctx??=new AudioContext();ctx.resume()
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=[392,494,587,740,659,587,494,0,440,523,659,784,659,523,440,0,330,392,494,587,494,392,330,0,294,370,440,587,659,587,440,0][note++%32]
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(g).connect(ctx.destination);o.start();o.stop(t+1.6)
}
setInterval(melody,480)
w=Math.floor((next()<0?119:next())/10);map()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
let downloading=false
async function offline(){
 if(downloading)return notice('Загрузка уже идёт')
 if(!navigator.serviceWorker||!window.caches)return notice('Загрузка доступна по защищённой ссылке')
 downloading=true
 try{
 await navigator.serviceWorker.ready
 const c=await caches.open('discovery-2026-3')
 const paths=[...range(141).map(j=>'art/'+j+'.webp'),...range(13).map(boardPic),...range(384).map(j=>asset(1000+j)),...range(54).map(j=>asset(2000+j)),...Object.entries({n:541,h:541,orig:80,near:41,facts:121,title:120,cues:25,welcome:22}).flatMap(([name,n])=>range(n).map(j=>'narration/'+name+j+'.mp3'))]
 const work=async()=>{while(paths.length){let url=paths.pop();if(!await c.match(url))await c.add(url);if($('remaining'))$('remaining').textContent='Осталось файлов: '+paths.length}}
 await Promise.all(range(5).map(work))
 notice('Готово! Игру можно открыть без интернета.')
 }catch{notice('Загрузка прервалась. Попробуй продолжить позже.')}
 finally{downloading=false;if($('remaining'))$('remaining').textContent=''}
}
