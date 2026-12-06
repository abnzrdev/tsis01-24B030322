---
id: 6
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: review
---

## Prompt summary

Review latest GitHub CI and correct missing Limmud imagery and unreliable project destinations before merging.

## Exact prompt

@Web search check now and give me the thing related to this and I have one problem limmud image is not included so we need that too and they have their own page or they are open source but some links are not working so leets fix that before going to another task

## Complete response

**Both T7 GitHub CI runs have now passed.** PR #7 is still open and has not been merged.

| CI run | Result |
|---|---|
| Quality #26 — Branch push | Passed |
| Quality #27 — Pull request | Passed |

Since you want to correct the project links and add the Limmud image, we should make those changes on the **same T7 branch before merging**. This avoids carrying known issues into T8.

### 1. Correct project links

I inspected the actual GitHub repositories and confirmed their licenses.

| Project | Public source or reference | License |
|---|---|---|
| Barii | https://github.com/abnzrdev/barii | AGPL-3.0 |
| Limmud | https://github.com/abnzrdev/limmud | MIT |
| ZealRN | https://github.com/zealrn/zealrn-desktop | GPL-3.0 |
| Patch75 | https://github.com/abnzrdev/Patch75 | AGPL-3.0 |
| SmartMotion | https://www.kbtu.kz/en/news/5377-kbtu-hosts-annual-inter-university-sdg-impact-hackathon-2026 | Not established |
| Speech Research | https://abnzrdev.github.io/cv/kbtu/ | Private implementation |

I also found **KBTU's official announcement confirming your SmartMotion team's third-place achievement.** We can now reference independent evidence alongside your full certificate.

For the four open-source projects, we will provide separate **Project website** and **View source code** links wherever the website is reachable.

### 2. Limmud screenshot

[View the prepared Limmud screenshot: limmud-workspace.webp]

I used your actual application screenshot, preserving the course outline, player, focus timer and surrounding interface. Only the third-party course footage is masked for publication.

### 3. Apply the final corrections

**[Download t7-fix-links.ps1]**

Stop your local development server and run:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$HOME\Downloads\t7-fix-links.ps1"
```

The script automatically performs the following:

- Check project website availability using HTTP requests
- Correct project links and provide public source alternatives
- Add the Limmud screenshot
- Preserve the full SmartMotion certificate
- Update all four languages
- Run all 117 regression tests
- Update documentation and test evidence
- Capture final project screenshots
- Scan staged files for secrets
- Commit and push to the existing T7 pull request

No Codex. No new branch. No additional pull request.

### 4. Final GitHub status

| Check | Status |
|---|---|
| Previous T7 branch CI | Passed |
| Previous PR #7 CI | Passed |
| Final link and image correction | Next |
| New CI and merge | Pending |

[Open PR #7](https://github.com/abnzrdev/tsis01-24B030322/pull/7) · [GitHub Actions](https://github.com/abnzrdev/tsis01-24B030322/actions)

**Run the script now.** Its JavaScript syntax has been verified, but local execution is still pending. The standalone project websites could not be verified through my web checker, so the script checks their availability from your computer before including their links.

I deliberately left PR #7 unmerged until these corrections are tested.

## Output used

Separate source and project links; student-supplied Limmud image with masked third-party content.

## Problems found

Missing Limmud image and unverified website destinations.

## Changes made

Applied the link/image patch, preserved historical evidence and reran full regression.

## Verification sources

Commit 5ad3d30; docs/evidence/t7-project-link-probes.json; docs/evidence/t7-link-image-regression.json; CI 28/29. The official article probe remained unverified; do not interpret the original AI statement as an independently reverified source here.

## Archive boundary

This records the actual user message and visible assistant response from the project conversation, with UI formatting rendered as Markdown. It does not claim to reproduce hidden reasoning, connector internals, or a full raw Codex session export. Separate delivered script and image are identified by filename; the image is in src/assets/images. Citations are represented by the corresponding human-readable URL.
