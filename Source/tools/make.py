from pathlib import Path
import json,re
def lines(k):return Path(k).read_text().splitlines()
base=[]
for j,row in enumerate(lines('words')+lines('local')):
 n,f=row.split('|');base.append([j,n.replace('+',''),f,('orig'+str(j) if j<80 else 'near'+str(j-80)),'facts'+str(j)])
terms=[];facts=[];levels=[];titles=[]
for z,line in enumerate(lines('lessons')):
 title,*cards=line.split('|')
 data=[]
 for card in cards:
  if card.isdigit():data.append(base[int(card)]);continue
  icon,name,hint=card.split(':')
  data.append([icon,name.replace('+',''),hint.replace('+','')+'.','n'+str(len(terms)),'h'+str(len(terms))])
  terms.append(name);facts.append(hint+'.')
 assert len(data) in [5,20],title
 levels.append([title,data]);titles.append(title)
for k,v in [('n',terms),('h',facts),('title',titles)]:Path(k).write_text('\n'.join(v))
Path('old/magic-forest/course.js').write_text('const levels='+json.dumps(levels,ensure_ascii=False,indent=1))
print(len(levels),len(terms))
