# Changelog

## V3.0 · Follow the Flow (P0) — 2026-12-21

V3 merged into main and deployed successfully at `fa1da0f`: [QA](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077) · [Pages](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773291579). The app still displays a Preview label. The entries below describe the originally isolated development work; actual device/user acceptance remains independently gated.
- Fixed truncated answer-window markup, making all option-level semantic matches, distractors and quick error marking visible.
- Added section shortcuts, segment scrolling, active error indication and mobile-first evidence ordering.
- Isolated AI archive imports from active manual review sessions; accept BOM and multi-line transcripts while checking exact segment evidence.
- Added synthetic regression tests covering these cases. Local non-browser suites passed during the development phase; main QA subsequently passed as noted above.
- Added a full listening archive with ordered transcript segments, information-flow map and logic-signal highlights.
- Added per-question answer windows, transcript segment navigation, option-by-option semantic matches and distractor evidence.
- Added one-click user-confirmed error marking; the five-step workspace remains optional.
- Introduced AI review protocol v2 with strict evidence validation and retained v1 import compatibility.
- Preserved the V2 local data schema, storage keys, backup behavior and legacy root assets. Initially developed in an isolated branch; subsequently merged and published as noted above.

## 2.0.0-alpha.1 — 2026-12-19
- New unified editorial learning studio shell, light/dark/system tokens, responsive navigation and shared components.
- Added review workspace, session capture, semantic relations, distractor cases, sound points, unified practice and evidence-based statistics.
- Added isolated schema v2 with explicit migration preview and original snapshot preservation, validated JSON imports, revision-checked commits.
- 12 synthetic core tests pass; actual browser and full PRD acceptance are not yet verified. Development branch only.
## 1.0.0
- Previous standalone listening review MVP.
## 2.0.0-rc.1 — 2026-12-19
- Compact capture form, per-type inputs, editable knowledge, concept split/merge, source previews, archived filters, structured matching, persistent training draft/reveal, and independent-context learning.
- Added daily plan limit, advanced search, previous backup snapshot, safe clear, and wider engine/browser acceptance suite.
- Local browser verified complete capture-to-training path, draft/reveal restoration and dark mode; release remains gated by outstanding acceptance.

## 2.0.0 — 2026-12-19
- 通过 GitHub CI 第三轮：12 核心测试、25 领域测试、8 渲染测试，Chromium 核心路径与 96 主题/视口/页面检查。
- 正式 Pages 发布获用户确认；延期真实手机与目标用户体验等验收。详见 README 的发布验收边界。未宣称 PRD P0 全量通过。
- V1 数据键继续保留；不修改 Spellbook 或其他仓库。
- 发布后缓存兼容修复：V2 CSS/JS 独立文件名，防止旧版资源和新 HTML 混用。

## 2.1.0
- AI 复盘 JSON 独立协议、提示词复制/TXT 下载、文件拖入/上传/粘贴、校验预览与批量导入。
- AI 候选待确认，原文引用检查，重复题跳过；手动录入为次级入口，备份恢复独立。
- 新增 10 项导入领域测试和浏览器回归。无外部 API 或学习数据上传。
