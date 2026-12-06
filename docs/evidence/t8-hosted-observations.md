# T8 hosted observations — 2026-12-06

Recorded from the actual student interaction and read-only browser inspection. No credential values, cookies, session identifiers or restricted text are included.

- File Manager initially showed the uploaded production archive only. The student then used Zip & Extract; the UI reported `Extraction complete! 27 files extracted.` The assets, content, includes, PHP pages and .htaccess were present in /htdocs.
- Student: “I opened all of them it worked what is next now”. This is the student's report that all four public language URLs worked, not a separate independent tester's result.
- A dummy security archive was uploaded. Student: “I uploaded and yes it works but before that what is login and those things how can I do that thing”. The five private-probe tabs showed InfinityFree 403 pages; the public probe was opened. The student was instructed to replace dummy configuration with generated private configuration only after the denial check.
- File Manager showed uploaded private configuration and case-study JSON. Initially the host-only config.local.php was 0 bytes. The student supplied a screenshot of the localized unavailable response. After the save, the file was 34 bytes and read-only browser inspection showed a login form, username/password controls and a hidden CSRF field (value deliberately excluded).
- A later request again showed the unavailable response. Dummy files had not all been removed. File Manager then showed that the dummy session file was gone and a real PHP session file existed; its identifier is intentionally excluded. The student was instructed to remove only the dummy state/backup/probe files.
- Student subsequently reported “alright worked but now do I have to include those right the username and password”. This supports hosted login success as a student-reported result. No independent successful login or logout is claimed here.

Pending: actual post-configuration private-path denial, logout and post-logout denial, Kazakh/Russian fluency review and teacher supervision. Record further executed checks separately rather than converting pending checks into passes.

On 2026-12-06 at 22:04 UTC+5, the student ran the hosted browser check. All eight public-page cases passed: EN, KK, RU and AM at 1366×768 and 375×812. The recorded checks cover HTTPS, HTML lang, title, UTF-8, viewport, language markers, section markers, image loading and alt text, no horizontal overflow, secure assets and no browser errors. Eight screenshots and the structured result are stored in `docs/evidence/`. This does not establish independent-person testing, translation fluency or authenticated logout/security behavior.

English and Amharic content was personally reviewed by the student. Kazakh and Russian passed automated completeness and rendering checks; linguistic accuracy still requires review by fluent speakers.

Independent usability testing was subsequently completed. See `docs/evidence/t8-peer-test.md`.
