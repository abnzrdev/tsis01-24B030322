# TSIS 01 — Abenezer Alemayehu Lemma

KBTU Computer Systems and Software (CSS) portfolio. Student 24B030322, group Thu, 14 - 17.

Public repository: https://github.com/abnzrdev/tsis01-24B030322

## Scope

T1–T3 preparation only. No website implementation before Checkpoint 1 approval. No deployment, release or form submission yet. Future-stage documents are template stubs, not completion evidence.

## How to run

Node 24, npm and PHP 8.3+ on PATH or PHP_BINARY. Run `npm ci` to install tooling and Husky. This workstation also has verified portable PHP at ../../work/php, outside Git.

- `npm run dev`: PHP server at http://127.0.0.1:8080; needs T4 website files.
- `npm run build`: Dart Sass to src/assets/css; no website SCSS before approval.
- `npm run lint`: ESLint, Stylelint, PHP syntax, tokens and dependency policy.
- `npm run format` / `npm run format:check`: supported files only; PHP and verbatim evidence excluded.
- `npm test`: assert-based tooling tests.
- `npm run test:e2e`: Playwright, with website tests added during T4–T6.
- `npm run validate`: preparation schemas and requirements; not final submission certification.
- `npm run scan:secrets`: limited local patterns; CI adds full-history Gitleaks.
- `npm run check`: lint, formatting, build, unit tests and preparation schemas.

No runtime packages are approved. approved-dependencies.json lists permitted development packages, package-lock.json locks versions.

## Repository map

src/ is the future deployment root. styles/, scripts/ and tests/ stay outside it. docs/ contains assessment working sources and evidence, ai/ genuine exchanges, submission/ final exports after verification. AGENTS.md specifies conventions and acceptance criteria; .husky/ enforces commit and push checks; .github/workflows/quality.yml runs CI.

Official deadline: 6 December 2026, 23:59 UTC+5. The supplied PDFs and ZIP were read before changes. Official formatting and privacy rules take priority over conflicting assumptions. Teacher supervision and manual user testing remain pending until actually performed.

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.

## CR-01 — Amharic after Checkpoint 1

Stakeholder requested complete Amharic on 2026-12-06 after approving Checkpoint 1. Preserve every existing requirement ID and mandatory grading marker; add FR-15, NFR-11, US-13 and AC-13. The live baseline now has 15 FR, 11 NFR, 13 US and 13 AC. Include am.json, lang="am" and data-testid="lang-am" throughout public/authentication/validation/metadata; UTF-8 and locally hosted licensed Ethiopic fonts. Student will personally review Amharic; fluency review is pending. Iteration 1 adds public Amharic, iteration 2 verifies all four languages including authentication, responsiveness and font rendering. The original Checkpoint 1 report remains historical. T4–T6 are approved; stop at Checkpoint 2 before T7 or deployment.
