"""Check generated markup, sitemap, fragments, responsive images and asset preservation."""
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urlsplit,unquote
import json,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
pages=json.loads((ROOT/'docs/pages.json').read_text())
files=[ROOT/((p['slug']+'/' if p['slug'] else '')+'index.html') for p in pages]+[ROOT/'404.html']
issues=[];counts={'html_pages':len(files),'fragments':0,'srcset_candidates':0,'originals_preserved':0}
for f in files:
 soup=BeautifulSoup(f.read_text(encoding='utf-8'),'html.parser')
 ids=[x['id'] for x in soup.select('[id]')]
 if len(ids)!=len(set(ids)):issues.append(f'{f}: duplicate IDs')
 for a in soup.select('a[href]'):
  link=urlsplit(a['href'])
  if link.scheme:continue
  if link.fragment:
   target=f if not link.path else ROOT/(link.path.strip('/')+('/index.html' if link.path.endswith('/') else ''))
   if link.path=='/':target=ROOT/'index.html'
   target_soup=soup if target==f else BeautifulSoup(target.read_text(encoding='utf-8'),'html.parser')
   if not target_soup.find(id=unquote(link.fragment)):issues.append(f'{f}: missing fragment {a["href"]}')
   counts['fragments']+=1
 for img in soup.select('img[srcset]'):
  for item in img['srcset'].split(','):
   candidate=item.strip().split()[0]
   if not (ROOT/candidate.lstrip('/')).is_file():issues.append(f'{f}: missing srcset {candidate}')
   counts['srcset_candidates']+=1
 text=soup.get_text(' ',strip=True)
 for term in [r'\btires\b',r'\bmiles\b',r'\bKilometer\b',r'Lorem ipsum',r'wallpaper',r'placeholder',r'100%',r'25 years',r'20 years']:
  if re.search(term,text,re.I):issues.append(f'{f}: unwanted wording {term}')
site=ET.fromstring((ROOT/'sitemap.xml').read_text())
urls=[n.text for n in site.findall('.//{*}loc')]
assert set(urls)=={p['url'] for p in pages}
for item in json.loads((ROOT/'docs/asset-inventory.json').read_text()):
 p=ROOT/item['file']
 assert p.is_file() and p.stat().st_size==item['bytes'],f'Original changed: {p}'
 counts['originals_preserved']+=1
manifest=json.loads((ROOT/'site.webmanifest').read_text())
for icon in manifest['icons']:assert (ROOT/icon['src'].lstrip('/')).is_file()
legacy=json.loads((ROOT/'docs/legacy-image-redirects.json').read_text())
for rule in legacy:
 assert (ROOT/rule['target'].lstrip('/')).is_file()
 assert rule['pattern'] in (ROOT/'.htaccess').read_text()
counts['legacy_image_redirect_targets']=len(legacy)
report={'checks':counts,'sitemap_urls':len(urls),'issues':issues}
(ROOT/'docs/static-test-results.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
assert not issues
