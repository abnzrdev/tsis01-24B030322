# Content, privacy and ethics — T2 historical baseline

The original T2 statements below are preserved as historical planning evidence. The CR-02 current implementation snapshot at the end supersedes earlier omissions, future-tense descriptions and asset restrictions where explicitly approved.

Inspected 2026-12-06. Public facts are sourced claims by the student, not independently certified employment or qualifications. Only necessary public information is proposed for publication. No website content has been deployed.

## Editable four-language inventory

docs/content/en.json, kk.json, ru.json and am.json contain editable personal text drafts for the eight required sections. inventory.json records provenance and verification status. These are planning inputs, not website implementation. Translate names and major wording only after student confirmation. All Kazakh and Russian text requires human fluency review. UI labels, metadata and authentication messages will have separate complete locale dictionaries in T4–T5; they do not exist yet.

| Content                                                            | Source / verification                                                           | Public decision                                                                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Full name                                                          | Initial prompt and current CV                                                   | Public; student explicitly requested portfolio                                                       |
| KBTU education                                                     | CV introduction and prompt                                                      | Public; do not invent dates or degree completion                                                     |
| Major                                                              | Prompt: Computer Science; CV journal: Computer Systems and Software Engineering | Resolved by student and private university transcript: Computer Systems and Software (CSS)           |
| Previous high school                                               | Not found in current CV/site source                                             | Omitted until student supplies approved wording; required-content gap                                |
| Completed subjects                                                 | Not established by current sources                                              | Omitted as completed; selected learning is labeled accurately                                        |
| Learning interests                                                 | CV /now: TypeScript/backend, architecture, LLMs/LoRA                            | Public, as interests rather than completed qualifications                                            |
| Achievements / hobbies / extracurriculars                          | No substantiated detail beyond learning/projects                                | Missing; student input requested, no invented awards                                                 |
| Teaching and mentoring                                             | Not found in inspected current CV sources                                       | Omitted until supplied and verified                                                                  |
| Future plans                                                       | Current learning direction verified in journal                                  | Student approved future interests: backend engineering, AI and speech technology                     |
| Contact                                                            | CV links to GitHub and LinkedIn                                                 | Public profile links only; no phone/address or unnecessary email                                     |
| Student ID / group                                                 | User request, required submission metadata                                      | Repository/report metadata only; omit from website                                                   |
| Grades, documents, private photos, home address, phone             | Unnecessary / prohibited by guide                                               | Omitted, never copied into inventory or history                                                      |
| Reviewer account/hash, sessions, throttle state, protected content | Future external configuration                                                   | Private, outside Git and direct HTTP access (see T3 hosting fallback); no actual credentials created |

## Project verification and disposition

| Project                | Verified description/link                                                                                                 | Decision                                                                                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Barii                  | https://github.com/abnzrdev/barii and https://abnzrdev.github.io/barii/; offline EPUB/TXT reading workspace, Flutter/Dart | Include concise sourced paraphrase and HTTPS source link; no copied implementation/assets                                                                                                  |
| Minigames              | https://github.com/abnzrdev/minigames/tree/story-4; TypeScript/Firebase discovery app with tests and hooks                | Include as learning/engineering project; distinguish branch implementation from sparse main                                                                                                |
| ZealRN                 | CV points to https://zealrn.github.io/; https://github.com/zealrn/zealrn.github.io identifies official product site       | Site source confirms offline docs, linked notes and code experiments. Candidate project link; no unverified personal role/impact claims. Verify destination in real browser before release |
| SATvance               | No verified description/link in inspected CV and account repository list                                                  | Omit pending evidence                                                                                                                                                                      |
| EnglishVance           | No verified description/link in inspected CV and account repository list                                                  | Omit pending evidence                                                                                                                                                                      |
| SmartMotion            | Not verified; do not equate to differently named rehabilitation work                                                      | Omit pending evidence                                                                                                                                                                      |
| English–Kazakh utility | CV /kbtu describes a prototype; public page explicitly says app source is private                                         | Optional candidate, describe as prototype only; never publish private source or recordings                                                                                                 |

Repository names alone are not proof of authorship or project outcomes. Do not turn product marketing or employer names into unsupported claims about personal contributions, users, revenue or impact.

