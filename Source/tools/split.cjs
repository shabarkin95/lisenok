const sharp=require('sharp'),fs=require('fs')
const out='old/magic-forest/plates/'
async function split(src,j){
 const {data:d,info:{width:w,height:h}}=await sharp(src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 function gaps(a,b,horiz){
 let n=horiz?w:h,start=0,stops=[0]
 for(let i=1;i<5;i++){
 let best=Infinity,at=0
 for(let x=Math.round(n*(i-.21)/5);x<=n*(i+.21)/5;x++){
 let sum=0;for(let y=a;y<b;y++){const p=4*(horiz?y*w+x:x*w+y);sum+=Math.pow(d[p+3]/255,6)}
 sum+=Math.abs(x-i*n/5)*.24
 if(sum<best){best=sum;at=x}
 }
 stops.push(at)
 }return stops.concat(n)
 }
 const ys=gaps(0,w,false)
 for(let row=0;row<5;row++){
 const xs=gaps(ys[row],ys[row+1],true)
 for(let col=0;col<5;col++){
 let id=1000+25*j+5*row+col
 const width=xs[col+1]-xs[col],height=ys[row+1]-ys[row]
 const region=await sharp(d,{raw:{width:w,height:h,channels:4}}).extract({left:xs[col],top:ys[row],width,height}).raw().toBuffer()
 for(let p=3;p<region.length;p+=4)region[p]=Math.min(255,Math.max(0,(region[p]-195)*4.5))
 await sharp(region,{raw:{width,height,channels:4}}).resize(300,300,{fit:'contain',background:'#0000'}).webp({quality:95,alphaQuality:96}).toFile(out+id+'.webp')
 }
 }
}
async function run(){for(let [i,f] of require('./paths.json').entries())if(f)await split(f,i)}
run()
