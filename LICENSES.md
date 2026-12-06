# Sources, ownership and licenses

## Noto Sans Ethiopic — added for CR-01

Owner: The Noto Project Authors / Google. Source: https://github.com/google/fonts/tree/main/ofl/notosansethiopic and the official Google Fonts CSS at https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;600;700&display=swap. Font files are served locally from src/assets/fonts; no visitor request is sent to Google Fonts. License: SIL Open Font License 1.1, complete text retained in src/assets/fonts/OFL.txt. Original favicon and monogram are text/SVG created for this project; they are not borrowed assets.

Iteration 2 converts the full original regular/bold TTFs to WOFF2 using FontTools 4.69.1 and Brotli 1.2.1 as temporary development tools outside the repository. No glyphs were removed: 730,680 original bytes become 181,640 WOFF2 bytes. Those Python packages are not website dependencies and are not uploaded. The original favicon's two palette literals are intrinsic artwork values, not an image replacement for layout; all reusable component styling remains tokenized SCSS.

No third-party website code, photographs, certificates, project images, font files or icon packages have been reused. Project source licensing is not yet assigned by the student; do not imply a broad license grant for personal content or third-party references.

| Item                                             | Source                                             | Owner                                          | License / permission and use                                                                                                          |
| ------------------------------------------------ | -------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Course structural baseline                       | Supplied tsis01-template 1.zip                     | Course author / KBTU                           | No license supplied; used as the course-provided structural template for this assignment only                                         |
| Assignment constraints                           | Supplied lecture and submission guide PDFs         | Course author / KBTU                           | Reference only; PDFs not redistributed                                                                                                |
| Personal fact references                         | https://abnzrdev.github.io/cv/                     | Abenezer Alemayehu Lemma                       | Student explicitly authorized inspection and personal portfolio content preparation; facts paraphrased, layout/code/assets not copied |
| Barii reference                                  | https://github.com/abnzrdev/barii                  | Repository authors                             | Repository reports AGPL-3.0; no code/assets reused, only factual description and link                                                 |
| Minigames conventions                            | https://github.com/abnzrdev/minigames/tree/story-4 | Repository contributors                        | No license established in inspected branch; workflow patterns studied, no project implementation copied                               |
| ZealRN candidate reference                       | https://github.com/zealrn/zealrn.github.io         | ZealRN contributors                            | Reference link only; contribution/asset permissions unresolved                                                                        |
| emil-design-eng guidance                         | https://github.com/emilkowalski/skills             | Emil Kowalski and contributors                 | MIT repository; installed as development guidance outside project, no bundled UI code                                                 |
| better-ui guidance                               | https://github.com/jakubkrehel/skills              | Jakub Krehel and contributors                  | MIT (copyright 2026 Jakub Krehel) verified from repository LICENSE; guidance installed outside project, no bundled UI code            |
| New assignment documentation and future diagrams | This repository                                    | Student-directed work assisted by OpenAI Codex | Original assignment material; student must review and explain it                                                                      |
| Development packages                             | package-lock.json / installed package metadata     | Respective package authors                     | Development use only; package licenses remain with authors; no packages shipped to hosting                                            |

Before adding any asset, record its exact source URL, creator, license/version, permission evidence if needed and deployed path. Permission for third-party people/photos is not currently supplied.

Mermaid 12.4.1 (MIT, Mermaid contributors) rendered the original diagram sources into the SVG/PNG evidence files. Mermaid is a temporary rendering tool loaded from its documented jsDelivr distribution; it is not a website runtime dependency. System fonts are referenced through platform font names; no font files are redistributed.

## CR-02 - current public asset register

The no-image statements above describe the earlier baseline. Stakeholder requested reuse of approved assets from the personal CV; that does not establish an independent third-party license.

| Deployed file         | Source                                                                             | Owner/provenance and permission status                                                           |
| --------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| portrait.png          | https://github.com/abnzrdev/cv/blob/gh-pages/images/github-avatar.png              | Student portrait; student requested reuse. Photographer/license not independently established.   |
| barii-reader.webp     | https://github.com/abnzrdev/cv/blob/gh-pages/images/projects/barii-reader.webp     | CV asset register: existing reader capture cropped from release assets; student requested reuse. |
| zlearn-workspace.png  | https://github.com/abnzrdev/cv/blob/gh-pages/images/projects/zlearn-workspace.png  | CV register: ZealRN contributor asset; third-party rights require confirmation.                  |
| patch75-workspace.png | https://github.com/abnzrdev/cv/blob/gh-pages/images/projects/patch75-workspace.png | CV register: abnzrdev/Patch75 documentation capture; student requested reuse.                    |

No license grant is invented. Review image content, metadata and permissions before public release. No Melha image is attributed to Limmud.

## CR-03 - additional asset provenance

Full SmartMotion certificate: supplied by the student, who explicitly requested publication of the complete image, including the issuer signature and logos. No cropping or alteration. The date is November 29, 2026, as printed on the original. No claim about SmartMotion functionality beyond the supplied evidence. Optional Limmud/speech images are student-reviewed captures; use neutral sample data, no third-party course footage or private recordings. Added: smartmotion-award.webp. Original artwork remains the issuer's property; the student requested publication of the full certificate. Review rights before release.

## Limmud screenshot and project destination correction

src/assets/images/limmud-workspace.webp: student-supplied actual Limmud capture; third-party playback content masked before publication. UI capture used at student request; no third-party video redistributed. Limmud source is MIT, see https://github.com/abnzrdev/limmud. SmartMotion award also corroborated by https://www.kbtu.kz/en/news/5377-kbtu-hosts-annual-inter-university-sdg-impact-hackathon-2026. No permission to redistribute other course materials is inferred.
