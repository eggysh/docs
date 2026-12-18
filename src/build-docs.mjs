import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT_DIR = join(ROOT_DIR, 'content')
const DIST_DIR = join(ROOT_DIR, 'dist')

function readDocsVersion() {
  try {
    const pkg = JSON.parse(readFileSync(join(ROOT_DIR, 'package.json'), 'utf8'))
    const clean = String(pkg.version || '0.0.1').trim().replace(/^v/, '')
    return clean || '0.0.1'
  } catch {
    return '0.0.1'
  }
}

export function escapeHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function collectMarkdownFiles(dir) {
  const entries = readdirSync(dir).sort()
  const files = []
  for (const entry of entries) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      files.push(...collectMarkdownFiles(full))
    } else if (entry.endsWith('.md')) {
      files.push(full)
    }
  }
  return files
}

export function parseFrontmatterDocument(raw, relPath) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    throw new Error(`${relPath}: missing YAML frontmatter block.`)
  }
  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue
    const idx = trimmed.indexOf(':')
    if (idx <= 0) {
      throw new Error(`${relPath}: invalid frontmatter line '${trimmed}'.`)
    }
    const key = trimmed.slice(0, idx).trim()
    const val = trimmed.slice(idx + 1).trim().replace(/^"|"$/g, '')
    meta[key] = key === 'order' ? Number(val) : val
  }
  if (!meta.title || !meta.description || !meta.slug || !Number.isFinite(meta.order)) {
    throw new Error(`${relPath}: frontmatter must define title, description, slug, and numeric order.`)
  }
  if (!String(meta.slug).startsWith('/')) {
    throw new Error(`${relPath}: slug '${meta.slug}' must start with '/'.`)
  }
  return {
    title: String(meta.title),
    description: String(meta.description),
    slug: String(meta.slug),
    order: Number(meta.order),
    body: match[2].trim(),
    sourcePath: relPath,
  }
}

export function loadAndValidateDocs(contentDir = CONTENT_DIR) {
  const files = collectMarkdownFiles(contentDir)
  if (files.length === 0) {
    throw new Error('No Markdown files found in content/.')
  }
  const pages = files
    .map((file) => parseFrontmatterDocument(readFileSync(file, 'utf8'), relative(contentDir, file)))
    .sort((a, b) => a.order - b.order)

  const slugs = new Set()
  for (const page of pages) {
    if (slugs.has(page.slug)) {
      throw new Error(`Duplicate documentation slug '${page.slug}'.`)
    }
    slugs.add(page.slug)
  }

  const linkRe = /\[[^\]]+\]\((\/[^)#\s]*)(?:#[^)\s]*)?\)/g
  for (const page of pages) {
    let m
    while ((m = linkRe.exec(page.body)) !== null) {
      const targetSlug = m[1] || '/'
      if (!slugs.has(targetSlug)) {
        throw new Error(`${page.sourcePath}: broken internal documentation link '${targetSlug}'.`)
      }
    }
  }
  return pages
}

function renderStaticHtmlPage(page, allPages, releaseVersion) {
  const navItems = allPages
    .map(
      (p) =>
        `<li><a href="${escapeHtml(p.slug === '/' ? '/index.html' : `${p.slug}.html`)}"${p.slug === page.slug ? ' aria-current="page"' : ''}>${escapeHtml(p.title)}</a></li>`
    )
    .join('')
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="app-version" content="${escapeHtml(releaseVersion)}" />
    <title>${escapeHtml(page.title)} — Eggy Docs (${escapeHtml(releaseVersion)})</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
  </head>
  <body>
    <header>
      <strong>Eggy Docs</strong> <span>${escapeHtml(releaseVersion)}</span>
    </header>
    <nav aria-label="Documentation Navigation"><ul>${navItems}</ul></nav>
    <main>
      <h1>${escapeHtml(page.title)}</h1>
      <p>${escapeHtml(page.description)}</p>
      <pre>${escapeHtml(page.body)}</pre>
    </main>
  </body>
</html>
`
}

export function buildDocumentationSite({ contentDir = CONTENT_DIR, distDir = DIST_DIR } = {}) {
  const version = readDocsVersion()
  const releaseVersion = `v${version}`
  const pages = loadAndValidateDocs(contentDir)
  rmSync(distDir, { recursive: true, force: true })
  mkdirSync(distDir, { recursive: true })

  for (const page of pages) {
    const outRel = page.slug === '/' ? 'index.html' : `${page.slug.slice(1)}.html`
    const outPath = join(distDir, outRel)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, renderStaticHtmlPage(page, pages, releaseVersion), 'utf8')
  }

  const manifest = {
    site: 'https://docs.eggy.sh',
    package: '@eggysh/docs',
    version,
    release_version: releaseVersion,
    pageCount: pages.length,
    pages: pages.map(({ title, description, slug, order, sourcePath }) => ({
      title,
      description,
      slug,
      order,
      sourcePath,
    })),
  }
  const healthPayload = {
    ok: true,
    status: 'ok',
    site: 'https://docs.eggy.sh',
    package: '@eggysh/docs',
    version,
    release_version: releaseVersion,
    pageCount: pages.length,
  }
  writeFileSync(join(distDir, 'search-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  writeFileSync(join(distDir, 'version.json'), `${JSON.stringify(healthPayload, null, 2)}\n`, 'utf8')
  writeFileSync(join(distDir, 'health.json'), `${JSON.stringify(healthPayload, null, 2)}\n`, 'utf8')
  return manifest
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = buildDocumentationSite()
  console.log(`Built ${manifest.pageCount} Eggy documentation pages into dist/.`)
}
