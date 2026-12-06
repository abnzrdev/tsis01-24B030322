# Testing, security and quality

T6 website testing has not started. No executed website test rows exist in tests.csv. Preparation tooling results below do not count toward the assignment's minimum site tests.

## Preparation verification — 2026-12-06

- `npm run check` passes: ESLint zero warnings, Stylelint configuration, PHP CLI availability, AST token gate, exact dependency allowlist, Prettier, empty pre-implementation Sass build, five Node tooling tests and requirements/submission baseline schemas.
- PHP 8.3.37 is available; zero PHP application files exist, so no website PHP behavior is validated.
- Twelve isolated quality-gate probes met expected results, including actual Husky pre-commit, commit-msg and pre-push rejections. Fixtures are removed in finally cleanup. See evidence/quality-gates-20261206.log and scripts/verify-gates.mjs.
- Tests exposed missing token enforcement for named colors/unitless values and a structural grid false positive. Regression fixtures failed before fixes and pass afterward. These are tooling defects, not website defects.
- Four Mermaid sources parsed/rendered with Mermaid 12.4.1. A semicolon in a sequence message caused a real parse failure and was corrected. Desktop/mobile SVGs rendered using installed Chrome through Playwright and were visually inspected. A downloaded headless browser screenshot timed out; installed Chrome rendered successfully.
- T1 and T2 CI passed before merge. main requires the quality status. Final T3 CI status is recorded in checkpoint-01.md after its checks complete.
- Local secret scanning uses limited patterns; CI additionally scans full history with Gitleaks. Neither guarantees absence of every conceivable secret.

Evidence: preparation-check-20261206.log, quality-gates-20261206.log, wireframe images and diagram sources/renderings under docs/evidence/.

## Pending website checks

All AC-01–AC-12 runtime verification is outstanding until T4–T6. No authentication setup, successful login, secure hosting, responsive implementation, runtime contrast, browser compatibility, manual user testing or deployed checks are claimed. Language/content drafts are not a complete implemented website.

`npm run test:e2e -- --list` was executed after adding the real Playwright configuration: it returned nonzero with “No tests found”, listing zero tests. This accurately records the pre-implementation state. Browser specs will live under tests/e2e after approval; tooling Node tests are kept separate. Evidence: playwright-preimplementation-20261206.log.

## Automated checks

## Manual user testing

## Defects and corrections

## HTTPS, input validation, secrets, authentication, failure handling, backup
