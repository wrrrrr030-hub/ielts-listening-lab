// Listening Lab | features/settings.js
function settings(){return head('设置与数据','所有学习数据仅保存在当前浏览器。')+'<div class="stack settings">'+card(section('外观与学习偏好')+'<div class="setting-row"><div><strong>主题模式</strong><p>统一应用于全部页面、输入和弹窗。</p></div><select id="theme-pref"><option value="system">跟随系统</option><option value="light">浅色</option><option value="dark">深色</option></select></div><div class="setting-row"><div><strong>每日正式训练上限</strong><p>仅影响新的正式训练会话。</p></div><input aria-label="训练上限" id="daily-limit" type="number" min="5" max="100" value="'+db.prefs.dailyLimit+'"></div>')+
 card(section('数据概览')+'<div class="setting-row"><div><strong>当前格式</strong><p>Schema 2 · Revision '+db.revision+'</p></div>'+badge('本地存储','good')+'</div><div class="setting-row"><div><strong>记录数量</strong><p>'+count('questions')+' 道错题 · '+count('relations')+' 条替换 · '+count('traps')+' 个干扰案例 · '+count('sounds')+' 个语音卡点</p></div></div><p class="caption">localStorage 未加密。清除站点数据或更换浏览器会丢失本地记录，请定期导出。</p>')+
 card(section('备份与恢复')+'<div class="setting-row"><div><strong>导出完整 JSON</strong><p>所有业务记录、历史基线、设置与学习事件。</p></div>'+btn('导出备份','export','','primary')+'</div><div class="setting-row"><div><strong>恢复网站备份（非 AI 文件）</strong><p>先验证并预览，不会直接覆盖。</p></div><label><input id="import-file" type="file" accept=".json,application/json" aria-label="选择 JSON 备份"></label></div>')+
 card(section('版本迁移')+(oldRaw?'<div class="alert warn">检测到 V1 数据。请先预览迁移，旧键将完整保留。</div>'+btn('预览迁移','migration','','primary')+btn('下载 V1 原始数据','export-old'):loadError?'<div class="alert error">'+E(loadError)+'</div>'+btn('下载原始数据','raw-data'):'<p class="muted small">已使用 V2 独立命名空间；不会读写 Spellbook。旧 V1 数据不删除。</p>'+btn('下载 V1 原始数据','export-old')))+card(section('恢复与清理')+'<p class="muted small">仅操作本项目的 V2 命名空间。清理前自动生成备份，并保留上一个有效快照。</p><div class="inline">'+btn('下载上一快照','export-snapshot')+btn('恢复上一快照','restore-snapshot')+btn('清空 V2 学习数据','clear-data','','danger')+'</div>')+'</div></div>'}

