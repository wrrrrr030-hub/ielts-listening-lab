// Listening Lab | features/practice.js
function practicePage(){const due=L.due(db),s=activeSession(),modes=['原题回忆','证据理解','语义正向','语义反向','干扰证据','语音训练','信息结构','独立语境迁移'];return head('训练中心','统一安排到期复测和专项知识训练。',s?btn('恢复会话','resume',s.id,'primary'):btn('开始今日训练','start','','primary'))+'<div class="metrics">'+metric('到期任务',due.length,'等待训练','clock')+metric('可训练任务',db.tables.tasks.filter(t=>L.active(db,t)).length,'全部类型','practice')+metric('正式完成',db.tables.attempts.filter(x=>x.formal&&x.localDate===L.today()&&x.verdict!=='skip').length,'今日','check')+metric('自评记录',db.tables.attempts.filter(x=>x.judgeType==='self').length,'不计客观正确率','insights')+'</div><div class="layout"><div class="stack">'+card(section('到期队列')+(due.length?due.map(t=>'<div class="rowline"><div><strong>'+E(taskTitle(t))+'</strong><p class="caption">'+E(t.mode)+' · '+E(t.nextDueAt)+'</p></div>'+badge(t.status,'blue')+'</div>').join(''):empty('暂无到期训练','完成复盘或确认知识关系后，任务会自动出现。',link('前往错题复盘','review'),'practice')))+'</div><div class="stack">'+card(section('专项训练')+modes.map(m=>'<div class="rowline"><div><strong>'+m+'</strong><span class="caption">'+db.tables.tasks.filter(t=>t.mode===m&&L.active(db,t)).length+' 项可练</span></div>'+(db.tables.tasks.some(t=>t.mode===m&&L.active(db,t))?btn('练习','start-mode',m):'<button disabled>暂无任务</button>')+'</div>').join('')+'<p class="caption">专项自选训练不会提前推进正式复测阶段。</p>')+'</div></div>'}
let revealed=null;
function focusPage(s){if(!s)return notFound();if(s.status==='完成'||s.status==='结束')return resultPage(s);const t=L.item(db,'tasks',s.taskIds[s.cursor]);if(!t)return notFound();const p=L.present(db,t),a=s.results[s.cursor]&&L.item(db,'attempts',s.results[s.cursor]),show=!!s.revealed?.[s.cursor],draft=s.drafts?.[s.cursor]||[];let content='<div class="eyebrow">'+E(p.title)+'</div><div class="prompt">'+E(p.prompt)+'</div>'+(p.diagramNote?'<div class="quote">'+E(p.diagramNote)+'</div>':(['地图','流程图','表格'].includes(p.type)?'<div class="alert warn">当前缺少图示材料，仅可进行回忆自评；完整复测请回原平台。</div>':''))+(p.sourceUrl?'<p><a rel="noopener noreferrer" target="_blank" href="'+E(p.sourceUrl)+'">返回原平台核对材料</a></p>':'');
 if(a)content+='<div class="alert '+(a.verdict==='fail'?'warn':'')+'"><strong>'+E({pass:'通过',fail:'需要巩固',partial:'部分掌握',skip:'已跳过'}[a.verdict])+'</strong><p>参考答案：'+E(p.answer)+'</p><p>'+E(p.context)+'</p></div><div class="form-actions">'+btn('下一题 '+icon('arrow'),'advance',s.id,'primary')+'</div>';
 else if(p.self){content+=show?'<div class="quote">'+E(p.answer)+'</div><p class="muted">'+E(p.context)+'</p><div class="inline">'+btn('未想起','self',s.id+'|fail')+btn('部分','self',s.id+'|partial')+btn('准确','self',s.id+'|pass','primary')+'</div>':'<p class="muted small">'+(t.targetType==='sounds'?'确认已经在原平台完成重听后再揭晓。':'先独立回忆，再查看参考并进行自评；不作为客观正确率。')+'</p><div class="form-actions">'+btn('跳过','skip',s.id)+btn(t.targetType==='sounds'?'已重听，查看参考':'揭晓参考','reveal',s.id,'primary')+'</div>'}
 else content+='<form id="practice-form">'+(p.type==='匹配'&&p.pairs?.length?p.pairs.map(([left],i)=>'<label class="field">'+E(left)+'<select name="answer" data-pair="'+E(left)+'" required><option value="">请选择</option>'+[...new Set(p.pairs.map(x=>x[1]))].sort().map(o=>'<option value="'+E(o)+'" '+(draft[i]===o?'selected':'')+'>'+E(o)+'</option>').join('')+'</select></label>').join(''):p.options.length?p.options.map(o=>'<label class="option"><input type="'+(p.type==='多选'?'checkbox':'radio')+'" name="answer" value="'+E(o)+'" '+(draft.includes(o)?'checked':'')+'>'+E(o)+'</label>').join(''):field('输入你的答案','answer',draft[0]||'','text',true))+'<div class="form-actions">'+btn('跳过','skip',s.id)+'<button type="submit" class="primary">提交答案</button></div></form>';
 return '<div class="focus">'+head('专注训练',E(t.mode)+' · '+(s.cursor+1)+' / '+s.taskIds.length,btn('结束训练','end-session',s.id,'ghost')+btn('暂停并退出','pause',s.id))+progress(s.cursor,s.taskIds.length)+card(content)+'</div>'}
