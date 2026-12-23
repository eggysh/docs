/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT_DIR = join(ROOT_DIR, 'content')
const DIST_DIR = join(ROOT_DIR, 'dist')
const PUBLIC_DIR = join(ROOT_DIR, 'public')

const SEMVER_PART =
  '(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)(?:-(?:alpha|beta|rc)\\.(?:0|[1-9]\\d*))?'
const SEMVER_EXACT_RE = new RegExp(`^v?(${SEMVER_PART})$`, 'i')
const STAGE_BRANCH_RE = new RegExp(`^(?:release|hotfix)\\/v?(${SEMVER_PART})$`, 'i')
const RELEASE_SUBJECT_RE = new RegExp(`^release:\\s+v(${SEMVER_PART})(?:\\s*\\(#\\d+\\))?$`, 'i')

function parseSemverTuple(raw) {
  const m = /^v?(\d+)\.(\d+)\.(\d+)(?:-(alpha|beta|rc)\.(\d+))?$/i.exec(String(raw ?? '').trim())
  return m
    ? [Number(m[1]), Number(m[2]), Number(m[3]), m[4] ? m[4].toLowerCase() : '', m[5] ? Number(m[5]) : -1]
    : null
}

function compareSemver(a, b) {
  const pa = parseSemverTuple(a)
  const pb = parseSemverTuple(b)
  if (!pa || !pb) return 0
  if (pa[0] !== pb[0]) return pa[0] - pb[0]
  if (pa[1] !== pb[1]) return pa[1] - pb[1]
  if (pa[2] !== pb[2]) return pa[2] - pb[2]
  if (!pa[3] && pb[3]) return 1
  if (pa[3] && !pb[3]) return -1
  if (pa[3] !== pb[3]) return pa[3].localeCompare(pb[3])
  return pa[4] - pb[4]
}

export function resolveDocsStageFromHost(hostnameOrRef = '') {
  const raw = String(hostnameOrRef ?? '').trim().toLowerCase()
  if (!raw) return 'PROD'
  if (
    raw === 'local' ||
    raw === 'localhost' ||
    raw === '127.0.0.1' ||
    raw === '[::1]' ||
    raw.endsWith('.localhost')
  ) {
    return 'LOCAL'
  }
  if (raw === 'hot' || raw === 'hotfix' || raw.startsWith('hotfix/') || raw === 'docs-hot.eggy.sh' || raw.includes('-hot.') || raw.startsWith('hot.')) {
    return 'HOT'
  }
  if (raw === 'stg' || raw === 'staging' || raw.startsWith('release/') || raw === 'docs-stg.eggy.sh' || raw.includes('-stg.') || raw.startsWith('stg.')) {
    return 'STG'
  }
  if (raw === 'dev' || raw === 'development' || raw === 'docs-dev.eggy.sh' || raw.includes('-dev.') || raw.startsWith('dev.')) {
    return 'DEV'
  }
  return 'PROD'
}

