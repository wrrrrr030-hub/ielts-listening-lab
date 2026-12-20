<h1 align="center">IELTS Listening Lab</h1>

<p align="center"><strong>Hear the clue. Understand the mistake.</strong><br>雅思听力错题复盘、知识沉淀与定向训练工作台</p>

<p align="center"><a href="https://wrrrrr030-hub.github.io/ielts-listening-lab/"><img src="https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/a3b99755df91f0f584325f9f1570af286d255535/assets/covers/listening-lab-launch.webp" alt="IELTS Listening Lab — illustrative product feature demo" width="100%"></a></p>

<p align="center"><strong><a href="https://wrrrrr030-hub.github.io/ielts-listening-lab/">Open app ↗</a></strong> &nbsp;·&nbsp; <a href="https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-guide.md">User guide / 使用指南</a> &nbsp;·&nbsp; <a href="https://github.com/wrrrrr030-hub/">Developer profile</a></p>

<p align="center"><sub>V2.1.0 (main) · Free · No account · Local-first · Cover: illustrative feature demo, not a live screenshot.</sub></p>

---

## What it does | 产品定位

Listening Lab connects wrong answers, transcript evidence, paraphrases, distractors and targeted practice into a structured learning loop.

从一道真实错题开始，理解自己为什么没听出来、为什么被干扰，再将证据和确认后的知识加入复习。它不是音频题库，也不包含 Spellbook 的账号词库功能。

## Core experiences | 八大工作区

| Workspace | 解决的问题 |
| --- | --- |
| Today · 今日学习 | 查看待复盘、到期训练与今日任务 |
| Review · 错题复盘 | 五步复盘、证据定位、草稿与记录恢复 |
| Paraphrases · 同义替换 | 整理题干和原文的语境对应关系 |
| Distractors · 干扰项研究 | 记录误导证据、正确证据与排除原因 |
| Sound points · 语音精听 | 记录潜在或已验证的语音卡点 |
| Practice · 训练中心 | 到期训练、专项练习、反馈及复测 |
| Insights · 能力分析 | 根据实际练习与复盘记录查看学习证据 |
| Settings & data · 设置与数据 | 主题、备份、恢复和历史版本迁移 |

**Five-step loop:** 归因 → 定点精听 → 拆解 → 跟读 → 沉淀。

## Quick start | 快速上手

1. 打开 [Listening Lab](https://wrrrrr030-hub.github.io/ielts-listening-lab/)，点击「导入错题 → 获取 AI 提示词」。
2. 使用外部 AI 整理你有权使用的题干、选项、答题记录和听力原文，生成独立的 AI 复盘 JSON（支持 1–50 题、最大 2 MB）。
3. 上传或粘贴 JSON，校验、预览并选择导入；重复题跳过不覆盖，不虚增错误次数。
4. 逐项确认或忽略知识候选，完成五步复盘；回原平台重听原音，按计划训练。
5. 在设置中导出备份。

**Toolkit** — [示例 JSON](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-example.json) · [AI 提示词](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-prompt.txt) · [完整指南](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/listening-lab-guide.md)

网站内的最新提示词优先。没有真实音频时只记录待验证的语音卡点；开放题自评不等于客观正确率。AI 原文引用检查只是文件内部一致性验证，仍需核对真实材料。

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

访问 http://localhost:8766 。浏览器回归见 [QA workflow](.github/workflows/qa.yml)：开发依赖 Playwright Chromium，隔离合成数据，包含主链路、AI 导入、两个主题、响应式及旧新运行时升级兼容检查。真实手机 Safari/Chrome、实际用户迁移和完整 PRD 量化验收仍须独立验证。详见历史验收记录。

</details>

## Data & privacy | 数据安全

V2 数据在当前浏览器的 localStorage 中，非加密；V1 数据键保留，迁移需预览和确认，冲突停止而非静默覆盖。AI 导入与整库备份是不同协议。清除浏览器数据或更换设备前务必备份；不要把个人记录交到公开仓库。外部 AI 无自动传输，材料由你决定是否提交。

## Feedback | 反馈

欢迎通过 [Issues](https://github.com/wrrrrr030-hub/ielts-listening-lab/issues) 反馈可复现的问题或功能建议；请勿提交私人资料。

---

<p align="center"><sub>Designed &amp; built by Vera Wan · <a href="https://github.com/wrrrrr030-hub/">IELTS Learning Tools</a> · <a href="https://github.com/wrrrrr030-hub/ielts-listening-lab/issues">Feedback</a></sub></p>
