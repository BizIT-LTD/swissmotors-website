import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'node:fs';
import path from 'node:path';
const pages=JSON.parse(fs.readFileSync('docs/pages.json','utf8'));
fs.mkdirSync('docs/lighthouse',{recursive:true});
const summary=[];
// A project-owned profile avoids Windows file-lock errors in automatic temp cleanup.
const userDataDir=path.resolve('test-results/lighthouse-profile');
fs.mkdirSync(userDataDir,{recursive:true});
const chrome=await chromeLauncher.launch({chromePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',userDataDir,chromeFlags:['--headless','--no-first-run']});
try {
 for(const mode of ['mobile','desktop']) {
  for(const page of pages.filter(p=>mode==='mobile'||['','services','contact','brake-repairs'].includes(p.slug))) {
   const options={port:chrome.port,output:['html','json'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']};
   if(mode==='desktop'){options.formFactor='desktop';options.screenEmulation={mobile:false,width:1440,height:1000,deviceScaleFactor:1,disabled:false};options.throttling={rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1,requestLatencyMs:0,downloadThroughputKbps:0,uploadThroughputKbps:0};}
   const result=await lighthouse('http://127.0.0.1:8000/'+(page.slug?page.slug+'/':''),options);
   const name=`${page.slug||'home'}-${mode}`;
   fs.writeFileSync(`docs/lighthouse/${name}.html`,result.report[0]);
   fs.writeFileSync(`docs/lighthouse/${name}.json`,result.report[1]);
   const item={page:page.slug||'/',mode,scores:Object.fromEntries(Object.entries(result.lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:{fcp:result.lhr.audits['first-contentful-paint'].displayValue,lcp:result.lhr.audits['largest-contentful-paint'].displayValue,cls:result.lhr.audits['cumulative-layout-shift'].displayValue},issues:Object.values(result.lhr.audits).filter(a=>a.score!==null&&a.score<1&&a.scoreDisplayMode!=='informative').map(a=>({id:a.id,title:a.title,score:a.score}))};
   summary.push(item);console.log(JSON.stringify(item));
   fs.writeFileSync('docs/lighthouse-summary.json',JSON.stringify(summary,null,2));
  }
 }
} finally {await chrome.kill();}
