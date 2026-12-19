// Listening Lab | shared/state.js
'use strict';
const L=Lab,$=s=>document.querySelector(s),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),E=esc;
const icons={today:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',review:'<path d="M6 3h12a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 8h8M8 12h8M8 16h5"/>',paraphrase:'<path d="M4 7h16l-4-4m4 14H4l4 4M20 7l-4 4M4 17l4-4"/>',distractors:'<path d="M12 3l9 9-9 9-9-9zM12 8v5m0 3h.01"/>',sound:'<path d="M3 13v-2a9 9 0 0 1 18 0v2M3 13h3v7H5a2 2 0 0 1-2-2zM21 13h-3v7h1a2 2 0 0 0 2-2z"/>',practice:'<path d="M20 12a8 8 0 1 1-8-8M20 4v6h-6M20 4l-4 4"/>',insights:'<path d="M3 3v18h18M7 16v-5m5 5V7m5 9v-7"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="7"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',moon:'<path d="M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15z"/>',menu:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',check:'<path d="m5 12 4 4L19 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',wave:'<path d="M2 12h2m2-4v8m4-12v16m4-14v12m4-9v6m4-3h1"/>'};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[k]||icons.review)+'</svg>';
const nav=[['today','今日学习','today','学习工作台'],['review','错题复盘','review','学习工作台'],['knowledge/paraphrase','同义替换','paraphrase','知识资产'],['knowledge/distractors','干扰项研究','distractors','知识资产'],['knowledge/sound','语音精听','sound','知识资产'],['practice','训练中心','practice','学习训练'],['insights','能力分析','insights','学习训练'],['settings','设置与数据','settings','系统管理']];
let db=L.empty(),loadError='',oldRaw=null,notice='',filters={},dialogDirty=false,dialogFocus=null,scrolls={},lastRoute='',timer;
try{db=L.Repository.load(localStorage);if(!localStorage.getItem(L.KEY))oldRaw=localStorage.getItem(L.OLD)}catch(e){loadError=e.message}
function tx(fn){if(loadError||oldRaw)throw Error('请先在设置与数据中处理迁移或恢复');const r=L.Repository.commit(localStorage,db,fn);db=r.state;return r.result}
function run(fn){try{return fn()}catch(e){notice=e.message;toast(e.message);const a=$('#dialog-error');if(a){a.hidden=false;a.textContent=e.message}}}
function toast(s){$('#toast').textContent=s;$('#toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('#toast').style.display='none',5000)}
function go(path){if(!close())return;location.hash='#/'+path}
function route(){return (location.hash.replace(/^#\/?/,'')||'today').split('?')[0]}
function rootRoute(r=route()){return r.startsWith('knowledge/')?r.split('/').slice(0,2).join('/'):r.split('/')[0]}
const count=k=>db.tables[k].filter(x=>!x.archivedAt).length;
const activeQuestions=()=>db.tables.questions.filter(q=>!q.archivedAt);
const pending=()=>activeQuestions().filter(q=>['待复盘','复盘中','待补证据'].includes(L.review(db,q.id)?.status));
const activeSession=()=>db.tables.sessions.find(x=>['进行中','暂停'].includes(x.status));
const sessionReview=()=>db.tables.reviewSessions.find(x=>['进行中','暂停'].includes(x.status));

// Shared registry holds only dispatch contracts; each feature owns its routes, hooks and actions.
const featureRegistry=createFeatureRegistry();
function registerActions(handlers){for(const [name,handler] of Object.entries(handlers))featureRegistry.action(name,handler)}
function registerRoute(name,render){featureRegistry.route(name,render)}
function action(a,id){return featureRegistry.dispatch(a,id)}
