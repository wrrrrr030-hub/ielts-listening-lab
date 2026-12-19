// Listening Lab | features/knowledge.js
const knowledgeMap={'knowledge/paraphrase':['relations','同义替换','记录题干与音频在特定语境中的等价关系。','new-relation','paraphrase'],'knowledge/distractors':['traps','干扰项研究','识别误导信息与真正答案之间的证据差异。','new-trap','distractors'],'knowledge/sound':['sounds','语音精听','基于真实短原句标记听音卡点，记录原音跟读。','new-sound','sound']};
function knowledgeList(path){const [k,name,,act,ic]=knowledgeMap[path],f=filters[path]||{};const items=db.tables[k].filter(x=>(f.archive==='已归档'?!!x.archivedAt:!x.archivedAt)&&(!f.q||L.norm(JSON.stringify(x)+JSON.stringify(k==='relations'?[L.item(db,'concepts',x.conceptId),L.item(db,'expressions',x.cueExpressionId),L.item(db,'expressions',x.audioExpressionId)]:[])).includes(L.norm(f.q)))&&(!f.type||(x.relationType||x.category||x.phoneticType)===f.type)&&(!f.status||(f.status==='可训练'?L.eligibleKnowledge(db,k,x.id):!L.eligibleKnowledge(db,k,x.id)))).sort((a,b)=>f.sort==='名称'?String(titleOf(k,a)).localeCompare(String(titleOf(k,b))):String(b.createdAt||b.id).localeCompare(String(a.createdAt||a.id)));if(!items.length)return card(empty(f.q?'未找到相关知识':'还没有'+name+'记录',f.q?'请调整搜索条件。':'可以从错题拆解阶段关联，也可以在这里独立建立。',btn('＋ 新增',''+act,'','primary'),ic));
 return '<div class="collection-meta">'+items.length+' 条记录</div><div class="'+(f.view==='列表'?'list':'resource-grid')+'">'+items.map(x=>{const n=new Set(db.tables.links.filter(l=>l.targetType===k&&l.targetId===x.id).map(l=>l.questionId)).size;let content='';if(k==='relations'){const c=L.item(db,'concepts',x.conceptId),a=L.item(db,'expressions',x.cueExpressionId),b=L.item(db,'expressions',x.audioExpressionId);content='<div class="caption">'+E(c?.label)+'</div><div class="en">'+E(a?.text)+' <span class="muted">⇄</span> '+E(b?.text)+'</div><p class="small muted">'+E(L.item(db,'evidence',x.evidenceId)?.shortSentence||'待确认语境')+'</p>'+badge(x.relationType||'待确认')+' '+badge(x.confirmed?'已确认':'待确认','blue')}
 if(k==='traps')content=badge(x.category,'blue')+'<div class="en">'+E(x.reason||'待补充证据')+'</div><p class="small muted">'+E(x.rightEvidence||'旧版案例，需补齐双证据')+'</p>';
 if(k==='sounds')content=badge(x.phoneticType,'blue')+'<div class="en">'+E(x.fragment)+'</div><p class="small muted">'+E(L.item(db,'evidence',x.evidenceId)?.shortSentence)+'</p>'+badge(x.audioAvailability==='original'?'原音可用':'原音未确认');
 return card(content+'<div class="foot"><span class="caption">'+n+' 个关联来源</span>'+link('查看详情 →',path+'/'+x.id,'small')+'</div>','resource')}).join('')+'</div>'}
