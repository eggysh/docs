/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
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
    assert.match(quickstartHtml, /npx @eggysh\/cli@latest create/)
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

test('@eggysh/docs covers all 21 ecosystem guides & 40 CLI commands and enforces transparent Eggy Studio & official 3rd-party icons', () => {
  const pages = loadAndValidateDocs()
  assert.equal(pages.length, 21)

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
    '/cli/slack',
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
  assert.match(setupPage.body, /--\[no-\]slack/)
  assert.match(setupPage.body, /pnpm backoffice:provision/)

  const slackPage = pages.find((p) => p.slug === '/cli/slack')
  assert.ok(slackPage)
  assert.match(slackPage.body, /Smart Collision Guard/)
  assert.match(slackPage.body, /--on-conflict/)

  const scaffoldingPage = pages.find((p) => p.slug === '/guides/scaffolding')
  assert.ok(scaffoldingPage)
  assert.match(scaffoldingPage.body, /devices:core:read/)
  assert.match(scaffoldingPage.body, /anonymized `\/24` IPv4 and `\/48` IPv6/)
  assert.match(scaffoldingPage.body, /Per-OS Family Isolation/)
  assert.match(scaffoldingPage.body, /pnpm backoffice:provision --vercel --verify-live/)

  const provisioningPage = pages.find((p) => p.slug === '/guides/provisioning')
  assert.ok(provisioningPage)
  assert.match(provisioningPage.body, /TAILSCALE_OAUTH_CLIENT_SECRET/)
  assert.match(provisioningPage.body, /BACKOFFICE_OWNER_PASSWORD_HASH/)

  const vercelPage = pages.find((p) => p.slug === '/cli/vercel')
  assert.ok(vercelPage)
  assert.match(vercelPage.body, /--\[no-\]backoffice/)
  assert.match(vercelPage.body, /devices:core:read/)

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
    'SlackBrandIcon',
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
  assert.equal(
    docsShellSrc.includes('<SidebarGroupLabel>Ecosystem</SidebarGroupLabel>'),
    false,
    'DocsShell left sidebar must not duplicate footer Surfaces/Ecosystem links'
  )
  assert.match(docsShellSrc, /aria-label="GitHub @eggysh"[\s\S]*?<GitHubBrandIcon \/>/)
  assert.match(docsShellSrc, /aria-label="NPM @eggysh"[\s\S]*?<NpmBrandIcon \/>/)
  const articleSrc = readFileSync(new URL('../src/components/docs/docs-markdown-article.tsx', import.meta.url), 'utf8')
  assert.match(articleSrc, /<Table\b/)
  assert.equal(/<table\b/.test(articleSrc), false, 'DocsMarkdownArticle must use official shadcn <Table> instead of raw <table>')
  assert.equal(
    docsShellSrc.includes('Switch documentation environment'),
    false,
    'DocsShell header must not include an environment switcher button'
  )
  assert.equal(
    docsShellSrc.includes('Documentation Environments'),
    false,
    'DocsShell header must not include an environment dropdown menu'
  )
})

