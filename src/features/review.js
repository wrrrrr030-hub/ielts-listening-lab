// Listening Lab | features/review.js
function qList(){const f=filters.review||{},q=db.tables.questions.filter(x=>f.archive==='已归档'?!!x.archivedAt:!x.archivedAt).filter(x=>{const r=L.review(db,x.id);return (!f.q||L.norm(JSON.stringify(x)+JSON.stringify(r)).includes(L.norm(f.q)))&&(!f.part||x.section.toUpperCase()===f.part)&&(!f.status||r.status===f.status)&&(!f.error||r.mainError===f.error)&&(!f.type||x.questionType===f.type)}).sort((a,b)=>f.sort==='最近更新'?String(b.updatedAt).localeCompare(String(a.updatedAt)):f.sort==='最早录入'?String(a.createdAt).localeCompare(String(b.createdAt)):b.errorCount-a.errorCount||String(b.updatedAt).localeCompare(String(a.updatedAt)));return q.length?'<div class="collection-meta">'+q.length+' 道错题</div><div class="'+(f.view==='网格'?'resource-grid':'list')+'">'+q.map(x=>card('<div class="split"><div class="chips">'+badge(source(x)||'未标注来源')+status(x)+'</div><span class="caption">错 '+x.errorCount+' 次</span></div><div class="en">'+E(x.stem)+'</div><div class="caption">'+E(x.questionType)+' · '+E(L.review(db,x.id)?.mainError||'尚未归因')+'</div><div class="foot">'+link('查看详情','review/question/'+x.id,'small')+link('沿信息流复盘 '+icon('arrow'),'review/question/'+x.id,'small')+'</div>','resource')).join('')+'</div>':card(empty(f.q?'没有匹配的错题':'还没有错题',f.q?'试试其他关键词或清除筛选。':'导入 AI 整理的错题，或手动录入。',f.q?btn('清除筛选','clear-filters'):btn('＋ 导入错题','new','','primary')))}
function reviewsPage(){const s=sessionReview();return head('错题复盘','沿着整篇听力信息流理解答案、语义转换与干扰项。',btn(s?'继续套题会话':'＋ 创建套题会话','review-session','','')+btn('＋ 导入错题','new','','primary'))+(s?card('<div class="split"><div><h3>'+E(s.source)+' · '+E(s.defaultPart.toUpperCase())+'</h3><span class="caption">'+s.questionIds.length+' 题 · '+E(s.status)+'</span></div><div class="inline">'+btn(s.status==='暂停'?'恢复':'暂停','review-session-toggle',s.id)+btn('结束会话','review-session-end',s.id)+'</div></div>')+'<div style="height:16px"></div>':'')+toolbar('review',[['part','Part',['P1','P2','P3','P4']],['status','状态',['待复盘','复盘中','待补证据','待复测','拼写外部处理']],['error','错因',L.errors],['type','题型',L.types],['sort','排序',['错误次数','最近更新','最早录入']],['archive','归档',['已归档']],['view','视图',['列表','网格']]])+'<div id="collection">'+qList()+'</div>'}

