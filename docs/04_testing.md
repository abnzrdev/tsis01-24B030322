# Testing, security and quality

Executed on 2026-12-06 against the local PHP implementation. The T6 results below are historical; see the CR-02 regression section for the latest local execution. Deployment has not started.

## Environment and strategy

Local Windows execution uses Node 24.19.0, npm 11.17, PHP 8.3.37 and Playwright 1.65.2, with Chrome 158.0.8127.108, Firefox 159.0 and WebKit 27.2. Linux CI installs its own Playwright browsers and PHP 8.3. Security fixtures use isolated external storage and are removed afterward. Failing-first behavioral tests cover public content and actual PHP requests; regressions rerun after fixes. No raster content images exist, so image alternative text is not applicable; decorative artwork is hidden from assistive technology.

## Executed checks

- 81 browser tests passed: Chromium 59, Firefox 11 and WebKit 11. Chromium exercises all four languages throughout public and authentication flows; Firefox/WebKit exercise the four-language public suite. Actual browser versions and measurements: evidence/visual-metrics.json. Source assertions and portable results: tests/e2e and evidence/browser-results.json.
- 10 Node tests cover tooling, dictionary parity, CR-01, editable content, safe reviewer provisioning and strict executed-test ledger validation. Eight PHP files pass syntax validation.
- Twelve actual positive/negative hook probes met their expected outcomes, including Husky pre-commit, commit-msg and pre-push rejection. Evidence: evidence/t6-hook-enforcement.log.
- ESLint and Stylelint require zero warnings; Prettier, SCSS token enforcement, approved dependency policy, compiled CSS consistency, submission schema and secret checks are required. CI also scans full Git history with Gitleaks.
- npm audit reports zero known vulnerabilities at execution time; this is not a guarantee against unknown vulnerabilities.
- tests.csv contains 85 executed records: 84 PASS and one FAIL. The latter is LinkedIn HTTP 999 automated-access denial, not proof of a broken profile. Three other live HTTPS destinations returned 200. Manual LinkedIn verification remains pending.

## Acceptance traceability

Every criterion has executed evidence; passing assertions do not replace human translation, usability or hosting review.

| Criterion | Executed records                                                                                                                                                                                                                                                                                                 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-01     | T-01-chromium, T-01-firefox, T-01-webkit                                                                                                                                                                                                                                                                         |
| AC-02     | T-36-chromium                                                                                                                                                                                                                                                                                                    |
| AC-03     | T-31-chromium, T-LIVE-01, T-LIVE-02                                                                                                                                                                                                                                                                              |
| AC-04     | T-06-kk-chromium, T-08-chromium                                                                                                                                                                                                                                                                                  |
| AC-05     | T-06-ru-chromium, T-37-chromium                                                                                                                                                                                                                                                                                  |
| AC-06     | T-06-en-chromium                                                                                                                                                                                                                                                                                                 |
| AC-07     | T-07-en-chromium, T-07-kk-chromium, T-07-ru-chromium, T-07-am-chromium, T-03-en-chromium, T-03-en-firefox, T-03-en-webkit, T-03-kk-chromium, T-03-kk-firefox, T-03-kk-webkit, T-03-ru-chromium, T-03-ru-firefox, T-03-ru-webkit, T-03-am-chromium, T-03-am-firefox, T-03-am-webkit, T-39-chromium, T-33-chromium |
| AC-08     | T-16-en-chromium, T-16-kk-chromium, T-16-ru-chromium, T-16-am-chromium, T-18-chromium, T-22-chromium                                                                                                                                                                                                             |
| AC-09     | T-15-chromium, T-17-en-chromium, T-17-kk-chromium, T-17-ru-chromium, T-17-am-chromium, T-19-chromium, T-20-chromium, T-21-idle-chromium, T-21-absolute-chromium, T-23-chromium, T-24-chromium, T-25-chromium, T-26-chromium, T-27-chromium, T-28-chromium, T-29-chromium, T-30-chromium                          |
| AC-10     | T-09-chromium, T-10-light-chromium, T-10-dark-chromium, T-11-chromium, T-13-chromium                                                                                                                                                                                                                             |
| AC-11     | T-32-chromium                                                                                                                                                                                                                                                                                                    |
| AC-12     | T-04-chromium, T-04-firefox, T-04-webkit                                                                                                                                                                                                                                                                         |
| AC-13     | T-06-am-chromium, T-12-chromium                                                                                                                                                                                                                                                                                  |

