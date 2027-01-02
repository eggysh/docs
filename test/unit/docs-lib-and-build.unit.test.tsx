/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, extname, join, relative, resolve } from "node:path"
import { describe, test } from "node:test"
import { fileURLToPath } from "node:url"
import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import AppleIcon, {
  contentType as appleIconContentType,
  size as appleIconSize,
} from "@/app/apple-icon"
import Icon, {
  contentType as iconContentType,
  size as iconSize,
} from "@/app/icon"
import manifest from "@/app/manifest"
import OpenGraphImage, {
  alt as ogAlt,
  contentType as ogContentType,
  size as ogSize,
} from "@/app/opengraph-image"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import {
  buildDocumentationSite,
  escapeHtml,
  extractMarkdownHeadings,
  loadAndValidateDocs,
  parseFrontmatterDocument,
  readDocsVersion,
  renderSafeMarkdownHtml,
  resolveDocsStageFromHost,
  slugifyHeading,
  splitMarkdownTableRow,
} from "@/build-docs.mjs"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  getAllDocs,
  getDocBySlug,
  getDocNavGroups,
  getDocSearchEntries,
} from "@/lib/docs-server"
import {
  APP_VERSION,
  EGGY_API_STAGE_URLS,
  EGGY_DOCS_STAGE_URLS,
  EGGY_LOCAL_DOCS_URL,
  EGGY_STUDIO_STAGE_URLS,
  getSiteUrl,
  getStatusUrl,
  getStudioUrl,
  getSupportUrl,
  isIndexingAllowed,
  isSameSiteStudioHost,
  resolveRuntimeStageLabel,
  resolveStudioLandingNavigationUrl,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/site-config"
import { toast } from "@/lib/toast"
import { cn } from "@/lib/utils"

const UNIT_DIR = dirname(fileURLToPath(import.meta.url))
const DOCS_ROOT = resolve(UNIT_DIR, "../..")
const SRC_ROOT = resolve(DOCS_ROOT, "src")
const TEST_ROOT = resolve(DOCS_ROOT, "test")

describe("build-docs.mjs deterministic Markdown, SemVer, stage, and manifest engine", () => {
  test("resolves stages, versions, slugs, headings, frontmatter errors, and safe HTML", () => {
    assert.equal(resolveDocsStageFromHost(""), "PROD")
    assert.equal(resolveDocsStageFromHost("docs.eggy.sh"), "PROD")
    assert.equal(resolveDocsStageFromHost("docs-stg.eggy.sh"), "STG")
    assert.equal(resolveDocsStageFromHost("stg.docs.example"), "STG")
    assert.equal(resolveDocsStageFromHost("release/v1.0.0"), "STG")
    assert.equal(resolveDocsStageFromHost("docs-hot.eggy.sh"), "HOT")
    assert.equal(resolveDocsStageFromHost("hot.docs.example"), "HOT")
    assert.equal(resolveDocsStageFromHost("hotfix/v1.0.1"), "HOT")
    assert.equal(resolveDocsStageFromHost("docs-dev.eggy.sh"), "DEV")
    assert.equal(resolveDocsStageFromHost("dev.docs.example"), "DEV")
    assert.equal(resolveDocsStageFromHost("localhost"), "LOCAL")
    assert.equal(resolveDocsStageFromHost("127.0.0.1"), "LOCAL")
    assert.equal(resolveDocsStageFromHost("[::1]"), "LOCAL")
    assert.equal(resolveDocsStageFromHost("preview.localhost"), "LOCAL")

    assert.equal(readDocsVersion({ version: "v1.4.2", useGitHistory: false }), "1.4.2")
    assert.equal(
      readDocsVersion({
        env: { ...process.env, APP_VERSION: "v0.4.0" },
        useGitHistory: false,
      }),
      "0.4.0"
    )
    assert.equal(
      readDocsVersion({
        env: {
          ...process.env,
          APP_VERSION: "0.0.0-development",
          GITHUB_REF_NAME: "hotfix/v0.4.1",
        },
        useGitHistory: false,
      }),
      "0.4.1"
    )

    assert.equal(
      escapeHtml(`& < > " '`),
      "&amp; &lt; &gt; &quot; &#39;"
    )
    assert.equal(slugifyHeading("  `eggy commit --check` & OIDC!  "), "eggy-commit-check-oidc")

    const headings = extractMarkdownHeadings(
      [
        "```md",
        "## Ignored Inside Fence",
        "```",
        "## Overview",
        "### `eggy task` Setup",
        "## Overview",
      ].join("\n")
    )
    assert.deepEqual(headings, [
      { level: 2, text: "Overview", id: "overview" },
      { level: 3, text: "eggy task Setup", id: "eggy-task-setup" },
      { level: 2, text: "Overview", id: "overview-2" },
    ])

    const rendered = renderSafeMarkdownHtml(
      [
        "## Heading",
        "",
        "Use `eggy task` and [Quickstart](/guides/quickstart) or [`cli`](/guides/cli) or [unsafe](javascript:alert(1)).",
        "",
        "- First bullet",
        "- Second bullet",
        "",
        "| Col A | Col B |",
        "| :--- | :--- |",
        "| `a` | <script> |",
        "",
        "```sh",
        "eggy commit --check",
      ].join("\n")
    )
    assert.match(rendered, /<h2 id="heading">Heading<\/h2>/)
    assert.match(rendered, /<a href="\/guides\/quickstart">Quickstart<\/a>/)
    assert.match(rendered, /<a href="\/guides\/cli"><code>cli<\/code><\/a>/)
    assert.doesNotMatch(rendered, /href="javascript:/)
    assert.match(rendered, /<ul>\n<li>First bullet<\/li>\n<li>Second bullet<\/li>\n<\/ul>/)
    assert.match(rendered, /<td>&lt;script&gt;<\/td>/)
    assert.match(rendered, /<pre><code class="language-sh">eggy commit --check<\/code><\/pre>/)

    // GFM table row splitting: escaped pipes outside/inside backticks, unescaped pipes inside backticks, escaped backslashes
    assert.deepEqual(
      splitMarkdownTableRow('| `--host <ip\\|fqdn>` | — | Target host (`a | b`) |'),
      ['`--host <ip|fqdn>`', '—', 'Target host (`a | b`)']
    )
    assert.deepEqual(
      splitMarkdownTableRow('| A | B \\| C | D \\\\|'),
      ['A', 'B | C', 'D \\\\']
    )

    // Nested inline formatting (**`code`**, **`release/v*`**, [**bold link**](/guides/cli)) & thematic breaks (---)
    const richRendered = renderSafeMarkdownHtml(
      [
        'Use **`eggy commit`** and **`release/v*`** plus [**CLI Reference**](/guides/cli).',
        '',
        '---',
        '',
        '| Service | Flags | Role |',
        '| :--- | :--- | :--- |',
        '| **GitOps** | `--mode <auto\\|token>` | Action (`mode: auto | token`) |',
      ].join('\n')
    )
    assert.match(richRendered, /<strong><code>eggy commit<\/code><\/strong>/)
    assert.match(richRendered, /<strong><code>release\/v\*<\/code><\/strong>/)
    assert.match(richRendered, /<a href="\/guides\/cli"><strong>CLI Reference<\/strong><\/a>/)
    assert.match(richRendered, /<hr \/>/)
    assert.match(richRendered, /<td><code>--mode &lt;auto\|token&gt;<\/code><\/td>/)
    assert.match(richRendered, /<td>Action \(<code>mode: auto \| token<\/code>\)<\/td>/)
    assert.doesNotMatch(richRendered, /<p>---<\/p>/)

    // Blockquotes, ordered lists, deduplicated heading IDs, and static .html link rewriting (P3-12)
    const staticRendered = renderSafeMarkdownHtml(
      [
        "## Overview",
        "> Important blockquote note.",
        "1. First ordered step",
        "2. Second ordered step",
        "## `Overview`",
        "See [Home](/#overview) and [CLI](/guides/cli#master-39-command-index) and [Terms](/terms).",
      ].join("\n"),
      { staticHtmlLinks: true, docSlugs: new Set(["/", "/guides/cli"]) }
    )
    assert.match(staticRendered, /<h2 id="overview">Overview<\/h2>/)
    assert.match(staticRendered, /<h2 id="overview-2"><code>Overview<\/code><\/h2>/)
    assert.match(staticRendered, /<blockquote><p>Important blockquote note\.<\/p><\/blockquote>/)
    assert.match(staticRendered, /<ol>\n<li>First ordered step<\/li>\n<li>Second ordered step<\/li>\n<\/ol>/)
    assert.match(staticRendered, /href="\/index\.html#overview"/)
    assert.match(staticRendered, /href="\/guides\/cli\.html#master-39-command-index"/)
    assert.match(staticRendered, /href="\/terms"/)

    assert.throws(
      () => parseFrontmatterDocument("---\nmalformed_line\n---\nbody", "bad-line.md"),
      /invalid frontmatter line/
    )
    assert.throws(
      () =>
        parseFrontmatterDocument(
          '---\ntitle: "A"\ndescription: "B"\nslug: "no-leading-slash"\norder: 1\n---\nbody',
          "bad-slug.md"
        ),
      /must start with '\/'/
    )
    assert.throws(
      () =>
        parseFrontmatterDocument(
          '---\ntitle: "A"\nslug: "/ok"\norder: 1\n---\nbody',
          "missing-desc.md"
        ),
      /must define title, description, slug, and numeric order/
    )

    const emptyTemp = mkdtempSync(join(tmpdir(), "eggy-docs-empty-"))
    const dupTemp = mkdtempSync(join(tmpdir(), "eggy-docs-dup-"))
    const brokenLinkTemp = mkdtempSync(join(tmpdir(), "eggy-docs-broken-"))
    try {
      assert.throws(() => loadAndValidateDocs(emptyTemp), /No Markdown files found/)

      const docA = '---\ntitle: "A"\ndescription: "Desc"\nslug: "/"\norder: 0\n---\n# A'
      writeFileSync(join(dupTemp, "a.md"), docA, "utf8")
      writeFileSync(join(dupTemp, "b.md"), docA, "utf8")
      assert.throws(() => loadAndValidateDocs(dupTemp), /Duplicate documentation slug/)

      writeFileSync(
        join(brokenLinkTemp, "index.md"),
        '---\ntitle: "Home"\ndescription: "Desc"\nslug: "/"\norder: 0\n---\nSee [Missing](/does-not-exist).'
      )
      assert.throws(
        () => loadAndValidateDocs(brokenLinkTemp),
        /broken internal documentation link/
      )

      const brokenAnchorTemp = mkdtempSync(join(tmpdir(), "eggy-docs-broken-anchor-"))
      try {
        writeFileSync(
          join(brokenAnchorTemp, "index.md"),
          '---\ntitle: "Home"\ndescription: "Desc"\nslug: "/"\norder: 0\n---\n# Real Heading\nSee [Bad Anchor](/#non-existent-heading).'
        )
        assert.throws(
          () => loadAndValidateDocs(brokenAnchorTemp),
          /broken internal anchor '#non-existent-heading'/
        )
      } finally {
        rmSync(brokenAnchorTemp, { recursive: true, force: true })
      }

      const badTableTemp = mkdtempSync(join(tmpdir(), "eggy-docs-bad-table-"))
      try {
        writeFileSync(
          join(badTableTemp, "index.md"),
          [
            '---',
            'title: "Bad Table"',
            'description: "Desc"',
            'slug: "/"',
            'order: 0',
            '---',
            '| Col A | Col B |',
            '| :--- | :--- |',
            '| only one | two | three |',
          ].join('\n')
        )
        assert.throws(
          () => loadAndValidateDocs(badTableTemp),
          /table row column count 3 does not match header count 2/
        )
      } finally {
        rmSync(badTableTemp, { recursive: true, force: true })
      }
    } finally {
      rmSync(emptyTemp, { recursive: true, force: true })
      rmSync(dupTemp, { recursive: true, force: true })
      rmSync(brokenLinkTemp, { recursive: true, force: true })
    }

    const outDir = mkdtempSync(join(tmpdir(), "eggy-docs-unit-build-"))
    try {
      const built = buildDocumentationSite({
        distDir: outDir,
        version: "0.5.0",
        useGitHistory: false,
      })
      assert.equal(built.version, "0.5.0")
      assert.equal(built.release_version, "v0.5.0")
      assert.equal(built.pageCount, 21)
      assert.equal(existsSync(join(outDir, "search-manifest.json")), true)
      assert.equal(existsSync(join(outDir, "health.json")), true)
      assert.equal(existsSync(join(outDir, "version.json")), true)
      const distDistributionHtml = readFileSync(join(outDir, "guides", "distribution.html"), "utf8")
      assert.doesNotMatch(
        distDistributionHtml,
        /<h1>\s*(?:Configure|Verify|Approve|Run)\b/i,
        "Indented fenced code blocks inside list items must render as <pre><code> instead of leaking # comments as <h1>"
      )
    } finally {
      rmSync(outDir, { recursive: true, force: true })
    }
  })
})

describe("src/lib/{docs-server,site-config,toast,utils}.ts and src/hooks/use-mobile.ts", () => {
  test("parses all 21 docs into typed AST blocks, navigation groups, and search entries", () => {
    const allDocs = getAllDocs()
    assert.equal(allDocs.length, 21)
    assert.equal(allDocs[0]?.slug, "/")
    assert.equal(allDocs[0]?.previous, null)
    assert.equal(allDocs[0]?.next?.slug, "/guides/quickstart")
    assert.equal(allDocs[allDocs.length - 1]?.next, null)

    assert.equal(getDocBySlug("/")?.slug, "/")
    assert.equal(getDocBySlug("guides/gitflow")?.slug, "/guides/gitflow")
    assert.equal(getDocBySlug("/cli/delivery/")?.slug, "/cli/delivery")
    assert.equal(getDocBySlug("/non-existent-route"), null)

    const groups = getDocNavGroups()
    assert.deepEqual(
      groups.map((g) => g.label),
      ["Overview", "Core Guides", "CLI Commands"]
    )
    assert.equal(
      groups.reduce((sum, g) => sum + g.items.length, 0),
      21
    )

    const searchEntries = getDocSearchEntries()
    assert.equal(searchEntries.length, 21)
    assert.ok(searchEntries.every((entry) => entry.keywords.length > 20))
  })

  test("resolves runtime stages, sibling URLs, indexing gates, toast aliases, cn, and useIsMobile SSR snapshot", () => {
    assert.equal(SITE_NAME, "Eggy Docs")
    assert.ok(SITE_TAGLINE.includes("GitFlow"))
    assert.ok(SITE_DESCRIPTION.includes("docs.eggy.sh"))
    assert.ok(SITE_KEYWORDS.includes("Eggy Docs"))
    assert.match(APP_VERSION, /^v\d+\.\d+\.\d+/)
    assert.equal(EGGY_DOCS_STAGE_URLS.PROD, "https://docs.eggy.sh")
    assert.equal(EGGY_STUDIO_STAGE_URLS.PROD, "https://eggy.sh")
    assert.equal(EGGY_API_STAGE_URLS.PROD, "https://api.eggy.sh")

    assert.equal(resolveRuntimeStageLabel("localhost:3002"), "LOCAL")
    assert.equal(resolveRuntimeStageLabel("[::1]:3002"), "LOCAL")
    assert.equal(resolveRuntimeStageLabel("docs-hot.eggy.sh"), "HOT")
    assert.equal(resolveRuntimeStageLabel("docs-stg.eggy.sh"), "STG")
    assert.equal(resolveRuntimeStageLabel("docs-dev.eggy.sh"), "DEV")
    assert.equal(resolveRuntimeStageLabel("docs.eggy.sh"), "PROD")
    assert.equal(resolveRuntimeStageLabel("preview-123.vercel.app", "STG"), "STG")
    assert.equal(resolveRuntimeStageLabel("custom.docs.domain.example"), "PROD")

    assert.equal(getStudioUrl("#features", "PROD"), "https://eggy.sh/#features")
    assert.equal(getStudioUrl("create", "DEV"), "https://dev.eggy.sh/create")
    assert.equal(getSupportUrl("/?tab=ticket", "HOT"), "https://support-hot.eggy.sh/?tab=ticket")
    assert.equal(getStatusUrl("/", "STG"), "https://status-stg.eggy.sh")

    assert.equal(isIndexingAllowed("LOCAL", "v1.0.0"), false)
    assert.equal(isIndexingAllowed("STG", "v1.0.0"), false)
    assert.equal(isIndexingAllowed("PROD", "v0.9.9"), false)
    assert.equal(isIndexingAllowed("PROD", "v1.0.0-rc.1"), false)
    assert.equal(isIndexingAllowed("PROD", "v1.0.0"), true)
    assert.equal(isIndexingAllowed("PROD", "2.1.0"), true)

    const prevAppUrl = process.env.NEXT_PUBLIC_APP_URL
    try {
      process.env.NEXT_PUBLIC_APP_URL = "https://docs-stg.eggy.sh/some/path"
      assert.equal(getSiteUrl(), "https://docs-stg.eggy.sh")
    } finally {
      if (prevAppUrl === undefined) delete process.env.NEXT_PUBLIC_APP_URL
      else process.env.NEXT_PUBLIC_APP_URL = prevAppUrl
    }

    assert.equal(isSameSiteStudioHost("app.localhost", "http://localhost:3000"), true)
    assert.equal(isSameSiteStudioHost("docs.eggy.sh", "not-a-valid-url"), false)
    assert.equal(
      resolveStudioLandingNavigationUrl("PROD", "docs.eggy.sh"),
      "https://eggy.sh/surface?to=landing"
    )
    assert.equal(
      resolveStudioLandingNavigationUrl("PROD", "external.example.org"),
      "https://eggy.sh"
    )

    const includeHidden = Boolean(0)
    assert.equal(cn("rounded-xl", includeHidden && "hidden", "border"), "rounded-xl border")

    assert.equal(typeof toast, "function")
    assert.equal(typeof toast.success, "function")
    assert.equal(typeof toast.error, "function")
    assert.equal(toast.danger, toast.error)
    assert.ok(toast("Unit test notification") !== undefined)

    function MobileHookProbe() {
      const isMobile = useIsMobile()
      return <span data-is-mobile={String(isMobile)} />
    }
    assert.equal(
      renderToStaticMarkup(<MobileHookProbe />),
      '<span data-is-mobile="false"></span>'
    )
  })
})

describe("src/app/{manifest,robots,sitemap}.ts and src/app/{icon,apple-icon,opengraph-image}.tsx", () => {
  test("generates Web App Manifest, stage-aware robots.txt, SemVer-gated sitemap, and PNG metadata images", () => {
    const webManifest = manifest()
    assert.equal(webManifest.name, SITE_NAME)
    assert.equal(webManifest.short_name, "Eggy Docs")
    assert.equal(webManifest.start_url, "/")
    assert.equal(webManifest.display, "standalone")
    assert.equal(webManifest.theme_color, "#09090b")

    const savedEnv = {
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
      NODE_ENV: process.env.NODE_ENV,
      GITHUB_REF_NAME: process.env.GITHUB_REF_NAME,
      VERCEL_GIT_COMMIT_REF: process.env.VERCEL_GIT_COMMIT_REF,
      NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF:
        process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF,
      VERCEL_ENV: process.env.VERCEL_ENV,
    }
    try {
      delete process.env.GITHUB_REF_NAME
      delete process.env.VERCEL_GIT_COMMIT_REF
      delete process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF
      delete process.env.VERCEL_ENV

      process.env.NEXT_PUBLIC_APP_URL = EGGY_LOCAL_DOCS_URL
      const localRobots = robots()
      assert.deepEqual(localRobots, {
        rules: [{ userAgent: "*", disallow: ["/"] }],
      })

      process.env.NEXT_PUBLIC_APP_URL = "https://docs.eggy.sh"
      ;(process.env as Record<string, string | undefined>).NODE_ENV = "production"
      const prodPreV1Robots = robots()
      assert.deepEqual(prodPreV1Robots, {
        rules: [{ userAgent: "*", allow: ["/"], disallow: ["/api/"] }],
      })

      // While APP_VERSION is pre-v1.0.0, sitemap() returns empty list to honor launch indexing gate
      assert.deepEqual(sitemap(), [])
    } finally {
      for (const [k, v] of Object.entries(savedEnv)) {
        if (v === undefined) delete (process.env as Record<string, string | undefined>)[k]
        else (process.env as Record<string, string | undefined>)[k] = v
      }
    }

    assert.deepEqual(iconSize, { width: 64, height: 64 })
    assert.equal(iconContentType, "image/png")
    const iconRes = Icon() as unknown as {
      status: number
      headers: Headers
      element: React.ReactElement
      options: { width: number; height: number }
    }
    assert.equal(iconRes.status, 200)
    assert.equal(iconRes.headers.get("content-type"), "image/png")
    assert.deepEqual(iconRes.options, { width: 64, height: 64 })
    assert.match(renderToStaticMarkup(iconRes.element), /<svg/)

    assert.deepEqual(appleIconSize, { width: 180, height: 180 })
    assert.equal(appleIconContentType, "image/png")
    const appleRes = AppleIcon() as unknown as {
      status: number
      element: React.ReactElement
      options: { width: number; height: number }
    }
    assert.equal(appleRes.status, 200)
    assert.deepEqual(appleRes.options, { width: 180, height: 180 })
    assert.match(renderToStaticMarkup(appleRes.element), /<svg/)

    assert.deepEqual(ogSize, { width: 1200, height: 630 })
    assert.equal(ogContentType, "image/png")
    assert.ok(ogAlt.includes(SITE_NAME))
    const ogRes = OpenGraphImage() as unknown as {
      status: number
      element: React.ReactElement
      options: { width: number; height: number }
    }
    assert.equal(ogRes.status, 200)
    assert.deepEqual(ogRes.options, { width: 1200, height: 630 })
    assert.match(
      renderToStaticMarkup(ogRes.element),
      /Zero-PAT GitHub Governance/
    )
  })
})

describe("100% filesystem test coverage gate across docs/src/**", () => {
  function collectSourceFiles(dir: string): string[] {
    const out: string[] = []
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, ent.name)
      if (ent.isDirectory()) {
        out.push(...collectSourceFiles(full))
      } else if (
        ent.isFile() &&
        !ent.name.endsWith(".css") &&
        !ent.name.endsWith(".d.ts") &&
        !ent.name.endsWith(".ico")
      ) {
        out.push(relative(DOCS_ROOT, full).replace(/\\/g, "/"))
      }
    }
    return out.sort()
  }

  function collectSuiteFiles(suiteDir: string): string[] {
    if (!existsSync(suiteDir)) return []
    const out: string[] = []
    for (const ent of readdirSync(suiteDir, { withFileTypes: true })) {
      const full = join(suiteDir, ent.name)
      if (ent.isDirectory()) {
        out.push(...collectSuiteFiles(full))
      } else if (ent.isFile() && /\.(?:ts|tsx|mjs|js)$/.test(ent.name)) {
        out.push(full)
      }
    }
    return out
  }

  function resolveImportToSrcRel(specifier: string, fromTestFile: string): string | null {
    let base: string | null = null
    if (specifier.startsWith("@/")) {
      base = resolve(SRC_ROOT, specifier.slice(2))
    } else if (specifier.startsWith("./") || specifier.startsWith("../")) {
      base = resolve(dirname(fromTestFile), specifier)
    }
    if (!base) return null

    const candidates = [
      base,
      `${base}.tsx`,
      `${base}.ts`,
      `${base}.mjs`,
      `${base}.js`,
      resolve(base, "index.tsx"),
      resolve(base, "index.ts"),
      resolve(base, "index.mjs"),
    ]
    for (const cand of candidates) {
      if (
        existsSync(cand) &&
        statSync(cand).isFile() &&
        cand.startsWith(SRC_ROOT) &&
        extname(cand) !== ".css" &&
        !cand.endsWith(".d.ts")
      ) {
        return relative(DOCS_ROOT, cand).replace(/\\/g, "/")
      }
    }
    return null
  }

  test("every executable/source file under docs/src/** (excluding .css & .d.ts) is covered across test/{unit,component,integration,e2e}", () => {
    const allSrcFiles = collectSourceFiles(SRC_ROOT)
    assert.ok(allSrcFiles.length >= 58, `Expected >= 58 src files, found ${allSrcFiles.length}`)

    const suiteFolders = ["unit", "component", "integration", "e2e"]
    const testFiles = suiteFolders.flatMap((folder) =>
      collectSuiteFiles(join(TEST_ROOT, folder))
    )
    assert.equal(
      suiteFolders.every((folder) => collectSuiteFiles(join(TEST_ROOT, folder)).length >= 1),
      true,
      "All 4 required test suites (unit, component, integration, e2e) must exist"
    )

    const coveredSrcFiles = new Set<string>()
    const importRe = /(?:from\s+["']([^"']+)["']|import\s*\(\s*["']([^"']+)["']\s*\))/g

    for (const tf of testFiles) {
      const content = readFileSync(tf, "utf8")
      let match: RegExpExecArray | null
      while ((match = importRe.exec(content)) !== null) {
        const spec = match[1] || match[2] || ""
        const resolvedRel = resolveImportToSrcRel(spec, tf)
        if (resolvedRel) {
          coveredSrcFiles.add(resolvedRel)
        }
      }
    }

    const uncovered = allSrcFiles.filter((rel) => !coveredSrcFiles.has(rel))
    assert.deepEqual(
      uncovered,
      [],
      `Zero untested code policy violated — uncovered docs/src files: ${uncovered.join(", ")}`
    )
  })

  test("docs .githooks block main deletion, local merges into main, and shell expansion in reference-transaction", () => {
    const repoRoot = resolve(SRC_ROOT, "..")
    const prePush = spawnSync("sh", [join(repoRoot, ".githooks", "pre-push")], {
      cwd: repoRoot,
      input: `refs/heads/main ${"0".repeat(40)} refs/heads/main ${"1".repeat(40)}\n`,
      encoding: "utf8",
    })
    assert.equal(prePush.status, 1)
    assert.match(prePush.stderr, /protected branch 'main'/)

    const refTx = spawnSync("sh", [join(repoRoot, ".githooks", "reference-transaction"), "prepared"], {
      cwd: repoRoot,
      input: `${"1".repeat(40)} ${"2".repeat(40)} refs/heads/main\n`,
      encoding: "utf8",
    })
    assert.equal(refTx.status, 1)
    assert.match(refTx.stderr, /local branch 'main' is locked/)

    const refTxContent = readFileSync(join(repoRoot, ".githooks", "reference-transaction"), "utf8")
    assert.equal(refTxContent.includes("<<EOF"), false, "reference-transaction must avoid unquoted heredoc expansion")
    const prePushContent = readFileSync(join(repoRoot, ".githooks", "pre-push"), "utf8")
    assert.match(prePushContent, /eggy task fix/)

    const preCommitAwk = spawnSync(
      "awk",
      ["/^diff --git /{in_hunk=0;next} /^@@ /{in_hunk=1;next} in_hunk && /^\\+/{print substr($0,2)}"],
      {
        input: "diff --git a/a.ts b/a.ts\n--- a/a.ts\n+++ b/a.ts\n@@ -1,1 +1,2 @@\n---counter;\n+++counter;\n+secret_after=1\n",
        encoding: "utf8",
      }
    )
    assert.equal(preCommitAwk.status, 0)
    assert.equal(preCommitAwk.stdout, "++counter;\nsecret_after=1\n")
  })
})
