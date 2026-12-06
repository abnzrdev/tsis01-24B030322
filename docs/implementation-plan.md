# Portfolio implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task after Checkpoint 1 approval. Steps use checkbox syntax for tracking. Independent T7 review is authorized by the initial prompt.

**Goal:** Implement and verify the approved original four-language portfolio, then stop at each user review gate.

**Architecture:** PHP renders public locale dictionaries and a guarded reviewer area. SCSS generates semantic theme tokens and production CSS; vanilla JavaScript progressively enhances preferences and motion. Node tooling stays outside src.

**Tech stack:** HTML5, PHP 8.3+, SCSS/Dart Sass, JavaScript ES modules, npm, ESLint, Stylelint, Prettier, Husky, Commitlint, Playwright, GitHub Actions.

**Spec:** docs/03_design.md, docs/threat-model.md, docs/requirements.csv and docs/content/.

## Global constraints

- No T4 website code until explicit Checkpoint 1 approval. No T8, v1.0 or form submission until explicit permission.
- No assignment edits after 2026-12-06 23:59 UTC+5. Preserve genuine evidence and all task branches; no backdating or hook bypass.
- Deploy only src; no runtime dependencies, framework, database or external auth.
- Four locales kk, ru, en, am. Exact language and eight section markers from the guide.
- Private transcripts, grades, GPA, private identifiers, teaching and mentoring are excluded from publication. School and selected subject names are the only transcript-derived facts approved for content.
- Keep actual protected content, config, hash and state outside Git; verify the physical/server access boundary before enabling authentication.

## Review focus

- Blocked cookies/localStorage: language query remains usable and theme failure does not block content.
- Invalid locale or return path: allowlist and safe fallback prevent file/path/redirect injection.
- Long Kazakh/Russian labels and 200% zoom: controls wrap without hiding focus or causing overflow.
- Missing private config or unwritable throttle storage: fail closed without details/content disclosure.
- Concurrent sessions and repeated login attempts: shared counters enforce limits; old sessions do not retain authorization after rotation/logout.

## Task 4 — Iteration 1 public implementation

Files: src/index.php, src/includes/content.php, src/content/{en,kk,ru,am}.json, src/assets/js/main.js, styles/ modules, tests/public.spec.js, playwright.config.js and docs/evidence/iteration-01.md.

Interfaces: the locale loader accepts only kk/ru/en/am and returns a dictionary; the renderer escapes all text and attributes. The JS module consumes existing semantic controls and never controls authorization. CSS is built to src/assets/css/main.css.

- [x] Write failing Playwright tests for eight sections, meaningful title, UTF-8/viewport, locale link IDs and readable public content with JS disabled. Assert invalid ?lang falls back safely.
- [x] Run `npm run test:e2e`; preserve the initial failure caused by absent website files, not missing test tooling.
- [x] Implement the approved PHP public page and complete four-language dictionaries from reviewed content; include exact data-section values and semantic landmarks.
- [x] Implement centralized token maps, theme overrides and modular SCSS @use/@forward. No copied layout/assets or raw reusable constants outside _tokens.scss.
- [x] Run `npm run check` and relevant browser tests. Save actual first usable source SHA and desktop/mobile screenshots; record iteration 1 scope and remaining defects.
- [x] Commit atomically on task/04-implementation, push, open a meaningful PR, verify checks and merge without deleting the branch.

## Task 5 — Iteration 2 multilingual and accessible refinements

Files: public locale dictionaries, public rendering/enhancement module, styles/components and themes, tests/accessibility.spec.js, tests/language.spec.js and docs/evidence/iteration-02.md.

Interfaces: language controls are server links; JS preserves location.hash and allowed page on switch. Language preference may use a safe cookie; theme storage errors are caught. Same dictionary keys apply to every locale/page.

- [x] Write failing tests for complete translated metadata/controls, reload persistence, blocked preference storage, JS-disabled query links, current-section preservation with JS and invalid locale fallback.
- [x] Write tests for 375/768/1440 widths, long labels, 200% zoom, visible focus/keyboard paths, reduced motion and no horizontal overflow.
- [x] Implement preference/motion/accessibility refinements and complete reviewed translation dictionaries. Record human translation checks separately from automated completeness checks.
- [x] Run all quality gates and affected browser tests, measure text/control contrast in both themes and inspect actual UI states with both design skills.
- [x] Preserve real changes from iteration 1, screenshots, SHA and defect/fix evidence; commit and PR task/05-multilingual-accessibility from updated main, check and merge with branch preserved.

## Task 6 — Authentication, integration and security verification

Files: src/login.php, reviewer.php, logout.php, includes/auth.php, private setup example/documentation outside deployed content, tests/auth.spec.js, tests/security.spec.js, docs/04_testing.md and docs/tests.csv.

