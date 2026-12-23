const { chromium }=require('playwright');
const http=require('http'), fs=require('fs'), path=require('path');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
  const file=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  try {const data=fs.readFileSync(file); res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'})[path.extname(file)]||'text/plain');res.end(data);}
  catch {res.writeHead(404);res.end();}
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || undefined,headless:true});
 const ctx=await browser.newContext(); const page=await ctx.newPage(); const errors=[], failed=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)failed.push(r.url())});
 const base='http://127.0.0.1:'+server.address().port;
 const check=(v,msg)=>{if(!v)throw Error(msg);console.log('PASS',msg)};
 try {
 await page.goto(base+'/index.html');
 const count=await page.locator('#nav button').count();check(count===24,'24 desktop navigation entries');
 for(let i=0;i<count;i++){await page.locator('#nav button').nth(i).click();check(await page.locator('#nav button.active').count()===1,'desktop navigation '+i);}
 await page.getByRole('button',{name:'产品与报价'}).click();
 await page.locator('#pname').fill('测试电缆');await page.locator('#psku').fill('TEST-1');await page.getByRole('button',{name:'保存',exact:true}).click();
 check(await page.locator('#demoProducts').innerText().then(t=>t.includes('测试电缆')),'desktop product save');
 await page.getByRole('button',{name:'询盘与CRM'}).click();await page.locator('#cname').fill('测试客户');await page.locator('#cemail').fill('test@example.com');await page.getByRole('button',{name:'保存',exact:true}).click();
 check(await page.locator('#leads').innerText().then(t=>t.includes('测试客户')),'desktop lead save');
 await page.getByRole('button',{name:'AI短视频工坊'}).click();await page.locator('#vtopic').fill('电缆介绍');await page.getByRole('button',{name:'生成分镜与提示词'}).click();
 check(await page.locator('#vresult').innerText().then(t=>t.includes('电缆介绍')),'desktop video generation');
 await page.getByRole('button',{name:'社媒发布中心'}).click();await page.getByRole('button',{name:'新建发布任务'}).click();check(await page.locator('dialog[open]').count()===1,'publication dialog opens');await page.getByPlaceholder('发布主题').fill('测试发布');await page.getByRole('button',{name:'保存演示草稿'}).click();await page.getByRole('button',{name:'关闭'}).click();
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/mobile/index.html');
 await page.getByRole('button',{name:'浏览全部模块'}).click();
 const m=await page.locator('#allModules button').count();check(m===23,'23 mobile module entries');
 for(let i=0;i<m;i++){await page.locator('#allModules button').nth(i).click();check(await page.locator('.page.active').count()===1,'mobile module '+i);await page.locator('.bottom [data-page="modules"]').click();}
 await page.locator('#allModules button').first().click();check(await page.locator('#productList').innerText().then(t=>t.includes('测试电缆')),'shared desktop product visible on mobile');
 await page.locator('#pname').fill('手机产品');await page.getByRole('button',{name:'保存演示产品'}).click();check(await page.locator('#productList').innerText().then(t=>t.includes('手机产品')),'mobile product save');
 check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile viewport fits');
 check(errors.length===0,'no page errors '+errors.join(','));check(failed.length===0,'no failed resources '+failed.join(','));
 } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
