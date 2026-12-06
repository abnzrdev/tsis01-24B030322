# Private reviewer setup

Authentication is implemented and locally tested, with one reviewer account and no registration/reset service. Actual credentials, hashes, case studies, session files and throttle records must stay outside Git. Local preferred storage is physically outside src. No sensitive photos/documents are needed or authorized.

## Local review account

This workstation has an actual local-only account and two non-sensitive technical demonstration case studies (Barii and Minigames), translated into en/kk/ru/am, in ../../work/reviewer-private relative to the repository. No account values or protected text are recorded here. Read reviewer-access.txt in that directory locally to sign in; do not paste its contents into public evidence or commit it. Replace the private case-study text after review if desired. Translations, particularly Amharic, remain subject to human review.

PowerShell preview:

```powershell
$env:PORTFOLIO_PRIVATE_DIR = (Resolve-Path '../../work/reviewer-private').Path
npm run build
npm run dev -- 8094
```

Visit http://127.0.0.1:8094/login.php?lang=am (or en/kk/ru). The development command binds only 127.0.0.1 and explicitly enables the loopback-only HTTP exception. Never use PHP's development server for public hosting.

## Provision another local account

```sh
node scripts/create-reviewer.mjs <absolute-private-directory-outside-repository>
```

The tool refuses paths inside the repository, resolves symlinks before writing and refuses to overwrite an existing account. It generates random credentials, pipes the password privately to PHP password_hash, stores only the hash in config.json and writes access details separately to reviewer-access.txt without printing them. It creates sessions/ and state/ and an empty four-language case-studies.json. Populate all four arrays before using the reviewer page; an empty/invalid locale's data produces an unavailable response rather than exposing a fallback.

Safe data-shape example only (replace with your own non-sensitive text outside Git):

```json
{
  "en": [{ "title": "Your title", "body": "Your technical notes" }],
  "kk": [{ "title": "Тақырыбыңыз", "body": "Техникалық жазбаларыңыз" }],
  "ru": [{ "title": "Ваш заголовок", "body": "Ваши технические заметки" }],
  "am": [{ "title": "የእርስዎ ርዕስ", "body": "የእርስዎ ቴክኒካዊ ማስታወሻዎች" }]
}
```

## Enforced behavior

Password verification, bounded scalar fields (username up to 128 characters, password up to 72 bytes), independent CSRF tokens, session regeneration before granting auth, strict cookie-only sessions, HttpOnly/SameSite=Lax and Secure in production HTTPS. Every restricted request checks 15-minute idle and 1-hour absolute expiry. State-changing logout requires POST and CSRF, clears the cookie and server session. Restricted/login responses are no-store. All private text is escaped; no static restricted files are shipped.

Throttle: 5 attempts per 15-minute window, shared account and HMAC-derived peer buckets. Counters use flock-protected file access and survive new sessions; X-Forwarded-For is not trusted. Successful login clears relevant counters. Missing/corrupt config, corrupt counter state or failed writes deny access. Shared-IP/account throttling can temporarily lock out a legitimate reviewer; this is a documented limitation. Stale bucket data is pruned during later allowed attempts rather than by an invented background scheduler. Session authorization expiry is enforced independently of PHP file garbage collection.

## InfinityFree remains gated

No hosting was configured or uploaded. Production code refuses plain HTTP; local HTTP tests do not prove public TLS. InfinityFree's documented htdocs restriction prevents assuming a physical outside-root directory. The candidate fallback requires a manually protected private directory and live proof that config, JSON, session/state and backup paths cannot be downloaded. src/.htaccess supplies baseline denial rules but has not been verified on that host.

Only after approved hosted checks may an operator set http_denial_verified=true in private config for an inside-root directory. This flag is an operator attestation, not an automatic security test; without verified server denial it must remain absent/false and auth stays unavailable. Never upload reviewer-access.txt, transcripts or private photographs. If environment variables are unavailable, a manually supplied ignored src/config.local.php may return only the private directory path; the hash/account data remains in private config.json behind the verified boundary. Do not commit that local file.

The setup helper intentionally provisions only physical outside-repository local storage. It does not enable the hosted fallback or deploy anything. If the host cannot meet the boundary, HTTPS/session/state requirements, disable optional authentication and record an approved requirements change. No production compatibility success is claimed before T8.

## T8 deployment update

Hosted private setup was attempted after dummy-file denial checks; the student reported successful reviewer login. The host-only config.local.php returns the private directory path. The earlier gated section describes the predeployment state. Verify actual private-path denial, logout, cookie behavior and mobile before final release. Never upload or commit reviewer-access.txt.

## T8 review update

The student reported successful hosted reviewer login. Public browser checks passed 8/8. Hosted logout and post-configuration private-path checks remain unverified. English and Amharic content was personally reviewed by the student. Kazakh and Russian passed automated completeness and rendering checks; linguistic accuracy still requires review by fluent speakers.
