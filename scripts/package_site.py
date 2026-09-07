"""Create a deployment-only ZIP. No network, Git push or deployment."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import json
ROOT=Path(__file__).resolve().parents[1]
output=ROOT/'dist';output.mkdir(exist_ok=True)
files=[ROOT/f for f in ('index.html','404.html','.htaccess','favicon.ico','site.webmanifest','sitemap.xml','robots.txt','llms.txt')]
for page in json.loads((ROOT/'docs/pages.json').read_text()):
 if page['slug']:files.append(ROOT/page['slug']/'index.html')
for folder in ('css','js','icons','images'):
 files.extend(p for p in (ROOT/'assets'/folder).rglob('*') if p.is_file())
with ZipFile(output/'swiss-motors-hostinger.zip','w',ZIP_DEFLATED) as z:
 for p in files:z.write(p,p.relative_to(ROOT).as_posix())
print(f'Packaged {len(files)} files in dist/swiss-motors-hostinger.zip. Nothing deployed.')
