import {chromium,webkit,devices} from 'playwright';
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const url='https://dev.interface-atlas-9po.pages.dev';const results=[];
for(const [name,engine,settings] of [['chromium',chromium,{viewport:{width:1440,height:900}}],['webkit-touch',webkit,devices['iPhone 13']]]){
 const browser=await engine.launch({proxy:{server:process.env.HTTPS_PROXY}});const context=await browser.newContext({...settings,serviceWorkers:'block'});const page=await context.newPage();
 await context.route('**/*',route=>new URL(route.request().url()).origin===url?route.continue():route.abort());
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [slug,locale] of [['retro-web','zh'],['bauhaus','zh'],['flat-design','en'],['organic','zh'],['claymorphism','en']]){
  const response=await page.goto(`${url}/${locale==='en'?'en/':''}styles/${slug}/`,{waitUntil:'networkidle',timeout:60000});assert.equal(response.status(),200);
  await page.locator('[data-atlas-root][data-ready=true]').waitFor();
  const activate=locator=>name==='webkit-touch'?locator.tap():locator.click();
  await activate(page.locator('[data-variant-trigger]'));await page.locator('[data-variant-list]').waitFor({state:'visible'});await activate(page.locator('[data-variant-option="1"]'));assert.equal(await page.locator('select[data-variant]').inputValue(),'1');
  await activate(page.locator('.approved-buttons [data-current-example]'));const dialog=page.locator('[data-example-dialog]');await dialog.waitFor({state:'visible'});assert.equal(await page.locator('[data-example-preview]').getAttribute('data-preview-variant'),'1');await activate(dialog.locator('[data-close-dialog]'));await dialog.waitFor({state:'hidden'});
  if(slug==='organic'||slug==='retro-web')await page.locator(slug==='organic'?'.atlas-notes':'.atlas-title').screenshot({path:`qa-evidence/atlas-dev-20261108/online/${name}-${slug}.png`});
  assert.equal(errors.length,0,JSON.stringify(errors));results.push({engine:name,slug,locale,status:200,menu:true,currentExample:true,close:true});
 }
 await browser.close();
}
await writeFile('qa-evidence/atlas-dev-20261108/online/browser-check.json',JSON.stringify(results,null,2));console.log(JSON.stringify({passed:results.length,results}));
