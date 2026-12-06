# Requirements baseline — T1

Baseline date: 2026-12-06 (UTC+5), before website implementation. Authority: supplied Lesson 14 lecture, Submission Guide and ZIP template. The pasted initial prompt raises minimum counts and adds engineering conventions; it does not replace official requirements. No teacher approval is claimed.

## Target audience and goals

Recruiters and collaborators need a concise professional identity and verifiable projects; KBTU teachers need traceable engineering evidence; Kazakh-, Russian- and English-speaking visitors need equivalent information on mobile and desktop. The student needs separately editable personal text and an explainable, original implementation.

## Objectives and scope

Create a truthful multilingual personal portfolio with eight required content sections, accessible navigation, theme controls and, only when secure hosting is verified, a reviewer-only technical case-study area. Follow requirements through design, two development iterations, tests, critical review and approved InfinityFree launch. Public content must be independently editable without changing rendering or authentication code.

Authoritative machine-readable requirements are in requirements.csv: 15 FR, 11 NFR, 13 US and 13 AC. IDs are stable; every story has a Given/When/Then acceptance criterion. Parent links connect AC → US → FR. Non-functional requirements are cross-cutting release gates, not optional labels.

## Constraints and official differences

- Deadline: Sunday 6 December 2026, 23:59 UTC+5 (guide); lecture says 23:59:59. Use the earlier time conservatively. No assignment edits after it.
- Public repository from the start, exact repository names, CSV columns, submission keys and browser markers. Final artifacts must be generated from consistent working sources.
- Assignment permits frameworks and optional auth; this project deliberately uses HTML5, SCSS, vanilla ES modules and PHP sessions without runtime packages. Development tooling stays outside src.
- The guide forbids protected-area files in the public repository. Store actual case-study data externally, including non-sensitive demonstration content intended to remain access-controlled. Commit only generic authorization/rendering code and safe configuration documentation.
- The official requirements and design teacher checkpoints are distinct from the user's three-task review checkpoints. All remain recorded as pending until actual review occurs.
- No paid services; InfinityFree free subdomain and HTTPS after explicit deployment approval. No v1.0 or Microsoft Forms submission before permission.

## Prioritized backlog and actual iterations

| Order | Work                                                              | Requirements        | Iteration | Priority |
| ----- | ----------------------------------------------------------------- | ------------------- | --------- | -------- |
| 1     | Verify content and resolve missing personal facts                 | FR-01–06, NFR-04    | 1         | high     |
| 2     | Public PHP-rendered portfolio and semantic navigation             | FR-01–09, FR-13     | 1         | high     |
| 3     | Four locales, metadata, language persistence and theme            | FR-07–10, NFR-01–02 | 1         | high     |
| 4     | Review first usable snapshot and preserve screenshots/SHA         | NFR-10              | 1         | high     |
| 5     | Reviewer login and external case-study authorization              | FR-11–12, NFR-05/08 | 2         | high     |
| 6     | Accessibility, graceful failure and purposeful motion refinements | FR-14, NFR-03/09    | 2         | high     |
| 7     | Security, regression tests, independent review and fixes          | all AC, NFR-10      | 2         | high     |
| 8     | Approved deployment and hosted checks, exports and reflection     | NFR-08/10           | 2         | high     |

Both development iterations have now occurred. Iteration 1 source aab5395b961d3e4b96e9488369654c09d4ce60af is preserved with genuine screenshots/tests; iteration 2 public refinement is commit 2741c83 and T6 adds secure authentication/security verification. See iteration-01.md and iteration-02.md under docs/evidence for actual changes and results. After each actual iteration record date, branch/commit SHA, changed requirement IDs, reason and affected tests in docs/evidence/iteration-NN.md. Do not equate planning branches with completed development iterations.

## Risks and mitigation

