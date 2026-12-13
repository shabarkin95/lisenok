const sharp=require('sharp'),fs=require('fs'),sources=require('./paths.json')
sources.push('../generated_images/exec-e0c53e84-b531-47be-9b72-ee5b18dab144.png')
const root='old/magic-forest/',file=id=>root+'plates/'+id+'.webp'
const blank={r:0,g:0,b:0,alpha:0}
async function strip(sheet,top,bottom,xs,ids,grid=390){
 let {width:w,height:h}=await sharp(sources[sheet]).metadata()
 for(let [i,id] of ids.entries())if(id){
 let x=Math.round(w*xs[i]/grid),y=Math.round(h*top/grid),width=Math.round(w*xs[i+1]/grid)-x,height=Math.round(h*bottom/grid)-y
 let data=await sharp(sources[sheet]).ensureAlpha().extract({left:x,top:y,width,height}).raw().toBuffer()
 for(let p=3;p<data.length;p+=4)data[p]=Math.min(255,Math.max(0,(data[p]-(id===1006?50:165))*3.1))
 await sharp(data,{raw:{width,height,channels:4}}).resize(300,300,{fit:'contain',background:blank}).webp({quality:95}).toFile(file(id))
 }
}
sources[16]='../generated_images/exec-ed765562-753a-459c-8218-fb32f68a832b.png'
async function cozy(){
await strip(16,0,410,[0,406,840,1254],[1375,null,1377],1254)
await strip(16,410,815,[0,413],[1378],1254)
await strip(16,443,770,[417,829,1254],[1379,1380],1254)
await strip(16,823,1254,[0,419],[1381],1254)
await strip(16,776,1254,[426,833,1254],[1382,1383],1254)
await sharp(sources[16]).extract({left:410,top:136,width:430,height:181}).webp({quality:96}).toFile(file(1376))
}
cozy()