function questionEditor(id){const q=id?L.item(db,'questions',id):(L.item(db,'drafts','capture')?.values||{}),s=sessionReview();modal(id?'编辑错题':'快速录入',form('<p class="muted small">只填写题目的核心信息，错因和证据可在复盘工作台补充。</p><div class="form-grid">'+field('来源 / 套题','sourceBook',q.sourceBook||s?.source||'','text',false,'Cambridge 19 · Test 2')+field('题号','questionNo',q.questionNo||(s?.questionIds.length?String((Number(L.item(db,'questions',s.questionIds.at(-1))?.questionNo)||0)+1):''))+select('Part','section',[['p1','Part 1'],['p2','Part 2'],['p3','Part 3'],['p4','Part 4']],q.section||s?.defaultPart||'p1')+select('题型','questionType',L.types,q.questionType||'填空')+'</div>'+field('题干 *','stem',q.stem,'textarea',true)+'<div id="type-fields">'+field('选项（每行一项；填空可留空）','options',(Array.isArray(q.options)?q.options.join('\n'):q.options||''),'textarea')+'</div>'+field('图表 / 地图文字线索（有图题）','diagramNote',q.diagramNote,'textarea')+'<div class="form-grid">'+field('我的答案 *（未作答请注明）','myAnswer',q.myAnswer,'text',true)+field('正确答案 *','correctAnswer',q.correctAnswer,'textarea',true)+'</div>'+'<details class="optional-fields"><summary>更多题目信息（可选）</summary><div class="form-grid">'+field('字数要求','wordLimit',q.wordLimit)+field('答案词性','wordClass',q.wordClass)+'</div>'+field('更多接受答案（每行一项）','acceptedAnswers',(Array.isArray(q.acceptedAnswers)?q.acceptedAnswers.join('\n'):q.acceptedAnswers||''),'textarea')+field('原平台链接（可选）','sourceUrl',q.sourceUrl,'url')+'</details>','<button type="button" data-act="close">取消</button><button type="button" data-act="capture-draft">保存草稿</button><button type="submit" value="more">保存并继续录入</button><button type="submit" value="review" class="primary">保存'+(id?'':'并复盘')+'</button>'),(d,mode)=>{d.options=d.options.split('\n').map(x=>x.trim()).filter(Boolean);if(['单选','多选'].includes(d.questionType)&&d.options.length<2)throw Error('选择题至少需要两个选项');if(d.questionType==='匹配'&&!L.parsePairs(d.correctAnswer).length)throw Error('匹配正确答案使用每行“对象 => 答案”的格式');d.acceptedAnswers=d.acceptedAnswers.split('\n').filter(x=>x.trim());const c=!id&&L.candidate(db,d);if(c){modal('发现可能重复的题目','<div class="alert">'+E(c.stem)+'<p>确认是再次犯错、修正原记录，还是另一道题。</p></div>'+form('', '<button name="choice" type="submit" value="edit">修正录入</button><button name="choice" type="submit" value="new">不同题目</button><button name="choice" type="submit" value="repeat" class="primary">再次犯错</button>'),(_,choice)=>saved(d,choice,c.id,mode));return}saved(d,id?'edit':'new',id,mode)})}
function saved(d,op,id,mode){const q=tx(s=>{const x=L.capture(s,d,op,id);s.tables.drafts=s.tables.drafts.filter(d=>d.id!=='capture');return x});close(true);toast('错题已保存');if(mode==='more'){location.hash='#/review';questionEditor()}else go('review/question/'+q.id+'/workspace')}
function questionDetail(q){if(!q)return notFound();const r=L.review(db,q.id);return head('Follow the Flow',source(q),btn('深入复盘（可选）','workspace',q.id)+btn('编辑','edit-question',q.id,'ghost'))+'<div class="layout"><div class="stack">'+questionMaterial(q,r)+card(section('复盘记录')+ '<p>'+status(q)+' '+badge(r.mainError||'未归因')+'</p><p>'+E(r.note||'暂无结论')+'</p>')+'</div><div class="stack">'+card(section('关联知识')+linked(q.id))+card(section('记录管理')+btn(q.archivedAt?'恢复错题':'归档错题','archive-question',q.id,'danger'))+'</div></div>'+renderFlowPanel(q)}
function questionMaterial(q,r){return card('<div class="chips">'+badge(source(q)||'未标注来源')+badge(q.questionType)+status(q)+'</div><p class="question">'+E(q.stem)+'</p>'+(q.options?.length?'<div class="caption">'+q.options.map(E).join(' · ')+'</div>':'')+'<div class="answers"><div class="answerbox"><div class="caption">我的答案</div><strong class="wrong">'+E(q.myAnswer)+'</strong></div><div class="answerbox"><div class="caption">正确答案</div><strong class="right">'+E(q.correctAnswer)+'</strong></div></div>'+(r.answerSentence?'<div class="quote">'+E(r.answerSentence)+'</div>':'<p class="caption">尚未记录答案证据</p>')+(q.sourceUrl?'<a class="small" target="_blank" rel="noopener noreferrer" href="'+E(q.sourceUrl)+'">打开原平台（外部链接） ↗</a>':''))}
function linked(qid){const a=db.tables.links.filter(x=>x.questionId===qid);return a.length?a.map(x=>'<div class="rowline"><div><strong>'+E(titleOf(x.targetType,L.item(db,x.targetType,x.targetId)))+'</strong><span class="caption">'+E(x.targetType)+'</span></div>'+('<div class="inline">'+btn('查看','peek-knowledge',x.targetType+'|'+x.targetId,'ghost')+btn('解除','unlink',x.id,'ghost')+'</div>')+'</div>').join(''):'<p class="caption">尚未关联知识。</p>'}
const stepNames=['归因','定点精听','拆解','跟读','沉淀'];
function workspace(q){if(!q)return notFound();const r=L.review(db,q.id),n=r.step||1;let content='';if(n===1)content=aiReason(r)+select('主错因','mainError',L.errors,r.mainError,true)+select('次错因（可选）','subError',L.errors,r.subError,true)+field('为什么会错？','reason',r.reason,'textarea',false,'描述当时误判的原因');
 if(n===2)content=aiTranscript(r)+'<div class="alert">只记录答案周围 1–2 句。原音请在原平台重听。</div>'+field('答案周边原句','answerSentence',r.answerSentence,'textarea')+field('定位词','locatingWord',r.locatingWord)+field('答案位置 / 时间点','answerPosition',r.answerPosition)+select('材料状态','sentenceStatus',[['known','原句可用'],['missing','材料不足']],r.sentenceStatus);
 if(n===3)content=aiCandidates(q.id,r,['relations','traps'])+'<p class="muted small">根据错因关联知识，保留来源与证据。</p>'+linked(q.id)+'<div class="inline">'+btn('＋ 同义替换','new-relation',q.id)+btn('＋ 干扰案例','new-trap',q.id)+'</div>'+field('信息结构 / 逻辑证据','structureNote',r.structureNote,'textarea');
 if(n===4)content=aiCandidates(q.id,r,['sounds'])+'<p class="muted small">若无原音，可标记文字卡点，但不计入真实精听训练。</p>'+linked(q.id)+'<div class="inline">'+btn('＋ 语音卡点','new-sound',q.id)+btn('登记跟读','log',q.id)+'</div>'+field('跟读备注 / 跳过理由','phoneticNote',r.phoneticNote,'textarea');
 if(n===5){const issues=L.checklist(db,q.id);if(aiPending(r))issues.push('请返回第 3、4 步确认或忽略 AI 知识候选');content=(issues.length?'<div class="alert warn"><strong>待补证据</strong><ul>'+issues.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul>允许结束并保存为待补证据。</div>':'<div class="alert">适用步骤已满足完成条件。</div>')+field('本题复盘结论','note',r.note,'textarea')+linked(q.id)}
 return head('五步复盘',source(q),link('← 返回错题','review','small'))+'<div class="steps">'+stepNames.map((x,i)=>btn('<span>'+(i+1)+'</span>'+x,'step',i+1,'step '+(n===i+1?'active':n>i+1?'done':''))).join('')+'</div><div class="layout workspace"><div class="stack">'+questionMaterial(q,r)+'</div>'+card(section('第 '+n+' 步 · '+stepNames[n-1],'<span id="save-state" class="caption">本地已保存</span>')+'<form id="workspace-form">'+content+'</form><div class="statusbar">'+btn('上一步','step',Math.max(1,n-1),'ghost')+'<div class="inline">'+btn('保存草稿','save-workspace',q.id)+(n<5?btn('下一步 '+icon('arrow'),'step',n+1,'primary'):btn('完成复盘','complete',q.id,'primary'))+'</div></div>')+'</div>'}
function saveWorkspace(step){const id=route().split('/')[2],f=$('#workspace-form');if(!f)return;const vals=data(f);if(step&&vals.mainError&&vals.mainError===vals.subError)throw Error('主要和次要错因不能相同');tx(s=>{const r=L.review(s,id);if(!step&&Object.entries(vals).every(([k,v])=>r[k]===v))return;Object.assign(r,vals);if(vals.answerSentence){r.sentenceStatus='known';L.evidence(s,id,vals.answerSentence)}if(step)r.step=step;if(r.status!=='复盘中'){r.status='复盘中';r.completedAt=null}L.event(s,'EVIDENCE_UPDATED',id)});const x=$('#save-state');if(x)x.textContent='本地已保存'}
let autosave;function bindWorkspace(){const f=$('#workspace-form');if(f)f.addEventListener('input',()=>{const x=$('#save-state');if(x)x.textContent='正在保存…';clearTimeout(autosave);autosave=setTimeout(()=>{try{saveWorkspace()}catch(e){if(x)x.textContent='未保存 · 请重试';toast(e.message)}},300)})}

function updateQuestionType(){const f=$('#dialog-body [name=questionType]');if(!f)return;const v=f.value,o=$('#type-fields');if(o){o.hidden=!['单选','多选','匹配'].includes(v)}const a=$('#dialog-body [name=correctAnswer]');if(a)a.placeholder=v==='匹配'?'对象 A => 答案 B（用分号分隔多项）':v==='多选'?'用逗号分隔正确选项':'正确答案';const d=$('#dialog-body [name=diagramNote]');if(d)d.closest('label').hidden=!['地图','流程图','表格'].includes(v)}

registerActions({
"capture-draft": id => {
{const vals=data($('#form'));tx(s=>L.put(s,'drafts',{id:'capture',values:vals}));close(true);toast('录入草稿已保存');return}
},
"manual-capture": id => {
return questionEditor();
},
"edit-question": id => {
return questionEditor(id);
},
"workspace": id => {
tx(s=>{const r=L.review(s,id);if(r.status==='待复盘')r.status='复盘中'});
return go('review/question/'+id+'/workspace');
},
"step": id => {
clearTimeout(autosave);
saveWorkspace(Number(id));
return render();
},
"save-workspace": id => {
clearTimeout(autosave);
saveWorkspace();
return toast('草稿已保存');
},
"complete": id => {
clearTimeout(autosave);
saveWorkspace();
if(aiPending(L.review(db,id)))throw Error('请先在第 3、4 步确认或忽略 AI 知识候选');
tx(s=>L.complete(s,id));
toast('复盘结果已保存');
return go('review/question/'+id);
},
"archive-question": id => {
if(confirm('切换归档状态？历史记录保留。'))tx(s=>{const q=L.item(s,'questions',id);q.archivedAt=q.archivedAt?null:new Date().toISOString();L.event(s,'ITEM_ARCHIVED',id)});
return render();
},
"review-session": id => {
{const s=sessionReview();if(s){if(s.status==='暂停')tx(db=>L.item(db,'reviewSessions',s.id).status='进行中');return questionEditor()}modal('创建套题会话',form(field('套题来源 *','source','','text',true)+select('默认 Part','defaultPart',[['p1','Part 1'],['p2','Part 2'],['p3','Part 3'],['p4','Part 4']]),'<button type="submit" class="primary">创建并录入</button>'),d=>{tx(s=>L.put(s,'reviewSessions',{...d,id:L.uid(),questionIds:[],cursor:0,status:'进行中',createdAt:new Date().toISOString()}));close(true);render();questionEditor()});return}
},
"review-session-toggle": id => {
tx(s=>{const x=L.item(s,'reviewSessions',id);x.status=x.status==='暂停'?'进行中':'暂停'});
return render();
},
"review-session-end": id => {
tx(s=>L.item(s,'reviewSessions',id).status='结束');
return render();
}
});

registerRoute('review',r=>{let id=r.split('/')[2];return r.includes('/question/')?(r.endsWith('/workspace')?workspace(L.item(db,'questions',id)):questionDetail(L.item(db,'questions',id))):reviewsPage()});
featureRegistry.before(()=>clearTimeout(autosave));
featureRegistry.after(()=>bindWorkspace());