| Risk                                          | Effect                                | Mitigation / release condition                                                                                                                |
| --------------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Deadline and approval windows                 | Incomplete submission                 | Prepare reviewable T1–T3 now; stop at user gates and deadline; never fabricate completion                                                     |
| Content verification / publication permission | Required content incomplete           | Student supplied scope; school/subject names checked privately. Exclude teaching/mentoring, grades and identifiers; no event details inferred |
| Major wording (resolved by student)           | Misleading education claim            | Student confirmed Computer Systems and Software (CSS); private university transcript agrees. This supersedes prompt shorthand                 |
| Generated translations                        | Inaccurate personal claims            | Side-by-side locale inventory and human Kazakh/Russian review before release                                                                  |
| Public Git history                            | Permanent data/secret exposure        | Omit private source documents; external config/content/state, ignore rules and history secret scanning                                        |
| Free-host constraints                         | Auth state inaccessible or unsafe     | Verify PHP, writable private paths, sessions, HTTPS cookies and flock; disable auth and revise requirements if insecure                       |
| Unknown project ownership/licenses            | Copyright or exaggerated contribution | Use sourced paraphrases and links, no copied layouts/assets; request permissions for third-party material                                     |
| Storage, JS or animation failure              | Lost language or invisible text       | Server-rendered locale links; guarded preference access; progressive enhancement                                                              |

## Exclusions

No registration, password reset, CMS, database, analytics, contact-message collection, extra languages, skill percentages, invented statistics, private photos or personal identifiers in website content. No copied website implementation. No deployment in T1–T3.

## Definition of done

All official content and format requirements, the stronger initial-prompt requirements, and every AC must have direct verified evidence. Require complete kk/ru/en/am, responsive 375/768/1440 layouts, WCAG AA contrast and keyboard review, secure authentication if enabled, clean linters/format/build, token/dependency checks, real hooks, green CI, preserved branches/PRs, two genuine iterations, at least 12 executed tests with every AC mapped, manual testing by another person, hosted HTTPS tests, six genuine AI exchanges, truthful supervision logs and consistent final exports. Passing preparation schema checks alone does not prove final completion.

## Baseline change control

This is the initial pre-implementation baseline. Future changes retain IDs and record reason, approval and test impact. T1–T3 approval is requested only after the design, content inventory and verification evidence are ready.

## CR-01 — Amharic after Checkpoint 1

Stakeholder requested complete Amharic on 2026-12-06 after approving Checkpoint 1. Preserve every existing requirement ID and mandatory grading marker; add FR-15, NFR-11, US-13 and AC-13. The live baseline now has 15 FR, 11 NFR, 13 US and 13 AC. Include am.json, lang="am" and data-testid="lang-am" throughout public/authentication/validation/metadata; UTF-8 and locally hosted licensed Ethiopic fonts. Student will personally review Amharic; fluency review is pending. Iteration 1 adds public Amharic, iteration 2 verifies all four languages including authentication, responsiveness and font rendering. The original Checkpoint 1 report remains historical. T4–T6 are approved; stop at Checkpoint 2 before T7 or deployment.

## Checkpoint 2 baseline status

The CR-01 baseline has 52 stable records. Runtime evidence maps all thirteen ACs to actual tests in docs/tests.csv; human fluency, another-person manual tests and hosted verification remain explicitly separate outstanding release checks. has_auth=true describes the implemented locally verified feature, not a deployed site. No final release/deployment or submission approval is implied.

## CR-02 - current baseline and backlog

The live baseline now contains 65 records (19 FR, 12 NFR, 17 US, 17 AC). The original 52-record baseline above is historical. See evidence/change-02-portfolio.md.

| Order | Iteration | Work                          | Traceability           | Status                              |
| ----- | --------- | ----------------------------- | ---------------------- | ----------------------------------- |
| 7a    | 2         | Compact portrait hero         | FR-16 / AC-14          | Local tests passed                  |
| 7b    | 2         | Accessible typewriter         | FR-17 / AC-15          | Local tests passed                  |
| 7c    | 2         | Course dialogs                | FR-18 / AC-16          | Local tests passed                  |
| 7d    | 2         | Expanded projects             | FR-19 / AC-17          | Local tests passed                  |
| 7e    | 2         | Final review, evidence and CI | NFR-12                 | Local regression passed; CI pending |
| 8     | 2         | Hosted release and submission | Existing release gates | Not authorized                      |

## CR-03 - project curation

Stakeholder requested removal of Minigames and Alchemist's Cauldron from public selected projects, a minimal two-column desktop project layout with one column on mobile, and SmartMotion award evidence. FR-19 and AC-17 now specify six projects; stable IDs retained. The earlier eight-project results remain historical. No authorization or production hosting logic was changed. See docs/evidence/change-03-curation.md. Earlier CR-02 project counts and results are historical.
