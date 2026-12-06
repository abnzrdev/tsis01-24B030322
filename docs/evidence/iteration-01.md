# Iteration 1 — first usable public portfolio

Actual date: 2026-12-06. Source snapshot: aab5395b961d3e4b96e9488369654c09d4ce60af on task/04-implementation. CR-01 baseline was committed first as 5e53fb1; the first homepage test then failed with HTTP 404 before implementation (t4-initial-red.log).

Implemented: semantic PHP-rendered public portfolio, all eight content sections, matching complete English/Kazakh/Russian/Amharic public dictionaries and metadata, required language markers, localized course list, professional project links, light/dark semantic tokens, theme preference, server language cookie/query fallback and section-preserving language links with JavaScript. Locally hosted licensed Noto Sans Ethiopic renders Amharic; no visitor requests go to a font CDN.

Executed: 11 public Playwright tests passed, including all four locale pages, 375px overflow checks, grading markers, UTF-8 metadata, no-JavaScript content/language links and malicious/array locale fallback. Full quality check passed with six Node tooling/change-control tests. Screenshots: screenshots/iteration-01-desktop.png, iteration-01-mobile.png and iteration-01-amharic.png, visually inspected. These are actual first-usable output, not regenerated claims about an earlier version.

Actual scope remaining for iteration 2: authentication and restricted external content (reviewer link has no implementation yet), purposeful entrance/reveal effects, wider accessibility/contrast/error/compatibility tests, compressed font assets and final regression/traceability. Human translation review, real-person manual testing and hosted compatibility remain pending. Port 8094 is used because 8080 was already occupied; no unrelated service was stopped.
