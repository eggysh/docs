import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  buildDocumentationSite,
  escapeHtml,
  extractMarkdownHeadings,
  loadAndValidateDocs,
  parseFrontmatterDocument,
  readDocsVersion,
  renderSafeMarkdownHtml,
  resolveDocsStageFromHost,
} from '../src/build-docs.mjs'

test('@eggysh/docs validates frontmatter, internal cross-links, XSS escaping, and static search manifest', () => {
  assert.equal(escapeHtml('<script>alert("xss")</script>'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;')

  assert.throws(
    () => parseFrontmatterDocument('# Missing frontmatter', 'bad.md'),
    /missing YAML frontmatter/
  )

  const pages = loadAndValidateDocs()
  assert.ok(pages.length >= 7)
  assert.equal(pages[0]?.slug, '/')

  const outDir = mkdtempSync(join(tmpdir(), 'eggy-docs-dist-'))
  try {
    const manifest = buildDocumentationSite({ distDir: outDir })
    assert.equal(manifest.package, '@eggysh/docs')
    assert.match(manifest.version, /^\d+\.\d+\.\d+/)
    assert.equal(
      readDocsVersion({
        env: { APP_VERSION: '0.0.1', VERCEL_GIT_COMMIT_REF: 'release/v0.1.1' },
        useGitHistory: false,
      }),
      '0.1.1'
    )
    assert.equal(
      readDocsVersion({
        env: { VERCEL_GIT_COMMIT_MESSAGE: 'release: v0.1.0 (#18)\n\ndetails' },
        useGitHistory: false,
      }),
      '0.1.0'
    )
    assert.equal(manifest.release_version, `v${manifest.version}`)
    assert.equal(manifest.pageCount, pages.length)
    assert.equal(existsSync(join(outDir, 'index.html')), true)
    assert.equal(existsSync(join(outDir, 'version.json')), true)
    assert.equal(existsSync(join(outDir, 'health.json')), true)
    assert.equal(existsSync(join(outDir, 'guides/quickstart.html')), true)
    assert.equal(existsSync(join(outDir, 'guides/gitflow.html')), true)
    assert.equal(existsSync(join(outDir, 'guides/gitops.html')), true)
    assert.equal(existsSync(join(outDir, 'cli/deps.html')), true)
    assert.equal(existsSync(join(outDir, 'cli/dependabot.html')), true)
    const depsHtml = readFileSync(join(outDir, 'cli/deps.html'), 'utf8')
    const dependabotHtml = readFileSync(join(outDir, 'cli/dependabot.html'), 'utf8')
    assert.match(depsHtml, /<h2 id="promote">Promote<\/h2>/)
    assert.match(dependabotHtml, /<h2 id="promote">Promote<\/h2>/)
    const quickstartHtml = readFileSync(join(outDir, 'guides/quickstart.html'), 'utf8')
    assert.match(quickstartHtml, /npx @eggysh\/cli create/)
    assert.match(quickstartHtml, /v0\.0\.1/)

    const renderedFence = renderSafeMarkdownHtml('```text\n```sh\necho hi\n```')
    assert.equal(
      renderedFence,
      '<pre><code class="language-text">```sh\necho hi</code></pre>'
    )
    const longerCloser = renderSafeMarkdownHtml('```sh\necho hi\n````\n## Promote')
    assert.equal(
      longerCloser,
      '<pre><code class="language-sh">echo hi</code></pre>\n<h2 id="promote">Promote</h2>'
    )

    const commitResolved = buildDocumentationSite({
      distDir: outDir,
      useGitHistory: false,
      env: { APP_VERSION: 'v0.0.1', VERCEL_GIT_COMMIT_MESSAGE: 'release: v0.2.0 (#19)\n\nNotes' },
    })
    assert.equal(commitResolved.version, '0.2.0')
    assert.equal(commitResolved.release_version, 'v0.2.0')

    const branchResolved = buildDocumentationSite({
      distDir: outDir,
      useGitHistory: false,
      env: { APP_VERSION: '0.0.1', VERCEL_GIT_COMMIT_REF: 'release/v0.3.0' },
    })
    assert.equal(branchResolved.version, '0.3.0')
    assert.equal(branchResolved.release_version, 'v0.3.0')

    const baselineResolved = buildDocumentationSite({
      distDir: outDir,
      useGitHistory: false,
      env: {},
    })
    assert.equal(baselineResolved.version, '0.0.1')
    assert.equal(baselineResolved.release_version, 'v0.0.1')
  } finally {
    rmSync(outDir, { recursive: true, force: true })
  }
})

test('@eggysh/docs extracts Right-Nav ToC headings, renders GFM tables, resolves all 4+local stages, and emits public-only manifests', () => {
  const pages = loadAndValidateDocs()
  const depsPage = pages.find((p) => p.slug === '/cli/deps')
  assert.ok(depsPage)
  const depsHeadings = extractMarkdownHeadings(depsPage.body)
  assert.ok(depsHeadings.some((h) => h.id === 'status' && h.level === 2))
  assert.ok(depsHeadings.some((h) => h.id === 'promote' && h.level === 2))

  const gitflowPage = pages.find((p) => p.slug === '/guides/gitflow')
  assert.ok(gitflowPage)
  const gitflowHeadings = extractMarkdownHeadings(gitflowPage.body)
  assert.ok(gitflowHeadings.some((h) => h.id === '3-tier-zero-sync-commit-protocol'))

  const distributionPage = pages.find((p) => p.slug === '/guides/distribution')
  assert.ok(distributionPage)
  const distHtml = renderSafeMarkdownHtml(distributionPage.body)
  assert.match(distHtml, /<table><thead><tr><th>Stage<\/th>/)
  assert.match(distHtml, /docs-stg\.domain\.com/)

  assert.equal(resolveDocsStageFromHost('docs.eggy.sh'), 'PROD')
  assert.equal(resolveDocsStageFromHost('docs-stg.eggy.sh'), 'STG')
  assert.equal(resolveDocsStageFromHost('docs-hot.eggy.sh'), 'HOT')
  assert.equal(resolveDocsStageFromHost('docs-dev.eggy.sh'), 'DEV')
  assert.equal(resolveDocsStageFromHost('localhost'), 'LOCAL')
  assert.equal(resolveDocsStageFromHost('release/v0.2.0'), 'STG')
  assert.equal(resolveDocsStageFromHost('hotfix/v0.1.2'), 'HOT')

  const pubDir = mkdtempSync(join(tmpdir(), 'eggy-docs-public-'))
  try {
    const manifest = buildDocumentationSite({
      publicDir: pubDir,
      publicOnly: true,
      useGitHistory: false,
      env: {},
    })
    assert.equal(existsSync(join(pubDir, 'search-manifest.json')), true)
    assert.equal(existsSync(join(pubDir, 'version.json')), true)
    assert.equal(existsSync(join(pubDir, 'health.json')), true)
    assert.equal(existsSync(join(pubDir, 'index.html')), false)
    assert.ok(Array.isArray(manifest.pages[0]?.headings))
  } finally {
    rmSync(pubDir, { recursive: true, force: true })
  }
})

test('@eggysh/docs covers all 20 ecosystem guides & 37 CLI commands and enforces transparent Eggy Studio & official 3rd-party icons', () => {
  const pages = loadAndValidateDocs()
  assert.equal(pages.length, 20)

  const expectedSlugs = [
    '/',
    '/guides/quickstart',
    '/guides/gitflow',
    '/guides/scaffolding',
    '/guides/provisioning',
    '/guides/integrations',
    '/guides/gitops',
    '/guides/security-oidc',
    '/guides/distribution',
    '/guides/cli',
    '/cli/setup',
    '/cli/delivery',
    '/cli/release',
    '/cli/deps',
    '/cli/dependabot',
    '/cli/vercel',
    '/cli/coolify',
    '/cli/npm',
    '/cli/studio',
    '/cli/account',
  ]
  assert.deepEqual(
    pages.map((p) => p.slug),
    expectedSlugs
  )
  assert.deepEqual(
    pages.map((p) => p.order),
    expectedSlugs.map((_, i) => i)
  )

  const integrationsPage = pages.find((p) => p.slug === '/guides/integrations')
  assert.ok(integrationsPage)
  assert.match(integrationsPage.body, /Auto-Integrated Out-of-the-Box During `eggy create`/)
  assert.match(integrationsPage.body, /73 Studio Hub Providers/)
  assert.match(integrationsPage.body, /14 Social Identity/)

  const setupPage = pages.find((p) => p.slug === '/cli/setup')
  assert.ok(setupPage)
  assert.match(setupPage.body, /--eggy-preset/)
  assert.match(setupPage.body, /--coolify-generate-ssh-key/)

  const brandMarkSrc = readFileSync(new URL('../src/components/eggy-brand-mark.tsx', import.meta.url), 'utf8')
  assert.match(brandMarkSrc, /export function EggyBrandMark/)
  assert.match(brandMarkSrc, /bg-primary text-primary-foreground/)
  assert.match(brandMarkSrc, /export function EggyBrandIcon/)
  assert.match(brandMarkSrc, /bg-transparent/)

  const thirdPartySrc = readFileSync(new URL('../src/components/third-party-brand-icons.tsx', import.meta.url), 'utf8')
  for (const symbol of [
    'GitHubBrandIcon',
    'DependabotBrandIcon',
    'NpmBrandIcon',
    'VercelBrandIcon',
    'CoolifyBrandIcon',
    'SupabaseBrandIcon',
    'CloudflareBrandIcon',
    'CodeRabbitBrandIcon',
    'CodecovBrandIcon',
    'resolveExternalLinkBrandIcon',
    'resolveProviderNameBrandIcon',
  ]) {
    assert.ok(thirdPartySrc.includes(`export function ${symbol}`), `Missing ${symbol}`)
  }

  const docsShellSrc = readFileSync(new URL('../src/components/docs/docs-shell.tsx', import.meta.url), 'utf8')
  assert.match(docsShellSrc, /<EggyBrandMark size="sidebar" \/>/)
  assert.match(docsShellSrc, /<EggyBrandIcon \/>\s*<span[^>]*>Eggy Studio<\/span>/)
  assert.match(docsShellSrc, /<GitHubBrandIcon \/>\s*<span[^>]*>GitHub @eggysh<\/span>/)
  assert.match(docsShellSrc, /<NpmBrandIcon \/>\s*<span[^>]*>NPM @eggysh<\/span>/)
})
