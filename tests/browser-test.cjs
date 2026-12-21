'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[],remote=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith('http://localhost:8766')&&!r.url().startsWith('blob:'))remote.push(r.url())});
await p.goto('http://localhost:8766');await p.screenshot({path:'/tmp/lab-v2-desktop.png'});
await p.getByRole('button',{name:'导入第一道错题'}).click();
await p.getByRole('button',{name:/手动录入/}).click();await p.locator('[name=stem]').fill('Where is the meeting?');await p.locator('[name=myAnswer]').fill('hall');await p.locator('[name=correctAnswer]').fill('room');await p.getByRole('button',{name:'保存并复盘'}).click();await p.getByRole('heading',{name:'Follow the Flow'}).waitFor();await p.getByRole('button',{name:'深入复盘（可选）'}).click();await p.locator('[name=mainError]').selectOption('漏听关键词');
await p.getByRole('button',{name:'下一步'}).click();await p.locator('[name=answerSentence]').fill('The room is ready.');await p.locator('[name=locatingWord]').fill('meeting');await p.getByRole('button',{name:'下一步'}).click();await p.getByRole('button',{name:'下一步'}).click();await p.getByRole('button',{name:'下一步'}).click();
assert(await p.getByRole('heading',{name:'第 5 步 · 沉淀'}).isVisible());await p.screenshot({path:'/tmp/lab-v2-workspace.png'});await p.getByRole('button',{name:'完成复盘'}).click();await p.getByRole('heading',{name:'Follow the Flow'}).waitFor();
await p.goto('http://localhost:8766/#/practice');await p.getByRole('button',{name:'练习',exact:true}).first().click();
await p.locator('[name=answer]').fill('room');await p.reload();assert.equal(await p.locator('[name=answer]').inputValue(),'room');await p.getByRole('button',{name:'提交答案'}).click();await p.getByText('参考答案：room').waitFor();await p.getByRole('button',{name:'下一题'}).click();await p.getByText('训练结果').waitFor();await p.reload();await p.getByText('训练结果').waitFor();
await p.keyboard.press('Control+k');await p.locator('#global-query').fill('meeting');assert(await p.locator('#search-results').getByText('Where is the meeting?',{exact:true}).isVisible());await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await p.getByRole('heading',{name:'Follow the Flow'}).waitFor();
await p.goto('http://localhost:8766/#/review');await p.getByRole('textbox',{name:'搜索当前列表'}).fill('meeting');assert(await p.locator('#collection').getByText('Where is the meeting?',{exact:true}).isVisible());
await p.goto('http://localhost:8766/#/settings');const downloadPromise=p.waitForEvent('download');await p.getByRole('button',{name:'导出备份'}).click();const download=await downloadPromise;assert(download.suggestedFilename().endsWith('.json'));
// Real AI entry, prompt, paste, review confirmation and duplicate re-import.
await p.goto('http://localhost:8766/#/today');
await p.getByRole('button',{name:'＋ 导入错题',exact:true}).first().click();
await p.getByRole('button',{name:'获取 AI 提示词'}).click();
assert((await p.locator('#ai-prompt-text').inputValue()).includes('ielts-listening-lab.ai-review'));
const promptDownload=p.waitForEvent('download');await p.getByRole('button',{name:'下载提示词 TXT'}).click();assert((await promptDownload).suggestedFilename().endsWith('.txt'));
await p.getByRole('button',{name:'已有 JSON，前往导入'}).click();
const packet=require('../ai-import.js').example;
await p.locator('[name=aiJson]').fill(JSON.stringify(packet));await p.getByRole('button',{name:'校验并预览'}).click();
await p.getByRole('button',{name:'导入选中错题'}).click();await p.getByRole('heading',{name:'Follow the Flow'}).waitFor();
await p.screenshot({path:'/tmp/lab-v3-follow-the-flow.png'});
await p.getByRole('heading',{name:'信息流地图'}).waitFor();await p.getByRole('heading',{name:'整篇听力档案'}).waitFor();await p.getByRole('heading',{name:'选项与原文语义匹配'}).waitFor();await p.getByRole('heading',{name:'一键错因标记'}).waitFor();
assert(await p.getByText('less nervous',{exact:false}).first().isVisible());
await p.locator('.flow-chip').last().click();await p.locator('.flow-segment.selected').waitFor();assert(await p.locator('.flow-segment.selected').getByText('SEGMENT 02').isVisible());await p.getByRole('button',{name:'语义分析',exact:true}).click();assert(await p.locator('#flow-semantic').isVisible());
await p.setViewportSize({width:390,height:844});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'flow view mobile overflow');await p.screenshot({path:'/tmp/lab-v3-follow-the-flow-mobile.png'});await p.setViewportSize({width:1440,height:900});
await p.getByRole('button',{name:'同义替换未识别'}).click();assert.equal(await p.getByRole('button',{name:'同义替换未识别'}).getAttribute('aria-pressed'),'true');assert((await p.locator('.flow-current-error').innerText()).includes('同义替换未识别'));await p.reload();assert.equal(await p.getByRole('button',{name:'同义替换未识别'}).getAttribute('aria-pressed'),'true');
await p.locator('.flow-question-link').first().click();await p.getByRole('heading',{name:'Follow the Flow'}).waitFor();

await p.goto('http://localhost:8766/#/today');await p.getByRole('button',{name:'＋ 导入错题',exact:true}).first().click();await p.getByRole('button',{name:'导入 JSON 文件'}).click();
await p.locator('#ai-file').setInputFiles({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(packet))});await p.getByText('重复 · 跳过',{exact:true}).waitFor();assert(await p.locator('input[name=ai-select]').isDisabled());await p.getByRole('button',{name:'关闭',exact:true}).click();
for(const theme of ['light','dark']){await p.goto('http://localhost:8766/#/settings');await p.locator('#theme-pref').selectOption(theme);for(const width of [1440,1280,1024,768,390,375]){await p.setViewportSize({width,height:900});for(const route of ['today','review','knowledge/paraphrase','knowledge/distractors','knowledge/sound','practice','insights','settings']){await p.goto('http://localhost:8766/#/'+route);await p.locator('main h1').waitFor();assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),theme+' '+width+' '+route);assert(await p.locator('main h1').isVisible());}await p.goto('http://localhost:8766/#/today');if([1440,768,390].includes(width))await p.screenshot({path:'/tmp/lab-v2-'+theme+'-'+width+'.png'});}}
assert.deepEqual(remote,[]);assert.deepEqual(errors,[]);await browser.close();console.log('PASS optional legacy five-step review; v2 AI import > full archive > information flow > semantic evidence > one-click error mark; practice persistence; search; export; responsive/theme checks; no external requests or uncaught page errors');
})().catch(e=>{console.error(e);process.exit(1)})
