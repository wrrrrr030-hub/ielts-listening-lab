// Listening Lab | app/router.js
function render(){theme();const r=route(),root=rootRoute(r);featureRegistry.runBefore(r);let html='',group='';$('#nav').innerHTML=nav.map(([path,name,ic,g])=>{const prefix=g!==group?(group?'</div>':'')+'<div class="navgroup"><p class="navlabel">'+g+'</p>':'';group=g;return prefix+'<a class="navlink" title="'+name+'" href="#/'+path+'" '+(root===path?'aria-current="page"':'')+'>'+icon(ic)+'<span>'+name+'</span></a>'}).join('')+'</div>';
 $('#mobile').innerHTML=[['today','今日','today'],['review','复盘','review'],['knowledge/paraphrase','知识','paraphrase'],['practice','训练','practice'],['settings','更多','settings']].map(([p,n,ic])=>'<a '+(p==='settings'?'data-act="more" ':'')+'href="#/'+p+'" '+((root===p||p.startsWith('knowledge')&&root.startsWith('knowledge'))?'aria-current="page"':'')+'>'+icon(ic)+n+'</a>').join('');
 $('#breadcrumbs').textContent='Listening Lab / '+(nav.find(n=>n[0]===root)?.[1]||'页面');
 if(oldRaw&&root!=='settings')html+='<div class="alert warn">检测到旧版本历史数据。为保护记录，请先 '+link('预览迁移','settings')+'。</div>';if(loadError)html+='<div class="alert error">数据读取失败，已进入只读保护模式。'+link('恢复数据','settings')+'</div>';
 html+=featureRegistry.render(root,r)??notFound();
 $('#view').innerHTML=html;featureRegistry.runAfter(r);
}
