from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
import requests,json
from bs4 import BeautifulSoup
from urllib.parse import urljoin,urlparse
root=Path('.')
files=sorted(p for p in Path('assets').iterdir() if p.is_file() and p.suffix.lower() in {'.jpg','.jpeg','.png','.webp'})
canvas=Image.new('RGB',(1000,((len(files)+3)//4)*210),'#eeeeee'); d=ImageDraw.Draw(canvas)
info=[]
for i,p in enumerate(files):
 if not p.is_file():continue
 im=Image.open(p);info.append({'file':str(p),'size':im.size,'bytes':p.stat().st_size})
 thumb=ImageOps.contain(im.convert('RGB'),(240,170));x=(i%4)*250;y=(i//4)*210;canvas.paste(thumb,(x,y));d.text((x+3,y+173),p.name[:32],fill='black')
canvas.save('docs/asset-contact-sheet.jpg');Path('docs/asset-inventory.json').write_text(json.dumps(info,indent=2))
queue=['/','/about/','/services/','/car-service-mona-vale/','/timing-belt-mona-vale/','/contact/','/robots.txt','/sitemap_index.xml','/wp-sitemap.xml'];seen=set();records=[]
while queue:
 path=queue.pop(0)
 if path in seen:continue
 seen.add(path)
 try:
  r=requests.get('https://swissmotors.com.au'+path,timeout=30);s=BeautifulSoup(r.text,'html.parser');name=path.strip('/').replace('/','_') or 'home'
  Path('docs/source/'+name+'.txt').write_text(s.get_text(' ',strip=True),encoding='utf-8')
  links=sorted(set(urljoin(r.url,a['href']) for a in s.select('a[href]')))
  records.append({'path':path,'status':r.status_code,'final_url':r.url,'title':s.title.get_text() if s.title else '', 'links':links})
  if r.status_code==200:
   for link in links:
    u=urlparse(link)
    if u.netloc=='swissmotors.com.au' and not u.query and '.' not in u.path and u.path not in seen:queue.append(u.path)
 except Exception as e:records.append({'path':path,'error':str(e)})
Path('docs/live-site-audit.json').write_text(json.dumps(records,indent=2),encoding='utf-8')
print(json.dumps(records,indent=2))
