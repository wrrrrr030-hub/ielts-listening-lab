# IELTS Listening Lab 2.0


**在线地址：** https://wrrrrr030-hub.github.io/ielts-listening-lab/

## 使用
八大模块：今日、错题复盘、同义替换、干扰项、语音卡点、训练中心、学习分析、设置与数据。先快速录入错题，再完成五步复盘与知识关联，按每日计划训练；开放语义评价为自评，原音须自备。界面共享基础版面、响应式导航、深浅色/跟随系统设置及公共组件。
 
本地运行：在仓库目录执行 `python3 -m http.server 8766`，访问 http://localhost:8766 。静态文件通过相对路径和 hash 路由工作。

## 历史数据与隐私
V1 代码已只读审计（main c2e4d67，core.js/app.js）。V1 键 `ielts-listening-lab:v1`，包含 cards、synonyms、traps、shadowing、reviews。V2 键 `ielts-listening-lab:v2`；在设置明确预览和确认 V1 迁移，原 JSON 存入 legacyBaseline，原 V1 键不覆盖；历史已掌握不冒充 V2 新训练掌握。备份导入需验证；合并同 ID 的字段冲突停止而非静默覆盖。建议首次使用先下载旧版备份，迁移后核对报告并下载 V2 备份。localStorage 非加密，浏览器清理会丢失；备份仅由本人保存。私有记录不提交 GitHub，应用无数据上报，Spellbook 未读写。
 
## 测试
`node test.js`（12 项）、`node acceptance-test.cjs`（25 项领域场景）、`node render-test.cjs`（8 项模板渲染）、`node performance-test.cjs`（合成规模 schema 验证，非真实 UI 基准）。Playwright 为免费开发测试依赖，`npm install --no-save --no-package-lock playwright@1.52.0 && npx playwright install chromium`，启动本地 HTTP 服务再 `node browser-test.cjs`。
 
第三轮 GitHub CI [run 50437088768](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50437088768) 成功：12 核心、25 领域、8 渲染及 Chromium 主链路、搜索、备份下载、两主题 6 宽度 × 8 模块（96 次）横溢出检查；流程内无外部请求或未捕获页面错误。另以云端 Chromium 实际操作了录入、复盘、训练、草稿/揭晓恢复、知识关联抽屉与迁移材料创建。均为合成数据。
 
## 发布验收边界
2026-12-19 用户确认先发布正式 Pages，真实手机 Safari/Chrome、目标用户体验验收后补。PRD V1.1 的量化标准并非全部已验证：45/30 秒录入、200% 缩放全流程、全面键盘/触控/对比度/屏幕阅读器、真实设备、实际用户迁移及真实备份恢复、完整多标签/存储故障演练、极限规模 UI P95 和全模板视觉截图待验。结构化领域测试并不等于全部逐项端到端 P0 通过。代码采用紧凑文件组织，非 PRD 建议全部分目录；精细事件/组件合同及学习证据算法仍须逐项对照验收。不能宣称严格第25章全部通过。
 
回滚：发布前基线 c2e4d67，保留 V1 键；回滚程序前先导出 V2 数据，不将 V2 强制写入 V1。数据不应通过 Git 操作回滚。勿提交用户备份。

## 2.1 AI 辅助导入
从首页或复盘页的「导入错题」进入；选择「获取 AI 提示词」，复制或下载 TXT，交给外部 AI 并提交错题截图、题干/答案与原文。将 AI 生成的 JSON 上传/粘贴，校验与选择题目后导入为待复盘。支持 1–50 题、最大 2 MB；不足材料列在 unresolved，不猜测；重复题跳过不覆盖不计再错。复盘中显示 AI 建议、引用原文及同义替换/干扰/语音候选，逐项确认或忽略。潜在语音点不记真实练习。协议与提示词由 ai-import.js 同源生成；独立于网站备份和 V1 迁移。引用检查仅验证 AI 文件内部一致性，仍需本人核对真实材料。网站不会直接向 AI 发请求，用户自行决定分享内容。无 API 付费依赖。
`node ai-test.cjs` 验证协议及导入行为；浏览器测试新增 Prompt TXT 下载、JSON 粘贴/文件上传、预填、知识确认、重复跳过。

## 模块化维护
代码定位、边界、测试与发布约束见 [ARCHITECTURE.md](ARCHITECTURE.md) 和 [AGENTS.md](AGENTS.md)。
