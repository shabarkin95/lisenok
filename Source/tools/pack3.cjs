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
async function main(){
await strip(8,101,182,[0,80,155,228,312,390],[1206,1207,1208,1209,1211])
await strip(8,183,262,[0,90,146,232,315,390],[1212,1213,null,1216,1217])
await strip(8,263,330,[0,81,157,240,319,390],[1218,null,1221,1222,1223])
await strip(8,330,390,[149,241],[1224])
await strip(11,154,232,[0,78,155,233,311,390],[1286,1287,1288,1289,1290])
await strip(11,232,312,[0,77,154,234,311,390],[1291,1292,1293,1294,1295])
await strip(11,312,390,[0,97,200,290,390],[1296,1297,1298,1299])
await strip(12,155,235,[0,79,156,234,312,390],[1311,1312,1313,1314,1315])
await strip(12,235,312,[0,79,157,234,312,390],[1316,1317,null,1319,1320])
await strip(12,312,390,[0,97,195,292,390],[1321,1322,1323,1324])
await strip(14,230,301,[0,75,155,241,304,390],[1365,1366,1367,1368,1369])
await strip(14,301,390,[0,96,185,292,390],[1371,1372,1373,1374])
await strip(15,0,313,[0,312,625,935,1254],[1205,1214,1210,1215],1254)
await strip(15,313,623,[0,312,625,939,1254],[1285,1006,1072,1073],1254)
await strip(15,623,937,[0,314,624,938,1254],[1067,1071,1068,1310],1254)
await strip(15,937,1254,[0,313,625,939,1254],[1318,1219,1220,null],1254)
fs.copyFileSync(file(20).replace('plates','art'),file(1370))
for(let n of [192,512])await sharp(file(1370)).resize(n,n,{fit:'contain',background:'#fff4d8'}).flatten({background:'#fff4d8'}).png().toFile(root+'app'+n+'.png')
for(let j=0;j<20;j++){
 let parts=[],numeral=j<5,letter=j>=10,number=1+j%5
 let token=letter?['А','М','О','С','У','МА','СО','ЛУ','РА','КО'][j-10]:number
 if(letter||numeral)parts.push({input:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="440" height="440"><text fill="#164b47" font-family="DejaVu Sans" font-weight="bold" font-size="'+(letter?196:244)+'" x="220" y="'+(letter?155:209)+'" text-anchor="middle">'+token+'</text></svg>'),left:0,top:0})
 const sprite=async(k,size,left,top)=>parts.push({input:await sharp(k<1000?root+'art/'+k+'.webp':file(k)).resize(size,size,{fit:'contain',background:blank}).png().toBuffer(),left,top})
 if(letter)await sprite([1072,1073,1296,1287,137,1071,1372,1362,1297,133][j-10],260,90,175)
 else if(numeral){for(let i=0;i<number;i++)await sprite(1003,86,220-43*number+86*i,267)}
 else{
 const coords=[[[135,135]],[[36,135],[234,135]],[[135,12],[32,232],[238,232]],[[25,25],[245,25],[25,245],[245,245]],[[10,10],[290,10],[150,150],[10,290],[290,290]]]
 for(let [x,y] of coords[number-1])await sprite(2002,number===5?140:170,x,y)
 }
 await sharp({create:{width:440,height:440,channels:4,background:blank}}).composite(parts).webp({quality:96}).toFile(file(2008+j))
}
}
main()
