// Listening Lab | shared/ui.js
const btn=(label,act,id='',cls='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" data-id="'+E(id)+'">'+label+'</button>';
const link=(label,path,cls='')=>'<a class="'+cls+'" href="#/'+E(path)+'">'+label+'</a>';
const badge=(text,color='')=>'<span class="badge '+color+'">'+E(text)+'</span>';
const status=q=>{const r=L.review(db,q.id);return badge(r?.status||'待复盘',r?.status==='待复测'?'blue':r?.status==='待补证据'?'warn':'')};
const head=(title,desc,actions='')=>'<div class="page-header"><div><h1>'+E(title)+'</h1><p>'+E(desc)+'</p></div><div class="page-actions">'+actions+'</div></div>';
const section=(title,action='')=>'<div class="section-head"><h2>'+E(title)+'</h2>'+action+'</div>';
const card=(s,cls='')=>'<section class="card '+cls+'">'+s+'</section>';
const empty=(title,desc,action='',ic='review')=>'<div class="empty"><div class="empty-icon">'+icon(ic)+'</div><h3>'+E(title)+'</h3><p>'+E(desc)+'</p>'+action+'</div>';
const metric=(label,num,caption,ic)=>card('<div class="metric-icon">'+icon(ic)+'</div><div class="caption">'+E(label)+'</div><div class="num">'+E(num)+'</div><div class="caption">'+E(caption)+'</div>','metric');
const progress=(a,b)=>'<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="'+Math.max(b,1)+'" aria-valuenow="'+a+'"><span style="width:'+Math.min(100,b?a/b*100:0)+'%"></span></div>';
const field=(label,name,value='',type='text',required=false,placeholder='')=>'<label class="field">'+E(label)+(type==='textarea'?'<textarea name="'+name+'" '+(required?'required':'')+' placeholder="'+E(placeholder)+'">'+E(value)+'</textarea>':'<input type="'+type+'" name="'+name+'" value="'+E(value)+'" '+(required?'required':'')+' placeholder="'+E(placeholder)+'">')+'</label>';
const select=(label,name,opts,value='',optional=false)=>'<label class="field">'+E(label)+'<select name="'+name+'">'+(optional?'<option value="">不限 / 未选择</option>':'')+opts.map(o=>{const [v,t]=Array.isArray(o)?o:[o,o];return '<option value="'+E(v)+'" '+(v===value?'selected':'')+'>'+E(t)+'</option>'}).join('')+'</select></label>';
const form=(content,actions)=>'<form id="form">'+content+'<div id="dialog-error" class="alert error" hidden></div><div class="form-actions">'+actions+'</div></form>';
const data=f=>Object.fromEntries(new FormData(f));
const source=q=>[q.sourceBook,q.section?.toUpperCase(),q.questionNo?'Q'+q.questionNo:''].filter(Boolean).join(' · ');
const titleOf=(k,x)=>k==='relations'?L.item(db,'concepts',x.conceptId)?.label:k==='traps'?x.category:k==='sounds'?x.fragment:x.stem;
const taskTitle=t=>titleOf(t.targetType,L.item(db,t.targetType,t.targetId)||{})||t.mode;
function theme(){let t=db.prefs.theme;if(t==='system')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;$('#theme').innerHTML=icon(t==='dark'?'moon':'sun')}
function modal(title,html,submit){$('#dialog').classList.remove('drawer');dialogFocus=document.activeElement;$('#dialog-title').textContent=title;$('#dialog-body').innerHTML=html;dialogDirty=false;const f=$('#dialog-body form');if(f){f.addEventListener('input',()=>dialogDirty=true);f.onsubmit=e=>{e.preventDefault();run(()=>submit?.(data(f),e.submitter?.value))}}if(!$('#dialog').open)$('#dialog').showModal();updateQuestionType()}
function close(force=false){if(!$('#dialog').open)return true;if(dialogDirty&&!force&&!confirm('退出未保存的内容？'))return false;$('#dialog').close();$('#dialog-body').innerHTML='';dialogDirty=false;dialogFocus?.focus();return true}

function toolbar(key,opts=[]){const f=filters[key]||{};return '<div class="toolbar"><input aria-label="搜索当前列表" data-filter="q" placeholder="搜索题目、表达、来源…" value="'+E(f.q||'')+'">'+opts.map(([name,label,values])=>'<select aria-label="'+label+'" data-filter="'+name+'"><option value="">全部'+label+'</option>'+values.map(v=>'<option '+(f[name]===v?'selected':'')+'>'+E(v)+'</option>').join('')+'</select>').join('')+'</div>'}

function notFound(){return head('未找到内容','链接可能失效或记录不存在。')+card(empty('返回工作台','你的本地记录不会因为导航错误而改变。',link('今日学习','today')))}

registerActions({
"close": id => {
return close();
},
"today": id => {
return go('today');
},
"practice-page": id => {
return go('practice');
},
"clear-filters": id => {
filters[rootRoute()]={};
return render();
}
});
