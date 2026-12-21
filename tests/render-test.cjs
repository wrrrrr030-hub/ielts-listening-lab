const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const map=new Map(),element=()=>({innerHTML:'',textContent:'',style:{},dataset:{},value:'',addEventListener(){},focus(){},open:false});
const dummy=()=>element();for(const id of ['#nav','#mobile','#breadcrumbs','#view','#theme','#theme-pref','#daily-limit','#menu','#search-icon','#search','#new','#close','#dialog','#toast','#import-file']) map.set(id,element());
const ctx={console,localStorage:{getItem:()=>null},document:{documentElement:{dataset:{},classList:{toggle(){}}},querySelector:s=>map.get(s)||null,addEventListener(){}},location:{hash:'#/today'},window:{addEventListener(){},scrollTo(){},scrollY:0},matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout:()=>0,clearTimeout(){},Intl,Date,Map,Set,JSON,Math,URL};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/../engine-v2.js','utf8'),ctx);vm.runInContext(fs.readFileSync(__dirname+'/../ai-import.js','utf8'),ctx);for(const m of fs.readFileSync(__dirname+'/../index.html','utf8').matchAll(/<script defer src="(src\/[^"]+)"/g)) vm.runInContext(fs.readFileSync(__dirname+'/../'+m[1],'utf8'),ctx,{filename:m[1]});
for(const route of ['today','review','knowledge/paraphrase','knowledge/distractors','knowledge/sound','practice','insights','settings']){ctx.location.hash='#/'+route;vm.runInContext('render()',ctx);assert(map.get('#view').innerHTML.includes('<h1>'));console.log('PASS render template '+route)}

// A real synthetic archive must render every panel, not an incomplete HTML string.
const fixture=vm.runInContext("AIImport.add(db,AIImport.parse(JSON.stringify(AIImport.example),L),[0],L).ids[0]",ctx);
ctx.location.hash='#/review/question/'+fixture;vm.runInContext('render()',ctx);
let html=map.get('#view').innerHTML;
for(const label of ['信息流地图','整篇听力档案','答案窗口','选项与原文语义匹配','一键错因标记','less nervous','flow-error-choice'])assert(html.includes(label),label);
assert(html.includes('</aside></div></section>'));
assert.equal(vm.runInContext("flowMarkText('<mark> & more', ['mark','more','&'])",ctx),'&lt;<mark class="flow-signal">mark</mark>&gt; <mark class="flow-signal">&amp;</mark> <mark class="flow-signal">more</mark>');
vm.runInContext("L.review(db,"+JSON.stringify(fixture)+").aiProposal.answerEvidence={segmentIds:[],answerWindow:[],semanticMatches:[],logicalSignals:[],distractors:[]};render()",ctx);
html=map.get('#view').innerHTML;assert(html.includes('当前题目尚无答案窗口标注'));assert(html.includes('一键错因标记'));assert(html.includes('</aside></div></section>'));
console.log('PASS flow archive, evidence and empty evidence, safe signal markup, complete quick-review panel');