## Browser and accessibility scope

Actual viewport coverage is 375, 768 and 1440 CSS pixels, with keyboard focus/skip navigation, all eight section links, 200% zoom, forced colors, JavaScript disabled, unavailable storage, malformed locale input, language persistence/context, translated metadata and errors, local Ethiopic font loading, asset/error checks, reduced motion and light/dark contrast. Fourteen actual screenshots were visually inspected, including four empty login forms; screenshots use the reduced-motion preference for a stable final state. Animation behavior is tested separately.

Measured light-theme text/muted/accent ratios are 14.16/6.16/7.34; control border 4.36 and button text 8.08. Dark equivalents are 15.42/9.27/10.20, 6.36 and 9.41. These sampled computed colors do not establish complete WCAG conformance. HTML/CSS/JS gzip total is 6,550 bytes; two complete Ethiopic WOFF2 fonts add 181,640 uncompressed bytes. No public font CDN dependency exists.

## Actual defects and corrections

| Before                                                            | After                                                                   | Why                                                                         |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Control border failed 3:1                                         | Semantic control token measures 4.36 light / 6.36 dark                  | Visible boundaries in both themes                                           |
| TTF fonts unnecessarily large                                     | Complete licensed WOFF2 fonts, about 75% smaller                        | Faster Ethiopic delivery without glyph removal                              |
| Development server returned public soft-404 HTML for denied paths | Exact development router denies private paths and returns localized 404 | Accurate denial behavior; no private disclosure was observed                |
| Firefox mobile occasionally received truncated HTML fragments     | Complete buffered CLI-server response with byte Content-Length          | Raw-response reproduction and thirty fresh-context checks supported the fix |
| Eight sections lacked a complete direct-link index                | Localized eight-link section navigation                                 | FR-09 and keyboard reachability                                             |
| Entrance opacity could temporarily weaken text contrast           | Transform-only motion, disabled under reduced motion                    | Readable text throughout the entrance                                       |

Initial failing logs are preserved beside final passing results; no historical iteration screenshots were replaced.

## Authentication and private-data checks

Real PHP password hashing/verification, external private data, session regeneration, CSRF, generic failures, input bounds, five-attempt throttling, simultaneous-process file locking, forged/old sessions, idle/absolute expiry, POST logout, fail-closed corrupt or unwritable state, private-path denial and protected-output escaping are exercised. Tests inspect actual server state rather than simulating authentication in JavaScript. Production cookie attributes and HTTP refusal are checked in PHP; real hosted TLS remains untested.

The local reviewer account and case studies live outside the repository; credentials and restricted content are not in screenshots or Git. Private transcripts remain in their original external locations. Setup and recovery: auth-setup.md. Keep private configuration/content backed up separately; Git backs up public source only. Missing private configuration yields a localized unavailable response. Hosting must prove HTTP denial before permitting any private directory inside a hosted document root.

## Remaining limitations and manual testing

At the T6 snapshot, no other person had completed manual user testing; no teacher supervision or independent T7 review is claimed. The student must personally review Amharic, and Kazakh/Russian fluency checks remain pending. Native assistive-technology testing, real HTTPS, InfinityFree filesystem/session/.htaccess behavior and deployed private-file denial remain pending. LinkedIn needs a manual visit. AI evidence still lacks a complete raw interim chat export and all six genuine lifecycle exchanges; placeholders do not count. No release, deployment or submission was performed.

## CR-02 - final local regression

Actual Playwright JSON: evidence/t7-browser-results.json. 117 passed (Chromium 95, Firefox 11, WebKit 11), no failed/skipped/flaky results. Ten Node tests, eight PHP syntax checks, lint/format/token/dependency/build/schema checks passed in supplied terminal output. Local pre-staging secret scan passed for 177 tracked files; stage new files and rescan. CI and Gitleaks for T7 are pending.

The 85 historical test rows remain unchanged; 36 new executed T7 rows bring tests.csv to 121 records (120 PASS, one historical LinkedIn HTTP 999 FAIL). The 117-test rerun is preserved separately, not counted as 117 additional unique tests.

