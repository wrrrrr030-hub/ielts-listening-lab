'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const html=read('index.html'),scripts=[...html.matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
assert.equal(scripts.at(-1),'src/app/bootstrap.js');
assert.equal(new Set(scripts).size,scripts.length);
assert(!scripts.includes('app-v2.1.js'));
const owners=new Map();
for(const file of scripts.filter(x=>x.startsWith('src/'))){
 const content=read(file);
 for(const m of content.matchAll(/^"([^"]+)": id =>/gm)){assert(!owners.has(m[1]),'Duplicate action '+m[1]);owners.set(m[1],file)}
}
assert.equal(owners.size,52);
for(const [id,file] of Object.entries({'ai-import':'src/features/ai-intake.js','complete':'src/features/review.js','advance':'src/features/practice.js','export':'src/features/settings.js','new-trap':'src/features/knowledge.js'}))assert.equal(owners.get(id),file);
for(const m of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g))assert(fs.existsSync(path.join(__dirname,m[1])));
console.log('PASS module load order, unique action ownership, feature boundaries, stylesheet paths');
