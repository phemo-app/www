import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
const bundled = await build({entryPoints:['worker/index.ts'],bundle:true,format:'esm',platform:'node',write:false});
const {default:worker,preferredLang} = await import('data:text/javascript;base64,'+Buffer.from(bundled.outputFiles[0].text).toString('base64'));
const env = {ASSETS:{fetch:async()=>new Response('asset')}};
const request=(path,headers={})=>worker.fetch(new Request('https://phemo.app'+path,{headers}),env);
test('language choice respects quality, script and region',()=>{
 for(const [header,expected] of [[null,'en'],['en;q=0,zh-TW;q=1','zh-Hant'],['zh-HK','zh-Hant'],['zh-Hans','zh'],['fr,en;q=.8','en'],['zh;q=0,en;q=1','en']]) assert.equal(preferredLang(header),expected);
});
test('cookie wins over browser; language redirects cannot leave the site',async()=>{
 assert.equal((await request('/',{'Cookie':'phemo_lang=zh-Hant','Accept-Language':'en'})).headers.get('Location'),'/zh-Hant/');
 assert.equal(await (await request('/',{'Accept-Language':'zh'})).text(),'asset');
 for(const next of ['//evil.example','https://evil.example','/\\evil.example','/%2f%2fevil.example']) {
  const response=await request('/lang/en?next='+encodeURIComponent(next));
  assert.equal(response.headers.get('Location'),'/en/');
  assert.match(response.headers.get('Set-Cookie'),/Secure/);
 }
});
test('three static languages have correct canonical URLs and current product claims',async()=>{
 for(const [path,lang,url] of [['index.html','zh-Hans','/'],['en/index.html','en','/en/'],['zh-Hant/index.html','zh-Hant','/zh-Hant/']]) {
  const html=await readFile('dist/'+path,'utf8');
  assert.ok(html.includes(`<html lang="${lang}"`));
  assert.ok(html.includes(`<link rel="canonical" href="https://phemo.app${url}">`));
  assert.ok(html.includes('id="intelligence"')&&html.includes('id="pricing"'));
  assert.ok(html.includes('$9.90'));
  assert.ok(html.includes('ai-grad-hero')&&html.includes('ai-grad-pricing')&&html.includes('ai-grad-phone-bar'));
  assert.ok(html.includes('京ICP备2026086388号-1A'));
  assert.doesNotMatch(html,/Phemo is currently free|Phemo 目前免费提供|中国区版本不提供|中国内地以外|outside China mainland/);
 }
});

test('the single language switch remembers both English and Simplified Chinese',async()=>{
 for(const [language,next] of [['en','/en/'],['zh','/']]) {
  const response=await request('/lang/'+language+'?next='+next);
  assert.equal(response.status,302);
  assert.equal(response.headers.get('Location'),next);
  assert.match(response.headers.get('Set-Cookie'),new RegExp('phemo_lang='+language+';'));
 }
});
