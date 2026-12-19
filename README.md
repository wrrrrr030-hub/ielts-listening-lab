# IELTS Listening Lab 2.0 — PRD V1.1 development preview

Native HTML/CSS/JS, no build step, no external runtime dependency or network API. This branch is not an approved production release.

## Run locally
Download the branch, then open a terminal in the extracted repository:
```sh
python3 -m http.server 8766
```
Open http://localhost:8766. For tests: `node test.js`. Optional Playwright: install Playwright and its Chromium browser, start the local server, then `node browser-test.cjs` (CHROMIUM_PATH override optional).

## Design and features
Eight modules share a responsive shell, brand tokens, component states and six page layouts. Light/dark/system settings apply across pages. The app implements fast capture, duplicate confirmation, review sessions, five-step workspace, confirmed semantic relations, distractor evidence, sound annotation and logs, unified scheduled and self-selected practice, and actual count-based insights. Original audio is not bundled. Open semantic answers are self-assessed; spelling-only errors remain external.

## Data safety
V1 source audit: core.js and app.js from main at c2e4d67. Original key `ielts-listening-lab:v1`, with cards, synonyms, traps, shadowing, reviews. V2 uses `ielts-listening-lab:v2`; it reads V1 only for explicit preview/migration, preserves full original JSON under legacyBaseline, and does not overwrite V1. Existing IDs and historical counts preserved. V1 mastery is historical, not V2 mastery. Import merge stops on same-ID field conflicts rather than silently losing data. Backup generation does not guarantee a successful disk download. LocalStorage is not encrypted; export backups. No Spellbook storage access or code, no learning records in repository.
 
## Release gates
Node syntax and 12 synthetic engine tests pass. Browser regression was attempted but the environment lacks a usable Chromium executable. The browser test script is included; real screenshots, viewport and interaction checks must be run before release. Not all 32 PRD acceptance cases are verified, and the 45-second entry target is unmeasured.

Remaining PRD gaps: full structured matching/map answers, complete edit/merge/split workflow for knowledge concepts and legacy entries, true independent-context transfer evaluation, advanced filters/sort/view memory, frozen daily plan, complete persisted answer drafts/reveal state and comprehensive cross-tab/rollback checks, visual/AT/real-device testing, complete component and event contracts. Do not use this branch as production until these gates close. No changes to main or Pages.

## RC1 testing
Run `node acceptance-test.cjs` for 25 domain acceptance cases alongside the 12 original engine checks; run `node render-test.cjs` for eight template smoke checks. `node performance-test.cjs` measures schema validation on synthetic scale (not UI latency). `.github/workflows/qa.yml` runs a real Chromium suite with both themes and six viewport sizes. The live preview has been manually checked in a cloud Chromium browser for capture, step navigation, formal training, draft recovery on reload, self-assessment reveal on reload, and dark mode. Further independent user usability, actual handset and screen reader checks are required for the full PRD gate.
