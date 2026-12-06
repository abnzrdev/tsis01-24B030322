# Deployment and launch

## Hosting platform and public URL

InfinityFree PHP hosting: https://24b030322.freedev.app/ (HTTPS).

Launch date: 2026-12-06 (UTC+5). The deployed public source tree was archived from commit `5ad3d30fd7e02f5ec74afb7a3248f905921ef952`; PR #7 was merged into main at `332ae63dc64869caa7a58b6081b3c464e3263ee8` after both push and PR quality workflows passed. The production archive was uploaded to `/htdocs` and File Manager reported 27 extracted files. Development tools, Git history and reviewer credentials were not included in that archive.

## Hosted checks and evidence

| Check                                                                                    | Observed result                                                                                                               | Evidence                                                                                                |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Four public language versions over HTTPS                                                 | Student reported all four opened successfully                                                                                 | T8 conversation; English/Kazakh/Russian live tabs inspected                                             |
| Public security control file                                                             | Student confirmed it opened                                                                                                   | `docs/evidence/t8-hosted-observations.md`                                                               |
| Five dummy private configuration, case-study, session, state and backup paths            | Student confirmed access denied; browser tabs showed InfinityFree 403 pages                                                   | `docs/evidence/t8-hosted-observations.md`                                                               |
| Reviewer configuration                                                                   | Private JSON files uploaded; host-only PHP path configuration saved                                                           | `docs/evidence/t8-hosted-observations.md`                                                               |
| Reviewer login                                                                           | Initially unavailable; form observed after saving configuration; student reported successful login after cleaning dummy files | `docs/evidence/screenshots/t8-auth-initial-unavailable.webp`; `docs/evidence/t8-hosted-observations.md` |
| Hosted logout, post-logout access denial, cookie attributes and real private path denial | Further verification pending                                                                                                  | Do not infer from local tests                                                                           |

The local 117 browser tests and 10 Node tests passed before deployment; these are not hosted browser results. GitHub CI runs 28 and 29 passed for the deployed source commit.

## Security and private data

The host uses a denied `/htdocs/private/` directory with an additional local `.htaccess`. `config.local.php` returns the directory path; it is a host-only ignored file. Real configuration, password hash, case-study JSON, session files and login-state records must never enter Git. The private directory denial was tested with dummy content before real configuration was uploaded. Plaintext test credentials are kept locally and supplied only through the official submission form. The operator must recheck actual private paths, HTTPS/session behavior and logout before final release. No raw credential, session identifier, protected page content or private file is published as evidence.

## Release and limitations

The intended release tag is `v1.0`. Its final commit must include the five submission files and updated metadata. The tag and Microsoft Forms submission are not yet complete at the time of this record. Formal teacher supervision, Kazakh/Russian fluency review, LinkedIn manual verification and the official award article's automated reachability remain unverified. The certificate is student-authorized public award evidence; whether the course permits publishing this document requires teacher clarification.

## Final hosted public regression

On 2026-12-06 at 22:04 UTC+5, the student ran the hosted browser check. All eight public-page cases passed: EN, KK, RU and AM at 1366×768 and 375×812. The recorded checks cover HTTPS, HTML lang, title, UTF-8, viewport, language markers, section markers, image loading and alt text, no horizontal overflow, secure assets and no browser errors. Eight screenshots and the structured result are stored in `docs/evidence/`. This does not establish independent-person testing, translation fluency or authenticated logout/security behavior.

English and Amharic content was personally reviewed by the student. Kazakh and Russian passed automated completeness and rendering checks; linguistic accuracy still requires review by fluent speakers.

## Independent peer usability check

On 2026-12-06, an independent peer (initial K.) was asked to open the deployed portfolio on a phone, switch languages, explore projects, open a course description and try dark mode. At 22:33, the peer replied, “I did everything, no difficulties, nth is broken”. At 22:35, the peer described the color scheme as “Amazing 🔥”. Result: PASS (one aggregate, peer-reported usability check). Exact phone model and browser were not supplied. This is not an independent security audit, a fluent-speaker translation review or a per-link technical verification.

Evidence: `docs/evidence/screenshots/peer-test-request.png`, `docs/evidence/screenshots/peer-test-feedback.png` and `docs/evidence/screenshots/peer-test-color.png`. Only the relevant message bubbles are retained; the original screenshots remain private.
