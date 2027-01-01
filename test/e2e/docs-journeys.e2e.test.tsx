/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import assert from "node:assert/strict"
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, test } from "node:test"
import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import DocsSlugPage, { generateStaticParams } from "@/app/[...slug]/page"
import { POST as postFeedback } from "@/app/api/feedback/route"
import { GET as getHealth } from "@/app/api/health/route"
import NotFound from "@/app/not-found"
import DocsHomePage from "@/app/page"
import PrivacyPage from "@/app/privacy/page"
import TermsPage from "@/app/terms/page"
import { buildDocumentationSite } from "@/build-docs.mjs"
import { getAllDocs, getDocSearchEntries } from "@/lib/docs-server"

describe("End-to-end documentation build -> search manifest -> all 21 pages -> legal -> health & feedback journey", () => {
  test("completes full reader, search, legal, health probe, and feedback submission journey", async () => {
    const distTemp = mkdtempSync(join(tmpdir(), "eggy-docs-e2e-dist-"))
    const pubTemp = mkdtempSync(join(tmpdir(), "eggy-docs-e2e-pub-"))

    try {
      // 1. Static & public manifest builds
      const distManifest = buildDocumentationSite({
        distDir: distTemp,
        version: "0.3.0",
        useGitHistory: false,
      })
      const pubManifest = buildDocumentationSite({
        publicDir: pubTemp,
        publicOnly: true,
        version: "0.3.0",
        useGitHistory: false,
      })
      assert.equal(distManifest.pageCount, 21)
      assert.equal(pubManifest.pageCount, 21)
      assert.equal(existsSync(join(pubTemp, "search-manifest.json")), true)
      assert.equal(existsSync(join(pubTemp, "health.json")), true)
      assert.equal(existsSync(join(pubTemp, "version.json")), true)

      const parsedSearchManifest = JSON.parse(
        readFileSync(join(pubTemp, "search-manifest.json"), "utf8")
      ) as {
        pageCount: number
        pages: Array<{ slug: string; title: string; group: string; keywords: string; headings: unknown[] }>
      }
      assert.equal(parsedSearchManifest.pageCount, 21)
      assert.ok(
        parsedSearchManifest.pages.every(
          (p) =>
            (p.group === "Overview" || p.group === "Core Guides" || p.group === "CLI Commands") &&
            typeof p.keywords === "string" &&
            p.keywords.length > 20
        ),
        "search-manifest.json must provide group and keywords for lazy client search"
      )

      // 2. Search index parity between public search-manifest.json and server getDocSearchEntries()
      const liveSearchEntries = getDocSearchEntries()
      assert.deepEqual(
        liveSearchEntries.map((e) => e.slug),
        parsedSearchManifest.pages.map((p) => p.slug)
      )

      // 2b. Verify DocsHomePage and DocsSlugPage omit serialized searchEntries from DocsShell RSC props
      const homeTree = DocsHomePage()
      const homeChildren = React.Children.toArray(
        (homeTree.props as { children?: React.ReactNode }).children
      )
      const homeShellEl = homeChildren.find(
        (child) => React.isValidElement(child) && "navGroups" in (child.props as Record<string, unknown>)
      ) as React.ReactElement<{ searchEntries?: unknown }> | undefined
      assert.ok(homeShellEl, "DocsHomePage must render DocsShell")
      assert.equal(
        homeShellEl.props.searchEntries,
        undefined,
        "DocsHomePage must lazy-load /search-manifest.json instead of serializing searchEntries into RSC props"
      )
      const slugTree = await DocsSlugPage({ params: Promise.resolve({ slug: ["guides", "quickstart"] }) })
      assert.equal(
        (slugTree.props as { searchEntries?: unknown }).searchEntries,
        undefined,
        "DocsSlugPage must omit serialized searchEntries from DocsShell RSC props"
      )

      // 3. Render Home Page (/) and all 20 [...slug] guide/CLI routes end-to-end
      const assertTablesAndProseClean = (html: string, label: string) => {
        assert.equal(
          html.includes("wrap-anywhere"),
          false,
          `${label}: must not emit wrap-anywhere (prevents 1ch table column collapse)`
        )
        assert.doesNotMatch(
          html,
          /<p[^>]*>---<\/p>/,
          `${label}: must render thematic breaks cleanly`
        )
        const withoutPre = html.replace(/<pre\b[\s\S]*?<\/pre>/g, "")
        assert.doesNotMatch(
          withoutPre,
          /<strong[^>]*>[^<]*`[^<]*<\/strong>/,
          `${label}: must not leak raw backticks inside <strong>`
        )
        assert.doesNotMatch(
          withoutPre,
          /GitHub CLI\s*\(\s*<code[^>]*>gh<\/code>\s*\)/,
          `${label}: must not render redundant parenthetical GitHub CLI (gh) suffix`
        )
        assert.doesNotMatch(
          withoutPre,
          /Production\s*\(\s*<code[^>]*>PROD<\/code>\s*\)/,
          `${label}: must not render redundant parenthetical Production (PROD) suffix`
        )
        assert.doesNotMatch(
          withoutPre,
          /<code[^>]*>(?:Supabase|Vercel|CodeRabbit)<\/code>/,
          `${label}: must not wrap plain brand names in inline code styling`
        )
        for (const tableHtml of html.match(/<table\b[\s\S]*?<\/table>/g) ?? []) {
          const headerCount = (tableHtml.match(/<th\b/g) ?? []).length
          assert.ok(headerCount >= 2, `${label}: table must have >= 2 headers`)
          const tbodyMatch = tableHtml.match(/<tbody\b[\s\S]*?<\/tbody>/)
          if (tbodyMatch) {
            for (const rowHtml of tbodyMatch[0].match(/<tr\b[\s\S]*?<\/tr>/g) ?? []) {
              const cellCount = (rowHtml.match(/<td\b/g) ?? []).length
              assert.equal(
                cellCount,
                headerCount,
                `${label}: table row column count (${cellCount}) must match header count (${headerCount})`
              )
            }
          }
        }
      }

      const homeHtml = renderToStaticMarkup(<DocsHomePage />)
      assert.match(homeHtml, /id="main-content"/)
      assert.match(homeHtml, /Eggy Documentation/)
      assert.match(homeHtml, /Eggy Docs\. All rights reserved\./)
      assertTablesAndProseClean(homeHtml, "SSR /")
      assertTablesAndProseClean(
        readFileSync(join(distTemp, "index.html"), "utf8"),
        "static index.html"
      )

      const slugParamsList = generateStaticParams()
      assert.equal(slugParamsList.length, 20)

      const docsBySlug = new Map(getAllDocs().map((d) => [d.slug, d]))
      for (const { slug } of slugParamsList) {
        const routePath = `/${slug.join("/")}`
        const expectedDoc = docsBySlug.get(routePath)
        assert.ok(expectedDoc, `Missing doc record for ${routePath}`)

        const pageElement = await DocsSlugPage({
          params: Promise.resolve({ slug }),
        })
        const pageHtml = renderToStaticMarkup(pageElement)
        assert.match(
          pageHtml,
          /id="main-content"/,
          `${routePath} must render main content landmark`
        )
        assert.match(
          pageHtml,
          /Eggy Docs\. All rights reserved\./,
          `${routePath} must render standardized SiteLegalFooter`
        )
        assertTablesAndProseClean(pageHtml, `SSR ${routePath}`)
        const staticRel = `${routePath.slice(1)}.html`
        const staticPath = join(distTemp, staticRel)
        assert.equal(
          existsSync(staticPath),
          true,
          `Static HTML output missing for ${staticRel}`
        )
        assertTablesAndProseClean(
          readFileSync(staticPath, "utf8"),
          `static ${staticRel}`
        )
      }

      // 4. Legal & 404 journeys (/terms, /privacy, NotFound)
      const termsHtml = renderToStaticMarkup(<TermsPage />)
      assert.match(termsHtml, /Terms of Service/)
      assert.match(termsHtml, /MIT License/)

      const privacyHtml = renderToStaticMarkup(<PrivacyPage />)
      assert.match(privacyHtml, /Privacy Policy/)
      assert.match(privacyHtml, /POST \/api\/feedback/)

      const notFoundHtml = renderToStaticMarkup(<NotFound />)
      assert.match(notFoundHtml, /404/)

      // 5. Health check endpoint journey
      const healthRes = getHealth(
        new Request("https://docs.eggy.sh/api/health", {
          headers: { host: "docs.eggy.sh" },
        })
      )
      assert.equal(healthRes.status, 200)
      const healthBody = (await healthRes.json()) as {
        ok: boolean
        stage: string
        pageCount: number
      }
      assert.equal(healthBody.ok, true)
      assert.equal(healthBody.stage, "PROD")
      assert.equal(healthBody.pageCount, 21)

      // 5b. Turnkey Backoffice + $0 Serverless Tailscale guide renders cleanly end-to-end
      const scaffoldingHtml = renderToStaticMarkup(
        await DocsSlugPage({ params: Promise.resolve({ slug: ["guides", "scaffolding"] }) })
      )
      assert.match(scaffoldingHtml, /pnpm backoffice:provision/)
      assert.match(scaffoldingHtml, /devices:core:read/)
      assertTablesAndProseClean(scaffoldingHtml, "SSR /guides/scaffolding")

      // 6. Reader Feedback submission journey
      const originalFetch = globalThis.fetch
      try {
        globalThis.fetch = (async () =>
          Response.json({ ok: true }, { status: 200 })) as typeof fetch

        const feedbackRes = await postFeedback(
          new Request("https://docs.eggy.sh/api/feedback", {
            method: "POST",
            headers: {
              host: "docs.eggy.sh",
              Origin: "https://docs.eggy.sh",
              "Content-Type": "application/json",
              "X-Request-Id": "e2e-journey-feedback-01",
            },
            body: JSON.stringify({
              category: "idea",
              message: "End-to-end documentation reader feedback verification.",
              email: "e2e-reader@example.com",
              pagePath: "/guides/gitflow",
              surface: "docs-shell",
            }),
          })
        )
        assert.equal(feedbackRes.status, 200)
        const feedbackBody = (await feedbackRes.json()) as {
          ok: boolean
          requestId: string
        }
        assert.equal(feedbackBody.ok, true)
        assert.equal(feedbackBody.requestId, "e2e-journey-feedback-01")
      } finally {
        globalThis.fetch = originalFetch
      }
    } finally {
      rmSync(distTemp, { recursive: true, force: true })
      rmSync(pubTemp, { recursive: true, force: true })
    }
  })
})
