const sharp=require('sharp'),fs=require('fs')
const root='old/magic-forest/plates/'
const seq=n=>Array.from({length:n},(_,i)=>i)
const svg=(content,id)=>sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 300 300">'+content+'</svg>')).webp({quality:96}).toFile(root+id+'.webp')
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const line=(x,y,u,v,s,c)=>`<path d="M${x} ${y}L${u} ${v}" stroke-width="${s}" stroke="${c}" stroke-linecap="round"/>`
async function make(){
let colors=['#dd1c0c','#139f3d','#1060d7','#f5c309','#972acc','#dd1c0c','#169942','#f38413']
for(let j of seq(8)){
 let c=colors[j],a=j<5?circle(150,150,119,'url(#g)'):'<path fill="url(#g)" d="'+['M150 25L287 266H13Z','M32 32H268V268H32Z','M150 16L289 150L150 284L11 150Z'][j-5]+'"/>'
 await svg(`<defs><radialGradient id="g" cx=".28" cy=".2" r=".92"><stop stop-color="#fff"/><stop offset=".23" stop-color="${c}"/><stop offset=".78" stop-color="${c}"/><stop offset="1" stop-color="#241317"/></radialGradient></defs>`+a,2000+j)
}
for(let j of seq(5)){
 let h=[1,2,3,6,12][j]*Math.PI/6
 await svg(circle(150,150,144,'#724325')+circle(150,150,137,'#d58d3f')+circle(150,150,128,'#fff7dd')+seq(60).map(i=>{let a=i*Math.PI/30;return circle(150+118*Math.sin(a),150-118*Math.cos(a),i%5?1.6:4,'#352922')}).join('')+line(150,150,150,47,7,'#223645')+line(150,150,150+68*Math.sin(h),150-68*Math.cos(h),13,'#223645')+circle(150,150,10,'#c53522'),2028+j)
}
for(let [j,f] of ['ru','by','kz','cn','mn','am','jp'].entries()){
 await sharp('flags/package/flags/4x3/'+f+'.svg',{density:154}).resize(392,392,{fit:'contain',background:'#0000'}).webp({quality:98}).toFile(root+(2038+j)+'.webp')
}
fs.copyFileSync('flags/package/LICENSE',root+'flags-LICENSE.txt')
let earth=require('./earth.json').features
for(let [j,region] of [['Europe','Asia'],['Africa'],['Oceania'],['Antarctica'],['South America']].entries()){
 let shapes=earth.filter(v=>region.includes(v.properties.CONTINENT)&&(j!==2||v.properties.ADMIN==='Australia')).flatMap(v=>v.geometry.type==='Polygon'?[v.geometry.coordinates]:v.geometry.coordinates).map(v=>v[0].map(([x,y])=>[(j===0&&x<-100?x+360:x)*.8,-y]))
 let points=shapes.flat(),x=points.map(p=>p[0]),y=points.map(p=>p[1]),a=Math.min(...x),b=Math.min(...y),w=Math.max(...x)-a,h=Math.max(...y)-b,scale=265/Math.max(w,h)
 let paths=shapes.map(shape=>'<path fill="url(#grass)" d="M'+shape.map(([x,y])=>[(150+(x-a-w/2)*scale).toFixed(2),(150+(y-b-h/2)*scale).toFixed(2)].join(' ')).join('L')+'Z"/>').join('')
 await svg('<defs><linearGradient id="grass" x2="0" y2="1"><stop stop-color="#b5cf72"/><stop offset="1" stop-color="#348152"/></linearGradient></defs><rect x="5" y="5" width="290" height="290" rx="40" fill="#b3dff0"/>'+paths,2033+j)
}
for(let [j,a] of [0,180,-90,90].entries())await svg(circle(150,150,140,'#d5a35b')+circle(150,150,127,'#fff7e2')+`<g transform="rotate(${a} 150 150)"><path fill="#ce4021" d="M150 30L101 161L150 148L199 161Z"/><path fill="#274561" d="M101 161L150 148L199 161L150 271Z"/></g>`+circle(150,150,9,'#87642c'),2045+j)
let sets=[[[20,85],[61,86],[113,127],[151,146],[165,211],[245,213],[267,135],[151,146]],[[30,110],[91,202],[153,131],[204,181],[268,79]],[[82,58],[215,75],[191,153],[167,162],[143,168],[94,244],[232,247],[191,153],[143,168],[82,58]],[[44,259],[142,138],[247,38],[142,138],[46,74],[142,138],[249,224]],[[42,202],[126,127],[206,139],[251,193],[42,202],[125,127],[167,86],[222,64],[252,97]]]
for(let [j,stars] of sets.entries())await svg('<rect width="300" height="300" rx="28" fill="#142955"/>'+stars.map(([x,y],i)=>i?line(...stars[i-1],x,y,1.8,'#92caff'):'').join('')+stars.map(([x,y])=>circle(x,y,10,'#6997c8')+circle(x,y,6,'#fff4bf')).join(''),2049+j)
}
make()
