# Supervision and review checkpoints

No formal teacher supervision or teacher approval has been supplied. Do not substitute AI review for teacher supervision.

| Official checkpoint      | Status                 | Evidence                                                                                     |
| ------------------------ | ---------------------- | -------------------------------------------------------------------------------------------- |
| 01 Requirements approval | Pending teacher review | T1 baseline available; no teacher attendance/approval claimed                                |
| 02 Design approval       | Pending teacher review | T3 design/UML/wireframes prepared; no teacher approval claimed                               |
| 03 Prototype review      | Pending teacher review | T4–T6 implementation available; no teacher approval claimed                                  |
| 04 Quality review        | Pending teacher review | Local T7 review/fixes and executed tests available; teacher review pending                   |
| 05 Launch review         | Pending teacher review | Student authorized deployment and reported hosted login success; teacher review not supplied |

## User review gates

- Checkpoint 1 after T1–T3: explicitly approved by student on 2026-12-06, with CR-01 Amharic scope change; T4–T6 authorized.
- Checkpoint 2 after T4–T6: conditionally approved by student for T7 CR-02 only. No T8 approval.
- T7 completion review before T8: local regression passed; final visual acceptance and required CI pending.

For each actual supervision event add date/time, teacher or reviewer, reviewed files/SHA, feedback, decisions, changed requirement IDs and follow-up tests. Record missing evidence explicitly; never backfill invented meetings.

## T8 student review

On 2026-12-06 the student requested deployment, uploaded the production ZIP and reported four public languages and a successful hosted login. GitHub PR #7 merged after CI 28 and 29 passed. The official teacher checkpoints remain unverified.

Final student review: English and Amharic personally reviewed; Kazakh and Russian fluency review remains pending. The student supplied the 8/8 hosted browser results. Formal teacher checkpoints are not evidenced.

## Independent peer usability feedback

On 2026-12-06, an independent peer (initial K.) was asked to open the deployed portfolio on a phone, switch languages, explore projects, open a course description and try dark mode. At 22:33, the peer replied, “I did everything, no difficulties, nth is broken”. At 22:35, the peer described the color scheme as “Amazing 🔥”. Result: PASS (one aggregate, peer-reported usability check). Exact phone model and browser were not supplied. This is not an independent security audit, a fluent-speaker translation review or a per-link technical verification.

Evidence: `docs/evidence/screenshots/peer-test-request.png`, `docs/evidence/screenshots/peer-test-feedback.png` and `docs/evidence/screenshots/peer-test-color.png`. Only the relevant message bubbles are retained; the original screenshots remain private.
