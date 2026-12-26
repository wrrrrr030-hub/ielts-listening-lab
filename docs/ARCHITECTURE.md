# Listening Lab · modular maintenance architecture (phase 1)

Baseline: 83d9ec15bec05c00afe041204c16547777d7f7e5. This branch changes organization, not features or design. Native static scripts remain compatible with GitHub Pages; no bundler or framework.

## File ownership / where to edit

| Change | Primary source |
|---|---|
| Dashboard and today's plan UI | src/features/today.js |
| Wrong-question list, capture form, five-step review, draft, history sessions | src/features/review.js |
| AI prompt dialog, JSON preview/import, confirm/ignore candidates | src/features/ai-intake.js |
| Full transcript, information flow, question evidence links and one-click error marking | src/features/flow.js |
| AI schema/prompt/validation (single source of truth; v1 compatibility + v2 archive) | ai-import.js |
| Paraphrase, distractors, sound knowledge and links | src/features/knowledge.js |
| Training sessions, focus view, feedback, results | src/features/practice.js |
| Ability insights | src/features/insights.js |
| Preferences, backup/export, migration/restore | src/features/settings.js |
| Search and more menu | src/features/search.js |
| State, transaction and action registration | src/shared/state.js |
| Reusable UI, modal, forms and theme | src/shared/ui.js |
| Navigation and render routing | src/app/router.js |
| Event wiring and startup | src/app/bootstrap.js |
| Domain rules, schema, repository and scheduler | engine-v2.js |
| Legacy V1 compatibility/test reference | core.js |
| Light/dark design tokens | styles/tokens.css |
| Shared components / responsive rules | styles/base-components.css, styles/responsive.css |
| Existing visual refinements | styles/refinements.css |
| AI intake feature styling | styles/ai-intake.css |
| Flow archive styling | styles/follow-flow.css |

The 54 registered actions now live in their owner modules. Duplicate action IDs fail at startup. Template helpers and database access remain common to avoid needless duplication. The app still uses shared script-level symbols and centralized route rendering, intentionally as a transitional compatibility layer. This is not full ES-module isolation; cross-feature functions may be called by contract. The domain engine and legacy core remain unchanged; ai-import.js is extended with a v2 archive protocol and v1 compatibility. CSS extracted in the original cascade order.

## Dependency direction and change policy

`bootstrap → router → features → shared helpers → Lab engine / AI schema`. Features call `tx` for all normal data changes. Never import a second project's repository or redefine storage key. Backups, migration and explicit restore are the existing exceptions controlled by settings. New actions must be registered in one owner only. Preserve keyboard and mobile behavior and existing hash URLs. New feature-specific CSS should be scoped; do not edit global tokens for a local change. If an edit crosses boundaries, document the contract affected, test all callers, and review separately.

## QA / release

Run:
```sh
node tests/architecture-test.cjs
node tests/test.js
node tests/acceptance-test.cjs
node tests/ai-test.cjs
node tests/render-test.cjs
node tests/performance-test.cjs
python3 -m http.server 8766
# second shell with Playwright Chromium installed:
node tests/browser-test.cjs
```

Initial local checks: 12 core, 25 domain, 10 AI-import, 8 template routes, action ownership and stylesheet-path checks all pass. Synthetic schema performance check completed; not a real UI benchmark. Browser execution attempted locally but Chromium executable unavailable; PR CI and actual device acceptance still required. No production merge/deployment, no real data accessed. Maintain existing backup before deployment; do not submit backups to GitHub.

## Next phases
1. Extract the stable domain API into focused repository, review, knowledge and scheduling internals, preserving its Node and browser interfaces. Add characterization tests before each move.
2. Convert legacy shared globals to explicit feature context/interfaces, one feature at a time; route registration and CSS ownership can be made stricter after UI regression checks.
3. Test on real desktop/mobile Safari/Chrome with a synthetic copy before release. No functional redesign during structural refactoring.

## V3 Follow the Flow (released from the isolated branch)

The `feat/v3-follow-the-flow-p0` branch adds a flow-first question detail view. AI protocol v2 stores a complete transcript archive once in its review session, with ordered transcript segments, information-flow nodes and logic signals. Each imported question retains segment IDs, answer-window context, option-by-option semantic matches and distractor evidence in its review proposal. Protocol v1 remains importable. The five-step workspace remains available as optional deep review; it is no longer the default after AI import. Quick error marking writes the user's selected main cause through the repository transaction API. Imported archives are closed review-session records, isolated from manually active sessions. Segment links and shortcut controls jump to their visible target; on mobile the evidence and semantic cards precede the full transcript. No learning-data schema or storage key change is made. The isolated V3 branch subsequently merged to main on 2026-12-21 at `fa1da0f`, with successful main QA and Pages deployment. The current UI remains labelled Preview; real-device and full user acceptance are not implied by the automated checks. Preserve the same release safety gates for any future functional update.

## Second-stage feature contracts
src/shared/feature-registry.js owns unique route/action registration and before/after render lifecycle hooks. Feature files register their own renderers and lifecycle; router.js only orchestrates. Existing shared UI and engine-v2.js remain authoritative. Run node tests/feature-contract-test.cjs for isolated registries and shared component tests without storage/DOM, alongside all prior QA. Classic shared state remains for compatibility; this is incremental isolation, not a database or schema rewrite.

## Release compatibility
The exact previous app-v2.1.js and style-v2.1.css blobs are retained solely for old cached HTML during the rollout. The current index never loads them: make all future changes in src/ and styles/. CI runs a synthetic same-origin previous-runtime/current-runtime transition, checking that an unfinished review survives and a stale tab cannot overwrite newer work. The fixture HTML is the previous public app shell, not learning data.

## Repository layout and compatibility exceptions
Source modules, styles, docs and tests use `src/`, `styles/`, `docs/` and `tests/`. GitHub Pages currently publishes the main root. The root-level `engine-v2.js`, `ai-import.js`, `app-v2.1.js`, `style-v2.1.css` and `core.js` are intentionally retained at their existing URLs for old clients and compatibility. They are not duplicate dead files. Do not relocate them without a separately verified release artifact retaining these URLs.
