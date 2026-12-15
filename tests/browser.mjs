import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = process.env.PREVIEW_URL || 'http://127.0.0.1:8876';
const output = process.env.REVIEW_OUTPUT || 'build/browser';
await mkdir(output, {recursive:true});
const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH}: {})});
try {
 for (const [locale,path] of [['en','/en/'],['zh','/'],['zh-Hant','/zh-Hant/']]) {
  for (const width of [1440,390]) {
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',locale:locale==='en'?'en-US':locale==='zh'?'zh-CN':'zh-TW'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const response=await page.goto(root+path,{waitUntil:'networkidle'});
   assert.ok(response.ok());
   await page.locator('[data-simulate]').click();
   await page.waitForFunction(()=>document.querySelector('[data-journey]').dataset.stage==='done');
   assert.ok((await page.locator('[data-phone-final]').innerText()).length>30);
   for (const view of ['today','playback','search','todos']) {
    await page.locator(`[data-demo-view="${view}"]`).click();
    assert.equal(await page.locator('[data-phone]').getAttribute('data-view'),view==='playback'?'today':view);
    if(view==='playback') assert.ok(await page.locator('[data-player]').isVisible());
    if(view==='search') {
     assert.ok(await page.locator('[data-demo-answer]').isVisible());
     await page.locator('[data-search-q]').fill('no-such-phemo-recording');
     await page.locator('[data-search-q]').press('Enter');
     assert.ok(await page.locator('[data-search-empty]').isVisible());
     assert.equal(await page.locator('[data-demo-answer]').isVisible(),false);
     await page.locator('[data-search-q]').fill('');
     assert.equal(await page.locator('[data-search-empty]').isVisible(),false);
     await page.locator('[data-search-q]').fill(locale==='en'?'insurance':locale==='zh-Hant'?'保險':'保险');
     await page.locator('[data-search-q]').press('Enter');
     assert.ok(await page.locator('[data-demo-answer]').isVisible());
     await page.locator('.ps-hit[data-flash]').click();
     assert.equal(await page.locator('[data-phone]').getAttribute('data-view'),'today');
    }
    if(view==='todos') {
     const todo=page.locator('[data-todo]').first();
     await todo.click();assert.equal(await todo.getAttribute('aria-pressed'),'true');
     await todo.click();assert.equal(await todo.getAttribute('aria-pressed'),'false');
    }
   }
   await page.locator('[data-demo-view="today"]').click();
   await page.locator('[data-pview="today"] [data-go="search"]').click();
   assert.equal(await page.locator('[data-phone]').getAttribute('data-view'),'search');
   assert.equal(await page.locator('[data-go="agent"]').count(),0);
   await page.locator('[data-demo-view="today"]').click();
   for(const sheet of ['settings','calendar','search','todos']) {
    await page.locator(`[data-pview="today"] [data-go="${sheet}"]`).click();
    const drawer=page.locator(`[data-pview="${sheet}"]`);
    assert.ok(await drawer.isVisible());
    assert.equal(await drawer.getAttribute('role'),'dialog');
    assert.ok(await page.locator('[data-pview="today"]').isVisible());
    assert.ok(await page.locator('[data-sheet-backdrop]').isVisible());
    if(sheet==='search') {
     await drawer.locator('[data-look-back]').selectOption('7');
     assert.equal(await drawer.locator('[data-review-period]').count(),0);
     await drawer.locator('[data-search-q]').fill('');
     await drawer.locator('[data-example]').click();
     await drawer.locator('[data-demo-ask] button[type="submit"]').click();
     assert.ok(await drawer.locator('[data-demo-review]').isVisible());
     const settings=drawer.locator('[data-go="intelligence-settings"]');
     assert.ok((await settings.boundingBox()).x<(await drawer.locator('.pui-done').boundingBox()).x);
     await settings.click();
     assert.ok(await page.locator('[data-pview="intelligence-settings"]').isVisible());
     await page.locator('[data-pview="intelligence-settings"] .pui-done').click();
     await drawer.locator('[data-image-file]').setInputFiles('public/apple-touch-icon.png');
     await drawer.locator('[data-image-preview]').waitFor({state:'visible'});
     assert.ok(await drawer.locator('[data-attached-image]').evaluate(img=>img.src.startsWith('blob:')));
     await drawer.locator('[type="submit"]').click();
     assert.equal(await drawer.locator('[data-demo-answer]').isVisible(),false);
     await drawer.locator('[data-remove-image]').click();
     assert.equal(await drawer.locator('[data-image-preview]').isVisible(),false);

    }
    if(sheet==='settings') {
     assert.ok((await drawer.innerText()).includes('https://phemo.app/skill.md'));
     await drawer.screenshot({path:`${output}/info-${locale}-${width}.png`});
    }
    await drawer.locator('.pui-done').click();
    assert.equal(await page.locator('[data-phone]').getAttribute('data-view'),'today');
   }
   assert.equal(await page.locator('.top h1').count(),1);
   assert.equal(await page.locator('.top .store').count(),1);
   assert.equal(await page.locator('.top a.store').getAttribute('href'),'https://apps.apple.com/app/id6839846234');
   assert.equal(await page.locator('#pricing a.price-cta').getAttribute('href'),'https://apps.apple.com/app/id6839846234');
   assert.ok((await page.locator('[data-rail="4"]').getAttribute('d')).startsWith('M'));
   const rail4Bounds=await page.locator('[data-rail="4"]').boundingBox();
   const intelBounds=await page.locator('.intelligence-panel').boundingBox();
   assert.ok(rail4Bounds.y+rail4Bounds.height<=intelBounds.y+intelBounds.height,'iCloud Drive rail stops at Apple Intelligence panel');
   assert.equal(await page.locator('.rail-tag.r3').evaluate(el=>getComputedStyle(el,'::before').flexShrink),'0');
   assert.equal(await page.locator('.memory-feature').count(),0);
   assert.equal(await page.locator('#features .feat').count(),4);
   assert.equal(await page.locator('.price-card .price-requirements').count(),1);
   assert.equal(await page.locator('.language-menu').count(),1);
   await page.locator('.language-menu summary').click();
   assert.deepEqual(await page.locator('.language-menu a').allTextContents(),['EN','中文']);
   assert.equal(await page.locator('.language-menu a[lang="zh-Hans"]').getAttribute('href'),'/lang/zh?next=/');
   await page.locator('.language-menu summary').click();
   assert.equal(await page.locator('.j-intelligence').count(),0);
   assert.equal(await page.locator('.cloud-promise li').count(),3);
   await page.context().grantPermissions(['clipboard-read','clipboard-write']);
   await page.locator('#agent [data-copy]').click();
   assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).includes('https://phemo.app/skill.md'));
   assert.equal(await page.locator('#agent h2').count(),0);
   assert.equal(await page.locator('#agent .wall .tile').count(),9);
   const promptBox=await page.locator('#agent .pa-prompt').boundingBox();
   const noteBox=await page.locator('#agent .agent-note').boundingBox();
   assert.ok(noteBox.y>=promptBox.y+promptBox.height-1,'agent note sits below prompt input');
   assert.equal(await page.locator('#intelligence #agent').count(),1);
   if(width===1440) {
    const phone=await page.locator('.st-phone .iphone').boundingBox();
    const intelligence=await page.locator('.intelligence-panel').boundingBox();
    const agent=await page.locator('#agent').boundingBox();
    assert.ok(agent.y+agent.height-intelligence.y<=phone.height+1,'intelligence and agent fit phone height');
   }
   if(width===1440) assert.ok(await page.locator('#agent').evaluate(el=>el.getBoundingClientRect().bottom+scrollY<=900),'desktop overview fits one screen');
   assert.equal(await page.locator('.intelligence-panel .ai-glyph').count(),1);
   assert.equal(await page.locator('#pricing .ai-dark-badge .ai-glyph').count(),1);
   assert.equal(await page.locator('[data-pview="today"] .pui-search-ai .ai-glyph').count(),1);
   assert.equal(await page.locator('#pricing .req').count(),1);
   assert.equal(await page.locator('.more .req').count(),0);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${locale}/${width}: overflow`);
   await page.evaluate(()=>scrollTo(0,0));
   await page.screenshot({fullPage:true,path:`${output}/home-${locale}-${width}.png`});
   await page.locator('#pricing').screenshot({path:`${output}/price-${locale}-${width}.png`});
   await page.locator('a[href="#privacy-policy"]:visible').first().click();
   assert.equal(await page.locator('dialog[open]').count(),1);
   await page.keyboard.press('Escape');
   assert.equal(await page.locator('dialog[open]').count(),0);
   assert.deepEqual(errors,[]);
   console.log(`PASS ${locale} ${width}: recording, four demos, ask/empty, playback, to-dos, privacy, layout`);
   await page.close();
  }
 }
 for (const path of ['/en/','/','/zh-Hant/']) {
  const page=await browser.newPage({viewport:{width:320,height:800},javaScriptEnabled:false});
  await page.goto(root+path+'#privacy-policy');
  assert.ok(await page.locator('#privacy-policy').isVisible());
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  assert.ok((await page.locator('#pricing').innerText()).includes('$9.90'));
  await page.close();
 }
 // Normal motion must finish the data flow and advance through all four phone demonstrations.
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'no-preference'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(root+'/en/');
 await page.locator('[data-simulate]').click();
 await page.waitForFunction(()=>document.querySelector('[data-demo-view="todos"]').getAttribute('aria-pressed')==='true',{},{timeout:55000});
 assert.equal(await page.locator('[data-journey]').getAttribute('data-stage'),'done');
 assert.deepEqual(errors,[]);
 await page.close();
 console.log('PASS normal motion and 320px no-JS privacy/pricing');
} finally { await browser.close(); }