test('@eggysh/docs wires FeedbackActionLink and hardened /api/feedback across every footer surface', () => {
  const siteLegalFooterSrc = readFileSync(
    new URL('../src/components/site-legal-footer.tsx', import.meta.url),
    'utf8'
  )
  assert.ok(
    siteLegalFooterSrc.includes('&mdash; {APP_VERSION}'),
    'SiteLegalFooter must render plain em-dash APP_VERSION beside copyright'
  )
  assert.equal(
    siteLegalFooterSrc.includes('<Badge'),
    false,
    'SiteLegalFooter must not render a bordered Badge around APP_VERSION'
  )
  assert.equal(
    siteLegalFooterSrc.includes('<EggyBrandIcon'),
    false,
    'SiteLegalFooter links must remain clean text-only without stray icons'
  )
  assert.match(
    siteLegalFooterSrc,
    />\s*Studio\s*<[\s\S]{0,400}Support[\s\S]{0,400}Status[\s\S]{0,400}Terms of Service[\s\S]{0,400}Privacy Policy[\s\S]{0,400}<FeedbackActionLink[\s\S]{0,200}<CookiePreferencesActionLink/,
    'SiteLegalFooter must include Studio, Support, Status, Terms of Service, Privacy Policy, FeedbackActionLink, and CookiePreferencesActionLink'
  )

  for (const relPath of [
    '../src/components/docs/docs-shell.tsx',
    '../src/app/terms/page.tsx',
    '../src/app/privacy/page.tsx',
    '../src/app/not-found.tsx',
    '../src/app/error.tsx',
  ]) {
    const src = readFileSync(new URL(relPath, import.meta.url), 'utf8')
    assert.ok(
      src.includes('<SiteLegalFooter'),
      `${relPath} must render SiteLegalFooter so Feedback is available on every footer`
    )
  }

  const globalErrorSrc = readFileSync(
    new URL('../src/app/global-error.tsx', import.meta.url),
    'utf8'
  )
  assert.ok(
    globalErrorSrc.includes('&mdash; {APP_VERSION}'),
    'global-error.tsx footer must render plain em-dash APP_VERSION beside copyright'
  )
  assert.equal(
    globalErrorSrc.includes('<Badge'),
    false,
    'global-error.tsx footer must not render a bordered Badge around APP_VERSION'
  )
  assert.match(
    globalErrorSrc,
    />\s*Studio\s*<[\s\S]{0,400}Support[\s\S]{0,400}Status[\s\S]{0,400}Terms of Service[\s\S]{0,400}Privacy Policy[\s\S]{0,400}<FeedbackActionLink[\s\S]{0,200}<CookiePreferencesActionLink/,
    'global-error.tsx footer must include Studio, Support, Status, Terms of Service, Privacy Policy, FeedbackActionLink, and CookiePreferencesActionLink'
  )
  assert.ok(globalErrorSrc.includes('Reload Docs'))

  const termsSrc = readFileSync(new URL('../src/app/terms/page.tsx', import.meta.url), 'utf8')
  assert.ok(termsSrc.includes('GitHub, Inc.'))
  assert.ok(termsSrc.includes('MIT License'))
  assert.ok(termsSrc.includes('<LegalPageHeader kind="terms"'))
  assert.ok(termsSrc.includes('Eggy Docs Terms of Service'))
  assert.ok(termsSrc.includes('Governed by the Eggy Terms of Service.'))
  assert.equal(termsSrc.includes('Eggy Studio Terms of Service'), false)

  const privacySrc = readFileSync(new URL('../src/app/privacy/page.tsx', import.meta.url), 'utf8')
  assert.ok(privacySrc.includes('Eggy Support'))
  assert.ok(privacySrc.includes('Vercel Inc.'))
  assert.ok(privacySrc.includes('<LegalPageHeader kind="privacy"'))
  assert.ok(privacySrc.includes('Eggy Docs Privacy Policy'))
  assert.ok(privacySrc.includes('Governed by the Eggy Privacy Policy.'))
  assert.equal(privacySrc.includes('Eggy Studio Privacy Policy'), false)

  const legalHeaderSrc = readFileSync(
    new URL('../src/components/legal-page-header.tsx', import.meta.url),
    'utf8'
  )
  assert.ok(legalHeaderSrc.includes('Eggy Terms of Service'))
  assert.ok(legalHeaderSrc.includes('Eggy Privacy Policy'))
  assert.ok(legalHeaderSrc.includes('<HistoryBackButton'))
  assert.ok(legalHeaderSrc.includes('iconOnly'))
  assert.equal(legalHeaderSrc.includes('label="Back"'), false)
  assert.ok(
    legalHeaderSrc.indexOf('<HistoryBackButton') <
      legalHeaderSrc.indexOf('<EggyBrandMark')
  )
  assert.ok(legalHeaderSrc.includes('resolveStudioLandingNavigationUrl'))

  const feedbackDialogSrc = readFileSync(
    new URL('../src/components/feedback-action-dialog.tsx', import.meta.url),
    'utf8'
  )
  assert.ok(feedbackDialogSrc.includes('fetch("/api/feedback"'))
  assert.ok(feedbackDialogSrc.includes('<Dialog'))
  assert.ok(feedbackDialogSrc.includes('<Textarea'))
  assert.equal(feedbackDialogSrc.includes('select-none'), false)
  assert.equal(feedbackDialogSrc.includes('cursor-default'), false)

  const feedbackRouteSrc = readFileSync(
    new URL('../src/app/api/feedback/route.ts', import.meta.url),
    'utf8'
  )
  assert.ok(feedbackRouteSrc.includes('"Cache-Control": "no-store"'))
  assert.ok(feedbackRouteSrc.includes('isSameOriginMutation'))
  assert.ok(feedbackRouteSrc.includes('MAX_FEEDBACK_BODY_BYTES'))
  assert.ok(feedbackRouteSrc.includes('RATE_LIMIT_MAX_REQUESTS'))
  assert.ok(feedbackRouteSrc.includes('redirect: "error"'))
  assert.ok(feedbackRouteSrc.includes('AbortSignal.timeout('))

  const outDir = mkdtempSync(join(tmpdir(), 'eggy-docs-footer-'))
  try {
    buildDocumentationSite({ distDir: outDir, useGitHistory: false, env: {} })
    const indexHtml = readFileSync(join(outDir, 'index.html'), 'utf8')
    assert.match(
      indexHtml,
      /<footer>[\s\S]*&mdash;\s*v\d+\.\d+\.\d+[\s\S]*>Studio<[\s\S]*Support[\s\S]*Status[\s\S]*Terms of Service[\s\S]*Privacy Policy[\s\S]*Feedback[\s\S]*Cookie[\s\S]*<\/footer>/
    )
  } finally {
    rmSync(outDir, { recursive: true, force: true })
  }
})

