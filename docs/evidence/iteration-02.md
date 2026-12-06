# Iteration 2 — actual changes from iteration 1

Started 2026-12-06 after merging T4/PR #4 into main. T5 uses task/05-multilingual-accessibility from updated main. Authentication and final security regression continue in T6 from the subsequently updated main.

Actual T5 changes: full local WOFF2 Ethiopic fonts replace TTF (about 75% smaller), full native Amharic language label with explicit Ethiopic font, semantic control-border color passes 3:1, fast tokenized hero entrance and one-time scroll feedback, spatial motion disabled for reduced motion, pointer-only press feedback and keyboard transition suppression. Ready reveal markers never hide content, so script/observer failure leaves it readable. Human translation review is still pending, including the student's requested personal Amharic review.

The new tests first failed on the low-contrast control, absent compressed font and missing motion; t5-initial-red.log preserves those failures. After fixes, 27 browser tests passed across all four locales, covering persistence, metadata, section preservation, blocked storage, keyboard focus, 375/768/1440 layout, both-theme text/control contrast, reduced motion, local Ethiopic font loading, missing assets and JavaScript errors. Logs: t5-browser-tests.log. The initial source snapshot and screenshots remain preserved unchanged in iteration-01.md.

T6 will append its actual source SHA, auth/security results and final screenshots. No second-person manual test or teacher approval is invented.

T6 now implements real external reviewer authentication, server-side authorization and fail-closed private storage. Final regression: 81 browser tests, 10 Node tests and 12 hook probes; 14 final screenshots and visual metrics are archived. The external URL ledger honestly retains one LinkedIn HTTP 999 failure. The final source commit and required CI run are linked in checkpoint-02.md. No human translation review or hosted verification is inferred.
