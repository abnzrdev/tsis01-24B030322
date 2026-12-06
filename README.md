# Abenezer Lemma — software, language and learning

Original KBTU TSIS 01 portfolio for Abenezer Alemayehu Lemma, Computer Systems and Software (CSS). Assessment metadata: student 24B030322, group Thu, 14 - 17. These identifiers are excluded from the website.

Repository: https://github.com/abnzrdev/tsis01-24B030322

## Current state and approval gates

T4–T6 implement the approved public portfolio and real PHP reviewer authentication. CR-01 adds Amharic after Checkpoint 1, preserving mandatory Kazakh/Russian/English and all original requirement IDs. Four complete locale dictionaries, semantic sections, local Ethiopic fonts, theme controls, purposeful reduced-motion-aware feedback and private case-study rendering are implemented. See docs/evidence/checkpoint-02.md for verified results and limitations.

T7 is merged. The student authorized T8 and deployed the public website to InfinityFree: https://24b030322.freedev.app/. The student reports successful hosted reviewer login. The v1.0 release and final submission remain pending. Formal teacher supervision remains pending. Independent peer testing was completed; English and Amharic were personally reviewed. Kazakh/Russian fluency review remains pending. Deadline: 6 December 2026, 23:59 UTC+5; no assignment edits afterward.

## Run locally

Requires Node 24, npm and PHP 8.3+ on PATH or PHP_BINARY. This workstation can also use the verified portable PHP outside the repository under ../../work/php.

```sh
npm ci
npm run build
npm run dev -- 8094
```

Open http://127.0.0.1:8094/. Port 8080 was already occupied during development; no unrelated service was stopped. Public pages work without authentication configuration. Reviewer pages return a localized 503 unavailable message until secure private configuration and case studies exist. This is deliberate fail-closed behavior, not a working login claim without access control.

For private reviewer setup and the local review account, read docs/auth-setup.md. Actual account details and case-study files are outside Git and outside src. Do not copy them into evidence or the public repository.

## Edit content without changing application logic

- src/content/en.json, kk.json, ru.json, am.json: translated personal text, course lists, controls, form/errors and metadata. Keep identical keys and value types.
- src/content/profile.json: public project labels/HTTPS URLs, professional contact links and wordmark. Invalid non-HTTPS URLs are safely rejected by rendering and caught by data checks.
- Private case-studies.json: localized restricted notes, outside Git. Keep en/kk/ru/am arrays containing title/body strings. No private transcript or identifier belongs here either.
- docs/content/: planning inventory/provenance and baseline drafts; these are not the live rendering files. Update provenance when facts change.
- styles/abstracts/_tokens.scss: sole raw reusable visual constants. SCSS @use/@forward modules compile to src/assets/css/main.css. Theme maps override semantic colors, not duplicated components.

## Real quality commands

| Command                       | Checks                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| npm run prepare               | Install Husky hooks                                                                           |
| npm run build                 | Dart Sass production CSS inside src                                                           |
| npm run lint                  | JavaScript, SCSS, every application/development PHP source, tokens and dependency allowlist   |
| npm run format / format:check | Prettier-supported files; PHP and verbatim AI evidence excluded                               |
| npm test                      | Node checks for tooling, locale/data contracts, safe provisioning and traceability validation |
| npm run test:e2e              | Real PHP servers on 8094/8095; full Chromium suite plus Firefox/WebKit public compatibility   |
| npm run validate              | Exact submission/CSV schemas, stable parents, executed test/evidence records and AC coverage  |
| npm run scan:secrets          | Limited local secret patterns; required CI also runs full-history Gitleaks                    |
| npm run check                 | Lint, format, build, Node tests and schema/traceability validation                            |
| node scripts/verify-gates.mjs | Isolated rejection/acceptance probes for actual quality gates and hooks; automatic cleanup    |

