const topics=['Деревья','Животные','Грибы','Цветы'], names='Берёза|Дуб|Ель|Клён|Лиса|Бурый медведь|Заяц|Белка|Белый гриб|Мухомор|Лисичка|Подосиновик|Ромашка|Одуванчик|Тюльпан|Колокольчик'.split('|')
const clues=[
'У какого дерева белая кора с тёмными полосками?',
'На каком дереве растут жёлуди?',
'У какого дерева вместо листочков-пластинок растут хвоинки?',
'Чьи листья похожи на раскрытую ладошку?',
'Кто заметает следы рыжим хвостом с белым кончиком на нашей картинке?',
'Кто проводит зиму в берлоге?',
'Кто скачет по земле и шевелит длинными ушами?',
'Кто делает запасы орехов в дупле?',
'У какого гриба коричневая шляпка и толстая светлая ножка?',
'У какого гриба красная шляпка в белую крапинку?',
'Какой жёлтый гриб похож на воронку с волнистыми краями?',
'У какого гриба оранжевая шляпка и тёмные крапинки на ножке?',
'У какого цветка белые лепестки вокруг жёлтой серединки?',
'Какой жёлтый цветок потом становится белым пушистым шариком?',
'Какой красный цветок похож на бокал?',
'Какой синий цветок похож на маленький колокол?']
const facts=[
'У берёзы белая кора с тёмными полосками.',
'На дубе растут жёлуди. Из жёлудя может вырасти новый дуб.',
'У ели короткие колючие хвоинки. Она зелёная даже зимой.',
'Лист клёна похож на ладошку. Осенью он может стать ярко-красным.',
'У рыжей лисы пушистый хвост с белым кончиком.',
'Бурый медведь проводит зиму в берлоге.',
'У зайца длинные уши и сильные задние лапы для прыжков.',
'Белка ловко скачет по веткам и запасает орехи в дупле.',
'У белого гриба толстая ножка и коричневая шляпка.',
'Красный мухомор с белыми крапинками ядовит.',
'Жёлтая лисичка похожа на воронку с волнистыми краями.',
'У этого подосиновика оранжевая шляпка и крапинки на ножке.',
'У ромашки белые лепестки и жёлтая серединка.',
'Когда одуванчик отцветает, появляется пушистый шарик семян.',
'Цветок тюльпана похож на бокал. Тюльпаны бывают разных цветов.',
'У колокольчика цветки по форме похожи на маленькие колокола.']
const safety='В лесу не трогай и не пробуй грибы. По картинке нельзя узнать, безопасен ли гриб.'
const prompts=['Найди на картинке. ','','Посмотри на кусочек. Где вся картинка?','Запомни картинку. Потом найди её.','Собери картинку. Нажми на две части, чтобы поменять их местами.']
function question(i,m){return m===0?prompts[0]+names[i]:m===1?clues[i]:prompts[m]}
const voices=[...facts,...clues,...names,...names.map((n,i)=>question(i,0)),...prompts.slice(2),safety,'Что здесь лишнее?','Отлично!','Попробуем ещё раз!','Кто был на картинке?','Что было на картинке?','Выбери другую часть.','Ура! Путь открыт!','Начать игру','Познакомиться','Дальше','На карту','Открой сундук после пяти заданий.','Привет! Нажми на деревья, чтобы начать путешествие.',...topics]
const $=id=>document.getElementById(id),B=(s,f,c='')=>`<button class="${c}" onclick="${f}">${s}</button>`, grid=(s,n=3)=>`<div class="grid" style="--n:${n}">${s}</div>`
const heroes=[['Лисёнок',0,0],['Зайчонок',12,150],['Щенок',8,200],['Белочка',9,250,true],['Панда',11,300,true],['Оленёнок',12,350,true]]
function pic(i,n=4,file='cards'){return `<i style="background-image:url(${file}.webp);background-size:${n*100}%;background-position:${i%n*100/(n-1)}% ${Math.floor(i/n)*100/(n-1)}%"></i>`}
function toy(i,e=false){return pic(i,e?7:5,e?'extra':'toys')}
function hero(i){return toy(heroes[i][1],heroes[i][3])}
const key='forestAdventure.v1',state=JSON.parse(localStorage.getItem(key)||'null')||{money:0,owned:[0],hero:0,sound:true,secrets:[],seen:[],levels:topics.map(()=>({a:[],miss:[],best:0,stars:0}))}
let s=state,l=0,timer,audio=new Audio(),ctx,locked=false,toastTimer,walking=false
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{notice('Память заполнена. Прогресс сохранён только до закрытия страницы.')}}
function say(t){audio.pause();if(!s.sound)return;let i=voices.indexOf(t);if(i<0)return;audio.src='audio/'+i+'.mp3';audio.play().catch(()=>{})}
function tone(high=1){if(!s.sound||!window.AudioContext)return;ctx??=new AudioContext();ctx.resume();[392,494,587,784].forEach((f,i)=>{let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.11;o.type='sine';o.frequency.value=f*high;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.38);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.4)})}
function notice(t){$('toast').innerHTML='<div class="pill">'+t+'</div>';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').innerHTML='',2700)}
const points=[[23,66],[42,37],[59,63],[77,33]]
function map(){
 clearTimeout(timer);audio.pause();locked=false;$('box').close()
 let next=s.levels.findIndex(x=>!x.stars),p=points[Math.min(3,next<0?3:next)],path='M230 660 C80 470 320 520 420 370 S370 680 590 630 S580 390 770 330'
 $('world').innerHTML=`<svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><g fill="none" stroke-linecap="round"><path d="${path}" stroke="#ad712c88" stroke-width="57"/><path id="route" d="${path}" stroke="#ffda87" stroke-width="48"/><path d="${path}" stroke="#fff4cc" stroke-width="14" stroke-dasharray="6 32"/></g></svg>`+
 points.map(([x,y],i)=>`<button class="node ${next===i?'open':''}" style="left:${x}%;top:${y}%" onclick="stage(${i})">${[toy(4),toy(12),toy(1,true),toy(3,true)][i]}<b>${i+1}</b><span>${topics[i]}${s.levels[i].stars?' '+'★'.repeat(s.levels[i].stars):next<i&&next>=0?' 🔒':''}</span></button>`).join('')+
 [[12,32,7],[82,70,44],[51,80,10]].map(([x,y,j],i)=>s.secrets.includes(i)?'':`<button class="secret" aria-label="Лесной секрет" onclick="secret(${i})" style="left:${x}%;top:${y}%">${toy(j,i===1)}</button>`).join('')+
 `<div id="pawn" style="left:${p[0]-10}%;top:${p[1]-7}%">${hero(s.hero)}</div>`
 $('head').innerHTML=`<div class="pill">⭐ ${s.levels.reduce((a,x)=>a+x.stars,0)}/12</div><h1>Волшебный лес</h1><div class="row">${B('🪙 '+s.money,'shop()')+B(s.sound?'🔊':'🔇','sound()')+B(s.music?'♫':'♩','music()')+B('⚙️','parents()')}</div>`
 $('foot').innerHTML=B('📖 Атлас','atlas()')+B(next<0?'🏆 Итоги':s.levels[next].a.length?'▶ Продолжить':'▶ Играть',next<0?'results()':'stage('+next+')','big')+B('🎒 Лавка','shop()')
}
function music(){s.music=!s.music;save();map();melody()}
function sound(){s.sound=!s.sound;save();map();tone()}
function secret(i){s.money+=10;s.secrets.push(i);save();map();tone();notice('Секрет найден! +10 🪙')}
function modal(title,html,close='map()'){
 clearTimeout(timer);audio.pause();let d=$('box');d.innerHTML='<div class="bar">'+B('←',close)+'<strong>'+title+'</strong>'+B('×','map()')+'</div>'+html
 if(!d.open)d.showModal();d.scrollTop=0
}
$('box').oncancel=e=>{e.preventDefault();map()}
function stage(i){
 l=i;let x=s.levels[l],allowed=!l||s.levels[l-1].stars
 modal('Этап '+(i+1)+' · '+topics[i],grid([0,1,2,3].map(j=>pic(i*4+j)).join(''),4)+(i===2?'<p>'+safety+'</p>':'')+'<p>'+ (x.stars?'⭐'.repeat(x.stars)+' · Рекорд '+x.best+'/20':allowed?x.a.length+' из 20 · Для победы нужно 18 верных ответов':'🔒 Сначала пройди этап «'+topics[l-1]+'»')+'</p><div class="row">'+B('📖 Познакомиться','study(0)')+(allowed?B(x.a.length?'▶ Продолжить':x.stars?'↻ Сыграть ещё':'▶ Начать игру','quiz()','big'):'')+'</div>')
 say(i===2?safety:topics[i])
}
function study(j,book=false){
 let i=l*4+j;if(!s.seen.includes(i)){s.seen.push(i);save()}
 modal(names[i],'<div class="sample">'+pic(i)+'</div><p>'+facts[i]+'</p>'+(l===2?'<small>'+safety+'</small>':'')+'<p class="row">'+B('🔊','say(facts['+i+'])')+(book?B('📖 Атлас','atlas()'):j<3?B('Дальше →','study('+(j+1)+')','big'):B('К этапу','stage(l)','big'))+'</p>',book?'atlas()':'stage(l)');say(facts[i])
}
function atlas(){modal('Мой атлас · '+s.seen.length+'/16',topics.map((t,k)=>'<h3>'+t+'</h3>'+grid([0,1,2,3].map(j=>B(pic(4*k+j)+(s.seen.includes(4*k+j)?'★':'＋'),'l='+k+';study('+j+',true)','card')).join(''),4)).join(''))}
function shop(){modal('Лавка · 🪙 '+s.money,grid(heroes.map(([n,,price],i)=>B(hero(i)+'<br><small>'+n+'<br>'+(i===s.hero?'✓ Со мной':s.owned.includes(i)?'Выбрать':'🪙 '+price)+'</small>','buy('+i+')','card')).join(''),innerWidth<600?2:3))}
function buy(i,ok=false){let [n,,price]=heroes[i];if(!s.owned.includes(i)){if(!ok)return modal(n,'<div class="sample">'+hero(i)+'</div><p>'+(s.money<price?'Нужно ещё '+(price-s.money)+' 🪙':B('Купить за '+price+' 🪙','buy('+i+',true)','big'))+'</p>','shop()');if(s.money<price)return;s.money-=price;s.owned.push(i)}s.hero=i;save();map();tone()}
function results(){modal('🏆 Хранитель леса','<div class="sample">'+toy(49-1,true)+'</div><h2>Все четыре поляны открыты!</h2><p>'+s.levels.reduce((a,x)=>a+x.stars,0)+' из 12 звёзд</p>'+B('На карту','map()','big'));tone()}
function parents(){modal('Для взрослых · 1.0','<p>Сколько будет 7 × 6?</p>'+[36,42,49].map(n=>B(n,n===42?'stats()':'map()')).join(' '))}
function stats(){modal('Семейный кабинет',topics.map((t,i)=>{let x=s.levels[i];return '<h3>'+t+'</h3>Сейчас '+x.a.length+'/20 · Первая попытка '+(x.first??'—')+' · Рекорд '+x.best+'/20<br><small>Повторить: '+([...new Set(x.miss.map(q=>names[item(q,i)]))].join(', ')||'—')+'</small>'}).join('')+'<p>Пройдено при 18 из 20. Ошибки можно исправить отдельно. Данные хранятся в этом браузере.</p>'+B('Звук '+(s.sound?'вкл':'выкл'),'sound()'))}
const item=(q,k=l)=>4*k+(q+Math.floor(q/4))%4
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let q,i,m,options,word,pieces,selected,moves,answerId
function quiz(){
 locked=false;let x=s.levels[l],retry=x.a.length===20
 q=retry?x.miss[0]:x.a.length;i=item(q);m=Math.floor(q/4)
 if(q===15)m=5
 word=m===5?'Что здесь лишнее?':question(i,m)
 let others=shuffle([0,1,2,3].map(j=>4*l+j).filter(j=>j!==i))
 answerId=m===5?(i+4)%16:i
 options=shuffle([answerId,...others.slice(0,2)])
 modal(topics[l]+' · '+(retry?'Повторение':(q+1)+' / 20'),'<progress max="20" value="'+x.a.length+'"></progress><h3 id="task"></h3><div id="play"></div><div id="feedback"></div>','stage(l)')
 $('task').innerHTML=B('🔊','say(word)')+' '+word;say(word)
 if(m===4){pieces=shuffle([0,1,2,3]);if(pieces.join('')==='0123')pieces.reverse();selected=-1;moves=0;puzzle();return}
 if(m===3){$('play').innerHTML='<div class="sample">'+pic(i)+'</div><p>'+B('Запомнил!','hideSample()','big')+'</p>';return}
 choices()
}
function hideSample(){word=l===1?'Кто был на картинке?':'Что было на картинке?';$('task').innerHTML=B('🔊','say(word)')+' '+word;say(word);choices()}
function choices(){
 $('play').innerHTML=(m===2?'<div class="sample"><div style="transform:scale(2.2)">'+pic(i)+'</div></div>':'')+grid(options.map((j,k)=>B(pic(j),'answer('+j+',this)','card')).join(''))
}
function puzzle(){
 $('play').innerHTML='<div class="row"><div style="width:min(52vw,42vh,310px);display:grid;grid-template-columns:1fr 1fr">'+pieces.map((j,k)=>`<button style="padding:0;border-radius:4px;box-shadow:none;background:white;overflow:hidden;border-color:${selected===k?'orange':'#d7e1d7'}" onclick="swap(${k})"><div style="width:200%;margin-left:-${j%2*100}%;margin-top:-${Math.floor(j/2)*100}%;margin-bottom:-${(1-Math.floor(j/2))*100}%">${pic(i)}</div></button>`).join('')+'</div><div style="width:24%">'+pic(i)+'</div></div><p>'+B('Проверить','answer(pieces.every((v,k)=>v===k)?i:-1)','big')+'</p>'
}
function swap(k){if(locked)return;if(selected<0)selected=k;else{[pieces[selected],pieces[k]]=[pieces[k],pieces[selected]];selected=-1;moves++}puzzle();if(pieces.every((v,k)=>v===k))answer(i)}
function answer(id,el){
 if(locked)return;locked=true
 let x=s.levels[l],ok=id===answerId,retry=x.a.length===20
 if(m===4&&!ok)$('play').innerHTML='<div class="sample">'+pic(i)+'</div>';if(el){el.classList.add(ok?'good':'bad');document.querySelectorAll('#play button')[options.indexOf(answerId)].classList.add('good')}
 if(retry)x.miss.shift()
 if(!ok)x.miss.push(q)
 x.a[q]=ok
 let count=x.a.filter(Boolean).length
 if(!s.seen.includes(i))s.seen.push(i)
 if(!retry&&x.a.length===20)x.first??=count+'/20'
 let block=!retry&&x.a.length%5===0,gain=(ok?2:0)+(block?5:0)
 s.money+=gain;save()
 let fact=m===5?names[answerId]:facts[i]
 $('feedback').innerHTML='<p>'+(ok?'✨ Отлично!':'🦊 Давай запомним!')+' '+(gain?'+'+gain+' 🪙':'')+'</p><p>'+ (m===5?names[answerId]+' — из другой группы. Здесь остальные — '+topics[l].toLowerCase()+'.':fact)+'</p>'+B('🔊','say('+ (m===5?'names[answerId]':'facts[i]')+')')+' '+B(block&&x.a.length<20?'🎁 Дальше':'Дальше →','advance()','big')
 if(ok)tone();say(fact);$('feedback').scrollIntoView({block:'nearest'})
}
function advance(){
 let x=s.levels[l],count=x.a.filter(Boolean).length
 if(x.a.length<20)return quiz()
 if(count<18){modal('Почти у цели!','<div class="sample">'+hero(s.hero)+'</div><h2>'+count+' из 20</h2><p>Осталось исправить '+(18-count)+'. Повторим только трудные задания.</p>'+B('Попробовать','quiz()','big'));say('Попробуем ещё раз!');return}
 let first=!x.stars,bonus=(first?40:0)+(count===20&&x.stars<3?20:0)
 x.best=Math.max(x.best,count);x.stars=x.best-17;x.a=[];x.miss=[];s.money+=bonus;save()
 modal(topics[l],'<h2>'+ '⭐'.repeat(count-17)+'</h2><h2>'+count+' из 20!</h2><p>Поляна открыта! '+(bonus?'+'+bonus+' 🪙':'')+'</p>'+B(l<3?'В путь!':'🏆 К награде',l<3?'walk()':'map();results()','big'))
 tone();say('Ура! Путь открыт!')
}
function walk(){
 map();walking=true;let route=$('route'),dist=route.getTotalLength(),ends=[0,0,0,dist];for(let j of [1,2]){let min=Infinity;for(let d=0;d<dist;d++){let pt=route.getPointAtLength(d),r=Math.hypot(pt.x-10*points[j][0],pt.y-10*points[j][1]);if(r<min){ends[j]=d;min=r}}}let w=$('world'),pawn=$('pawn'),a=points[l],b=points[l+1],start=performance.now()
 $('head').innerHTML='';$('foot').innerHTML=B('Пропустить →','walking=false')
 w.style.pointerEvents='none'
 function frame(now){
 let u=Math.min(1,(now-start)/4400),t=u*u*(3-2*u),pos=route.getPointAtLength(ends[l]+(ends[l+1]-ends[l])*t),x=pos.x/10-10*Math.max(0,1-t*6),y=pos.y/10-7
 pawn.style.left=x+'%';pawn.style.top=y+'%';pawn.style.transform='rotate('+Math.sin(u*48)*10+'deg)'
 w.style.transformOrigin=x+'% '+y+'%';w.style.transform='scale('+(1+.36*Math.sin(u*Math.PI))+')'
 if(u<1&&walking)return requestAnimationFrame(frame)
 walking=false;w.style.transform='';w.style.pointerEvents='';map();tone();stage(l+1)
 }requestAnimationFrame(frame)
}
map()
let note=0
function melody(){
 if(!s.music||!s.sound||document.hidden||!window.AudioContext||!audio.paused)return
 ctx??=new AudioContext();ctx.resume()
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=[392,494,587,740,659,587,494,0,440,523,659,784,659,523,440,0,330,392,494,587,494,392,330,0,294,370,440,587,659,587,440,0][note++%32]
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(g).connect(ctx.destination);o.start();o.stop(t+1.6)
}
setInterval(melody,480)
