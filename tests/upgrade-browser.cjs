'use strict';
// Same origin, isolated browser context; actual previous runtime and current runtime.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 try{
  const ctx=await browser.newContext(),errors=[],base='http://localhost:8766/';
  await ctx.route('**/*',route=>route.request().url().startsWith(base)||route.request().url().startsWith('blob:')?route.continue():route.abort());
  const old=await ctx.newPage();old.on('pageerror',e=>errors.push(e.message));
  await old.route(base,route=>route.fulfill({contentType:'text/html;charset=utf-8',body:fs.readFileSync(path.join(__dirname,'fixtures/legacy-v21-index.html'),'utf8')}));
  await old.goto(base);
  await old.getByRole('button',{name:'导入第一道错题'}).click();
  await old.getByRole('button',{name:/手动录入/}).click();
  await old.locator('[name=stem]').fill('Synthetic pre-upgrade question');
  await old.locator('[name=myAnswer]').fill('hall');
  await old.locator('[name=correctAnswer]').fill('room');
  await old.getByRole('button',{name:'保存并复盘'}).click();
  await old.locator('[name=mainError]').selectOption('漏听关键词');
  await old.getByRole('button',{name:'下一步'}).click();
  await old.locator('[name=answerSentence]').waitFor();
  const read=p=>p.evaluate(()=>localStorage.getItem(L.KEY));
  const before=await read(old);assert(before.includes('Synthetic pre-upgrade question'));
  const current=await ctx.newPage();current.on('pageerror',e=>errors.push(e.message));
  await current.goto(old.url());await current.locator('[name=answerSentence]').waitFor();
  assert.equal(await read(current),before,'opening the replacement runtime must not rewrite learning data');
  await current.locator('[name=answerSentence]').fill('The room is ready.');
  await current.locator('[name=locatingWord]').fill('meeting');
  await current.getByRole('button',{name:'下一步'}).click();
  const after=await read(current);assert.notEqual(after,before);assert(after.includes('The room is ready.'));
  const stale=await old.evaluate(()=>{try{tx(()=>{});return false}catch(e){return /另一个标签页/.test(e.message)}});
  assert.equal(stale,true,'stale old tab must not overwrite newer work');
  assert.equal(await read(current),after);
  await current.reload();await current.getByRole('heading',{name:'五步复盘'}).waitFor();
  assert.equal(await read(current),after);assert.deepEqual(errors,[]);
  console.log('PASS previous V2.1 runtime -> current modular runtime, in-progress review, exact initial bytes, new write, stale-tab protection and reload');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
