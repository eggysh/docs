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

function slugifyHeading(text) {
  return String(text ?? '')
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function isSafeLinkHref(rawHref) {
  const href = String(rawHref ?? '').trim()
  return (
    href.startsWith('/') ||
    href.startsWith('#') ||
    href.startsWith('https://') ||
    href.startsWith('http://')
  )
}

function renderInlineMarkdown(rawLine) {
  const tokenRe = /(`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let out = ''
  let lastIndex = 0
  let match
  while ((match = tokenRe.exec(rawLine)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(rawLine.slice(lastIndex, match.index))
    }
    const token = match[0]
    if (token.startsWith('`') && token.endsWith('`')) {
      out += `<code>${escapeHtml(token.slice(1, -1))}</code>`
    } else {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (linkMatch && isSafeLinkHref(linkMatch[2])) {
        const labelHtml = linkMatch[1].startsWith('`') && linkMatch[1].endsWith('`')
          ? `<code>${escapeHtml(linkMatch[1].slice(1, -1))}</code>`
          : escapeHtml(linkMatch[1])
        out += `<a href="${escapeHtml(linkMatch[2].trim())}">${labelHtml}</a>`
      } else {
        out += escapeHtml(token)
      }
    }
    lastIndex = match.index + token.length
  }
  if (lastIndex < rawLine.length) {
    out += escapeHtml(rawLine.slice(lastIndex))
  }
  return out
}

export function renderSafeMarkdownHtml(markdown) {
  const lines = String(markdown ?? '').split(/\r?\n/)
  const html = []
  let inCodeBlock = false
  let codeFenceLen = 0
  let codeLang = ''
  let codeLines = []
  let inList = false

  const closeList = () => {
    if (inList) {
      html.push('</ul>')
      inList = false
    }
  }

  for (const line of lines) {
    if (!inCodeBlock) {
      const openFence = /^(`{3,})([A-Za-z0-9_-]*)\s*$/.exec(line)
      if (openFence) {
        closeList()
        inCodeBlock = true
        codeFenceLen = openFence[1].length
        codeLang = openFence[2] || ''
        codeLines = []
        continue
      }
    } else {
      const closeFence = /^(`{3,})\s*$/.exec(line)
      if (closeFence && closeFence[1].length >= codeFenceLen) {
        const langAttr = codeLang ? ` class="language-${escapeHtml(codeLang)}"` : ''
        html.push(`<pre><code${langAttr}>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
        inCodeBlock = false
        codeFenceLen = 0
        codeLang = ''
        codeLines = []
        continue
      }
      codeLines.push(line)
      continue
    }

    const trimmed = line.trim()
    if (!trimmed) {
      closeList()
      continue
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed)
    if (heading) {
      closeList()
      const level = heading[1].length
      const id = slugifyHeading(heading[2])
      const idAttr = id ? ` id="${escapeHtml(id)}"` : ''
      html.push(`<h${level}${idAttr}>${renderInlineMarkdown(heading[2])}</h${level}>`)
      continue
    }

    const listItem = /^[-*]\s+(.+)$/.exec(trimmed)
    if (listItem) {
      if (!inList) {
        html.push('<ul>')
        inList = true
      }
      html.push(`<li>${renderInlineMarkdown(listItem[1])}</li>`)
      continue
    }

    closeList()
    html.push(`<p>${renderInlineMarkdown(trimmed)}</p>`)
  }

  closeList()
  if (inCodeBlock) {
    const langAttr = codeLang ? ` class="language-${escapeHtml(codeLang)}"` : ''
    html.push(`<pre><code${langAttr}>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
  }
  return html.join('\n')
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
      <article>${renderSafeMarkdownHtml(page.body)}</article>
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