function knowledgePage(path){const [k,name,desc,act]=knowledgeMap[path],opts=k==='relations'?['词汇','短语','词性转换','句式','语义改述']:k==='traps'?L.categories:['连读','弱读','重音','吞音','语速','其他'];let cat='';if(k==='traps')cat='<div class="metrics">'+L.categories.slice(0,4).map(c=>metric(c,db.tables.traps.filter(x=>x.category===c&&!x.archivedAt).length,'案例','distractors')).join('')+'</div>';return head(name,desc,btn('专项训练','knowledge-practice',k)+btn('＋ 新增',''+act,'','primary'))+cat+toolbar(path,[['type','类型',opts],['status','状态',['可训练','待补资料']],['sort','排序',['最近新增','名称']],['archive','归档',['已归档']],['view','视图',['网格','列表']]])+'<div id="collection">'+knowledgeList(path)+'</div>'}
function knowledgeDetail(path,id){const [k,name]=knowledgeMap[path],x=L.item(db,k,id);if(!x)return notFound();let content='';if(k==='relations'){const a=L.item(db,'expressions',x.cueExpressionId),b=L.item(db,'expressions',x.audioExpressionId),c=L.item(db,'concepts',x.conceptId);content=card('<div class="eyebrow">'+E(c.label)+'</div><h2 class="question">'+E(a.text)+' ⇄ '+E(b.text)+'</h2><p>'+E(c.gloss)+'</p><div class="quote">'+E(L.item(db,'evidence',x.evidenceId)?.shortSentence||'待补充真实语境')+'</div>')}
 if(k==='traps')content=card(section(x.category)+'<div class="answerbox"><span class="caption wrong">干扰证据</span><p>'+E(x.wrongEvidence||'待补')+'</p></div><div class="answerbox"><span class="caption right">正确证据</span><p>'+E(x.rightEvidence||'待补')+'</p></div><h3>排除理由</h3><p>'+E(x.reason)+'</p>');
 if(k==='sounds')content=card(section(x.phoneticType)+'<div class="quote">'+E(L.item(db,'evidence',x.evidenceId)?.shortSentence)+'</div><p>卡点：<strong>'+E(x.fragment)+'</strong></p><p>'+E(x.note)+'</p>'+btn('登记跟读','sound-log',id));
 const related=db.tables.links.filter(l=>l.targetType===k&&l.targetId===id),ts=db.tables.tasks.filter(t=>t.targetType===k&&t.targetId===id);
 return head(name+'详情',titleOf(k,x),link('← 返回知识库',path,'small')+btn('编辑','edit-knowledge',k+'|'+id)+btn('自选训练','target-practice',id,'primary'))+'<div class="layout"><div class="stack">'+content+card(section('训练状态')+(ts.length?ts.map(t=>'<div class="rowline"><div><strong>'+E(t.mode)+'</strong><span class="caption">阶段 '+t.stage+' · '+E(t.nextDueAt||'未安排')+'</span></div>'+badge(t.status)+'</div>').join(''):'<p class="caption">材料尚不具备训练条件。</p>'))+'</div><div class="stack">'+card(section('关联来源')+(related.length?related.map(l=>{const q=L.item(db,'questions',l.questionId);return '<div class="rowline"><div><strong>'+E(q.stem)+'</strong><span class="caption">'+E(source(q))+'</span></div>'+link('查看','review/question/'+q.id,'small')+'</div>'}).join(''):'<p class="caption">独立知识，无原题来源。</p>'))+card(section('知识管理')+'<div class="inline">'+btn(x.archivedAt?'恢复':'归档','archive-knowledge',k+'|'+id,'danger')+(k==='relations'?btn('转移 / 拆分概念','move-relation',id)+btn('合并概念','merge-concept',x.conceptId):'')+(['relations','traps'].includes(k)?btn('添加独立迁移材料','transfer',k+'|'+id):'')+'</div>')+'</div></div>'}
