from pathlib import Path
p=Path('game.js');s=Path('../../game/game.js').read_text()
def sub(a,b,t):
 global s
 i=s.index(a);s=s[:i]+t+s[s.index(b,i):]
sub(', names=',"const safety",'''
const names=entries.map(e=>e[0]),facts=entries.map(e=>e.join('. '))
''')
sub('function question','const $=',"""function question(i,m){return m<2?'Где '+names[i].toLowerCase()+'?':prompts[m]}
const voices=[...facts,...names.map((n,i)=>question(i,0)),'' ,...prompts.slice(2),safety,'Что здесь лишнее?','Отлично!','Попробуем ещё раз!','Кто был на картинке?','Что было на картинке?','Выбери другую часть.','Ура! Путь открыт!','Начать игру','Познакомиться','Дальше','На карту','Открой сундук после пяти заданий.','Привет! Нажми на деревья, чтобы начать путешествие.',...topics]
""")
s=s.replace("function pic(i,n=4,file='cards'){","function pic(i,n,file){if(!file)return `<i class=\"art\" style=\"background-image:url(art/${i}.webp)\"></i>`;")
s=s.replace("audio.src='audio/","audio.src='speech/").replace('let s=state','''if(!state.expanded){
 state.seen=state.seen.map(n=>Math.floor(n/4)*20+n%4)
 for(let x of state.levels){if(x.a.length){x.a=[];x.miss=[]}}
 state.expanded=true
}
let s=state''')
s=s.replace('i*4+j','i*20+j').replace('l*4+j','l*20+j').replace('j<3?','j<19?').replace('4*k+j','20*k+j').replace('/16','/80').replace("grid([0,1,2,3].map(j=>B(pic","grid(Array.from({length:20},(_,j)=>B(pic")
s=s.replace("modal(names[i],","modal(names[i]+' · '+(j+1)+'/20',").replace("'<div class=\"sample\">'+pic(i)+'</div><p>'+facts[i]","'<div class=\"sample\">'+pic(i)+'</div><p>'+entries[i][1]")
s=s.replace('4*k+(q+Math.floor(q/4))%4','20*k+q').replace('m=Math.floor(q/4)','m=[0,0,2,3,4,0,2,0,3,4,0,2,0,3,4,5,0,2,3,4][q]').replace('shuffle([0,1,2,3].map(j=>4*l+j)','shuffle(Array.from({length:20},(_,j)=>20*l+j)').replace('m===5?(i+4)%16:i','i').replace('options=shuffle','if(m===5)others=shuffle(Array.from({length:20},(_,j)=>20*((l+1)%4)+j));options=shuffle').replace("m===5?names[answerId]:facts[i]","facts[i]").replace("topics[l].toLowerCase()","topics[(l+1)%4].toLowerCase()").replace("(m===5?'names[answerId]':'facts[i]')","'facts[i]'")
s=s.replace("t=topics", "t=topics").replace("function hero(i){return toy","function hero(i){if(!i)return fox;return toy")
sub(" [[12,32"," `<div id=\"pawn",''' scenery()+
''')
s=s.replace('id="pawn" style','id="pawn" onclick="pat()" style').replace('p[0]-10','p[0]-11').replace('p[1]-7','p[1]-10')
s=s.replace("function secret(i){s.money+=10;s.secrets.push(i);save();map();tone();notice('Секрет найден! +10 🪙')}","")
s=s.replace("map();walking=true;","map();walking=true;$('pawn').classList.add('walking');").replace("y=pos.y/10-7","y=pos.y/10-10").replace("pawn.style.left=x","if(Math.floor(u*35)!==pawn.last){pawn.last=Math.floor(u*35);spark(x,y+7)};pawn.style.left=x")
s=s.replace("if(ok)tone();say(fact)","if(ok){tone();burst($('box'))}say(fact)")
s=s.replace("function stage(i){","function stage(i){").replace('map()\nlet note','map()\nlet note')
s=s.replace('function map(){','function map(){').replace('function study(j,book=false){','function study(j,book=false){')
p.write_text(s)
