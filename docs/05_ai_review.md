# AI workflow and agentic review

## Context and evidence

Student conditionally authorized T7 after T6. Codex reported loading both design skills and finishing preliminary security/content reviews; it stopped at its usage limit after creating the failing-first test file. Raw independent subagent findings are not available here. The student then executed ChatGPT-generated local PowerShell patches, verified each output and reported genuine failures and passes. Review decisions below refer to that observed exchange, not teacher supervision.

| ID   | Suggestion                                                                                     | Decision                        | Reason                                                                               | Evidence                                                                                 |
| ---- | ---------------------------------------------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| R-01 | Compact tokenized hero and approved local portrait                                             | Accepted / executed             | Initial viewport overflow and missing image                                          | T-40; 16 passing cases                                                                   |
| R-02 | Skippable localized typewriter with static accessible copy                                     | Accepted / executed             | Preserve text and avoid layout shift                                                 | T-42/T-43; full regression                                                               |
| R-03 | Native course details plus reusable modal                                                      | Accepted / executed             | Progressive enhancement and keyboard access                                          | T-41/T-44                                                                                |
| R-04 | Initial multilingual patch with literal non-English input                                      | Corrected / executed            | PowerShell pipeline corrupted strings; use Unicode escapes and verify round trip     | Failed locale validator then 10 Node and 24 browser passes                               |
| R-05 | Initial asynchronous modal cleanup                                                             | Corrected / executed            | Intermittent stale course title/content; use synchronous close and focus restoration | Four T-41 failures, then 12 repeated and 32 regression passes                            |
| R-06 | Reuse the older Melha screenshot as Limmud illustration (candidate asset considered in review) | Rejected by AI review; not used | Wrong product identity; public evidence must be truthful                             | Codex review message; CV screenshot register; profile.json contains no Limmud screenshot |
| R-07 | Strengthen natural animation completion and compressed-code regression assertions              | Accepted / executed             | Prevent false positive and account for new modules                                   | quality.spec.js, t7.spec.js; 117-pass run                                                |

R-06 is an agent-rejected asset candidate, not a fabricated teacher/student decision. Student should confirm whether this satisfies the course's rejected-suggestion requirement; raw review exports remain required.

## Remaining limitations

At the T7 snapshot, human translation review, independent-person testing, visual sign-off, rights/metadata verification and production security were pending. Automated assertions do not establish complete WCAG compliance or safe hosted authentication. No teacher meeting or AI exchange export is invented. The final submission must include genuine AI interaction evidence.

## T7 final review and T8 evidence

The incorrect older Melha image candidate remains rejected; the final Limmud image is a student-supplied actual Limmud screenshot with third-party footage masked, in commit `5ad3d30`. Both final CI workflows passed and PR #7 merged. Student explicitly rejected the cropped SmartMotion certificate and requested the complete original (CR-03). That is an additional actual rejected AI output, not teacher approval. The student reported hosted login success after deployment troubleshooting. See ai/exchange-04.md through ai/exchange-07.md for visible conversation evidence. These are not complete raw tool-session exports. Human and teacher verification remain pending.

## Final public verification

On 2026-12-06 at 22:04 UTC+5, the student ran the hosted browser check. All eight public-page cases passed: EN, KK, RU and AM at 1366×768 and 375×812. The recorded checks cover HTTPS, HTML lang, title, UTF-8, viewport, language markers, section markers, image loading and alt text, no horizontal overflow, secure assets and no browser errors. Eight screenshots and the structured result are stored in `docs/evidence/`. This does not establish independent-person testing, translation fluency or authenticated logout/security behavior.

English and Amharic content was personally reviewed by the student. Kazakh and Russian passed automated completeness and rendering checks; linguistic accuracy still requires review by fluent speakers.

## Independent peer review

On 2026-12-06, an independent peer (initial K.) was asked to open the deployed portfolio on a phone, switch languages, explore projects, open a course description and try dark mode. At 22:33, the peer replied, “I did everything, no difficulties, nth is broken”. At 22:35, the peer described the color scheme as “Amazing 🔥”. Result: PASS (one aggregate, peer-reported usability check). Exact phone model and browser were not supplied. This is not an independent security audit, a fluent-speaker translation review or a per-link technical verification.

Evidence: `docs/evidence/screenshots/peer-test-request.png`, `docs/evidence/screenshots/peer-test-feedback.png` and `docs/evidence/screenshots/peer-test-color.png`. Only the relevant message bubbles are retained; the original screenshots remain private. The review is usability feedback, not formal teacher approval or an independent accessibility audit.