## Sources and source revisions

- https://abnzrdev.github.io/cv/ and /now/; source https://github.com/abnzrdev/cv/tree/gh-pages at 314ff1622723efab136ca3f3df76130940abe0cf.
- https://github.com/abnzrdev/minigames/tree/story-4 at 6cb8bc0b41453bee747e5d1c760b8150ac45faf6. Inspected package.json and .husky hooks: Conventional Commits, lint/format pre-commit and build/test pre-push patterns. No code copied.
- https://github.com/abnzrdev/barii README and repository metadata; public description and licensing inspected. No reader source reused.
- GitHub public account repository list inspected for requested project names. Absence from that list does not prove a project does not exist.
- Supplied initial prompt and official PDFs/ZIP. The exact initial prompt is preserved locally and in docs/evidence/initial-prompt.md; the course PDFs are references, not redistributed assets.

## Asset ownership, permissions and licenses

No photos, certificates, project screenshots, external fonts or icons are copied into this project. The design will start with system serif/sans fonts, text links and original simple icons if needed. Their labels and meaning must not depend on an icon alone. No private photo becomes safe merely because authentication exists; use non-sensitive demonstration content only.

Any later asset requires an entry in LICENSES.md with source, owner, license, purpose and permission evidence. Public availability is not permission to republish. Obtain explicit consent before publishing another person's image, name or story. No such consent is currently supplied. Original wireframes/diagrams will be generated for this assignment; external design skills provide guidance, not copied components.

## Ethical and privacy risks

| Risk                  | Control                                                                                    | Residual / review                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Oversharing           | Professional links only; exclude identifiers from website and private information from Git | Public repository student metadata is required by assessment                                                     |
| Copyright             | No borrowed visual assets or code; attribution register before additions                   | Recheck any later project preview rights                                                                         |
| False claims          | Provenance/status fields and conservative paraphrases; student review                      | Approved school, selected subjects and SmartMotion placement now have provenance; event specifics remain unknown |
| AI bias               | Neutral first-person text; no inferred nationality, traits or exaggerated expertise        | Student owns final content and should edit tone                                                                  |
| Translation error     | Separate locale drafts and side-by-side inventory                                          | Human Kazakh/Russian review pending; do not claim native verification                                            |
| Account compromise    | External hash/config/state, least privilege, no credentials in history or evidence         | Hosting compatibility and live security checks pending                                                           |
| External destinations | HTTPS source links, label purpose, avoid embedding tracking media                          | Third-party policies and availability can change                                                                 |

## Contact and data policy

Use https://github.com/abnzrdev and https://www.linkedin.com/in/abnzrdev/ as professional contact methods. No contact form, analytics or tracking embeds. Planned storage: optional language/theme preference, essential PHP session cookie only for reviewer authentication, short-lived rate-limit records outside direct HTTP access using the T3 hosting boundary. Do not log submitted passwords, raw session IDs or CSRF tokens. Document actual retention after implementation, not guessed retention claims.

## Student clarification and private-source handling

On 2026-12-06 the student confirmed the major as Computer Systems and Software (CSS), supplied two private transcripts for school/subject identification, approved SmartMotion third place and interests in NLP research, competitive programming, software development, philosophy and language learning, and specified future interests in backend engineering, AI and speech technology. Teaching and mentoring are explicitly excluded. This supersedes the initial prompt's request to include them.

The high-school transcript is scanned: its institutional header was visually inspected. The university transcript supplied the major and completed subject names. Neither PDF, full extraction, private image, grades, GPA nor private identifiers is copied to this repository, evidence, assets or Git history. Public provenance identifies source class and inspection date only; it does not reveal private storage paths. Selected subject titles are intentionally limited and translated separately. No course syllabus or learning outcome is inferred from a title.

Kazakh and Russian translations still require human review, including institutional name treatment; keep the official school name in Latin script. Research interest does not imply publications. SmartMotion placement is student-attested, without a claimed independent award record. SATvance/EnglishVance and a SmartMotion URL remain omitted absent verification. No further personal-content blocker remains for the proposed scope, but final content review is still required.

## CR-01 — Amharic after Checkpoint 1

