import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  buildDocumentationSite,
  escapeHtml,
  loadAndValidateDocs,
  parseFrontmatterDocument,
  readDocsVersion,
  renderSafeMarkdownHtml,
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