Interfaces: authorization guard runs before any protected read; config is external, scalar and path validated. Login uses password_verify against a private password_hash result; every state-changing POST validates CSRF. No real account/hash/case-study data is committed.

- [x] Write failing integration tests for unauthorized/direct-resource denial, missing config, invalid CSRF, failed/successful login, ID rotation, expiry, logout and cross-session/concurrent throttling.
- [x] Provision ephemeral private test config/data outside the repository; implement the guard, strict cookie sessions, bounded validation, escaping, 15-minute idle/1-hour absolute expiry, no-store and file-lock counters (5 attempts/15 minutes).
- [x] Test absent/unwritable state, forged cookie, path injection and HTML injection. Test external private files directly; production fallback requires approved hosted denial proof and remains disabled until then.
- [x] Execute the full site suite (target 30+ meaningful tests, minimum 12), map every AC to an executed T-ID or explicit outstanding item using the exact CSV schema. Record actual PASS/FAIL only, with logs and redacted screenshots.
- [x] Conduct manual testing with one other person when available; otherwise record pending. Confirm PHP syntax, lint/format/token/dependency and hook negative probes. No browser/host checks are inferred from unit tests.
- [x] Fix confirmed defects and rerun affected tests, update documentation and commit/PR task/06-testing-security. Verify CI and merge preserving branch.
- [x] Save checkpoint-02.md and stop for explicit approval before T7.

## Task 7 — Independent review and refactoring

Files: docs/05_ai_review.md, affected implementation/tests and updated design/evidence.

- [ ] After approval, dispatch an independent review against requirements, security, privacy, maintainability, both design skills and actual UI states.
- [ ] Verify each finding; implement genuine accepted fixes with regression tests and technical reasons. Record the required accepted/corrected/rejected decisions only if genuine; do not fabricate counts.
- [ ] Rerun full checks and tests, reconcile docs/diagrams and preserve real prompts/complete responses in ai/. At least six meaningful actual exchanges across the required stages must exist before final exports.
- [ ] Complete task/07-agentic-review with verified PR/CI and notify the user; stop before T8 approval.

## Task 8 — Approved hosting and submission preparation

Files: docs/06_deployment.md, 07_reflection.md, submission.json, submission/ final five artifacts and hosted src.

- [ ] After deployment approval, configure free InfinityFree subdomain and HTTPS. Test private-boundary/session/throttle support before enabling auth; disable optional auth and revise scope if security cannot be verified.
- [ ] Test actual hosted languages, assets, links, forms, navigation and mobile layout. Preserve public URL, launch date, final SHA and screenshots without credentials.
- [ ] Write the genuine 400–600 word reflection; generate consistent report/AI PDFs, source/demo links and PowerPoint; render and inspect all final artifact pages/slides.
- [ ] Validate final repository structure, every AC/test/evidence link, full-history secret scan, all five artifacts and submission.json values. Never put reviewer credentials in Git.
- [ ] Only with explicit release/form authorization create v1.0 and submit the exact full tag SHA. Preserve branches; no unnecessary post-release commits or changes after the deadline.

## Plan review

Checkpoint 1 and T4–T6 execution approved by student; CR-01 adds Amharic. T1–T3 preparation and tooling do not count as development iterations or website tests. The independent builder's fragment issue has been incorporated into FR-08/AC-04. Remaining human reviews: teacher supervision, hosting fallback, Amharic/Kazakh/Russian fluency, manual user testing and final hosted compatibility. Student Checkpoint 1 design approval is recorded.

## CR-01 — Amharic after Checkpoint 1

Stakeholder requested complete Amharic on 2026-12-06 after approving Checkpoint 1. Preserve every existing requirement ID and mandatory grading marker; add FR-15, NFR-11, US-13 and AC-13. The live baseline now has 15 FR, 11 NFR, 13 US and 13 AC. Include am.json, lang="am" and data-testid="lang-am" throughout public/authentication/validation/metadata; UTF-8 and locally hosted licensed Ethiopic fonts. Student will personally review Amharic; fluency review is pending. Iteration 1 adds public Amharic, iteration 2 verifies all four languages including authentication, responsiveness and font rendering. The original Checkpoint 1 report remains historical. T4–T6 are approved; stop at Checkpoint 2 before T7 or deployment.

## Execution status after T4–T6

T4 and T5 are merged through PR #4/#5 with preserved branches, genuine iteration 1 source/screenshots and iteration 2 changes. T6 supplies actual auth/security tests, compatibility tests, traceability and Checkpoint 2 evidence; see its PR/report for final source SHA and verified results. Remaining unchecked release steps are human translation review, manual testing with another person, hosted checks, T7 and final artifacts. User-facing review gate is Checkpoint 2, not an additional implementation permission question.