function knowledgeEditor(kind,qid){if($('#workspace-form'))saveWorkspace();const r=qid?L.review(db,qid):{},q=qid?L.item(db,'questions',qid):{},c=db.tables.concepts.filter(x=>!x.archivedAt),title=kind==='relation'?'新建同义关系':kind==='trap'?'新建干扰案例':'新建语音卡点';let html='';
 if(kind==='relation')html=select('关联现有概念（可选）','conceptId',c.map(x=>[x.id,x.label]),'',true)+field('新概念名称 / 释义（未选已有时必填）','label','','text')+field('题干表达 *','cue','','text',true)+field('音频表达 *','audio','','text',true)+select('替换类型','relationType',['词汇','短语','词性转换','句式','语义改述'],'词汇')+field('真实语境 *','sentence',r.answerSentence,'textarea',true)+field('话题标签','tags');
 if(kind==='trap')html=select('干扰类型','category',L.categories)+field('干扰证据 *','wrongEvidence','','textarea',true)+field('正确证据 *','rightEvidence',r.answerSentence,'textarea',true)+field('排除理由 *','reason','','textarea',true);
 if(kind==='sound')html=field('短原句 *','sentence',r.answerSentence,'textarea',true)+field('卡点片段（须在原句中）*','fragment','','text',true)+select('卡点类型','phoneticType',['连读','弱读','重音','吞音','语速','其他'])+select('原音可用性','audioAvailability',[['missing','未确认原音'],['original','可返回原平台重听']],'missing')+field('备注','note','','textarea');
 modal(title,form(html,'<button type="button" data-act="close">取消</button><button type="submit" class="primary">确认并保存</button>'),d=>{tx(s=>L[kind](s,d,qid||null));close(true);render();toast('知识已保存')})}
function logEditor(qid,sid){const point=sid?L.item(db,'sounds',sid):null,q=qid||point?.questionId||null;modal('登记跟读',form('<div class="alert">仅用户确认已经重听原音时，才计作真实原音练习。</div>'+field('练习次数 *','times','1','number',true)+select('自评','selfRating',['仍困难','基本跟上','顺畅'])+select('音频来源','sourceKind',[['missing','未进行原音训练'],['original','已确认原音重听']],'missing')+field('备注','note','','textarea'),'<button class="primary" type="submit">保存练习记录</button>'),d=>{tx(s=>L.log(s,{...d,times:Number(d.times),questionId:q,soundPointId:sid||null,sentence:point?.sentence||L.review(s,q)?.answerSentence||''}));close(true);render();toast('练习已记录')})}

