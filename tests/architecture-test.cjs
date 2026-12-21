'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=read('index.html'),scripts=[...html.matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
assert.equal(scripts.at(-1),'src/app/bootstrap.js');
assert.equal(new Set(scripts).size,scripts.length);
assert(!scripts.includes('app-v2.1.js'));
const owners=new Map();
for(const file of scripts.filter(x=>x.startsWith('src/'))){
 const content=read(file);
 for(const m of content.matchAll(/^"([^"]+)": id =>/gm)){assert(!owners.has(m[1]),'Duplicate action '+m[1]);owners.set(m[1],file)}
}
assert.equal(owners.size,54);
for(const [id,file] of Object.entries({'ai-import':'src/features/ai-intake.js','complete':'src/features/review.js','advance':'src/features/practice.js','export':'src/features/settings.js','new-trap':'src/features/knowledge.js','flow-mark-error':'src/features/flow.js','flow-jump':'src/features/flow.js'}))assert.equal(owners.get(id),file);
for(const m of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g))assert(fs.existsSync(path.join(__dirname,'..',m[1])));
console.log('PASS module load order, unique action ownership, feature boundaries, stylesheet paths');
const hashBlob=p=>{const b=fs.readFileSync(path.join(__dirname,'..',p));return require('node:crypto').createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')};
assert.equal(hashBlob('app-v2.1.js'),'fe2230c373551aea5355fd8bc8acbdab91ca8f05');
assert.equal(hashBlob('style-v2.1.css'),'83fd37b07ec7a9d6267a46676b9e226b0d52f999');
assert.equal(hashBlob('tests/fixtures/legacy-v21-index.html'),'0e4238e544555b747f4e2a541498796df58341de');
