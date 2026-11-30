@AGENTS.md

## Before building, deploying, or touching the build setup

Read `DEPLOY.md` first. It is the deploy runbook: the remotes (including which
repo the build host actually clones), the preview fork's noindex setup and how
to merge into it, why Tailwind is compiled before `next build`, why there is no
`postcss.config.js`, why dev uses webpack while the build uses Turbopack, what
`.htaccess` provides, which pages are noindexed, and what each past build
failure meant.

Every one of those choices exists because a deploy failed without it, so do not
undo one without reading its reason there.

Verify a build with `npm run build` (or `npm run build:local` where Turbopack is
unavailable) followed by `npm run audit`, which exits non-zero on case
mismatches, missing assets, broken links or canonicals, and sitemap problems.
