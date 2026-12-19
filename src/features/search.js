// Listening Lab | features/search.js
function searchDialog(){modal('全局搜索','<input id="global-query" aria-label="全局搜索" placeholder="搜索错题、表达、功能…" autofocus><div id="search-results"></div>');const update=()=>{const q=L.norm($('#global-query').value);let out=nav.filter(x=>!q||L.norm(x[1]).includes(q)).map(x=>'<div class="rowline">'+link(x[1],x[0])+'</div>').join('');if(q){out+=activeQuestions().filter(x=>L.norm(JSON.stringify(x)).includes(q)).slice(0,8).map(x=>'<div class="rowline">'+link(E(x.stem),'review/question/'+x.id)+'</div>').join('');for(const [path,[k]] of Object.entries(knowledgeMap))out+=db.tables[k].filter(x=>L.norm(JSON.stringify(x)+' '+titleOf(k,x)+(k==='relations'?JSON.stringify([L.item(db,'expressions',x.cueExpressionId),L.item(db,'expressions',x.audioExpressionId)]):'')).includes(q)).slice(0,5).map(x=>'<div class="rowline">'+link(E(titleOf(k,x)),path+'/'+x.id)+'</div>').join('')}$('#search-results').innerHTML=out||'<p class="caption">未找到匹配记录。</p>'};$('#global-query').oninput=update;$('#global-query').onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();$('#search-results a')?.focus()}if(e.key==='Enter'){const a=$('#search-results a');if(a){e.preventDefault();a.click()}}};$('#search-results').onkeydown=e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const a=[...$('#search-results').querySelectorAll('a')],i=a.indexOf(document.activeElement),n=i+(e.key==='ArrowDown'?1:-1);if(n<0)$('#global-query').focus();else a[n]?.focus()};update();$('#global-query').focus()}

function moreDialog(){modal('更多功能',nav.map(([p,n,i])=>'<div class="rowline">'+link(icon(i)+' '+n,p)+'</div>').join(''))}

registerActions({
"more": id => {
return moreDialog();
}
});