Stakeholder requested complete Amharic on 2026-12-06 after approving Checkpoint 1. Preserve every existing requirement ID and mandatory grading marker; add FR-15, NFR-11, US-13 and AC-13. The live baseline now has 15 FR, 11 NFR, 13 US and 13 AC. Include am.json, lang="am" and data-testid="lang-am" throughout public/authentication/validation/metadata; UTF-8 and locally hosted licensed Ethiopic fonts. Student will personally review Amharic; fluency review is pending. Iteration 1 adds public Amharic, iteration 2 verifies all four languages including authentication, responsiveness and font rendering. The original Checkpoint 1 report remains historical. T4–T6 are approved; stop at Checkpoint 2 before T7 or deployment.

## Live content after T4–T6

The four src/content locale dictionaries are now the independently editable live source, including UI, metadata and auth/validation text. src/content/profile.json holds project/contact facts separately from rendering logic. docs/content retains inventory and provenance; its eight-section paragraphs are planning summaries rather than unused production keys. The two actual technical demonstration case studies and their four translations are outside Git in the private local directory; their public-source subjects are Barii local-first trade-offs and Minigames engineering gates, with no invented measurements or private reader data. Only schema examples, not actual protected text, appear in setup documentation. Noto Sans Ethiopic is self-hosted under OFL; visitors make no font-CDN request. Human translation approval remains pending. LinkedIn blocks automated probes (HTTP 999); project/GitHub URLs returned HTTP 200.

## CR-02 - current content and privacy snapshot

The school and nine subject titles are student-approved and previously checked against private transcripts; only names are public. Course descriptions are general educational summaries, not official KBTU syllabus claims. Hobbies and SmartMotion third place are student-attested. Teaching, mentoring, grades, private transcripts and sensitive photos remain excluded.

All eight sections, locale dictionaries and reviewer messages are implemented locally. Local tests verify authentication and protected content; production private-directory and HTTPS checks remain pending. The public policy describes locale cookie, local theme preference and reviewer session/rate limits. No analytics or third-party asset requests were detected by the regression test.

Current public projects: Barii, Minigames, Limmud, Alchemist's Cauldron, ZLearn / ZealRN, Patch75, SmartMotion, English-Kazakh Speech Research. SmartMotion award is student-attested; the speech research link is an information page, not a public processing service. Only three genuine project captures are used, with no invented placeholder images. No unpublished recordings or case-study files are copied. See inventory.json and LICENSES.md for provenance. Human language, asset permission, live-link and visual checks remain open.

## CR-03 - project curation

Stakeholder requested removal of Minigames and Alchemist's Cauldron from public selected projects, a minimal two-column desktop project layout with one column on mobile, and SmartMotion award evidence. FR-19 and AC-17 now specify six projects; stable IDs retained. The earlier eight-project results remain historical. No authorization or production hosting logic was changed. See docs/evidence/change-03-curation.md. Earlier CR-02 project counts and results are historical.

## CR-03 link and Limmud image correction

Public project destination correction within CR-03: four confirmed public source repositories (Barii, Limmud, ZealRN desktop, Patch75) are primary links. Separate project website links are included only after successful local HTTP probes. SmartMotion links to the official KBTU award announcement; the demo is optional after a successful probe. Speech research uses the public information page or its verified public HTML source, never private processing code. See t7-project-link-probes.json for actual HTTP results. HTTP status is not proof of full functionality. Limmud uses the student-supplied screenshot; the third-party playback frame alone was masked, with no invented application features. Other UI elements remain from the actual capture. Full SmartMotion certificate remains unchanged. Human rights/fluency review remains outstanding.

## T8 hosted boundary

The student deployed the public source and configured a denied private directory on InfinityFree. Dummy-path denial was checked before real configuration was uploaded. Actual credentials and private case studies remain excluded from Git; further hosted direct-path and logout checks are pending. The student authorized full award certificate publication, but course permission for this document is unverified. Earlier no-hosting statements describe their original review stage.

## Final language review — 2026-12-06

English and Amharic content was personally reviewed by the student. Kazakh and Russian passed automated completeness and rendering checks; linguistic accuracy still requires review by fluent speakers. This supersedes earlier pending English/Amharic review statements.