function resultPage(s){const a=Object.values(s.results).map(id=>L.item(db,'attempts',id));return '<div class="focus">'+head('训练结果','本次会话已保存。',link('返回训练中心','practice','small'))+card('<div class="metrics">'+metric('已完成',a.length,'含跳过','practice')+metric('通过',a.filter(x=>x.verdict==='pass').length,'客观或自评','check')+metric('待加强',a.filter(x=>['fail','partial'].includes(x.verdict)).length,'需继续巩固','review')+metric('跳过',a.filter(x=>x.verdict==='skip').length,'保留到期','clock')+'</div>'+btn('回到今日学习','today','','primary'))+'</div>'}

function start(mode='',target='',extra=false){const s=tx(x=>L.buildSession(x,mode,x.prefs.dailyLimit,extra,target));if(s.status==='暂停')tx(x=>L.item(x,'sessions',s.id).status='进行中');go('practice/session/'+s.id)}

registerActions({
"start": id => {
return start();
},
"start-mode": id => {
return start(id,'',true);
},
"target-practice": id => {
return start('',id,true);
},
"knowledge-practice": id => {
{const modes={relations:'语义正向',traps:'干扰证据',sounds:'语音训练'};return start(modes[id],'',true)}
},
"resume": id => {
tx(s=>L.item(s,'sessions',id).status='进行中');
return go('practice/session/'+id);
},
"end-session": id => {
if(confirm('结束本次训练？已保存的结果将保留。')){tx(s=>L.item(s,'sessions',id).status='结束');return render()}
return;
},
"pause": id => {
tx(s=>{L.item(s,'sessions',id).status='暂停';L.event(s,'PRACTICE_PAUSED',id)});
return go('practice');
},
"reveal": id => {
tx(s=>{const x=L.item(s,'sessions',id);(x.revealed||={})[x.cursor]=true});
return render();
},
"self": id => {
{const [sid,v]=id.split('|');tx(s=>L.answer(s,sid,'',v));return render()}
},
"skip": id => {
tx(s=>{L.answer(s,id,'','skip');L.advance(s,id)});
return render();
},
"advance": id => {
tx(s=>L.advance(s,id));
revealed=null;
return render();
}
});

registerRoute('practice',r=>{const id=r.split('/')[2];return id?focusPage(L.item(db,'sessions',id)):practicePage()});
featureRegistry.after(r=>{const f=$('#practice-form');if(f)f.onsubmit=e=>{e.preventDefault();run(()=>{const vals=new FormData(f).getAll('answer'),pairs=[...f.querySelectorAll('[data-pair]')];if(!vals.length||vals.some(v=>!v.trim()))throw Error('请选择或输入答案');const value=pairs.length?pairs.map((p,i)=>p.dataset.pair+'=>'+vals[i]).join('\n'):vals.join(',');tx(s=>L.answer(s,r.split('/')[2],value));render()})};
 if(f)f.addEventListener('input',()=>{const vals=new FormData(f).getAll('answer');run(()=>tx(s=>{let x=L.item(s,'sessions',r.split('/')[2]);(x.drafts||={})[x.cursor]=vals}))});
});
