// Pre-deploy audit of out/. Run after a build: npm run audit
//
// Checks the things that pass on Windows but break on the Linux/Apache host,
// plus the SEO wiring that is easy to get wrong when routes are renamed:
//
//   1. assets referenced by the HTML/CSS exist, matched case-sensitively
//   2. internal links, canonicals, og:urls, schema urls and sitemap entries
//      all point at pages that exist in the export
//   3. the sitemap has no duplicates and lists no noindexed page
//   4. the files a static host needs are present (.htaccess, 404, robots…)
//
// Exits 1 if anything fails, so it can gate a deploy.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'out')

if (!fs.existsSync(OUT)) {
  console.error('audit: out/ not found — run `npm run build` (or build:local) first.')
  process.exit(1)
}

// ── index of everything in out/, exact case ──────────────────────────────
const files = new Set()
const walk = (dir, base = '') => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base + '/' + e.name
    if (e.isDirectory()) walk(path.join(dir, e.name), rel)
    else files.add(rel)
  }
}
walk(OUT)
const lowerIndex = new Map([...files].map((f) => [f.toLowerCase(), f]))

const htmlFiles = [...files].filter((f) => f.endsWith('.html'))
const pageUrls = new Set(htmlFiles.map((f) => f.replace(/\.html$/, '').replace(/\/index$/, '') || '/'))
pageUrls.add('/')

const problems = []
const fail = (group, detail) => problems.push(`${group}: ${detail}`)

// ── 1. assets ────────────────────────────────────────────────────────────
const checked = new Set()
const checkAsset = (url, where) => {
  const clean = decodeURIComponent(url.split(/[?#]/)[0])
  if (!clean.startsWith('/')) return
  const key = clean + '|' + where
  if (checked.has(key)) return
  checked.add(key)
  if (files.has(clean)) return
  const alt = lowerIndex.get(clean.toLowerCase())
  if (alt) fail('case mismatch', `${clean} (on disk: ${alt}) referenced by ${where}`)
  else fail('missing asset', `${clean} referenced by ${where}`)
}

const ASSET_RE = /(?:src|href)="(\/[^"]+\.(?:webp|png|jpe?g|svg|ico|css|js|woff2?|gif|avif))"/g
const URL_RE = /url\((["']?)(\/[^)"']+)\1\)/g

for (const f of htmlFiles) {
  const where = f.slice(1)
  const html = fs.readFileSync(path.join(OUT, f.slice(1)), 'utf8')
  for (const m of html.matchAll(ASSET_RE)) checkAsset(m[1], where)
  for (const m of html.matchAll(URL_RE)) checkAsset(m[2], where)
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) checkAsset(part.trim().split(/\s+/)[0], where)
  }
  if (/https?:\/\/localhost|127\.0\.0\.1/.test(html)) fail('localhost reference', where)

  // ── 2. links and metadata targets ──────────────────────────────────────
  const targets = [
    ...[...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => [m[1], 'link']),
    ...[...html.matchAll(/rel="canonical" href="https:\/\/livephoneanswering\.com(\/[^"]*)"/g)].map((m) => [m[1], 'canonical']),
    ...[...html.matchAll(/property="og:url" content="https:\/\/livephoneanswering\.com(\/[^"]*)"/g)].map((m) => [m[1], 'og:url']),
    ...[...html.matchAll(/"(?:url|item)":"https:\/\/livephoneanswering\.com(\/[^"]*)"/g)].map((m) => [m[1], 'schema url']),
  ]
  for (const [raw, kind] of targets) {
    const target = raw.replace(/\/$/, '') || '/'
    if (/\.(xml|txt|png|webp|svg|ico|jpg|css|js|json)$/.test(target)) continue
    if (!pageUrls.has(target)) fail(`broken ${kind}`, `${target} on ${where}`)
  }
}

// ── 3. sitemap ───────────────────────────────────────────────────────────
const sitemapPath = path.join(OUT, 'sitemap.xml')
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8')
  const locs = [...xml.matchAll(/<loc>https:\/\/livephoneanswering\.com(\/[^<]*)<\/loc>/g)].map(
    (m) => m[1].replace(/\/$/, '') || '/'
  )
  for (const dup of new Set(locs.filter((l, i) => locs.indexOf(l) !== i))) {
    fail('duplicate sitemap entry', dup)
  }
  for (const loc of new Set(locs)) {
    if (!pageUrls.has(loc)) {
      fail('sitemap entry has no page', loc)
      continue
    }
    const file = path.join(OUT, (loc === '/' ? '/index' : loc) + '.html')
    if (fs.existsSync(file) && /name="robots" content="[^"]*noindex/.test(fs.readFileSync(file, 'utf8'))) {
      fail('noindexed page in sitemap', loc)
    }
  }
  console.log(`sitemap        : ${locs.length} urls, ${new Set(locs).size} unique`)
}

// ── 4. host essentials ───────────────────────────────────────────────────
for (const essential of ['/404.html', '/robots.txt', '/.htaccess', '/index.html']) {
  if (!files.has(essential)) fail('missing from export', essential)
}

// ── report ───────────────────────────────────────────────────────────────
const noindexed = htmlFiles.filter((f) =>
  /name="robots" content="[^"]*noindex/.test(fs.readFileSync(path.join(OUT, f.slice(1)), 'utf8'))
)
console.log(`pages          : ${htmlFiles.length} (${noindexed.length} noindexed)`)
console.log(`files in export: ${files.size}`)

if (problems.length === 0) {
  console.log('\naudit: clean — assets, links, canonicals, schema and sitemap all check out.')
  process.exit(0)
}

console.error(`\naudit: ${problems.length} problem(s)`)
for (const p of problems.slice(0, 40)) console.error('  - ' + p)
if (problems.length > 40) console.error(`  ...and ${problems.length - 40} more`)
process.exit(1)
