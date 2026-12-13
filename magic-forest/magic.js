const fox=`<svg class="fox" viewBox="0 0 124 148" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="fur" x2=".2" y2="1"><stop stop-color="#ffbf3b"/><stop offset=".52" stop-color="#ff7917"/><stop offset="1" stop-color="#da420d"/></linearGradient></defs>
<ellipse cx="65" cy="139" rx="35" ry="6" fill="#46230644"/>
<g stroke="#943908" stroke-width="2.4" stroke-linejoin="round" fill="url(#fur)">
<g class="tail"><path d="M56 123Q2 135 6 72Q33 74 40 95L62 116Z"/><path fill="#fff3cd" d="M6 72Q23 73 32 84L23 85L25 93L16 90L9 99Z"/></g>
<g class="leg left"><rect x="45" y="106" width="17" height="31" rx="8"/><ellipse cx="55" cy="134" rx="11" ry="7" fill="#603227"/></g>
<g class="leg right"><rect x="69" y="106" width="17" height="31" rx="8"/><ellipse cx="79" cy="134" rx="11" ry="7" fill="#603227"/></g>
<rect x="27" y="72" width="43" height="43" rx="11" fill="#26726d"/>
<ellipse cx="65" cy="96" rx="26" ry="27"/><ellipse cx="68" cy="102" rx="15" ry="18" fill="#fff2cb" stroke="none"/>
<g class="arm right"><rect x="82" y="79" width="14" height="32" rx="7"/><circle cx="89" cy="108" r="8" fill="#603227"/></g>
<path d="M41 78Q60 90 91 78L88 89L56 97L40 88Z" fill="#1eafa1"/>
<g class="arm left"><rect x="33" y="79" width="15" height="32" rx="7"/><circle cx="41" cy="108" r="8" fill="#603227"/></g>
<g class="head"><path d="M26 45Q14 19 21 5Q39 6 51 24Q65 20 80 24Q94 5 111 5Q116 26 104 46L117 62Q72 108 14 63Z"/>
<path fill="#783225" stroke="none" d="M30 37L26 14L45 28ZM87 27L105 14L101 38Z"/>
<path fill="#fff5d8" stroke="none" d="M17 62Q48 56 68 70Q90 56 114 62Q69 105 17 62"/>
<g class="eyes" fill="#331b16" stroke="none"><ellipse cx="49" cy="51" rx="6" ry="9"/><ellipse cx="89" cy="51" rx="6" ry="9"/><g fill="white"><circle cx="51" cy="48" r="2.5"/><circle cx="91" cy="48" r="2.5"/></g></g>
<path d="M61 62Q69 58 77 62Q70 75 61 62" fill="#361a16" stroke="none"/><path d="M61 69Q70 79 78 69" fill="none"/></g></g></svg>`
const finds=[[12,34,7,'Утёнок'],[84,67,44,'Пруд'],[46,81,14,'Колодец'],[63,25,10,'Сова'],[31,53,9,'Белка']]
function scenery(){
 return '<div class="rays"></div>'+Array.from({length:25},(_,j)=>`<em class="light" style="left:${j*37%99}%;top:${20+j*17%73}%;animation-delay:-${j*.73}s"></em>`).join('')+
 [[7,75,2],[92,47,5],[34,77,64],[70,76,62],[91,82,2],[27,24,7]].map(([x,y,id])=>`<div class="plant" style="left:${x}%;top:${y}%;width:${id>30?8:15}vmin">${pic(id)}</div>`).join('')+
 finds.map(([x,y,n,title],j)=>`<button aria-label="${title}" class="secret" style="left:${x}%;top:${y}%;animation-delay:-${j*.6}s" onclick="secret(${j},this)">${toy(n,j===1||j>=3)}${s.secrets.includes(j)?'✓':''}</button>`).join('')+
 '<div class="fly">🦋</div>'
}
function secret(j,el){
 let fresh=!s.secrets.includes(j)
 if(fresh){s.money+=10;s.secrets.push(j);save();$('head').querySelector('button').textContent='🪙 '+s.money;el.append('✓')}
 let [x,y]=finds[j]
 for(let k=0;k<9;k++)spark(x,y,['💧','🐟','🍄','🌙','🌰'][j])
 el.animate([{transform:'scale(1)'},{transform:'translateY(-28px) rotate(25deg) scale(1.5)'},{transform:'none'}],{duration:900})
 if(j===3)$('world').classList.toggle('night')
 tone(0.7+j*.16);notice(['Утёнок зовёт друзей','В пруду рыбки!','У колодца грибы','Сова меняет время суток','Белка прячет орехи'][j]+(fresh?' · +10 🪙':'')+' · '+s.secrets.length+'/5')
}
function spark(x,y,t='✦',host=$('world')){
 const z=document.createElement('span');z.textContent=t;z.style.cssText='position:absolute;pointer-events:none;color:#fff294;z-index:6;left:'+x+'%;top:'+y+'%';host.append(z)
 z.animate([{opacity:1},{transform:'translate('+((Math.random()-.5)*140)+'px,-'+(25+90*Math.random())+'px) rotate(50deg)',opacity:0}],{duration:980}).onfinish=()=>z.remove()
}
function burst(host){for(let j=0;j<12;j++)spark(20+Math.random()*60,66,'⭐',host)}
function pat(){if(walking)return;burst($('world'));tone();$('pawn').animate([{transform:'none'},{transform:'translateY(-40px) rotate(20deg)'},{transform:'none'}],600)}
