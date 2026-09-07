import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true});
for(const [name,width,height] of [['desktop',1440,1000],['tablet',768,1024],['mobile',390,844]]) {
 const page=await browser.newPage({viewport:{width,height}});
 for(const slug of ['','about','services','contact','brake-repairs','wheel-alignment-and-suspension']) {
  await page.goto('http://127.0.0.1:8000/'+(slug?slug+'/':''),{waitUntil:'networkidle'});
  await page.evaluate(async()=>{for(const i of document.images){i.loading='eager';await i.decode().catch(()=>{});}document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'});});
  await page.screenshot({path:`docs/screenshots/${slug||'home'}-${name}.png`,fullPage:true});
 }
 await page.close();
}
await browser.close();
console.log('Captured 18 full-page screenshots at desktop, tablet and mobile sizes.');