export function readDocsVersion({ env = process.env, version = '', useGitHistory = true } = {}) {
  const explicit = String(version ?? '').trim().replace(/^v/i, '')
  if (explicit && SEMVER_EXACT_RE.test(explicit)) return explicit

  for (const raw of [env.APP_VERSION, env.NEXT_PUBLIC_APP_VERSION]) {
    const cleaned = String(raw ?? '').trim().replace(/^v/i, '')
    if (cleaned && cleaned !== '0.0.1' && cleaned !== '0.0.0-development' && SEMVER_EXACT_RE.test(cleaned)) {
      return cleaned
    }
  }

  const branchRef =
    [env.VERCEL_GIT_COMMIT_REF, env.GITHUB_REF_NAME, env.COOLIFY_BRANCH]
      .map((value) => String(value ?? '').trim())
      .find(Boolean) || ''
  const branchMatch = STAGE_BRANCH_RE.exec(branchRef)
  if (branchMatch?.[1]) return branchMatch[1]

  const msgSubject = String(env.VERCEL_GIT_COMMIT_MESSAGE ?? '').split(/\r?\n/, 1)[0]?.trim() || ''
  const msgMatch = RELEASE_SUBJECT_RE.exec(msgSubject)
  if (msgMatch?.[1]) return msgMatch[1]

  if (useGitHistory) {
    let best = ''
    try {
      const logOut = execFileSync('git', ['log', '-n', '200', '--format=%s'], {
        cwd: ROOT_DIR,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
        timeout: 2500,
      })
      for (const line of logOut.split(/\r?\n/)) {
        const m = line.trim().match(RELEASE_SUBJECT_RE)
        if (m?.[1] && (!best || compareSemver(m[1], best) > 0)) best = m[1]
      }
    } catch {
      // Ignore if .git is unavailable
    }
    try {
      const tagOut = execFileSync('git', ['tag', '--merged', 'HEAD', '--list', 'v*'], {
        cwd: ROOT_DIR,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
        timeout: 2500,
      })
      for (const line of tagOut.split(/\r?\n/)) {
        const m = line.trim().match(SEMVER_EXACT_RE)
        if (m?.[1] && (!best || compareSemver(m[1], best) > 0)) best = m[1]
      }
    } catch {
      // Ignore if .git is unavailable
    }
    if (best) return best
  }

  try {
    const pkg = JSON.parse(readFileSync(join(ROOT_DIR, 'package.json'), 'utf8'))
    const clean = String(pkg.version || '0.0.1').trim().replace(/^v/i, '')
    return clean && clean !== '0.0.0-development' ? clean : '0.0.1'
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

export function slugifyHeading(text) {
  return String(text ?? '')
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function stripMarkdownFormatting(text) {
  return String(text ?? '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim()
}

export function extractMarkdownHeadings(markdown) {
  const lines = String(markdown ?? '').split(/\r?\n/)
  const headings = []
  const seenIds = new Map()
  let inCodeBlock = false
  let codeFenceLen = 0

  for (const line of lines) {
    if (!inCodeBlock) {
      const openFence = /^\s*(`{3,})([A-Za-z0-9_-]*)\s*$/.exec(line)
      if (openFence) {
        inCodeBlock = true
        codeFenceLen = openFence[1].length
        continue
      }
    } else {
      const closeFence = /^\s*(`{3,})\s*$/.exec(line)
      if (closeFence && closeFence[1].length >= codeFenceLen) {
        inCodeBlock = false
        codeFenceLen = 0
      }
      continue
    }

    const heading = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (!heading) continue
    const level = heading[1].length
    const cleanText = stripMarkdownFormatting(heading[2])
    const baseId = slugifyHeading(cleanText) || `section-${headings.length + 1}`
    const count = seenIds.get(baseId) ?? 0
    seenIds.set(baseId, count + 1)
    const id = count === 0 ? baseId : `${baseId}-${count + 1}`
    headings.push({ level, text: cleanText, id })
  }
  return headings
}

function isSafeLinkHref(rawHref) {
  const href = String(rawHref ?? '').trim()
  return (
    (href.startsWith('/') && !href.startsWith('//')) ||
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

function splitMarkdownTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

function isTableSeparatorLine(line) {
  const cells = splitMarkdownTableRow(line)
  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell))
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

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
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

    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {
      closeList()
      const headers = splitMarkdownTableRow(trimmed)
      const rows = []
      i += 2
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim().startsWith('|')) {
        rows.push(splitMarkdownTableRow(lines[i]))
        i += 1
      }
      i -= 1
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInlineMarkdown(h)}</th>`).join('')}</tr></thead>`
      const tbody = `<tbody>${rows
        .map((row) => `<tr>${row.map((cell) => `<td>${renderInlineMarkdown(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`
      html.push(`<table>${thead}${tbody}</table>`)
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
    <style>
      pre { max-width: 100%; overflow-x: auto; }
      table { display: block; max-width: 100%; overflow-x: auto; border-collapse: collapse; }
    </style>
  </head>
  <body>
    <header>
      <a href="https://eggy.sh"><strong>Eggy Docs</strong></a>
    </header>
    <nav aria-label="Documentation Navigation"><ul>${navItems}</ul></nav>
    <main>
      <h1>${escapeHtml(page.title)}</h1>
      <p>${escapeHtml(page.description)}</p>
      <article>${renderSafeMarkdownHtml(page.body)}</article>
    </main>
    <footer>
      <div>
        <span>&copy; ${new Date().getFullYear()} Eggy Docs. All rights reserved. &mdash; ${escapeHtml(releaseVersion)}</span>
      </div>
      <nav aria-label="Legal and policy links">
        <a href="https://eggy.sh/surface?to=dashboard">Studio</a>
        <a href="https://support.eggy.sh">Support</a>
        <a href="https://status.eggy.sh">Status</a>
        <a href="/terms">Terms of Service</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="https://support.eggy.sh/?tab=ticket">Feedback</a>
      </nav>
    </footer>
  </body>
</html>
`
}

export function buildDocumentationSite({
  contentDir = CONTENT_DIR,
  distDir = DIST_DIR,
  publicDir = PUBLIC_DIR,
  publicOnly = false,
  env = process.env,
  version: explicitVersion = '',
  useGitHistory = true,
} = {}) {
  const version = readDocsVersion({ env, version: explicitVersion, useGitHistory })
  const releaseVersion = `v${version}`
  const pages = loadAndValidateDocs(contentDir)
  const targetDir = publicOnly ? publicDir : distDir

  if (publicOnly) {
    mkdirSync(targetDir, { recursive: true })
  } else {
    rmSync(targetDir, { recursive: true, force: true })
    mkdirSync(targetDir, { recursive: true })
    for (const page of pages) {
      const outRel = page.slug === '/' ? 'index.html' : `${page.slug.slice(1)}.html`
      const outPath = join(targetDir, outRel)
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, renderStaticHtmlPage(page, pages, releaseVersion), 'utf8')
    }
  }

  const manifest = {
    site: 'https://docs.eggy.sh',
    package: '@eggysh/docs',
    version,
    release_version: releaseVersion,
    pageCount: pages.length,
    pages: pages.map(({ title, description, slug, order, sourcePath, body }) => ({
      title,
      description,
      slug,
      order,
      sourcePath,
      headings: extractMarkdownHeadings(body),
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
  writeFileSync(join(targetDir, 'search-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  writeFileSync(join(targetDir, 'version.json'), `${JSON.stringify(healthPayload, null, 2)}\n`, 'utf8')
  writeFileSync(join(targetDir, 'health.json'), `${JSON.stringify(healthPayload, null, 2)}\n`, 'utf8')
  return manifest
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const publicOnly = process.argv.includes('--public-only')
  const manifest = buildDocumentationSite({ publicOnly })
  console.log(
    publicOnly
      ? `Generated Eggy documentation public manifests (${manifest.pageCount} pages) in public/.`
      : `Built ${manifest.pageCount} Eggy documentation pages into dist/.`
  )
}
