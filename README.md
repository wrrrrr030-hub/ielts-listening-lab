<h1 align="center">IELTS Listening Lab</h1>

<p align="center"><strong>Hear the clue. Understand the mistake.</strong><br>雅思听力错题复盘、知识沉淀与定向训练工作台</p>

<p align="center"><a href="https://wrrrrr030-hub.github.io/ielts-listening-lab/"><img src="https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/a3b99755df91f0f584325f9f1570af286d255535/assets/covers/listening-lab-launch.webp" alt="IELTS Listening Lab — illustrative product feature demo" width="100%"></a></p>

<p align="center"><strong><a href="https://wrrrrr030-hub.github.io/ielts-listening-lab/">Open app ↗</a></strong> &nbsp;·&nbsp; <a href="https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-guide.md">User guide / 使用指南</a> &nbsp;·&nbsp; <a href="https://github.com/wrrrrr030-hub/">Developer profile</a></p>

<p align="center"><sub>V3.0 Follow the Flow (main; UI marked Preview) · Free · No account · Local-first · Cover: illustrative feature demo, not a live screenshot.</sub></p>

---

## What it does | 产品定位

Listening Lab connects a full listening transcript archive, information flow, question-level evidence, paraphrases, distractors and targeted practice into a structured learning loop.

从整篇听力档案沿着信息流理解题目对应的原文、语义转换与干扰项，并在逐题复盘中标记真实错因，再根据需要深入复盘。它不是音频题库，也不包含 Spellbook 的账号词库功能。

## Core experiences | 八大工作区

| Workspace | 解决的问题 |
| --- | --- |
| Today · 今日学习 | 查看待复盘、到期训练与今日任务 |
| Review · 错题复盘 | 完整听力档案、信息流地图、逻辑信号、答案窗口、逐选项语义分析、一键错因标记；可选五步深入复盘 |
| Paraphrases · 同义替换 | 整理题干和原文的语境对应关系 |
| Distractors · 干扰项研究 | 记录误导证据、正确证据与排除原因 |
| Sound points · 语音精听 | 记录潜在或已验证的语音卡点 |
| Practice · 训练中心 | 到期训练、专项练习、反馈及复测 |
| Insights · 能力分析 | 根据实际练习与复盘记录查看学习证据 |
| Settings & data · 设置与数据 | 主题、备份、恢复和历史版本迁移 |

**Flow-first loop:** 整篇档案 → 信息流 → 答案窗口 → 逐选项语义证据 → 快速错因标记。原五步工作台（归因、定点精听、拆解、跟读、沉淀）仍可选用，不再强制通过五步表单。

## Quick start | 快速上手

1. 打开 [Listening Lab](https://wrrrrr030-hub.github.io/ielts-listening-lab/)，点击「导入错题 → 获取 AI 提示词」。
2. 使用外部 AI 整理你有权使用的完整原文、题干、选项、答题记录和来源，生成 v2 AI 复盘 JSON（1–50 题、最大 2 MB，兼容 v1；v1 无整篇档案）。
3. 上传或粘贴 JSON，校验、预览并选择导入；重复题跳过不覆盖，不虚增错误次数。
4. 进入 Follow the Flow，按节点定位 transcript，查看答案窗口与逐选项语义分析，标记真实错因；需要时使用可选深入复盘，回原平台重听原音，按计划训练。
5. 在设置中导出备份。

**Toolkit** — [v2 原创示例 JSON](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-example-v2.json) · [v2 AI 提示词](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-prompt-v2.txt) · [v1 兼容示例](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-example.json) · [完整指南](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-guide.md)

网站内的最新提示词优先。V3 的完整原文、信息片段、信息流节点、逻辑信号和选项证据均须与输入材料相符；AI 建议不是已确认错因。没有真实音频时只记录待验证的语音卡点；开放题自评不等于客观正确率。AI 原文引用检查只是文件内部一致性验证，仍需核对真实材料。

## Design case study | 设计案例

[IELTS Learning Ecosystem — Listening Lab](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/ielts-learning-ecosystem.md#listening-lab--follow-the-flow) · [Verified release snapshot](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/docs/release-audit-2026-12-26.md). Includes a real v2 intake-preview screenshot with original synthetic material, flow-first design rationale and validation limits. 

## Design & engineering | 设计与实现

- Native HTML / CSS / JavaScript · GitHub Pages · no runtime API dependency.
- Responsive shell, light/dark/system modes and shared UI components.
- Feature registry for action/route ownership; AI schema and prompt generated from the same source.
- LocalStorage domain engine, revision checks, explicit legacy migration preview and validated backups.

[Architecture](docs/ARCHITECTURE.md) · [Changelog](docs/CHANGELOG.md) · [Maintenance rules](AGENTS.md) · [Detailed previous acceptance record](https://github.com/wrrrrr030-hub/ielts-listening-lab/blob/315356ebc374cb29f85ebd1f2bac90538d40674e/README.md)

<details>
<summary><strong>Local development & testing · 本地开发与测试</strong></summary>

```sh
python3 -m http.server 8766
node tests/architecture-test.cjs
node tests/feature-contract-test.cjs
node tests/test.js
node tests/acceptance-test.cjs
node tests/ai-test.cjs
node tests/render-test.cjs
node tests/performance-test.cjs
```

访问 http://localhost:8766 。浏览器回归见 [QA workflow](.github/workflows/qa.yml)：开发依赖 Playwright Chromium，隔离合成数据，包含主链路、AI 导入、两个主题、响应式及旧新运行时升级兼容检查。2026-12-21 V3 合并 main： [QA 成功](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077) · [Pages 发布成功](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773291579)。2026-12-26 已核查线上 V3.0（侧栏仍标注 Preview）、v2 导入预览及逐项语义证据。真实手机 Safari/Chrome、实际用户迁移和完整 PRD 量化验收仍须独立验证。详见历史验收记录。

</details>

## Data & privacy | 数据安全

V2 数据在当前浏览器的 localStorage 中，非加密；V1 数据键保留，迁移需预览和确认，冲突停止而非静默覆盖。AI 导入与整库备份是不同协议。清除浏览器数据或更换设备前务必备份；不要把个人记录交到公开仓库。外部 AI 无自动传输，材料由你决定是否提交。

## Feedback | 反馈

欢迎通过 [Issues](https://github.com/wrrrrr030-hub/ielts-listening-lab/issues) 反馈可复现的问题或功能建议；请勿提交私人资料。

---

<p align="center"><sub>Designed &amp; built by Vera Wan · <a href="https://github.com/wrrrrr030-hub/">IELTS Learning Tools</a> · <a href="https://github.com/wrrrrr030-hub/ielts-listening-lab/issues">Feedback</a></sub></p>
