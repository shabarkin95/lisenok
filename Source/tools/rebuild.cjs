// Run from Source/tools after npm ci. Only writes to a new working directory.
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
process.chdir(__dirname)
const out='old/magic-forest/'
if(fs.existsSync(out))throw Error('Папка old/magic-forest уже есть. Перенесите её, чтобы сохранить результаты.')
fs.mkdirSync(out+'plates/',{recursive:true})
fs.mkdirSync(out+'art/')
for (const n of [20,133,137])fs.copyFileSync('../../art/'+n+'.webp',out+'art/'+n+'.webp')
for(const job of ['split','edu','pack3','cozy']){
 console.log(job)
 execFileSync(process.execPath,[job+'.cjs'],{stdio:'inherit'})
}
const targets=fs.readdirSync('../../plates/').filter(n=>n.endsWith('.webp'))
const changed=targets.filter(n=>!fs.readFileSync('../../plates/'+n).equals(fs.readFileSync(out+'plates/'+n)))
console.log('Всего изображений', targets.length,'Совпадают побайтно',targets.length-changed.length)
if(changed.length)console.log('Отличаются от оригинала',changed)
