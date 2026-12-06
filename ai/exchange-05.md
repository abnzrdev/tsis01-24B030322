---
id: 5
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: refactoring
---

## Prompt summary

Revise the existing project presentation and preserve the T7 branch without Codex.

## Exact prompt

@Web search alright codex is off broooooooooooooooooo we have to edit those things with and I need the whole certificate okay so lets go lets edit using the same t7 branch and lets merge what the heck are you doing

@Web search I didn't run the curate ps do I have to ffirst tellme

## Complete response

**Yes, run the curate script first — but we need to use the full certificate instead of the cropped version.**

We will continue entirely through PowerShell. No Codex needed, no new branch.

The order is:

1. Include the full SmartMotion certificate.
2. Remove Minigames and Alchemist's Cauldron.
3. Apply the minimalist project layout.
4. Run the regression tests.
5. Commit, push and merge `task/07-agentic-review`.

### Step 1 — Download the corrected script

**[Download t7-curate-full.ps1]**

This revised script contains your **entire original certificate (1456 × 1089)**, without cropping or alteration. You do not need to download the certificate separately.

**Do not run the previous curate script.**

### Step 2 — Execute the corrected script

Stop the development server with Ctrl+C if it is running. Then execute:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$HOME\Downloads\t7-curate-full.ps1"
```

It automatically handles:

- Six selected projects instead of eight.
- Minimalist project layout.
- Full SmartMotion certificate.
- Four-language descriptions.
- Updated requirements and documentation.
- All 117 regression tests.

### Step 3 — Commit and merge

Once the script reports `SUCCESS`, we will commit and push the existing T7 branch and merge after GitHub's required CI checks pass.

**Just execute Step 2 now and send me the output.** I've verified the embedded certificate matches your original file exactly and checked the JavaScript syntax. Local execution remains to be verified.

## Output used

The corrected PowerShell curation patch and existing code architecture.

## Problems found

Overcrowded eight-project portfolio and cropped award evidence not matching the student request.

## Changes made

Refactored project layout and content data, keeping six projects and stable IDs. Updated tests and documentation.

## Verification sources

Commit 4b531bc; docs/evidence/change-03-curation.md; docs/evidence/cr03-browser-results.json (117 passed); PR #7.

## Archive boundary

This records the actual user message and visible assistant response from the project conversation, with UI formatting rendered as Markdown. It does not claim to reproduce hidden reasoning, connector internals, or a full raw Codex session export. The downloadable script was delivered as a separate conversation artifact; its original filename is preserved, not an invented web URL. The committed output provides implementation evidence.