Before browser tests, stop this project's preview on 8094/8095 so the suite can create isolated servers with ephemeral private accounts. Install browsers with `npx playwright install chromium firefox webkit` (Linux CI also uses --with-deps). Installed Chrome is used locally after a downloaded Windows headless screenshot timed out; CI uses bundled Chromium. Do not use --no-verify or HUSKY=0.

## Repository and privacy boundaries

Upload only src to hosting after approval; Node, SCSS sources, tests, credentials, sessions and logs are not deployment assets. scripts/server-router.php is a development-only router that gives correct 404/denial behavior rather than PHP CLI-server's index fallback. Apache uses src/.htaccess and a localized 404 page instead.

Both private transcripts remain in the student's original private locations. Only approved school/subject names were extracted. No grades, GPA, phone, address, documents or private photos appear in the site. No runtime dependencies, database, external auth, analytics, contact collection form or remote font requests are used. LinkedIn's automated HTTP probe returned 999; manual verification remains pending, while GitHub/project probes passed.

See AGENTS.md for conventions, docs/requirements.csv for the live baseline, docs/04_testing.md and tests.csv for executed evidence, docs/03_design.md and threat-model.md for architecture, LICENSES.md for ownership, and docs/evidence/iteration-01.md / iteration-02.md for genuine development history.

## T7 change and verification

CR-02 adds a compact portrait hero, multilingual skippable introduction, nine interactive course explanations and eight project entries. Local final regression: 117 browser tests and 10 Node tests passed. See docs/evidence/change-02-portfolio.md and docs/evidence/t7-browser-results.json. Human review and remote CI remain pending; no live website is claimed.

## CR-03 - project curation

Stakeholder requested removal of Minigames and Alchemist's Cauldron from public selected projects, a minimal two-column desktop project layout with one column on mobile, and SmartMotion award evidence. FR-19 and AC-17 now specify six projects; stable IDs retained. The earlier eight-project results remain historical. No authorization or production hosting logic was changed. See docs/evidence/change-03-curation.md. Earlier CR-02 project counts and results are historical.

## T8 launch status

Public source deployed from commit `5ad3d30`; PR #7 merged after CI 28 and 29 passed. See docs/06_deployment.md and docs/evidence/t8-hosted-observations.md. Historical no-deployment statements in earlier iteration sections refer to their original execution dates. Hosted credentials and private content are excluded from Git. At this historical point, further hosted checks, independent usability, human fluency and teacher supervision remained pending.

## T8 final verification

On 2026-12-06 at 22:04 UTC+5, the student ran the hosted browser check. All eight public-page cases passed: EN, KK, RU and AM at 1366×768 and 375×812. The recorded checks cover HTTPS, HTML lang, title, UTF-8, viewport, language markers, section markers, image loading and alt text, no horizontal overflow, secure assets and no browser errors. Eight screenshots and the structured result are stored in `docs/evidence/`. This does not establish independent-person testing, translation fluency or authenticated logout/security behavior.

English and Amharic content was personally reviewed by the student. Kazakh and Russian passed automated completeness and rendering checks; linguistic accuracy still requires review by fluent speakers.

See `submission/` for final artifacts, `docs/06_deployment.md` for hosting, and `docs/tests.csv` for 140 executed records (139 PASS, 1 historical FAIL). Final release and form submission remain operator steps.

## Independent manual usability check

On 2026-12-06, an independent peer (initial K.) was asked to open the deployed portfolio on a phone, switch languages, explore projects, open a course description and try dark mode. At 22:33, the peer replied, “I did everything, no difficulties, nth is broken”. At 22:35, the peer described the color scheme as “Amazing 🔥”. Result: PASS (one aggregate, peer-reported usability check). Exact phone model and browser were not supplied. This is not an independent security audit, a fluent-speaker translation review or a per-link technical verification.

Evidence: `docs/evidence/screenshots/peer-test-request.png`, `docs/evidence/screenshots/peer-test-feedback.png` and `docs/evidence/screenshots/peer-test-color.png`. Only the relevant message bubbles are retained; the original screenshots remain private.
