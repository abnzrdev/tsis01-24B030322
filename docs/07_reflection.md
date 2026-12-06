# Reflection (400-600 words)

## From first prompt to launch

Before starting the implementation, I divided the assignment into dependent tasks and established a Git workflow with separate branches and pull requests. I also configured ESLint, Stylelint, Prettier, Commitlint, Husky and continuous integration. This preparation took effort at the beginning, but it made the later AI-assisted implementation more efficient. Instead of repeatedly explaining coding conventions or discovering basic problems during review, I could direct the AI to work within an existing structure and let the automated checks identify violations. The SCSS design tokens and dependency rules also limited unnecessary variation in the generated code.

I used Codex for requirements, architecture and the first implementation. I treated the initial prompt as a specification rather than a request to generate an entire website without review. I separated the planning and implementation stages and introduced Amharic as an additional language after the initial requirements were established. Later, I requested a smaller hero, interactive course explanations and improvements to the project portfolio. These changes demonstrate why requirements and acceptance criteria should remain traceable even when an AI tool can generate code quickly.

## What I verified

When Codex reached its usage limit, I continued using the web version of ChatGPT. I executed PowerShell commands on my own computer and returned actual terminal results. This allowed development to continue without waiting for Codex. The tests identified a viewport problem, corrupted multilingual characters and an intermittent course-dialog issue. I applied corrections and reran the relevant checks before proceeding. The final local regression passed 117 browser tests and 10 Node.js tests. GitHub Actions also passed on the final T7 change. The branches and pull requests preserved a history of the development process rather than a single final upload.

I also handled the deployment using ChatGPT as a guide. I created the InfinityFree hosting account, prepared the production archive, uploaded and extracted the website and configured the hosted reviewer account. I generated the reviewer credentials locally and kept the configuration outside the public Git repository. Before enabling the login, I checked that dummy files in the private directory were denied. The login initially showed an unavailable message, so I inspected the uploaded configuration and cleaned up the temporary test files. I then confirmed that I could sign in. This experience showed me that passing local tests does not eliminate deployment-specific problems.

## Remaining limitations and next improvement

The automated checks provide evidence of specific behaviors, not proof that every aspect of the website is correct. I personally reviewed the English and Amharic translations. I am not fluent enough in Russian and Kazakh to guarantee their linguistic accuracy, so fluent speakers should review those versions. The final hosted browser checks passed for all four languages at desktop and mobile sizes. Independent-person usability testing and teacher supervision still need documented evidence. External links can also become unavailable after testing, as the earlier LinkedIn probe demonstrated.

My main lesson is that AI works more effectively when the developer first creates clear engineering constraints, executes real tests and remains responsible for decisions. I would reuse this approach in future projects while adding independent user testing earlier and documenting deployment checks as they happen.
