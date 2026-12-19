'use strict';
const AIImport=(()=>{
const FORMAT='ielts-listening-lab.ai-review',VERSION=1,MAX=50;
const relationTypes=['词汇','短语','词性转换','句式','语义改述'],phoneticTypes=['连读','弱读','重音','吞音','语速','其他'];
const example={format:FORMAT,version:VERSION,questions:[{sourceBook:'Synthetic exercise',section:'p3',questionNo:'24',questionType:'单选',stem:'What was the main problem?',options:['A. Funding','B. Time'],myAnswer:'A',correctAnswer:'B',acceptedAnswers:[],wordLimit:'',diagramNote:'',transcriptExcerpt:"Funding wasn't an issue. We were running out of time.",answerSentence:'We were running out of time.',locatingWord:'running out of time',answerPosition:'',suggestedMainError:'干扰项挖坑',suggestedSubError:'同义替换未识别',reason:'原文否定资金问题；真实错因由用户确认。',structureNote:'先否定后指出真实问题。',note:'注意否定与转折',relations:[{label:'时间不足',cue:'Time',audio:'running out of time',relationType:'短语',sentence:'We were running out of time.',tags:''}],traps:[{category:'否定/转折',wrongEvidence:"Funding wasn't an issue.",rightEvidence:'We were running out of time.',reason:'资金被明确否定。'}],sounds:[],uncertainties:[]}],unresolved:[]};
function prompt(L){return `你是 IELTS 听力复盘分析助手。请分析我提供的错题截图、题干/选项、我的答案、正确答案及听力原文；仅处理确实做错的题。输出可以保存为 .json 的纯 JSON（UTF-8），不要 Markdown 代码围栏，不要解释文字，不要数据库备份。格式固定为 format="${FORMAT}", version=1。支持一次最多 50 题。
规则：
1. 逐题保留真实来源、题号、题型、英文题干与选项、本人答案和正确答案。section 必须为 p1/p2/p3/p4；questionType 枚举：${L.types.join('、')}。单选使用选项字母，多选逗号分隔字母，匹配使用 A=>B（换行分隔），填空等使用原答案。只有材料明确未作答才用“未作答”，答案未知不可猜测。缺题干、答案或 Part 的题放入 unresolved 数组（字符串描述待补材料），不要伪造题目。未知可选字符串留空、数组留空。
2. transcriptExcerpt 复制原文中与该题有关的完整短段；answerSentence 为答案附近逐字引用，locatingWord 为原句中的逐字片段，不翻译、不补写、不拼接虚构证据；缺原文时留空并注明 uncertainties。answerPosition 仅在材料明确给出时记录。
3. suggestedMainError / suggestedSubError 是建议而非事实（不同或为空）；枚举：${L.errors.join('、')}。不确定留空。reason 区分材料可证明的分析与推测；structureNote 写逻辑证据，note 写复盘建议。
4. relations：只记录在本题语境确实等价的表达，cue 来自题干/选项，audio 和 sentence 必须逐字存在于 transcriptExcerpt，sentence 包含 audio；relationType 枚举 ${relationTypes.join('、')}。traps：wrongEvidence 与 rightEvidence 都必须是原文逐字证据；category 枚举 ${L.categories.join('、')}；解释排除理由。无充分证据则数组为空。
5. sounds：可提潜在语音难点，必须是原文逐字 fragment 且在 sentence 中；phoneticType 枚举 ${phoneticTypes.join('、')}，note 明确“潜在，需重听验证”。没有原音不可认定实际连读/弱读，不生成练习完成记录。无证据就留空。
6. 禁止生成 ID、日期、掌握度、错题累计次数、复测记录、学习事件、HTML 或数据库字段。不得猜测原题/答案/原句。不确定项用 uncertainties 字符串数组。每个题所有字段按示例提供；可选字段允许空字符串/数组。
7. 同一题只出现一次；只输出 JSON 对象。若支持文件生成，提供 .json 文件。
结构示例（虚构，仅展示格式；不要复制为真实题目）：
${JSON.stringify({...example,questions:example.questions.map(q=>({...q,sounds:[{sentence:q.answerSentence,fragment:'running out',phoneticType:'连读',note:'潜在，需重听验证'}]}))},null,2)}
现在等待我提供学习材料。`;}
function parse(text,L){
 if(typeof text!=='string'||text.length>2*1024*1024)throw Error('AI 文件最大 2 MB');
 let raw;try{raw=JSON.parse(text.replace(/^\uFEFF/,''))}catch{throw Error('不是有效 JSON，请让 AI 输出纯 JSON 或下载 .json 文件')}
 const obj=(x,keys,path)=>{if(!x||typeof x!=='object'||Array.isArray(x))throw Error(path+' 必须为对象');for(const k of Object.keys(x))if(!keys.includes(k))throw Error(path+' 含未知或不允许字段：'+k);return x};
 const str=(x,path,required=false,max=10000)=>{if(x==null&&!required)return '';if(typeof x!=='string'||x.length>max||(required&&!x.trim()))throw Error(path+' 必须为'+(required?'非空':'')+'文本（长度 ≤ '+max+'）');return x.trim()};
 const list=(x,path,max=20)=>{if(x==null)return [];if(!Array.isArray(x)||x.length>max)throw Error(path+' 必须为数组，最多 '+max+' 项');return x};
 const enumv=(x,a,path,optional=false)=>{x=str(x,path,!optional);if(x&&!a.includes(x))throw Error(path+' 无效：'+x);return x};
 const texts=(x,p,max=20)=>list(x,p,max).map((v,i)=>str(v,p+' '+(i+1),true,2000));
 obj(raw,['format','version','questions','unresolved'],'根对象');if(raw.format!==FORMAT||raw.version!==VERSION)throw Error('不是 AI 复盘 v1 文件；备份文件请在设置与数据恢复');
 const questions=list(raw.questions,'questions',MAX).map((q,i)=>{const p='第 '+(i+1)+' 题';obj(q,Object.keys(example.questions[0]),p);
 const out={};for(const k of ['sourceBook','questionNo','stem','myAnswer','correctAnswer','wordLimit','diagramNote','transcriptExcerpt','answerSentence','locatingWord','answerPosition','reason','structureNote','note'])out[k]=str(q[k],p+' '+k,['stem','myAnswer','correctAnswer'].includes(k),k==='transcriptExcerpt'?30000:10000);
 out.section=enumv(q.section,['p1','p2','p3','p4'],p+' Part');out.questionType=enumv(q.questionType,L.types,p+' 题型');out.options=texts(q.options,p+' 选项',30);out.acceptedAnswers=texts(q.acceptedAnswers,p+' 接受答案');if(L.norm(out.myAnswer)===L.norm(out.correctAnswer))throw Error(p+' 答案一致，请只导入错题');
 out.suggestedMainError=enumv(q.suggestedMainError,L.errors,p+' 主错因',true);out.suggestedSubError=enumv(q.suggestedSubError,L.errors,p+' 次错因',true);if(out.suggestedMainError&&out.suggestedMainError===out.suggestedSubError)throw Error(p+' 主次错因重复');
 out.uncertainties=texts(q.uncertainties,p+' 待确认');const quoted=(x,label,container=out.transcriptExcerpt)=>{if(x&&!container.includes(x))throw Error(p+' '+label+' 必须逐字存在于提供的原文中')};quoted(out.answerSentence,'答案句');quoted(out.locatingWord,'定位词',out.answerSentence);
 out.relations=list(q.relations,p+' 同义替换').map((x,j)=>{obj(x,['label','cue','audio','relationType','sentence','tags'],p+' 替换');const y={};for(const k of ['label','cue','audio','sentence','tags'])y[k]=str(x[k],p+' 替换 '+k,k!=='tags');y.relationType=enumv(x.relationType,relationTypes,p+' 替换类型');quoted(y.sentence,'替换原句');quoted(y.audio,'音频表达',y.sentence);if(!L.norm([out.stem,...out.options].join(' ')).includes(L.norm(y.cue)))throw Error(p+' 题干表达必须来自题干或选项');return y});
 out.traps=list(q.traps,p+' 干扰项').map(x=>{obj(x,['category','wrongEvidence','rightEvidence','reason'],p+' 干扰');const y={category:enumv(x.category,L.categories,p+' 干扰类型')};for(const k of ['wrongEvidence','rightEvidence','reason'])y[k]=str(x[k],p+' '+k,true);quoted(y.wrongEvidence,'干扰证据');quoted(y.rightEvidence,'正确证据');return y});
 out.sounds=list(q.sounds,p+' 语音卡点').map(x=>{obj(x,['sentence','fragment','phoneticType','note'],p+' 语音');const y={sentence:str(x.sentence,p+' 原句',true),fragment:str(x.fragment,p+' 片段',true),phoneticType:enumv(x.phoneticType,phoneticTypes,p+' 语音类型'),note:str(x.note,p+' 备注')};quoted(y.sentence,'语音原句');quoted(y.fragment,'语音片段',y.sentence);return y});return out});
 const unresolved=texts(raw.unresolved,'未解析材料',MAX);if(!questions.length&&!unresolved.length)throw Error('文件没有任何题目或待补材料');return {format:FORMAT,version:VERSION,questions,unresolved}
}
function duplicate(s,q,L){return s.tables.questions.find(x=>x.section===q.section&&((q.sourceBook&&q.questionNo&&L.norm(q.sourceBook)===L.norm(x.sourceBook)&&L.norm(q.questionNo)===L.norm(x.questionNo))||L.norm(x.stem)===L.norm(q.stem)))}
function add(s,payload,indices,L){let ids=[],skipped=0;for(const i of indices){const q=payload.questions[i];if(!q)throw Error('导入选择无效');if(duplicate(s,q,L)){skipped++;continue}const {sourceBook,section,questionNo,questionType,stem,options,myAnswer,correctAnswer,acceptedAnswers,wordLimit,diagramNote}=q;const x=L.capture(s,{sourceBook,section,questionNo,questionType,stem,options,myAnswer,correctAnswer,acceptedAnswers,wordLimit,diagramNote});const r=L.review(s,x.id);Object.assign(r,{answerSentence:q.answerSentence,locatingWord:q.locatingWord,answerPosition:q.answerPosition,sentenceStatus:q.answerSentence?'known':'missing',reason:q.reason,structureNote:q.structureNote,note:q.note,aiProposal:{version:VERSION,transcriptExcerpt:q.transcriptExcerpt,mainError:q.suggestedMainError,subError:q.suggestedSubError,uncertainties:q.uncertainties,relations:q.relations,traps:q.traps,sounds:q.sounds}});ids.push(x.id)}return {ids,skipped}}
function resolve(s,qid,kind,index,accept,L){const r=L.review(s,qid),p=r?.aiProposal;if(!p||!['relations','traps','sounds'].includes(kind)||!Number.isInteger(index)||!p[kind]?.[index])throw Error('AI 候选已处理或不存在');const x=p[kind][index];if(accept){if(kind==='relations')L.relation(s,x,qid);if(kind==='traps')L.trap(s,x,qid);if(kind==='sounds')L.sound(s,{...x,note:'AI 潜在卡点，需原音验证。 '+x.note,audioAvailability:'missing'},qid)}p[kind].splice(index,1);return r}
return {FORMAT,VERSION,example,prompt,parse,duplicate,add,resolve}
})();if(typeof module!=='undefined')module.exports=AIImport;