function editKnowledgeDialog(value){const [k,id]=value.split('|'),x=L.item(db,k,id);if(!x)throw Error('知识不存在');let html='';if(k==='relations'){const c=L.item(db,'concepts',x.conceptId),a=L.item(db,'expressions',x.cueExpressionId),b=L.item(db,'expressions',x.audioExpressionId);html=field('概念名称','label',c.label,'text',true)+field('释义','gloss',c.gloss)+field('题干表达','cue',a.text,'text',true)+field('音频表达','audio',b.text,'text',true)+select('替换类型','relationType',['词汇','短语','词性转换','句式','语义改述'],x.relationType)+field('真实语境','sentence',L.item(db,'evidence',x.evidenceId)?.shortSentence||'','textarea',true)+field('话题标签','tags',c.tags)}else if(k==='traps')html=select('类型','category',L.categories,x.category)+field('干扰证据','wrongEvidence',x.wrongEvidence,'textarea',true)+field('正确证据','rightEvidence',x.rightEvidence,'textarea',true)+field('排除理由','reason',x.reason,'textarea',true);else html=field('短原句','sentence',L.item(db,'evidence',x.evidenceId)?.shortSentence,'textarea',true)+field('卡点片段','fragment',x.fragment,'text',true)+select('语音现象','phoneticType',['连读','弱读','重音','吞音','语速','其他'],x.phoneticType)+select('原音可用性','audioAvailability',[['missing','未确认原音'],['original','可返回原平台重听']],x.audioAvailability)+field('备注','note',x.note,'textarea');modal('编辑知识',form(html,'<button class="primary" type="submit">保存修改</button>'),d=>{tx(s=>L.editKnowledge(s,k,id,d));close(true);render();toast('知识已更新')})}
function moveConceptDialog(id){const r=L.item(db,'relations',id);modal('转移 / 拆分语义概念',form('<p class="muted small">仅移动当前关系，历史任务与关联 ID 保持不变。</p>'+select('移入已有概念','dest',db.tables.concepts.filter(c=>c.id!==r.conceptId&&!c.archivedAt).map(c=>[c.id,c.label]),'',true)+field('拆分为新概念（未选择已有时）','label'),'<button class="primary" type="submit">确认转移</button>'),d=>{tx(s=>L.moveRelation(s,id,d.dest,d.label));close(true);render()})}
function mergeConceptDialog(id){modal('合并同义概念',form('<div class="alert">只有确定属于相同意义时才合并。关系、历史任务和原题关联保留。</div>'+select('目标概念','dest',db.tables.concepts.filter(c=>c.id!==id&&!c.archivedAt).map(c=>[c.id,c.label])),'<button class="primary" type="submit">确认合并</button>'),d=>{tx(s=>L.mergeConcept(s,id,d.dest));close(true);render()})}
function transferDialog(value){const [k,id]=value.split('|');modal('新增独立语境迁移练习',form('<p class="muted small">使用不同来源的真实材料和答案；系统不会自动生成题目。</p>'+field('独立来源','source','','text',true)+field('题目','prompt','','textarea',true)+field('正确答案','answer','','textarea',true)+field('证据原句','sentence','','textarea',true),'<button class="primary" type="submit">保存练习</button>'),d=>{tx(s=>L.transferMaterial(s,k,id,d));close(true);render();toast('迁移任务已安排')})}
function peekKnowledge(value){const [k,id]=value.split('|'),x=L.item(db,k,id);if($('#workspace-form'))saveWorkspace();const p=Object.keys(knowledgeMap).find(p=>knowledgeMap[p][0]===k);let html='<p class="question">'+E(titleOf(k,x))+'</p>';if(k==='relations')html+='<div class="quote">'+E(L.item(db,'expressions',x.cueExpressionId).text)+' ⇄ '+E(L.item(db,'expressions',x.audioExpressionId).text)+'</div><p>'+E(L.item(db,'evidence',x.evidenceId)?.shortSentence||'待补语境')+'</p>';else if(k==='traps')html+='<p>'+E(x.wrongEvidence)+'</p><p>'+E(x.rightEvidence)+'</p><p>'+E(x.reason)+'</p>';else html+='<div class="quote">'+E(L.item(db,'evidence',x.evidenceId)?.shortSentence)+'</div>';modal('知识详情',html+'<div class="form-actions">'+link('打开完整详情',p+'/'+id,'small')+btn('返回当前复盘','close','','primary')+'</div>');$('#dialog').classList.add('drawer')}

registerActions({
"edit-knowledge": id => {
return editKnowledgeDialog(id);
},
"move-relation": id => {
return moveConceptDialog(id);
},
"merge-concept": id => {
return mergeConceptDialog(id);
},
"transfer": id => {
return transferDialog(id);
},
"peek-knowledge": id => {
return peekKnowledge(id);
},
"new-relation": id => {
return knowledgeEditor('relation',id);
},
"new-trap": id => {
return knowledgeEditor('trap',id);
},
"new-sound": id => {
return knowledgeEditor('sound',id);
},
"log": id => {
return logEditor(id);
},
"sound-log": id => {
return logEditor(null,id);
},
"unlink": id => {
if(confirm('解除此关联？知识和历史仍保留。'))tx(s=>{s.tables.links=s.tables.links.filter(l=>l.id!==id);L.event(s,'KNOWLEDGE_UNLINKED',id)});
return render();
},
"archive-knowledge": id => {
if(confirm('切换归档状态？历史记录保留。'))tx(s=>{const [k,x]=id.split('|');const q=L.item(s,k,x);q.archivedAt=q.archivedAt?null:new Date().toISOString();L.event(s,'ITEM_ARCHIVED',x)});
return render();
}
});

for(const root of Object.keys(knowledgeMap))registerRoute(root,r=>{
 const tabs='<div class="inline knowledge-tabs" style="margin-bottom:12px">'+Object.entries(knowledgeMap).map(([p,a])=>link(a[1],p,p===root?'badge blue':'badge')).join('')+'</div>';
 const id=r.split('/')[2];return tabs+(id?knowledgeDetail(root,id):knowledgePage(root))
});
