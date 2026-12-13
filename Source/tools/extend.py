from pathlib import Path
p=Path('atlas.js')
s=p.read_text()
s=s.replace("const B=(text", """;[6,10,11,12].forEach((k,m)=>levels[k][1].forEach((c,j)=>c[0]=121+5*m+j))
const B=(text""")
s=s.replace('const avatar=()=>s.hero?img(heroes[s.hero]):fox','const avatar=()=>s.hero?img(heroes[s.hero]):fox')
s=s.replace("function start(){","""function intro(k){
 w=k;map()
 modal(worlds[k],'<div class="panorama" style="background-image:url('+boardPic(k)+')"></div><p>'+intros[k]+'</p>'+row(B('🔊','say("welcome'+k+'")'),B('На карту','map()','go'),B('К заданиям','start()')))
 say('welcome'+k)
}
function start(){""")
s=s.replace("'w='+j+';map()','place'", "'intro('+j+')','place'").replace("'w++;map()','go'","'intro(w+1)','go'")
s=s.replace("B('Познакомиться','study(l,0)')","B('Познакомиться','study(l,0)'),B('О мире','intro(w)')")
s=s.replace("s.visits[w]++","s.visits[Math.floor(l/10)]++")
s=s.replace("'Найди такую же картинку']","'Найди такую же картинку','Угадай по тени','Найди на полянке','Запомни все картинки']")
s=s.replace("let size=mode===5?", """if(!retry&&cs.length===5&&q===5&&l<90&&typeof chosen[0]==='number')mode=7
 if(!retry&&cs.length===5&&q===9&&l<90)mode=8
 if(!retry&&q===12&&s.age>=5&&l<90)mode=9
 if(!retry&&cs.length===20&&q===11)mode=7
 if(l===90||l===91||l===99)mode=retry||q<10?0:1
 let size=mode===8?5:mode===5?""")
s=s.replace("['cues20']][mode]","['cues20'],['welcome12'],['welcome13',chosen[3]],['welcome16']][mode]")
s=s.replace("'Где '+chosen[1].toLowerCase()+'?'","'Найди · '+chosen[1]").replace("mode===1?chosen[2]:captions[mode]","mode===1?chosen[2]:mode===8?'Найди · '+chosen[1]:captions[mode]")
s=s.replace("if(mode===3)$('play')","""if(mode===9)$('play').innerHTML=grid(option.map(c=>'<div class="memory">'+img(c[0])+'</div>'),option.length)+B('Запомнил!','recall()','go')
 else if(mode===3)$('play')""")
s=s.replace("function recall(){vo=['cues4'];","function recall(){vo=[mode===9?'welcome17':'cues4'];").replace("+' Что было на картинке?';choices()", "+(mode===9?' Что исчезло?':' Что было на картинке?');choices()")
s=s.replace("const sample=[2,6].includes(mode)?","""if(mode===8){
 $('play').innerHTML='<div class="hunt" style="background-image:url('+boardPic(Math.floor(l/10))+')">'+option.map((c,j)=>`<button class="choice" style="left:${[19,55,80,40,67][j]}%;top:${[39,24,41,70,75][j]}%" onclick="answer(${j})">${img(c[0])}</button>`).join('')+'</div>';return
 }
 const sample=mode===9?grid(option.filter(c=>c!==chosen).map(c=>'<div class="memory">'+img(c[0])+'</div>'),option.length-1):[2,6,7].includes(mode)?""")
s=s.replace("(mode===2?'zoom':'')","(mode===2?'zoom':mode===7?'shade':'')")
s=s.replace("vo=[['cues1'", "vo=[['cues1'")
s=s.replace("say(...vo)\n}", "say(...vo)\n}")
s=s.replace("const [title,cards]=levels[k]", "const [title,cards]=levels[k]")
s=s.replace("w=k;map()", "w=k;map()")
s=s.replace("say('cues1','title'+(w*10+quizEnd[0]))", "say('cues1',wanted[3])")
s=s.replace("modal('Финал · '+worlds[w]", """const wanted=data[choices.indexOf(quizEnd[0])]
 if(data.filter(x=>x[0]===wanted[0]).length!==1)return finalStep()
 modal('Финал · '+worlds[w]""")
s=s.replace("+'»</p>'+grid(data", "+'»</p><h3>'+wanted[1]+'</h3>'+grid(data")
s=s.replace("tone();if(w===11)say('cues16')","tone();if(w===11)say('cues16');else if(n)say('welcome21')")
s=s.replace("B('Повторить','collection(1)')","B('Повторить','collection(1)'),B('Печать мира','printWorld('+j+')')",1)
s=s.replace("s.h","s.h")
s=s.replace("B('🎲 Мини-игры','arcade()')","B('🎲 Мини-игры','arcade()')")
s=s.replace("B('Новый игрок','setup(true)')", "B('Новый игрок','setup(true)'),B('Как играть','intro(w)')")
s=s.replace("function badges(){", """function printWorld(j){
 modal(worlds[j],B('Сохранить в PDF или напечатать','print()','go')+range(10).map(i=>{
 const k=j*10+i
 return '<section class="sheet"><h2>'+levels[k][0]+'</h2>'+levels[k][1].map(c=>'<article><div>'+img(c[0])+'</div><p><b>'+c[1]+'.</b> '+c[2]+'</p></article>').join('')+'</section>'
 }).join(''),'atlas('+j+')')
}
function badges(){""")
s=s.replace("s.visits.indexOf","s.visits.indexOf")
s=s.replace("t=>t","t=>t")
s=s.replace("function quiz(){","function quiz(){")
s=s.replace("function choices(){", "function choices(){")
s=s.replace("function arcade(){","function arcade(){")
s=s.replace("let note=0","const intros="+__import__('json').dumps(Path('../../welcome').read_text().replace('+','').splitlines()[:12],ensure_ascii=False)+"\nlet note=0")
p.write_text(s)