function download(text,name){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function migratePreview(){const preview=L.migrate(JSON.parse(oldRaw));const oldTheme=localStorage.getItem(L.OLD+':theme');if(['light','dark','system'].includes(oldTheme))preview.prefs.theme=oldTheme;modal('V1 → V2 迁移预览','<div class="alert">旧键保持原样。旧掌握记录保留，不推断新版掌握维度。</div>'+form('<p>错题 '+preview.tables.questions.length+' · 同义关系 '+preview.tables.relations.length+' · 干扰案例 '+preview.tables.traps.length+' · 历史跟读 '+preview.tables.logs.length+'</p><p class="caption">旧复测历史完整保留于 legacyBaseline；缺证据的旧知识需人工确认。</p>','<button type="button" data-act="export-old">先下载原始数据</button><button class="primary" type="submit">确认迁移至 V2</button>'),()=>{if(localStorage.getItem(L.KEY))throw Error('V2 数据已存在，请刷新');download(oldRaw,'listening-lab-v1-original.json');const r=L.Repository.commit(localStorage,L.empty(),s=>Object.assign(s,preview));db=r.state;oldRaw=null;close(true);render();toast('迁移完成，旧键已保留')})}
function importPreview(text){if(text.length>10*1024*1024)throw Error('备份超过 10 MB');const raw=JSON.parse(text);if(raw.format===AIImport.FORMAT)throw Error('这是 AI 复盘文件，请使用导入错题入口');const incoming=raw.version===1?L.migrate(raw):L.validate(raw);modal('网站备份恢复预览',form('<div class="alert">导入：'+incoming.tables.questions.length+' 道错题、'+incoming.tables.relations.length+' 条替换、'+incoming.tables.traps.length+' 个干扰案例。若合并存在冲突，将停止而不覆盖。</div>'+select('导入方式','mode',[['merge','仅合并无冲突记录'],['replace','替换本地 V2（先生成备份）']],'merge')+field('覆盖时输入“确认替换”','confirm'),'<button class="primary" type="submit">确认导入</button>'),d=>{if(d.mode==='replace'&&d.confirm!=='确认替换')throw Error('请输入确认替换');if(loadError||oldRaw){if(d.mode!=='replace'||d.confirm!=='确认替换')throw Error('恢复异常数据时，请选择替换并输入确认文字。旧记录将单独保留。');const existing=localStorage.getItem(L.KEY);if(existing){download(existing,'listening-lab-damaged-raw.json');localStorage.setItem(L.SNAPSHOT,existing)}const copy=L.clone(incoming);copy.revision=1;L.validate(copy);localStorage.setItem(L.KEY,JSON.stringify(copy));db=copy;loadError='';oldRaw=null;close(true);render();toast('备份已恢复，旧原始记录保留');return}const next=d.mode==='merge'?L.merge(db,incoming):incoming;if(d.mode==='replace')download(JSON.stringify(db,null,2),'listening-lab-before-replace.json');if(d.mode==='replace')localStorage.setItem(L.SNAPSHOT,JSON.stringify(db));tx(s=>{let revision=s.revision;Object.assign(s,L.clone(next),{revision});L.event(s,'DATA_IMPORTED','v2')});close(true);render();toast('导入完成')})}

function clearDataDialog(){modal('清空本项目 V2 数据',form('<div class="alert warn">清空前生成 JSON 备份并写入上一快照；V1 和其他项目不受影响。</div>'+field('请输入“清空V2”以确认','confirm'),'<button class="danger" type="submit">确认清空</button>'),d=>{if(d.confirm!=='清空V2')throw Error('确认文字不正确');download(JSON.stringify(db,null,2),'listening-lab-before-clear.json');localStorage.setItem(L.SNAPSHOT,JSON.stringify(db));tx(s=>{const revision=s.revision,prefs=s.prefs;Object.assign(s,L.empty(),{revision,prefs})});close(true);render();toast('V2 已清空，旧快照保留')})}

registerActions({
"export": id => {
return download(JSON.stringify(db,null,2),'listening-lab-v2-'+L.today()+'.json');
},
"export-old": id => {
{const raw=localStorage.getItem(L.OLD);if(!raw)throw Error('未检测到 V1 原始数据');return download(raw,'listening-lab-v1-original.json')}
},
"raw-data": id => {
return download(localStorage.getItem(L.KEY)||'', 'listening-lab-v2-raw.json');
},
"export-snapshot": id => {
{const raw=localStorage.getItem(L.SNAPSHOT);if(!raw)throw Error('暂无上一个快照');return download(raw,'listening-lab-previous.json')}
},
"restore-snapshot": id => {
{const raw=localStorage.getItem(L.SNAPSHOT);if(!raw)throw Error('暂无上一个快照');return importPreview(raw)}
},
"clear-data": id => {
return clearDataDialog();
},
"migration": id => {
return migratePreview()
}
});

registerRoute('settings',()=>settings());
featureRegistry.after(()=>{if($('#theme-pref'))$('#theme-pref').value=db.prefs.theme;
 if($('#import-file'))$('#import-file').onchange=async e=>{const file=e.target.files[0];if(file)try{if(file.size>10*1024*1024)throw Error('文件超限');importPreview(await file.text())}catch(err){toast(err.message)}};
});
