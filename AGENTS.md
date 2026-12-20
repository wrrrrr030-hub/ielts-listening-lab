# Listening Lab — maintenance rules
Read docs/ARCHITECTURE.md before editing. This is a free, local-first, plain HTML/CSS/JS static app.
- Start with the corresponding src/features file. Keep action handlers in the owning feature; register with registerActions. Do not add feature behavior to the router/bootstrap.
- Use shared UI helpers and the domain engine/public API. Mutations go through tx / Lab.Repository; never write learning data directly to localStorage from feature code.
- Keep KEY, OLD, SNAPSHOT, schema, IDs, history, backup format, routes and AI protocol compatible unless a separately approved migration is required. Do not include Spellbook code or private study data.
- Keep index paths relative and no paid/runtime build dependencies. CSS order is intentional; feature selectors should be scoped.
- Before a PR, run tests/architecture-test.cjs, tests/test.js, tests/acceptance-test.cjs, tests/ai-test.cjs, tests/render-test.cjs, tests/performance-test.cjs and the browser test. Describe exact files touched, regressions tested and remaining limits. Avoid unrelated reformatting.
- Do not publish or merge a large refactor or data migration until validation is complete and approved.

For isolated second-stage registry/component tests run node tests/feature-contract-test.cjs.

Do not edit app-v2.1.js or style-v2.1.css: exact pre-refactor assets retained for old cached index.html only. Use tests/upgrade-browser.cjs to verify rolling-release compatibility.

Keep root-level legacy script/style URLs byte-identical because branch-based Pages publishes them directly.