test('@eggysh/docs directs the top-left sidebar Eggy brand and static header brand to the Eggy landing page', async () => {
  const {
    getStatusUrl,
    getStudioUrl,
    getSupportUrl,
    isSameSiteStudioHost,
    resolveStudioLandingNavigationUrl,
  } = await import('../src/lib/site-config.ts')

  assert.equal(getStudioUrl('/', 'PROD'), 'https://eggy.sh')
  assert.equal(getStudioUrl('/terms', 'STG'), 'https://stg.eggy.sh/terms')
  assert.equal(getStudioUrl('/', 'LOCAL'), 'http://localhost:3000')
  assert.equal(getSupportUrl('/', 'PROD'), 'https://support.eggy.sh')
  assert.equal(getSupportUrl('/', 'HOT'), 'https://support-hot.eggy.sh')
  assert.equal(getSupportUrl('/', 'STG'), 'https://support-stg.eggy.sh')
  assert.equal(getSupportUrl('/', 'DEV'), 'https://support-dev.eggy.sh')
  assert.equal(getSupportUrl('/', 'LOCAL'), 'http://localhost:3003')
  assert.equal(getStatusUrl('/', 'PROD'), 'https://status.eggy.sh')
  assert.equal(getStatusUrl('/', 'HOT'), 'https://status-hot.eggy.sh')
  assert.equal(getStatusUrl('/', 'STG'), 'https://status-stg.eggy.sh')
  assert.equal(getStatusUrl('/', 'DEV'), 'https://status-dev.eggy.sh')
  assert.equal(getStatusUrl('/', 'LOCAL'), 'http://localhost:3004')

  assert.equal(isSameSiteStudioHost('localhost', 'http://localhost:3000'), true)
  assert.equal(isSameSiteStudioHost('docs.eggy.sh', 'https://eggy.sh'), true)
  assert.equal(isSameSiteStudioHost('docs-stg.eggy.sh', 'https://stg.eggy.sh'), true)
  assert.equal(isSameSiteStudioHost('docs-hot.eggy.sh', 'https://hot.eggy.sh'), true)
  assert.equal(isSameSiteStudioHost('docs-dev.eggy.sh', 'https://dev.eggy.sh'), true)
  assert.equal(isSameSiteStudioHost('127.0.0.1', 'http://localhost:3000'), false)
  assert.equal(
    isSameSiteStudioHost('eggy-docs-preview.vercel.app', 'https://stg.eggy.sh'),
    false
  )
  assert.equal(isSameSiteStudioHost(undefined, 'https://eggy.sh'), false)

  assert.equal(
    resolveStudioLandingNavigationUrl('LOCAL', 'localhost'),
    'http://localhost:3000/surface?to=landing'
  )
  assert.equal(
    resolveStudioLandingNavigationUrl('PROD', 'docs.eggy.sh'),
    'https://eggy.sh/surface?to=landing'
  )
  assert.equal(
    resolveStudioLandingNavigationUrl('STG', 'docs-stg.eggy.sh'),
    'https://stg.eggy.sh/surface?to=landing'
  )
  assert.equal(
    resolveStudioLandingNavigationUrl('HOT', 'docs-hot.eggy.sh'),
    'https://hot.eggy.sh/surface?to=landing'
  )
  assert.equal(
    resolveStudioLandingNavigationUrl('DEV', 'docs-dev.eggy.sh'),
    'https://dev.eggy.sh/surface?to=landing'
  )
  assert.equal(
    resolveStudioLandingNavigationUrl('LOCAL', '127.0.0.1'),
    'http://localhost:3000'
  )
  assert.equal(
    resolveStudioLandingNavigationUrl('STG', 'eggy-docs-preview.vercel.app'),
    'https://stg.eggy.sh'
  )
  assert.equal(
    resolveStudioLandingNavigationUrl('PROD', undefined),
    'https://eggy.sh'
  )

  const docsShellSrc = readFileSync(
    new URL('../src/components/docs/docs-shell.tsx', import.meta.url),
    'utf8'
  )
  const sidebarHeaderMatch = docsShellSrc.match(
    /<SidebarHeader[\s\S]*?<\/SidebarHeader>/
  )
  assert.ok(sidebarHeaderMatch, 'DocsLeftSidebar must render SidebarHeader')
  const sidebarHeaderSrc = sidebarHeaderMatch[0]
  assert.match(sidebarHeaderSrc, /tooltip="Back to Landing Page"/)
  assert.match(
    sidebarHeaderSrc,
    /<a[\s\S]*?href=\{studioOrigin\}[\s\S]*?onClick=\{handleLandingBrandClick\}/
  )
  assert.equal(
    sidebarHeaderSrc.includes('<Link href="/"'),
    false,
    'SidebarHeader top-left brand must direct to the Eggy landing page instead of in-docs /'
  )
  assert.ok(
    sidebarHeaderSrc.includes('Eggy Docs'),
    'SidebarHeader must retain Eggy Docs brand label'
  )
  const docsHeaderMatch = docsShellSrc.match(/<header[\s\S]*?<\/header>/)
  assert.ok(docsHeaderMatch, 'DocsShell must render sticky center header')
  assert.equal(
    docsHeaderMatch[0].includes('Eggy Docs'),
    false,
    'DocsShell sticky header breadcrumb must not repeat Eggy Docs'
  )
  assert.equal(
    docsShellSrc.includes('BreadcrumbLink'),
    false,
    'DocsShell must not keep unused BreadcrumbLink import'
  )

  const outDir = mkdtempSync(join(tmpdir(), 'eggy-docs-brand-'))
  try {
    buildDocumentationSite({ distDir: outDir, useGitHistory: false, env: {} })
    const indexHtml = readFileSync(join(outDir, 'index.html'), 'utf8')
    assert.match(
      indexHtml,
      /<header>[\s\S]*<a href="https:\/\/eggy\.sh"><strong>Eggy Docs<\/strong><\/a>[\s\S]*<\/header>/
    )
  } finally {
    rmSync(outDir, { recursive: true, force: true })
  }
})

