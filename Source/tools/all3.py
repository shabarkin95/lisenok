from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(service_workers='block',viewport={'width':1200,'height':750})
 p.on('pageerror',lambda e: print('ERROR',e))
 p.goto("http://localhost:8116/")
 p.evaluate('db.sound=false;db.narrator=false;window.errors=[];window.realSave=save;save=()=>{};window.modal0=modal;window.report=[]')
 p.route('**/*.webp',lambda r:r.abort())
 for w in range(12):
  print(w,p.evaluate('''k=>{
   w=k
   for(let j=k*10;j<k*10+10;j++){
    s.age=4+j%4
    if(!allowed(j))throw Error('locked'+j)
    stage(j);begin()
    for(let i=0;i<20;i++){
     if(q!==i||option.filter(c=>c[0]===chosen[0]).length!==1)throw Error('bad choices '+j+'/'+i)
     if(mode===3||mode===9)recall()
     if(i>=17&&j===0)answer(-1)
     else if(mode===4){for(let v=0;v<tiles.length&&!locked;v++)if(tiles[v]!==v){swap(v);swap(tiles.indexOf(v))}}
     
     else document.querySelectorAll('.choice')[correct].click()
     if(!locked)throw Error('not locked '+j+'/'+i)
     advance()
    }
    if(!j){if(rec(j).stars)throw Error('17');quiz();answer(correct);advance()}
    if(rec(j).best!==(j===0?18:20))throw Error('did not pass '+j)
   }
   finale();while(quizEnd.length) {quizEnd.shift();finalStep()}
   return [s.finals.length,stars(),s.money]
  }''',w),flush=True)
 print(p.evaluate('''()=>{save=realSave; save();diploma();return [next(),s.finals.length,document.querySelector('.certificate')!=null]}'''))
