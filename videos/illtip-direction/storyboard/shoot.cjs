const {chromium}=require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1920,height:1300},deviceScaleFactor:1});
const file=process.argv[2], ids=process.argv.slice(3);
await p.goto('file://'+path.resolve(file)); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(400);
for(const id of ids){ await p.locator('#'+id).screenshot({path:`${process.env.OUT||"stills"}/${id}.png`}); }
await b.close();})();
