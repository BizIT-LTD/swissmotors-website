import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:8000';
const pages = JSON.parse(fs.readFileSync('docs/pages.json', 'utf8'));
const browser = await chromium.launch({channel:'chrome',headless:true});
const report = {date:new Date().toISOString(),checks:[],failures:[],screenshots:[]};
fs.mkdirSync('docs/screenshots',{recursive:true});
const links = new Set();
const titles = new Set();
const descriptions = new Set();
for (const viewport of [{name:'desktop',width:1440,height:1000},{name:'tablet',width:768,height:1024},{name:'mobile',width:390,height:844}]) {
 const context = await browser.newContext({viewport:{width:viewport.width,height:viewport.height}});
 const tab = await context.newPage();
 for (const entry of [...pages,{slug:'404.html',name:'404',url:'https://swissmotors.com.au/404.html'}]) {
  const path = entry.slug==='404.html'?'/404.html':entry.slug?`/${entry.slug}/`:'/';
  const errors=[];
  const onError=err=>errors.push(err.message);
  const onConsole=msg=>{if(msg.type()==='error')errors.push(msg.text());};
  tab.on('pageerror',onError);tab.on('console',onConsole);
  try {
   const response=await tab.goto(base+path,{waitUntil:'networkidle'});
   assert.equal(response.status(),200);
   const data=await tab.evaluate(()=>({
    h1:document.querySelectorAll('h1').length,
    title:document.title,
    description:document.querySelector('meta[name=description]')?.content,
    canonical:document.querySelector('link[rel=canonical]')?.href,
    overflow:document.documentElement.scrollWidth>innerWidth+1,
    images:[...document.images].filter(i=>!i.hasAttribute('alt')||!i.width||!i.height).map(i=>i.src),
    links:[...document.querySelectorAll('a[href],link[href],script[src],img[src]')].map(el=>el.getAttribute('href')||el.getAttribute('src')),
    schemas:[...document.querySelectorAll('script[type="application/ld+json"]')].map(el=>JSON.parse(el.textContent)),
    headings:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(el=>Number(el.tagName[1])),
    forms:document.forms.length,
    trackers:[...document.scripts].filter(s=>s.src&&!s.src.startsWith(location.origin)).length,
    og:document.querySelector('meta[property="og:image"]')?.content,
    social:document.querySelector('meta[name="twitter:card"]')?.content
   }));
   assert.equal(data.h1,1,'one H1');assert.equal(data.canonical,entry.url);
   assert(!data.overflow,'horizontal overflow');assert.equal(data.images.length,0,'image alt/dimensions');
   assert.equal(data.forms,0);assert.equal(data.trackers,0);assert(data.og&&data.social);
   for(let i=1;i<data.headings.length;i++)assert(data.headings[i]<=data.headings[i-1]+1,'heading level skipped');
   if(viewport.name==='desktop') {
    assert(!titles.has(data.title),'duplicate title');titles.add(data.title);
    assert(!descriptions.has(data.description),'duplicate description');descriptions.add(data.description);
   }
   assert(data.description.length>60&&data.description.length<180,'description length');
   const graph=data.schemas[0]['@graph'];
   const business=graph.find(x=>x['@type']==='AutoRepair');
   assert.equal(business.telephone,'+61299973280');assert.equal(business.address.streetAddress,'10 Tengah Crescent');
   assert(!graph.some(x=>['Review','AggregateRating'].includes(x['@type'])));
   const faq=graph.find(x=>x['@type']==='FAQPage');
   if(faq) {
    const visible=await tab.locator('details').evaluateAll(els=>els.map(el=>({q:el.querySelector('summary').childNodes[0].textContent,a:el.querySelector('p').textContent})));
    assert.deepEqual(faq.mainEntity.map(q=>({q:q.name,a:q.acceptedAnswer.text})),visible);
    const first=tab.locator('details').first();await first.locator('summary').click();assert(await first.getAttribute('open')!==null);await first.locator('summary').click();
   }
   for(const link of data.links) {assert(link&&link!=='#','empty link');links.add(link);}
   await tab.evaluate(async()=>{for(const i of document.images){i.loading='eager';await i.decode().catch(()=>{});}});
   const broken=await tab.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src));
   assert.equal(broken.length,0,'broken images');
   const axe=await new AxeBuilder({page:tab}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']).analyze();
   assert.equal(axe.violations.length,0,JSON.stringify(axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
   assert.equal(errors.length,0,errors.join('\n'));
   if(['','services','contact','brake-repairs','wheel-alignment-and-suspension'].includes(entry.slug)) {
    const filename=`docs/screenshots/${entry.slug||'home'}-${viewport.name}.png`;
    await tab.evaluate(()=>{document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'});});
    await tab.screenshot({path:filename,fullPage:true});report.screenshots.push(filename);
   }
   report.checks.push({page:path,viewport:viewport.name,status:'passed',axeViolations:0});
  } catch(error) {report.failures.push({page:path,viewport:viewport.name,error:error.message});console.log('FAIL',viewport.name,path,error.message);}
  tab.off('pageerror',onError);tab.off('console',onConsole);
 }
 await context.close();
}
const tab=await browser.newPage({viewport:{width:390,height:844}});
await tab.goto(base);
await tab.keyboard.press('Tab');assert.equal(await tab.locator(':focus').textContent(),'Skip to content');
const menu=tab.getByRole('button',{name:'Menu'});
await menu.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');
await tab.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');assert(await menu.evaluate(el=>el===document.activeElement));
assert.equal(await tab.locator('.mobile-call a').getAttribute('href'),'tel:+61299973280');
for(const width of [320,360,650,900,1024,1920]) {
 await tab.setViewportSize({width,height:900});
 for(const path of ['/','/contact/','/wheel-alignment-and-suspension/']) {
  await tab.goto(base+path);assert(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow at ${width} on ${path}`);
 }
}
for(const link of links) {
 if(link.startsWith('/')) {
  const response=await tab.request.get(base+link);
  if(response.status()!==200)report.failures.push({link,status:response.status()});
 } else if(link.startsWith('tel:'))assert.equal(link,'tel:+61299973280');
 else if(link.startsWith('mailto:'))assert.equal(link,'mailto:info@swissmotors.com.au');
}
const missing=await tab.goto(base+'/this-page-does-not-exist/');assert.equal(missing.status(),404);assert.equal(await tab.locator('h1').innerText(),'Let’s get you\nback on track.');
for(const path of ['/sitemap_index.xml','/page-sitemap.xml','/wp-sitemap.xml','/index.html','/about/index.html']) {
 const res=await tab.request.get(base+path,{maxRedirects:0});assert.equal(res.status(),301);
}
const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
const staticPage=await nojs.newPage();await staticPage.goto(base);assert(await staticPage.locator('#navigation').isVisible());
await nojs.close();
report.summary={pages:pages.length+1,responsiveChecks:report.checks.length,failures:report.failures.length,uniqueLocalResources:[...links].filter(l=>l.startsWith('/')).length,keyboardNavigation:'passed',mobileCall:'passed',noJavaScriptNavigation:'passed',extraWidths:[320,360,650,900,1024,1920],custom404:'passed',localRedirectEquivalents:'passed'};
fs.writeFileSync('docs/browser-test-results.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report.summary,null,2));
if(report.failures.length)console.log(JSON.stringify(report.failures,null,2));
await browser.close();
process.exitCode=report.failures.length?1:0;
