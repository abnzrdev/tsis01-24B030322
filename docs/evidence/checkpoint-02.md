# Checkpoint 2 — T4–T6 implementation handoff

Prepared 2026-12-06 for the student's requested stop. T7, deployment, release and submission have not started. No teacher approval or second-person manual test is claimed.

## Implemented and reviewable

The eight-section portfolio and real reviewer authentication work in English, Kazakh, Russian and Amharic. All public copy, navigation, metadata, authentication controls and validation messages are translated. Mandatory kk/ru/en grading markers remain, with am.json, lang="am" and data-testid="lang-am" added. UTF-8 and complete locally hosted licensed Ethiopic fonts are used. The student still needs to personally review Amharic.

CR-01 is a genuine stakeholder request following Checkpoint 1 approval, archived verbatim in checkpoint-01-approval.md and committed as 5e53fb1 before app implementation. Existing requirement IDs remain; FR-15, NFR-11, US-13 and AC-13 were added. Baseline, acceptance criteria, dependent backlog, content inventory, architecture, four Mermaid diagrams and submission metadata reflect all four languages. Final rendered diagrams are under checkpoint-02-diagrams; historical Checkpoint 1 evidence remains unchanged.

Semantic PHP/HTML, small vanilla JavaScript and modular SCSS provide responsive light/dark themes, keyboard focus, eight direct section links and purposeful transform-only entrance/one-time scroll feedback. Reduced motion removes spatial effects, and essential content works without JavaScript. Colors, spacing, typography and motion use shared SCSS tokens. Public profile facts and matching locale dictionaries can be edited without altering rendering logic.

Authentication uses PHP password verification against an external hash, strict sessions with ID rotation and expiry, CSRF on state changes, generic login failures, input bounds and locked bounded attempt throttling. Authorization precedes reading restricted content. Private configuration, state, case studies and local access credentials live outside Git; private transcripts remain outside the repository. Production refuses plain HTTP; actual hosted HTTPS and private-directory denial must be verified later. See ../auth-setup.md for setup and recovery.

## Open the implementation

- Local preview while the review server runs: http://127.0.0.1:8094/?lang=am. Other locales: ?lang=en, ?lang=kk and ?lang=ru.
- Reviewer login: http://127.0.0.1:8094/login.php?lang=am.
- The actual local access file is ../../work/reviewer-private/reviewer-access.txt relative to the repository. Read it locally; do not upload or commit it. It is deliberately outside the deliverable/public repository.
- If the preview stops, open PowerShell in the repository and run the following. This binds the development server to loopback only.

```powershell
$env:PORTFOLIO_PRIVATE_DIR=(Resolve-Path '../../work/reviewer-private').Path
npm run dev -- 8094
```

The actual external account was smoke-tested in all four languages: unauthorized redirect, successful login, two private case studies, logout, then access denied again. The script kept neither credentials nor restricted HTML in evidence. Automated security regression uses separate temporary private fixtures removed after execution.

## Actual results

| Check                                             | Result                                                                                                                             | Evidence                                        |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Browser regression                                | 81 PASS: Chromium 59, Firefox 11, WebKit 11                                                                                        | browser-results.json; t6-full-browser-tests.log |
| Node tests                                        | 10 PASS                                                                                                                            | t6-quality-check.log                            |
| Actual Husky/gate probes                          | 12 expected outcomes PASS                                                                                                          | t6-hook-enforcement.log                         |
| Lint/format/PHP/token/dependency/submission gates | PASS                                                                                                                               | t6-quality-check.log                            |
| npm audit                                         | Zero known vulnerabilities at execution                                                                                            | npm-audit.json                                  |
| Live link probes                                  | Three HTTP 200; LinkedIn HTTP 999                                                                                                  | external-link-check.json                        |
| Executed test ledger                              | 85 records: 84 PASS, one FAIL; all 13 AC mapped                                                                                    | ../tests.csv; ../04_testing.md                  |
| Private-material audit                            | Actual reviewer credentials absent from tracked files/all-ref history; no PDF/private files tracked; initial prompt byte-identical | Local audit, values withheld                    |

One FAIL is deliberately retained: LinkedIn blocked the automated request with HTTP 999. It needs a manual visit and is not being called a confirmed broken link. Automated passing tests do not establish translation fluency, complete WCAG conformance, hosted security or human usability.

Real failing-before-fix evidence covers initial absent endpoints, control contrast, missing compressed fonts/motion, development soft-404 responses, Firefox response fragmentation and missing eight-section navigation. Fixes and acceptance mapping are described in ../04_testing.md; initial failure logs remain archived. No gate was bypassed to hide these failures.

## Screenshots and measurements

Fourteen actual Chrome screenshots under screenshots/ were visually inspected: en/kk/ru/am desktop and mobile, English dark desktop/mobile and all four empty localized login forms. They use the reduced-motion preference to capture a stable final state. Motion is checked independently. No restricted-content or credential screenshot was saved.

![Amharic desktop](screenshots/checkpoint-02-am-desktop.png)

![Amharic mobile](screenshots/checkpoint-02-am-mobile.png)

![Amharic login](screenshots/checkpoint-02-login-am.png)

Sampled light-theme text contrast is 14.16:1, muted 6.16:1 and controls 4.36:1; dark equivalents 15.42:1, 9.27:1 and 6.36:1. HTML/CSS/JS gzip total is 6,550 bytes, with 181,640 bytes of local Ethiopic WOFF2 fonts separately. Browser versions, remaining contrast samples and all screenshot filenames: visual-metrics.json.

## Git and CI evidence

Each task branch began from updated main, passed required checks before merge, and remains preserved. Main is protected by required quality checks, strict status checking and blocked force pushes/deletion.

| Task | Branch                             | Actual source/evidence                                                                 | Pull request                                        |
| ---- | ---------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------- |
| T4   | task/04-implementation             | aab5395b961d3e4b96e9488369654c09d4ce60af; first usable iteration preserved             | https://github.com/abnzrdev/tsis01-24B030322/pull/4 |
| T5   | task/05-multilingual-accessibility | 2741c83; accessibility/font/motion refinements                                         | https://github.com/abnzrdev/tsis01-24B030322/pull/5 |
| T6   | task/06-testing-security           | 2b78f62763a2ba6be2645e6e46a4fdd7c0e7f4bb; final application/security/tests/screenshots | https://github.com/abnzrdev/tsis01-24B030322/pull/6 |

Required branch and PR quality checks passed for source 2b78f62763a2ba6be2645e6e46a4fdd7c0e7f4bb, including the complete browser suite, compiled CSS consistency and full-history Gitleaks. Actual runs: https://github.com/abnzrdev/tsis01-24B030322/actions/runs/47659660704 and https://github.com/abnzrdev/tsis01-24B030322/actions/runs/47659678425. The final report commit is also required to pass before PR #6 merges; its status is visible on the linked PR. Main receives a separate post-merge CI run.

## Review still required

Please review the Amharic content and four-language experience before authorizing T7. Kazakh/Russian fluency, real-person usability, native assistive technology, teacher supervision, manual LinkedIn verification, and hosted HTTPS/InfinityFree filesystem/session/.htaccess/private-file denial are pending. Complete raw interim AI exports and all six genuine lifecycle exchanges are not yet available; existing placeholders do not count. No public hosting URL or release exists.

Stop condition: Checkpoint 2 reached. The goal is paused at the student's explicit boundary. Approval of this checkpoint will authorize the next agreed stage; it does not retroactively claim a teacher review or permit deployment without the requested further approval.
