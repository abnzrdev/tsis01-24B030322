# CR-01 — stakeholder-requested Amharic support

Date: 2026-12-06, after Checkpoint 1 approval and before website implementation.

Source: student explicitly approved T4–T6 and requested complete Amharic alongside mandatory English, Kazakh and Russian. This is an actual scope change, not a retrospective invented checkpoint.

Add FR-15/NFR-11/US-13/AC-13; preserve FR-01–14, NFR-01–10, US-01–12 and AC-01–12. Baseline totals: 15 FR, 11 NFR, 13 US, 13 AC (52 rows). Update FR-07/08 to cover four languages. Append am to submission.languages while preserving mandatory kk/ru/en and all schema keys.

Impacts: baseline, acceptance criteria, both iteration backlogs, content inventory, architecture/locale allowlist, diagrams/wireframes, font/asset licensing, authentication dictionaries, automated tests and final evidence. UTF-8, am.json, html lang="am" and data-testid="lang-am" required. Use a locally hosted OFL Ethiopic font. Tests must exercise all four languages, not merely inspect key counts. Human Amharic review belongs to the student and remains pending until actually performed.

Checkpoint 1 evidence is preserved unchanged. Current documents supersede its three-language baseline. No approval for T7, deployment, v1.0 or submission was granted.
