# Deploying this site

Static Next.js export. `next build` writes `out/`, and `out/` is the entire
website — there is no Node process in production.

## The one-liner

```bash
npm run build && npm run audit
```

Then upload **the contents of `out/`** to `public_html`, including the hidden
`.htaccess`.

---

## Where the code lives

| Remote | Repo | Role |
| --- | --- | --- |
| `origin` | `abhishakblogger/live-phone-answering` | main repo, source of truth |
| `fork` | `haleemaraza/live-phone-answering` (branch `fork-main` → its `main`) | senior's preview, deploys to Vercel |
| — | `imjayyy/live-phone-answering` | **what the build host clones** |

The host builds from `imjayyy`, so a fix is not deployable until that repo has
the commit. Check with:

```bash
git ls-remote https://github.com/imjayyy/live-phone-answering.git refs/heads/main
```

### The preview fork is deliberately different

`fork-main` keeps `robots: { index: false, follow: false }` in `app/layout.js`,
`disallow: '/'` in `app/robots.js`, and **no `app/sitemap.js`**, so the preview
is never indexed. Merging `main` into it conflicts on `app/sitemap.js` every
time — resolve by keeping the file deleted:

```bash
git checkout fork-main && git merge main --no-edit
git rm app/sitemap.js && git commit --no-edit
git push fork fork-main:main && git checkout main
```

Never use GitHub's "Sync fork" button on it — that discards the noindex commits.

---

## How the build is wired, and why

Each of these exists because a deploy failed without it. Do not "simplify" them
without reading the reason.

**Tailwind is compiled before `next build`.**
`npm run build` runs the Tailwind CLI first, writing `styles/globals.src.css` →
`app/globals.css`, and there is **no `postcss.config.js`** at the root. Next
auto-detects that filename and makes Turbopack spawn a Node worker for PostCSS;
that worker crashes on the build host (`node process exited before we could
connect to it`). The same plugins live in `postcss.build.config.js`, a name Next
does not auto-detect, passed to the CLI with `--postcss` so **autoprefixer still
runs**. Edit CSS in `styles/globals.src.css`; `app/globals.css` is generated.

**The build uses Turbopack, dev uses webpack.**
`npm run build` is plain `next build` because that is what the host runs
successfully. `npm run dev` passes `--webpack` because some machines have no
Turbopack native binding (`Turbopack is not supported on this platform`) and the
dev server will not start otherwise. `npm run build:local` is the webpack build
for those same machines.

**Fonts: one style per `next/font` request.**
`Fraunces` in `app/layout.js` must stay `style: 'normal'`. Asking for
`['normal','italic']` makes Turbopack fail with *"next/font/google queries have
exactly one entry"*.

**`scripts/clean-export.mjs` never fails the build.**
It deletes the RSC `.txt` payloads and the route directories that otherwise
shadow the clean-URL rewrite. It once exited 1 over a missing `out/` and turned
a successful build into a failed deploy; it now warns and exits 0.

---

## `.htaccess`

Lives in `public/.htaccess` (so it lands in `out/`) with an identical copy at the
repo root. **Edit both.** It provides:

- HTTPS redirect, and `/page.html` → `/page` 301s
- the clean-URL rewrite (`/pricing` serves `pricing.html`) — deliberately with no
  `!-d` guard, because a same-named directory would otherwise win and 403
- 301s for routes that were renamed after going live:
  `/after-hours-answering-service` → `/after-hours`,
  `/overflow-call-answering` → `/overflow-call-handling`
- 301s to the homepage for WordPress leftovers (`/feed/`, `/*/feed/`,
  `/wp-admin/…`, `/wp-json/…`, `/wp-login.php`, `/xmlrpc.php`,
  `/wp-content/…`, `/wp-includes/…`). The site ran on WordPress before the
  static rebuild and Search Console still reports Google re-crawling these.
  None has an equivalent page, so the homepage is the only sensible target.
  Note that `/about-us.html` is **not** in this group: the generic `.html`
  rule already sends it to `/about-us`, which is the matching page and keeps
  its ranking. Sending a page with a real equivalent to the homepage instead
  reads as a soft 404 to Google and throws that ranking away.
- `ErrorDocument 404 /404.html`, compression, cache headers

If clean URLs 404 after an upload, `.htaccess` did not get uploaded — FTP clients
hide dotfiles by default.

---

## Indexing

`app/sitemap.js` lists only pages meant to be indexed, and `sitemap()` dedupes by
path (it once shipped `/industries-served` six times).

Currently **noindexed and kept out of the sitemap**: `/blog`, the three blog
posts, `/privacy-policy`, `/message-taking`, `/order-taking`,
`/real-estate-answering-service`, `/franchise-answering-service`,
`/hotel-answering-service` — plus `/404` and `/thank-you`.

To publish one: delete its `robots: { index: false … }` line and uncomment its
route in `app/sitemap.js`.

`noindex` keeps a page out of results; a `robots.txt` `Disallow` does not, and
actually prevents Google from reading the `noindex`. Do not add both.

Search Console is verified by the meta tag in `app/layout.js`
(`verification.google`). It only verifies once the build is live on the domain.

---

## Before handing a build over

```bash
npm run build          # or build:local where Turbopack is unavailable
npm run audit
```

`npm run audit` fails the shell (exit 1) if it finds:

- an asset whose **case** does not match the file on disk — works on Windows,
  404s on the Linux host
- a missing asset, or a page referencing `localhost`
- a broken internal link, canonical, `og:url` or schema URL
- a duplicate sitemap entry, a sitemap entry with no page, or a **noindexed page
  listed in the sitemap**
- a missing `.htaccess`, `404.html`, `robots.txt` or `index.html`

Images: keep them WebP and under ~300 KB. The artwork once shipped as 2 MB PNGs
(28 MB upload); converting took it to 12 MB.

---

## When a deploy fails

Read where it stopped before changing anything — several failures here looked
like the wrong thing.

| Symptom | Cause |
| --- | --- |
| `next/font/google queries have exactly one entry` | a font requested with two styles |
| Turbopack panic in `PostCSS` / `evaluate_webpack_loader` | a `postcss.config.js` reappeared at the root |
| `clean-export: out/ not found` | the script ran from another cwd — it no longer fails the build |
| Build log ends after the route table with no `out/` | the build **succeeded**; look at the step after it |
| `Turbopack is not supported on this platform` | local only — use `npm run build:local` |

The host installs devDependencies (105 packages; a production-only install is
22), so Tailwind, PostCSS and autoprefixer are available at build time. Keep them
in `devDependencies`.

Two lockfiles are currently committed (`package-lock.json` and `pnpm-lock.yaml`).
Some hosts choose their package manager from whichever they find; this one is
configured for npm.
