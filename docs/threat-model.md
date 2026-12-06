# Threat model — proposed reviewer authentication

Assets: reviewer credential hash, protected case-study text, authenticated session, CSRF token and private throttle/session state. Public portfolio and Git are explicitly untrusted/public boundaries. No sensitive photos/documents are needed. Actors: unauthenticated visitor, abusive remote client, authorized reviewer, site owner and shared-host operator. Shared-host compromise cannot be solved by application access control.

| Threat                        | Entry / failure                                      | Controls to implement                                                                                | Verification required                                                 |
| ----------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Unauthorized access           | Direct reviewer.php or private JSON request          | Guard every endpoint, deny by default, external private data, no-store                               | Unauthenticated and forged-session requests disclose no content       |
| Brute force                   | Repeated POST login across sessions/IPs              | Account-wide plus keyed-peer file counters, flock, bounded 5/15min attempts                          | Cross-session throttling, concurrent attempts, storage-failure denial |
| Credential exposure           | Git, config download, logs or evidence               | Hash only, config outside Git, private path, no request-body logs                                    | Full-history scan and direct-path/config-backup probes                |
| Session fixation              | Supplied URL/cookie session ID                       | Strict cookies-only sessions, regenerate after login before auth flag                                | Pre/post ID changes and old-ID access denied                          |
| Session hijacking             | Cookie theft or replay                               | HTTPS Secure/HttpOnly/SameSite, 15min idle and 1h absolute expiry                                    | Cookie attributes, expired/replayed session denial, no token leakage  |
| XSS                           | Personal dictionaries, query, login messages         | Escape all text/attributes; no raw innerHTML, restrictive CSP without inline scripts                 | Injection strings render as text; no script execution                 |
| CSRF                          | Cross-site login or logout POST                      | Independent random token, hash_equals, POST-only state changes                                       | Missing/wrong token and GET logout rejected                           |
| Direct restricted files       | JSON, backups, session and throttle files in htdocs  | Prefer outside root locally; host deny directory with no indexes, no symlinks                        | Actual hosted requests to every private type return no content        |
| Hosting misconfiguration      | Ignored .htaccess, PHP errors, writable unsafe paths | Fail closed, validate config/state, errors hidden in production, auth disabled until host tests pass | Missing config, denied state writes and bypass probes                 |
| Resource exhaustion / lockout | Many peers or global account limit                   | Short locking, bounded fields, bucket expiry/pruning, no costly verification before throttle         | Parallel requests, storage growth and recovery checks                 |

Residual risks: account-wide throttling allows temporary reviewer denial of service; shared-IP limits may affect legitimate reviewers; hosting administrator can inspect files; stolen active session may work until invalidated/expired. These are documented limits, not excuses to skip controls. Use non-sensitive demo content only. Hosting uncertainty leaves authentication disabled until verified; no cosmetic login is accepted.

References inspected 2026-12-06:

- https://www.php.net/manual/en/features.session.security.management.php — strict mode, rotation, timestamp expiry and lock handling.
- https://www.php.net/manual/en/session.security.ini.php — cookie and transport settings.
- https://forum.infinityfree.com/t/how-do-i-edit-chmod-permissions/83701 — administrator documents htdocs-only PHP access.

Local implementation and executed security evidence now exist. See docs/04_testing.md, tests.csv and auth.spec.js. Production hosting/TLS denial tests remain pending; no deployed security success is claimed.

## Actual verification additions

T-15/24 deny unauthorized/direct files; T-16 exercises real four-language login and private content; T-18 verifies rotation/old-ID rejection; T-19 rejects CSRF; T-20 proves persistent account/peer limits and window recovery; T-21 checks idle/absolute expiry; T-22 enforces protected POST logout; T-23/30 fail closed on missing/corrupt config or state failures; T-25 escapes private text; T-26 rejects malformed/scalar/oversized fields; T-27 switches all four authorized locales at mobile width; T-28 checks production cookie policy/HTTP refusal through actual PHP; T-29 uses parallel PHP processes to verify shared file locking. The PHP development server is single-worker, so the concurrency assertion deliberately uses independent processes rather than mislabeling sequential network handling.
