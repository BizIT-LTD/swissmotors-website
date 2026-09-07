"""Create web assets without modifying or removing supplied originals."""
from pathlib import Path
from PIL import Image, ImageOps
import json

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'assets'
mapping = {
 'rsw_1440h_1440-3.jpg': 'swiss-motors-mechanic-mona-vale',
 'rsw_1440h_1440-4.jpg': 'swiss-motors-workshop-mona-vale',
 'rsw_1440h_1440-5.jpg': 'swiss-motors-car-servicing',
 'auto-repair-shop-workshop-brake-disc-1954636.jpg': 'brake-disc-service',
 'car-2189877_1280.jpg': 'car-air-conditioning-controls',
 'car-engine-moto-1564300.jpg': 'car-battery-electrical',
 'car-engine-motor-wires-2773263.jpg': 'engine-timing-system',
 'car-tire-trapped-towing.jpg': 'car-wheel-alignment',
 'car-wheel-auto-1458721.jpg': 'car-wheel-tyre',
 'engine-transmission-disassembled-1381998.jpg': 'transmission-components',
 'insurance-damage-repair-539659.jpg': 'vehicle-inspection-checklist',
 'services-page-bg.jpg': 'automotive-workshop-tools',
 'winter-tires-tire-service-automobile-2861853.jpg': 'tyre-service',
}
(ASSETS / 'images').mkdir(exist_ok=True)
(ASSETS / 'icons').mkdir(exist_ok=True)
manifest = []
for original, name in mapping.items():
 im = ImageOps.exif_transpose(Image.open(ASSETS / original)).convert('RGB')
 for width in (640, 960, 1440):
  copy = im.copy()
  copy.thumbnail((width, 1440))
  target = ASSETS / 'images' / f'{name}-{width}.webp'
  copy.save(target, 'WEBP', quality=76, method=6)
  manifest.append({'original': original, 'output': str(target.relative_to(ROOT)), 'width': copy.width, 'height': copy.height, 'bytes': target.stat().st_size})
logo = Image.open(ASSETS / 'logo.jpg').convert('RGB')
logo.resize((160,160),Image.Resampling.LANCZOS).save(ASSETS / 'images' / 'swiss-motors-logo.webp', 'WEBP', quality=85)
for size in (180, 192, 512):
 # Keep the original mark intact with a clear white margin.
 icon = Image.new('RGB', (size,size), 'white')
 mark = ImageOps.contain(logo, (round(size*.86), round(size*.86)))
 icon.paste(mark, ((size-mark.width)//2, (size-mark.height)//2))
 icon.save(ASSETS / 'icons' / f'icon-{size}.png')
logo.save(ROOT / 'favicon.ico', sizes=[(16,16),(32,32),(48,48)])
social = ImageOps.fit(Image.open(ASSETS/'rsw_1440h_1440-4.jpg').convert('RGB'), (1200,630))
social.save(ASSETS/'images'/'swiss-motors-social.jpg', quality=87)
(ROOT/'docs'/'asset-manifest.json').write_text(json.dumps(manifest,indent=2))
print(f'Created {len(manifest)} optimised images, logo, social image and icons. Originals preserved.')
