from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(service_workers='block')
 p.on('pageerror',lambda e: print('ERROR',e))
 p.goto("http://localhost:8116/")
 p.evaluate('db.sound=false')
 for w,h in [(1366,768),(768,1024),(320,568),(390,844),(568,320),(844,390)]:
  p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(150)
  print(w,p.evaluate("""[...document.querySelectorAll('button')].filter(b=>{let r=b.getBoundingClientRect();return !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}).map(b=>b.outerHTML.slice(0,60))"""))
  p.screenshot(path='b'+str(w)+'.jpg')
 for j,t in enumerate(['stage(0)','begin()','w=11;map()','hub()','room()','store()','stage(118);begin(true)','piano()']):
  p.evaluate(t);p.wait_for_timeout(140);p.screenshot(path='d'+str(j)+'.jpg')
