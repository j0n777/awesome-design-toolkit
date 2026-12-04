# Contributing

Every entry answers three questions, and nothing else gets in:

1. What is it for? One sentence.
2. When should you not use it? One sentence, with a real reason.
3. What is its licence? Read it from the repository (the LICENSE file or the `license` field in `package.json`), not from a badge, a website or memory. If the repository has no licence file, write "no licence file found".

Rules:

- Add the entry to `data/repos.json` with `en` and `pt` text, then run `node scripts/build.mjs`. Do not edit the README files by hand.
- Link to `https://github.com/<owner>/<repo>`.
- Put real pitfalls in `note`: an unmaintained repository, a copyleft or commercial licence, a rename, an API that changed.
- Add a row to `data/decisions.json` only when it helps someone choose between two options.
- No star counts, download numbers, version numbers or "most popular" claims. They go stale.
- No em dashes or en dashes. The build fails if one appears.
- No paid listings, sponsored entries or affiliate links. An entry is in because it passes the three questions.
- Say what you read and when in the pull request, so the licence can be checked.