| Acceptance criterion | Actual T7 cases               |
| -------------------- | ----------------------------- |
| AC-14                | 16 T-40 cases                 |
| AC-15                | Four T-42 and four T-43 cases |
| AC-16                | Four T-41 and four T-44 cases |
| AC-17                | Four T-45 cases               |

The typewriter natural-completion assertion now observes the playing state; the course-count selector counts top-level courses; the compressed code budget includes intro.js and courses.js. Earlier raster-image and byte measurements refer to T6, not the new site. Current tests verify image loading, dimensions and alternatives; optimization/metadata inspection is not established.

Confirmed defects and corrections: desktop overflow (778.84px bottom at 768px viewport), missing portrait, corrupted new locale strings on Windows PowerShell, and intermittent modal content/focus failures. The Unicode and dialog corrections passed subsequent tests; modal close-event timing is a supported diagnosis, not a formal causal proof. All 12 repeated dialog tests passed. Human translation, assistive-technology, real-person, live-link, visual and hosting checks remain separate.

## CR-03 - project curation

Stakeholder requested removal of Minigames and Alchemist's Cauldron from public selected projects, a minimal two-column desktop project layout with one column on mobile, and SmartMotion award evidence. FR-19 and AC-17 now specify six projects; stable IDs retained. The earlier eight-project results remain historical. No authorization or production hosting logic was changed. See docs/evidence/change-03-curation.md. Earlier CR-02 project counts and results are historical.

CR-03 actual regression: 117 browser tests passed; latest evidence is evidence/cr03-browser-results.json.

## Project link and image correction

Public project destination correction within CR-03: four confirmed public source repositories (Barii, Limmud, ZealRN desktop, Patch75) are primary links. Separate project website links are included only after successful local HTTP probes. SmartMotion links to the official KBTU award announcement; the demo is optional after a successful probe. Speech research uses the public information page or its verified public HTML source, never private processing code. See t7-project-link-probes.json for actual HTTP results. HTTP status is not proof of full functionality. Limmud uses the student-supplied screenshot; the third-party playback frame alone was masked, with no invented application features. Other UI elements remain from the actual capture. Full SmartMotion certificate remains unchanged. Human rights/fluency review remains outstanding.

Link/image correction: all 117 browser tests passed. See evidence/t7-link-image-regression.json; external HTTP probes are separate.

## T8 hosted observations

The earlier no-deployment statements describe historical local runs. On 2026-12-06 the student reported all four HTTPS public versions worked; dummy private paths were denied and the public control opened. Hosted login initially failed, then the student reported successful authentication after configuration and dummy-file cleanup. See docs/06_deployment.md and docs/evidence/t8-hosted-observations.md. Further hosted checks are pending; 131 historical executed ledger records (130 PASS, 1 FAIL) are preserved without inventing extra independent test results.

## Final hosted regression (supersedes earlier pending public checks)

On 2026-12-06 at 22:04 UTC+5, the student ran the hosted browser check. All eight public-page cases passed: EN, KK, RU and AM at 1366×768 and 375×812. The recorded checks cover HTTPS, HTML lang, title, UTF-8, viewport, language markers, section markers, image loading and alt text, no horizontal overflow, secure assets and no browser errors. Eight screenshots and the structured result are stored in `docs/evidence/`. This does not establish independent-person testing, translation fluency or authenticated logout/security behavior.

After the hosted regression, the ledger contained 139 executed records: 138 PASS and one historical FAIL. English and Amharic content was personally reviewed by the student. Kazakh and Russian passed automated completeness and rendering checks; linguistic accuracy still requires review by fluent speakers.

## Independent manual usability testing — T8

On 2026-12-06, an independent peer (initial K.) was asked to open the deployed portfolio on a phone, switch languages, explore projects, open a course description and try dark mode. At 22:33, the peer replied, “I did everything, no difficulties, nth is broken”. At 22:35, the peer described the color scheme as “Amazing 🔥”. Result: PASS (one aggregate, peer-reported usability check). Exact phone model and browser were not supplied. This is not an independent security audit, a fluent-speaker translation review or a per-link technical verification.

Evidence: `docs/evidence/screenshots/peer-test-request.png`, `docs/evidence/screenshots/peer-test-feedback.png` and `docs/evidence/screenshots/peer-test-color.png`. Only the relevant message bubbles are retained; the original screenshots remain private.

The final ledger contains 140 executed records: 139 PASS and one historical FAIL. The independent manual check is recorded once as T-PEER-01.