test('Wave 3B hardening: protocol-relative link defense, canonical OIDC policy schema, 26 gitops inputs + 13 outputs, and @eggysh/core SDK docs', () => {
  // 1. Protocol-relative //evil.example links must NOT be rendered as anchor tags
  const renderedProtoRel = renderSafeMarkdownHtml('Avoid [phish](//evil.example/xss) links.')
  assert.doesNotMatch(renderedProtoRel, /<a\s+href="\/\/evil\.example/)

  // 2. Canonical OIDC policy schema in /guides/security-oidc
  const pages = loadAndValidateDocs()
  const oidcPage = pages.find((p) => p.slug === '/guides/security-oidc')
  assert.ok(oidcPage)
  assert.match(oidcPage.body, /"policies":\s*\[/)
  assert.doesNotMatch(oidcPage.body, /"requireMainOrProtectedRef"/)

  // 3. All 26 inputs, 13 outputs, v0.5.10 SHA pin in /guides/gitops, and C-05 pr.yml workflow parity
  const gitopsPage = pages.find((p) => p.slug === '/guides/gitops')
  assert.ok(gitopsPage)
  assert.match(gitopsPage.body, /eggysh\/gitops@63eaf6b43676872642694ee259d6188c3e43b8f1 # v0\.5\.10/)
  const prYml = readFileSync(new URL('../.github/workflows/pr.yml', import.meta.url), 'utf8')
  assert.match(prYml, /eggysh\/gitops@63eaf6b43676872642694ee259d6188c3e43b8f1 # v0\.5\.10/)
  assert.match(prYml, /ready_for_review,\s*converted_to_draft/)
  assert.match(prYml, /\/production/)
  assert.match(prYml, /\/sync-dev/)
  assert.match(prYml, /mode:\s*pr-merge\s+use-oidc:\s*"true"/)
  assert.doesNotMatch(prYml, /pull_request\.merged\s*==\s*true/)
  assert.match(gitopsPage.body, /All 26 Inputs/)
  assert.match(gitopsPage.body, /All 13 Outputs/)
  for (const token of ['ssh-signing-key', 'tagger-name', 'Eggy Bot', 'tagger-email', 'skipped', 'gitops-mode-app', 'dev-sync-status']) {
    assert.ok(gitopsPage.body.includes(token), `gitops.md must document ${token}`)
  }

  // 4. @eggysh/core 14 subpath exports & SHA-256 SSoT sync documented in /guides/scaffolding
  const scaffoldingPage = pages.find((p) => p.slug === '/guides/scaffolding')
  assert.ok(scaffoldingPage)
  assert.match(scaffoldingPage.body, /@eggysh\/core\/mfa-webauthn/)
  assert.match(scaffoldingPage.body, /sync-consumers\.mjs/)

  // 5. CLI command count reconciled to 40 on README.md, index.md, cli.md, distribution.md, and opengraph-image.tsx
  const readmeTxt = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
  const ogImgTxt = readFileSync(new URL('../src/app/opengraph-image.tsx', import.meta.url), 'utf8')
  const indexPage = pages.find((p) => p.slug === '/')
  const cliGuidePage = pages.find((p) => p.slug === '/guides/cli')
  const distGuidePage = pages.find((p) => p.slug === '/guides/distribution')
  assert.ok(indexPage && cliGuidePage && distGuidePage)
  assert.match(readmeTxt, /40 CLI Commands/)
  assert.match(readmeTxt, /all \*\*40 commands\*\*/)
  assert.match(ogImgTxt, /40-command CLI reference/)
  assert.match(indexPage.body, /all 40 commands/)
  assert.match(cliGuidePage.body, /Master 40-Command Index/)
  assert.match(cliGuidePage.body, /\*\*`eggy watch`\*\*/)
  assert.match(distGuidePage.body, /40-Command Index/)
  for (const p of [indexPage, cliGuidePage, distGuidePage]) {
    assert.doesNotMatch(p.body, /39-[Cc]ommand|all 39|38-[Cc]ommand|all 38|37-[Cc]ommand|all 37|36-[Cc]ommand|all 36/)
    assert.doesNotMatch(p.body, /@\^0\.1\./)
  }

  // 6. Eggy 5 Strict Mandatory Task Rules documented in /cli/delivery and /guides/gitflow
  const deliveryPage = pages.find((p) => p.slug === '/cli/delivery')
  const gitflowPage = pages.find((p) => p.slug === '/guides/gitflow')
  assert.ok(deliveryPage && gitflowPage)
  for (const [label, body] of [
    ['/cli/delivery', deliveryPage.body],
    ['/guides/gitflow', gitflowPage.body],
  ]) {
    assert.match(body, /5 Strict Mandatory.*Task Rules/i, `${label} must document 5 Strict Mandatory Task Rules`)
    assert.match(body, /unit tests/i, `${label} must document unit tests`)
    assert.match(body, /integration/i, `${label} must document integration tests`)
    assert.match(body, /component/i, `${label} must document component tests`)
    assert.match(body, /E2E/i, `${label} must document E2E tests`)
    assert.match(body, /README\.md/, `${label} must document README.md updates`)
    assert.match(body, /ESLint/i, `${label} must document ESLint default lint`)
    assert.match(body, /security checks/i, `${label} must document security checks`)
  }

  // 7. Natural language-badge casing & global double-submit + disabled-anchor guards
  const codeBlockSrc = readFileSync(
    new URL('../src/components/docs/code-block-card.tsx', import.meta.url),
    'utf8'
  )
  assert.ok(codeBlockSrc.includes('formatCodeLanguageLabel'))
  assert.equal(codeBlockSrc.includes('uppercase'), false)

  const appProvidersSrc = readFileSync(
    new URL('../src/components/app-providers.tsx', import.meta.url),
    'utf8'
  )
  assert.ok(appProvidersSrc.includes('GlobalDoubleSubmitGuard'))

  const docsGlobalsCss = readFileSync(
    new URL('../src/app/globals.css', import.meta.url),
    'utf8'
  )
  assert.ok(docsGlobalsCss.includes('[data-slot="button"][aria-disabled="true"]'))

  // 8. Eggy first-party latest-version policy enforcement (@eggysh/cli@latest & workflow pin parity)
  const dependabotDoc = pages.find((p) => p.slug === '/cli/dependabot')
  const depsDoc = pages.find((p) => p.slug === '/cli/deps')
  assert.ok(dependabotDoc && depsDoc)
  for (const [slug, body] of [
    ['/cli/dependabot', dependabotDoc.body],
    ['/cli/deps', depsDoc.body],
  ]) {
    assert.match(body, /@eggysh\/cli@latest/, `${slug} must invoke @eggysh/cli@latest`)
    assert.doesNotMatch(body, /@eggysh\/cli@\^0\.1\./, `${slug} must not reference stale @eggysh/cli@^0.1.x`)
  }
  for (const page of pages) {
    assert.doesNotMatch(
      page.body,
      /npx\s+(?:--yes\s+)?@eggysh\/cli\s+[a-z]/,
      `${page.slug} must invoke @eggysh/cli@latest instead of bare cached npx @eggysh/cli`
    )
  }
  const expectedGitopsPin = gitopsPage.body.match(/uses:\s*(eggysh\/gitops@[0-9a-f]{40}\s*#\s*v[^\r\n]+)/)?.[1]?.trim()
  assert.ok(expectedGitopsPin, 'content/guides/gitops.md must declare a 40-char SHA eggysh/gitops pin')
  for (const wf of ['issue.yml', 'pr.yml', 'release.yml']) {
    const wfTxt = readFileSync(new URL(`../.github/workflows/${wf}`, import.meta.url), 'utf8')
    const matches = [...wfTxt.matchAll(/uses:\s*(eggysh\/gitops@[^\r\n]+)/g)].map((m) => m[1].trim())
    assert.ok(matches.length > 0, `.github/workflows/${wf} must reference eggysh/gitops`)
    for (const ref of matches) {
      assert.equal(ref, expectedGitopsPin, `.github/workflows/${wf} must match latest ${expectedGitopsPin}`)
    }
  }

  // 9. Unprotected & GitHub Free Private Repository warn-and-allow policy & 5 compensating software guards
  const provisioningPage = pages.find((p) => p.slug === '/guides/provisioning')
  assert.ok(provisioningPage)
  assert.match(gitflowPage.body, /Unprotected & GitHub Free Private Repository Compatibility/i)
  assert.match(gitflowPage.body, /delete_branch_on_merge: false/i)
  assert.match(gitflowPage.body, /5 compensating software guards/i)
  assert.match(provisioningPage.body, /GitHub Free/i)
  assert.match(gitopsPage.body, /Unprotected Private Repository Warnings/i)

  // 10. CodeRabbit v2 config hygiene & Backoffice Tier-2 CGNAT opt-in documentation parity
  const crConfig = readFileSync(new URL('../.coderabbit.yaml', import.meta.url), 'utf8')
  assert.match(crConfig, /profile:\s*"quiet"/)
  assert.match(crConfig, /min_blocking_severity:\s*"major"/)
  assert.match(crConfig, /approve_on_skipped_review:\s*false/)
  assert.match(crConfig, /\^release\/v\.\+\$/)
  assert.match(crConfig, /\^hotfix\/v\.\+\$/)
  assert.doesNotMatch(crConfig, /request_changes_workflow/)
  assert.doesNotMatch(crConfig, /eggysh\/platform/)
  const scaffoldingGuidePage = pages.find((p) => p.slug === '/guides/scaffolding')
  assert.ok(scaffoldingGuidePage)
  assert.match(scaffoldingGuidePage.body, /BACKOFFICE_TAILSCALE_ALLOW_CGNAT_ASN=1/)
  assert.match(scaffoldingGuidePage.body, /--allow-cgnat-asn/)
  assert.match(scaffoldingGuidePage.body, /CODE_REVIEW_ZERO_PING_PONG\.md/)
  assert.match(gitflowPage.body, /CODE_REVIEW_ZERO_PING_PONG\.md/)
  assert.match(gitflowPage.body, /min_blocking_severity:\s*"major"/)
  const setupGuidePage = pages.find((p) => p.slug === '/cli/setup')
  const releaseGuidePage = pages.find((p) => p.slug === '/cli/release')
  const accountGuidePage = pages.find((p) => p.slug === '/cli/account')
  assert.ok(setupGuidePage && releaseGuidePage && accountGuidePage)
  assert.match(setupGuidePage.body, /--\[no-\]coderabbit-cli/)
  assert.match(setupGuidePage.body, /--reviewer <csv>/)
  assert.match(setupGuidePage.body, /greptile\.json/)
  assert.match(deliveryPage.body, /min_blocking_severity:\s*"major"/)
  assert.match(deliveryPage.body, /--cherry-pick/)
  assert.match(deliveryPage.body, /## `eggy watch`/)
  assert.match(deliveryPage.body, /--offline/)
  assert.match(deliveryPage.body, /gemini-3\.5-flash-lite/)
  assert.match(deliveryPage.body, /--resolve \[auto\\\|ours\\\|theirs\]/)
  assert.doesNotMatch(deliveryPage.body, /--resolve <theirs\\\|ours>/)
  assert.match(depsDoc.body, /deps pool/)
  assert.match(depsDoc.body, /deps check/)
  assert.match(depsDoc.body, /pause-dependabot/)
  assert.match(depsDoc.body, /hold-dependencies/)
  assert.match(releaseGuidePage.body, /fix\/rollback-to-<tag>/)
  assert.match(releaseGuidePage.body, /--revert-commit/)
  assert.match(gitflowPage.body, /fix\/rollback-to-<tag>/)
  assert.match(accountGuidePage.body, /coderabbit/)
  assert.match(accountGuidePage.body, /upgrade\|cancel/)
  const vercelGuidePage = pages.find((p) => p.slug === '/cli/vercel')
  assert.ok(vercelGuidePage)
  assert.match(vercelGuidePage.body, /--from-env/)
  assert.match(
    vercelGuidePage.body,
    /\|\s*`--\[no-\]isolate-production-secrets`\s*\|\s*`false`\s*\|/
  )
  assert.equal(readFileSync(new URL('../.nvmrc', import.meta.url), 'utf8').trim(), '24')
  assert.equal(readFileSync(new URL('../.node-version', import.meta.url), 'utf8').trim(), '24')
  const invariantsTxt = readFileSync(
    new URL('../.coderabbit/CODE_INVARIANTS.md', import.meta.url),
    'utf8'
  )
  assert.match(invariantsTxt, /EGGYSH_LATEST_VERSION_POLICY\.md/)
  const secVerifierTxt = readFileSync(
    new URL('../scripts/verify-security.mjs', import.meta.url),
    'utf8'
  )
  assert.match(secVerifierTxt, /64\s*\*\s*1024\s*\*\s*1024/)
  assert.match(secVerifierTxt, /\\\.env\[\^\/\]\*/)
  const cocTxt = readFileSync(new URL('../CODE_OF_CONDUCT.md', import.meta.url), 'utf8')
  assert.doesNotMatch(cocTxt, /reported to the \[/)
  const tokenPolicyTxt = readFileSync(new URL('../.github/eggy-token-policy.json', import.meta.url), 'utf8')
  assert.match(tokenPolicyTxt, /"workflow_dispatch"/)
  const nextCfgTxt = readFileSync(new URL('../next.config.ts', import.meta.url), 'utf8')
  assert.match(nextCfgTxt, /isPreV1Release/)

  // 11. Wave 17 2-layer progressive-disclosure governance & Singapore/SIAC legal sync
  const legalComplianceTxt = readFileSync(
    new URL('../eggy/LEGAL_COMPLIANCE.md', import.meta.url),
    'utf8'
  )
  assert.match(legalComplianceTxt, /laws of the Republic of Singapore/)
  assert.match(legalComplianceTxt, /SIAC Rules/)
  assert.doesNotMatch(legalComplianceTxt, /BANI Jakarta/)
  const secretPolicyTxt = readFileSync(
    new URL('../eggy/SECRET_ENV_POLICY.md', import.meta.url),
    'utf8'
  )
  assert.ok(secretPolicyTxt.includes('Allowlist-Only Plaintext (`PUBLIC_PLAIN_ENV_KEYS`)'))
  assert.ok(
    secretPolicyTxt.includes(
      'https://github.com/eggysh/core/blob/main/src/blueprints/secret-env-policy.ts'
    )
  )
  assert.ok(secretPolicyTxt.includes('synced to `@eggysh/cli` and `@eggysh/platform`'))
  for (const entrypoint of ['../CLAUDE.md', '../GEMINI.md']) {
    const entryTxt = readFileSync(new URL(entrypoint, import.meta.url), 'utf8')
    assert.match(entryTxt, /\[AGENTS\.md\]\(\.\/AGENTS\.md\)/)
    assert.doesNotMatch(entryTxt, /^@AGENTS\.md/m)
  }
})

test('PR-Q1 H-24: @eggysh/docs ESLint enforces TypeScript AST rules across .ts and .tsx files', async () => {
  const { ESLint } = await import('eslint')
  const { fileURLToPath } = await import('node:url')
  const { dirname, join, resolve } = await import('node:path')
  const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const eslint = new ESLint({ cwd: docsRoot })

  const badResults = await eslint.lintText(
    [
      'const unusedDocsFlag = 1',
      'enum DuplicateDocTab { Unset, Guides = "g", Cli = `g`, NegA = -2, NegB = -2 }',
      'const maybeDoc: { meta?: { slug?: string } } = {}',
      'const titleVal: string | null = "Docs"',
      'export const extraBang = titleVal!!',
      'export const optBang = maybeDoc?.meta?.slug!',
      'export const strCast = "docs" as "docs"',
      'export const numCast = 3 as 3',
      'export const activeTab = DuplicateDocTab.Guides',
    ].join('\n'),
    { filePath: join(docsRoot, 'src/lib/__eslint_probe__.ts') }
  )
  const messages = badResults[0]?.messages ?? []
  const ruleIds = new Set(messages.map((m) => m.ruleId))
  assert.ok(ruleIds.has('no-unused-vars'), `Expected no-unused-vars in ${[...ruleIds].join(', ')}`)
  assert.ok(ruleIds.has('@typescript-eslint/no-duplicate-enum-values'))
  assert.equal(
    messages.filter((m) => m.ruleId === '@typescript-eslint/no-duplicate-enum-values').length,
    2
  )
  assert.ok(ruleIds.has('@typescript-eslint/no-extra-non-null-assertion'))
  assert.ok(ruleIds.has('@typescript-eslint/no-non-null-asserted-optional-chain'))
  assert.ok(ruleIds.has('@typescript-eslint/prefer-as-const'))

  const cleanTs = await eslint.lintText(
    [
      'import type { ReactNode } from "react"',
      'const docDefaults = { toc: true }',
      'namespace DocsNs { export interface Section { ok: boolean } }',
      'interface BaseMeta { slug: string }',
      'interface PageMeta extends BaseMeta { slot?: ReactNode }',
      'const makeDynBase = () => class {}',
      'class BaseEntry {}',
      'class DocEntry extends BaseEntry implements DocsNs.Section {',
      '  ok = true',
      '  constructor(public readonly order: number, public readonly status = 200) { super() }',
      '}',
      'class DynEntry extends makeDynBase() {}',
      'type DefaultsType = typeof docDefaults',
      'function buildEntry(_meta: PageMeta, _d: DefaultsType): DocEntry {',
      '  void DynEntry',
      '  return new DocEntry(1)',
      '}',
      'export { buildEntry }',
    ].join('\n'),
    { filePath: join(docsRoot, 'src/lib/__eslint_clean_probe__.ts') }
  )
  assert.deepEqual(cleanTs[0]?.messages ?? [], [])

  const cleanTsx = await eslint.lintText(
    [
      'function DocsPill() { return null }',
      'const DocsUi = { Card: () => null }',
      'export function DocsProbeView() {',
      '  return <div><DocsPill /><DocsUi.Card /></div>',
      '}',
    ].join('\n'),
    { filePath: join(docsRoot, 'src/components/__eslint_tsx_probe__.tsx') }
  )
  assert.deepEqual(cleanTsx[0]?.messages ?? [], [])
})
