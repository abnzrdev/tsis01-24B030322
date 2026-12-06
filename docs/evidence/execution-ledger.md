# Execution ledger — docs/implementation-plan.md

2026-12-06: Checkpoint 1 explicitly approved, T4–T6 authorized; stop at Checkpoint 2. CR-01 records Amharic request before implementation. Existing clean checkout reused on task/04-implementation, consistent with user-required dependent branches.

Preflight: T4 locale renderer feeds T5 preference/accessibility and T6 auth pages; all dictionaries need a matching complete key set including am. Shared header controls must serve public/login/reviewer pages. T6 external content remains outside Git; hosted compatibility stays pending until T8 approval.

Ruling: defer independent T7 code review until its explicit approval gate; T4–T6 still receive executed functional/security tests and visual inspection. A skill's end-of-branch review cannot override the student's stop-before-T7 instruction.

CR-01 test first failed because submission.languages lacked am; baseline/documents/schema updated before website code. Translation fluency and real-person manual testing are not inferred from automated results.

Task 4: public implementation complete at aab5395b961d3e4b96e9488369654c09d4ce60af. Initial browser test RED (404), then 11/11 public browser tests and 6/6 tooling/change tests GREEN. First usable screenshots inspected. Authentication intentionally remains iteration 2/T6 work under the approved plan; no cosmetic login was created. Style/token gates found real formatting and untokenized offset values; fixed in centralized tokens without weakening gates.

Task 5: iteration 2 public refinements. Tests RED on control contrast, WOFF2 and missing entrance/reveal; then 27/27 browser tests GREEN. Same four locale dictionaries and semantic HTML feed the upcoming auth pages. Fonts converted with temporary work/ tooling, no new project dependencies. Human Amharic review remains explicitly pending.

Task 6: authentication first RED on absent endpoint, then real login/security checks passed. Direct-path test exposed PHP CLI-server soft-404 fallback (public HTML, no private disclosure); development router corrected it. Cross-engine run found 75/77 passing, with Firefox response-fragment corruption; raw HTML diagnosis reproduced the missing characters, complete response buffering then passed thirty fresh Firefox contexts. Safe account provisioning and strict test-ledger validation received failing-then-passing checks; public project/contact facts moved into independently editable data. Final full regression/CI and Checkpoint 2 report follow. No T7 agent was invoked.

T6 source committed as 2b78f62763a2ba6be2645e6e46a4fdd7c0e7f4bb. Full final local regression 81/81, Node 10/10 and required branch/PR Linux CI passed, including Gitleaks. Actual external local account additionally passed login, two-case authorization and logout in each locale without saving sensitive responses. Checkpoint 2 evidence is finalized; T7/deployment remain stopped.

## T7 - conditional approval and manual recovery

Codex usage limit interrupted T7 after creating tests/e2e/t7.spec.js; no T7 commit had been published at that point. Student executed ChatGPT-supplied terminal patches on task/07-agentic-review. Actual test outcomes and fixes are recorded in change-02-portfolio.md and t7-browser-results.json. The final local regression passed 117/117. T7 CI, student visual acceptance and deployment approval remain separate gates.

## CR-03 - project curation

Stakeholder requested removal of Minigames and Alchemist's Cauldron from public selected projects, a minimal two-column desktop project layout with one column on mobile, and SmartMotion award evidence. FR-19 and AC-17 now specify six projects; stable IDs retained. The earlier eight-project results remain historical. No authorization or production hosting logic was changed. See docs/evidence/change-03-curation.md. Earlier CR-02 project counts and results are historical.
