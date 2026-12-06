---
id: 7
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: testing
---

## Prompt summary

Plan hosted access-control tests using harmless files before uploading any real configuration.

## Exact prompt

I opened all of them it worked what is next now

## Complete response

Good. **Your public website is now working in all four languages.** The next step is to enable and verify the hosted reviewer login.

| Task | Status |
|---|---|
| T1–T7 merged | Done |
| Production files deployed | Done |
| English, Kazakh, Russian and Amharic | Done |
| Hosted reviewer authentication | Next |
| Hosted desktop and mobile testing | Pending |
| Final submission documents | Pending |
| Release v1.0 and Microsoft Forms | Pending |

### 1. Verify private directory protection

InfinityFree restricts PHP access outside `htdocs`. Therefore, we need to use a protected directory inside it and verify that visitors cannot download its contents.

We will test with harmless dummy files before uploading any real authentication configuration.

**[Download the security test ZIP: tsis01-security-probe.zip]**

1. Open InfinityFree File Manager.
2. Navigate to `htdocs`.
3. Use **Upload & Unzip**.
4. Select `tsis01-security-probe.zip`.
5. Leave the extraction folder empty.

### 2. Test the security boundary

Open each link in your browser.

| Test | Expected result |
|---|---|
| [Public test file](https://24b030322.freedev.app/security-probe-public.txt) | Opens successfully |
| [Private configuration](https://24b030322.freedev.app/private/config.json) | 403 or 404 |
| [Private case studies](https://24b030322.freedev.app/private/case-studies.json) | 403 or 404 |
| [Session storage](https://24b030322.freedev.app/private/sessions/sess_test) | 403 or 404 |
| [Login state](https://24b030322.freedev.app/private/state/login.json) | 403 or 404 |
| [Backup configuration](https://24b030322.freedev.app/private/config.json.bak) | 403 or 404 |

The public test file should display `TSIS01_PUBLIC_PROBE_OK`. None of the private files should display their contents.

**Do not upload actual credentials yet.**

### 3. Remaining submission files

After authentication verification, we will prepare:

- `01_Report.pdf`
- `02_Source.txt`
- `03_AI_Evidence.pdf`
- `04_Demo.txt`
- `05_presentation.pptx`

Then finalize `submission.json`, create the `v1.0` tag and submit Microsoft Forms.

Your website availability is confirmed by your manual testing. I could not independently retrieve it through my web checker, and hosted authentication remains unverified.

**For now, upload the security test ZIP and tell me the results of the six links.**

## Output used

Harmless positive-control file and five private-path probes.

## Problems found

Hosted access-control boundary needed verification; dummy files later required cleanup.

## Changes made

Student executed the tests before uploading hosted configuration; five browser error tabs were observed.

## Verification sources

docs/evidence/t8-hosted-observations.md; docs/06_deployment.md. Student confirmed public pages and dummy probes, and later reported successful login. Further hosted tests pending.

## Archive boundary

This records the actual user message and visible assistant response from the project conversation, with UI formatting rendered as Markdown. It does not claim to reproduce hidden reasoning, connector internals, or a full raw Codex session export. The dummy archive was delivered as a separate artifact; the original filename is recorded. The assistant response is preserved as visible text rather than raw widget markup.
