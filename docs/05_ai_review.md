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

Human translation review, independent person/manual accessibility testing, visual sign-off, rights/metadata verification and production security are pending. Automated assertions do not establish complete WCAG compliance or safe hosted authentication. No teacher meeting or AI exchange export is invented. The final submission must include genuine AI interaction evidence.
