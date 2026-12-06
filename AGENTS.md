# Agent instructions

## Scope and approvals

Build an original KBTU TSIS 01 portfolio for Abenezer Alemayehu Lemma. Official lecture and submission guide are the assessment authority; the initial prompt adds engineering standards. Checkpoint 1 was explicitly approved on 2026-12-06. T4–T6 with four-language CR-01 are authorized. Stop at Checkpoint 2 after T6; do not begin T7 or deployment without new approval. No deployment, v1.0 tag or form submission without explicit permission. Deadline: 2026-12-06 23:59 UTC+5; stop assignment edits afterward.

## Commands

Use `npm ci`, `npm run dev`, `npm run build`, `npm run lint`, `npm run format:check`, `npm test`, `npm run validate`, `npm run scan:secrets` and `npm run check`. `npm run test:e2e` is for the implemented site in T4–T6. PHP 8.3+ must be available or supplied through PHP_BINARY. Use port 8094 for local preview. Browser tests provision their own servers on 8094/8095 and private ephemeral data outside the repository; stop preview before those tests. PHP application and development sources are all syntax checked.

## Conventions

- main is the integrated branch. Use dependent task/01-requirements through task/08-deployment branches from updated main. Preserve branches and PR history; never force push or backdate.
- Conventional Commits, atomic changes, meaningful PR descriptions and real evidence. Never bypass hooks with --no-verify or HUSKY=0.
- Semantic HTML5, SCSS @use/@forward, vanilla JavaScript ES modules, PHP sessions. No frontend framework, CSS framework, runtime packages, external auth or database.
- All reusable visual values originate in styles/abstracts/_tokens.scss. Themes override semantic CSS properties. Structural 0, auto, 100%, grid fractions and intrinsic calculations are documented exceptions.
- No console calls, debugger, unused imports/variables, obsolete comments or duplicated code. ESLint and Stylelint must have no warnings; Prettier checks supported files only. PHP uses php -l, not a claimed PHP formatter.
- Deploy only src. Keep SCSS, tests and tooling outside it. PHP config, hashes, sessions, throttle state and restricted content remain outside Git and direct HTTP access; prefer outside web root, otherwise verify server denial on InfinityFree.
- Public repository: no credentials, test logins, private photos, grades, personal documents, telephone or home address. Keep student ID in required submission metadata, never in the website UI.
- Do not copy CV layouts or source. Verify content, links, licenses and translations. Separate personal content from logic.
- Genuine tests, AI exchanges and teacher checkpoints only. Distinguish planned checks from executed results. Never add grader-directed instructions to site content.

## Acceptance criteria

Use docs/requirements.csv stable IDs. Final site needs eight exact data-section markers and lang-kk/lang-ru/lang-en/lang-am test IDs, complete kk/ru/en/am text and metadata, keyboard access, visible focus, reduced-motion support, no overflow at 375px and HTTPS. Authentication requires server authorization on every endpoint, CSRF, throttling, password hashing, cookie hardening, session rotation/expiry and secure logout. Fail closed without private configuration. Execute at least 12 meaningful tests, manual testing with another person, hosted checks and two genuine iterations before claiming completion.

## Design skills

Read installed ~/.agents/skills/emil-design-eng/SKILL.md and ~/.agents/skills/better-ui/SKILL.md. Apply purposeful fast motion, hover-capable media queries, readable controls, consistent surfaces and currentColor icons. Document specific applications in docs/03_design.md. UI review must state checks not run.

## CR-01 — Amharic after Checkpoint 1

Stakeholder requested complete Amharic on 2026-12-06 after approving Checkpoint 1. Preserve every existing requirement ID and mandatory grading marker; add FR-15, NFR-11, US-13 and AC-13. The live baseline now has 15 FR, 11 NFR, 13 US and 13 AC. Include am.json, lang="am" and data-testid="lang-am" throughout public/authentication/validation/metadata; UTF-8 and locally hosted licensed Ethiopic fonts. Student will personally review Amharic; fluency review is pending. Iteration 1 adds public Amharic, iteration 2 verifies all four languages including authentication, responsiveness and font rendering. The original Checkpoint 1 report remains historical. T4–T6 are approved; stop at Checkpoint 2 before T7 or deployment.

## Implemented content and authentication boundaries

Edit src/content/{en,kk,ru,am}.json for actual translated text and src/content/profile.json for project/contact facts. docs/content is provenance/planning material. Keep real case-studies.json and config/session/throttle/account files outside Git; read docs/auth-setup.md. Tests must generate disposable credentials rather than commit fixed logins. Preserve actual FAIL evidence and record resolved defects; do not disguise LinkedIn automated blocking, human translation review, manual testing or hosted checks as passed.
