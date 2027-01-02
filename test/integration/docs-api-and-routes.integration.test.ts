/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import assert from "node:assert/strict"
import { describe, test } from "node:test"
import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import {
  dynamic as feedbackDynamic,
  POST as postFeedback,
  runtime as feedbackRuntime,
} from "@/app/api/feedback/route"
import {
  dynamic as healthDynamic,
  GET as getHealth,
  runtime as healthRuntime,
} from "@/app/api/health/route"
import { DocsMarkdownArticle } from "@/components/docs/docs-markdown-article"
import { TooltipProvider } from "@/components/ui/tooltip"
import { getAllDocs, getDocBySlug } from "@/lib/docs-server"

describe("GET /api/health Route Handler integration", () => {
  test("returns stage-aware health telemetry, no-store headers, and nosniff protection", async () => {
    assert.equal(healthRuntime, "nodejs")
    assert.equal(healthDynamic, "force-dynamic")

    const stages: Array<[string, string, string]> = [
      ["localhost:3002", "LOCAL", "http://localhost:3002"],
      ["docs-dev.eggy.sh", "DEV", "https://docs-dev.eggy.sh"],
      ["docs-stg.eggy.sh", "STG", "https://docs-stg.eggy.sh"],
      ["docs-hot.eggy.sh", "HOT", "https://docs-hot.eggy.sh"],
      ["docs.eggy.sh", "PROD", "https://docs.eggy.sh"],
    ]

    for (const [host, expectedStage, expectedSite] of stages) {
      const res = getHealth(
        new Request(`https://${host}/api/health`, {
          headers: { host },
        })
      )
      assert.equal(res.status, 200)
      assert.equal(res.headers.get("Cache-Control"), "no-store, max-age=0")
      assert.equal(res.headers.get("X-Content-Type-Options"), "nosniff")
      const payload = (await res.json()) as {
        ok: boolean
        status: string
        stage: string
        site: string
        package: string
        version: string
        release_version: string
        pageCount: number
      }
      assert.equal(payload.ok, true)
      assert.equal(payload.status, "ok")
      assert.equal(payload.stage, expectedStage)
      assert.equal(payload.site, expectedSite)
      assert.equal(payload.package, "@eggysh/docs")
      assert.equal(payload.pageCount, 21)
      assert.equal(payload.release_version, `v${payload.version}`)
    }
  })
})

describe("POST /api/feedback Route Handler security, validation, rate-limit, and delivery integration", () => {
  function buildFeedbackRequest(
    body: string | ReadableStream<Uint8Array>,
    headers: Record<string, string> = {}
  ): Request {
    return new Request("http://localhost:3002/api/feedback", {
      method: "POST",
      headers: {
        Origin: "https://docs.eggy.sh",
        "Content-Type": "application/json",
        ...headers,
      },
      body,
      ...(typeof body === "string" ? {} : { duplex: "half" }),
    } as RequestInit)
  }

  test("enforces same-origin CSRF guard, payload byte cap, input validation, and control-char stripping", async () => {
    assert.equal(feedbackRuntime, "nodejs")
    assert.equal(feedbackDynamic, "force-dynamic")

    // 1. Missing Origin & Referer -> 403
    const missingOriginRes = await postFeedback(
      new Request("https://docs.eggy.sh/api/feedback", {
        method: "POST",
        body: JSON.stringify({ message: "Valid feedback text" }),
      })
    )
    assert.equal(missingOriginRes.status, 403)
    assert.equal(missingOriginRes.headers.get("Cache-Control"), "no-store")
    assert.equal(missingOriginRes.headers.get("X-Content-Type-Options"), "nosniff")

    // 2. Evil cross-origin -> 403
    const crossOriginRes = await postFeedback(
      buildFeedbackRequest(JSON.stringify({ message: "Attempted CSRF" }), {
        Origin: "https://attacker.example.org",
      })
    )
    assert.equal(crossOriginRes.status, 403)

    // 3. Oversized Content-Length -> 413
    const oversizedHeaderRes = await postFeedback(
      buildFeedbackRequest(JSON.stringify({ message: "Too big" }), {
        "Content-Length": "32768",
        "X-Forwarded-For": "203.0.113.10",
      })
    )
    assert.equal(oversizedHeaderRes.status, 413)

    // 4. Oversized streaming body without Content-Length -> 413
    const largeChunk = new TextEncoder().encode("a".repeat(17_000))
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(largeChunk)
        controller.close()
      },
    })
    const oversizedStreamRes = await postFeedback(
      buildFeedbackRequest(stream, { "X-Forwarded-For": "203.0.113.11" })
    )
    assert.equal(oversizedStreamRes.status, 413)

    // 5. Invalid JSON & JSON array -> 400
    const badJsonRes = await postFeedback(
      buildFeedbackRequest("{not-json", { "X-Forwarded-For": "203.0.113.12" })
    )
    assert.equal(badJsonRes.status, 400)

    const arrayJsonRes = await postFeedback(
      buildFeedbackRequest("[]", { "X-Forwarded-For": "203.0.113.12" })
    )
    assert.equal(arrayJsonRes.status, 400)

    // 6. Message too short (after control-char stripping) -> 400
    const shortMsgRes = await postFeedback(
      buildFeedbackRequest(JSON.stringify({ message: "\u0000ab\u0007" }), {
        "X-Forwarded-For": "203.0.113.13",
      })
    )
    assert.equal(shortMsgRes.status, 400)

    // 7. Invalid email address -> 400
    const badEmailRes = await postFeedback(
      buildFeedbackRequest(
        JSON.stringify({
          category: "bug",
          message: "Broken anchor on quickstart guide",
          email: "invalid-email-format",
        }),
        { "X-Forwarded-For": "203.0.113.14" }
      )
    )
    assert.equal(badEmailRes.status, 400)
  })

  test("delivers via Resend (with HTML escaping), falls back to Studio relay and dry-run, and enforces 429 IP rate limiting", async () => {
    const originalFetch = globalThis.fetch
    const prevTrustProxy = process.env.TRUST_PROXY
    const prevResendKey = process.env.RESEND_API_KEY
    const prevFeedbackTo = process.env.EGGY_FEEDBACK_TO
    const prevVercelEnv = process.env.VERCEL_ENV
    const prevNodeEnv = process.env.NODE_ENV

    try {
      process.env.TRUST_PROXY = "1"

      // 1. Direct Resend mode (200 + XSS escaping in outbound email HTML)
      process.env.RESEND_API_KEY = "test_resend_placeholder"
      process.env.EGGY_FEEDBACK_TO = "inbox@example.com"

      let capturedResendBody = ""
      globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
        capturedResendBody = String(init?.body ?? "")
        return new Response(JSON.stringify({ id: "email_123" }), { status: 200 })
      }) as typeof fetch

      const resendOkRes = await postFeedback(
        buildFeedbackRequest(
          JSON.stringify({
            category: "praise",
            message: "Love the docs <script>alert(1)</script>!",
            email: "reader@example.com",
            pagePath: "/guides/gitflow",
            surface: "docs-shell",
          }),
          {
            "X-Request-Id": "req-docs-resend-1",
            "X-Forwarded-For": "198.51.100.21",
          }
        )
      )
      assert.equal(resendOkRes.status, 200)
      assert.equal(resendOkRes.headers.get("X-Request-Id"), "req-docs-resend-1")
      const resendOkJson = (await resendOkRes.json()) as {
        ok: boolean
        deliveryMode: string
      }
      assert.equal(resendOkJson.ok, true)
      assert.equal(resendOkJson.deliveryMode, "resend")
      assert.ok(capturedResendBody.includes("&lt;script&gt;alert(1)&lt;/script&gt;"))

      // 2. Resend upstream 500 -> 502 fail-closed
      globalThis.fetch = (async () =>
        new Response("Upstream error", { status: 500 })) as typeof fetch

      const resendFailRes = await postFeedback(
        buildFeedbackRequest(
          JSON.stringify({ message: "Testing upstream failure handling" }),
          { "X-Forwarded-For": "198.51.100.22" }
        )
      )
      assert.equal(resendFailRes.status, 502)

      // 3. Studio relay mode (when RESEND_API_KEY is unset)
      delete process.env.RESEND_API_KEY
      delete process.env.EGGY_FEEDBACK_TO

      globalThis.fetch = (async () =>
        Response.json({ ok: true }, { status: 200 })) as typeof fetch

      const relayRes = await postFeedback(
        new Request("https://docs-stg.eggy.sh/api/feedback", {
          method: "POST",
          headers: {
            host: "docs-stg.eggy.sh",
            Referer: "https://docs-stg.eggy.sh/guides/quickstart",
            "Content-Type": "application/json",
            "X-Forwarded-For": "198.51.100.23",
          },
          body: JSON.stringify({
            category: "question",
            message: "How does OIDC tag signing work on staging?",
          }),
        })
      )
      assert.equal(relayRes.status, 200)
      const relayJson = (await relayRes.json()) as { deliveryMode: string }
      assert.equal(relayJson.deliveryMode, "studio-relay")

      // 4. Standalone dry-run fallback when relay rejects locally
      globalThis.fetch = (async () => {
        throw new Error("ECONNREFUSED")
      }) as typeof fetch

      const dryRunRes = await postFeedback(
        buildFeedbackRequest(
          JSON.stringify({ message: "Local standalone feedback check" }),
          {
            host: "localhost:3002",
            "X-Forwarded-For": "198.51.100.24",
          }
        )
      )
      assert.equal(dryRunRes.status, 200)
      const dryRunJson = (await dryRunRes.json()) as { deliveryMode: string }
      assert.equal(dryRunJson.deliveryMode, "dry-run")

      // 5. Production fail-closed 503 when relay fails in live VERCEL_ENV=production
      process.env.VERCEL_ENV = "production"
      ;(process.env as Record<string, string | undefined>).NODE_ENV = "production"
      const prodFailRes = await postFeedback(
        new Request("https://docs.eggy.sh/api/feedback", {
          method: "POST",
          headers: {
            host: "docs.eggy.sh",
            Origin: "https://docs.eggy.sh",
            "Content-Type": "application/json",
            "X-Forwarded-For": "198.51.100.25",
          },
          body: JSON.stringify({ message: "Production relay outage probe" }),
        })
      )
      assert.equal(prodFailRes.status, 503)
      delete process.env.VERCEL_ENV
      ;(process.env as Record<string, string | undefined>).NODE_ENV = prevNodeEnv

      // 6. Rate-limit enforcement: 8 allowed requests, 9th returns 429 + Retry-After
      const rateLimitedIp = "198.51.100.99"
      for (let attempt = 1; attempt <= 8; attempt += 1) {
        const okAttempt = await postFeedback(
          buildFeedbackRequest(
            JSON.stringify({ message: `Rate limit probe #${attempt}` }),
            {
              host: "localhost:3002",
              "X-Forwarded-For": rateLimitedIp,
            }
          )
        )
        assert.equal(okAttempt.status, 200)
      }
      const ninthRes = await postFeedback(
        buildFeedbackRequest(
          JSON.stringify({ message: "Rate limit probe #9" }),
          {
            host: "localhost:3002",
            "X-Forwarded-For": rateLimitedIp,
          }
        )
      )
      assert.equal(ninthRes.status, 429)
      assert.ok(Number(ninthRes.headers.get("Retry-After")) >= 1)
    } finally {
      globalThis.fetch = originalFetch
      if (prevTrustProxy === undefined) delete process.env.TRUST_PROXY
      else process.env.TRUST_PROXY = prevTrustProxy
      if (prevResendKey === undefined) delete process.env.RESEND_API_KEY
      else process.env.RESEND_API_KEY = prevResendKey
      if (prevFeedbackTo === undefined) delete process.env.EGGY_FEEDBACK_TO
      else process.env.EGGY_FEEDBACK_TO = prevFeedbackTo
      if (prevVercelEnv === undefined) delete process.env.VERCEL_ENV
      else process.env.VERCEL_ENV = prevVercelEnv
      ;(process.env as Record<string, string | undefined>).NODE_ENV = prevNodeEnv
    }
  })
})

describe("docs-server.ts -> DocsMarkdownArticle full content integration", () => {
  test("parses and renders every real Markdown page in content/ through DocsMarkdownArticle with zero raw HTML leaks", () => {
    const docs = getAllDocs()
    assert.equal(docs.length, 21)

    const integrationsDoc = getDocBySlug("/guides/integrations")
    assert.ok(integrationsDoc)

    for (const doc of docs) {
      const html = renderToStaticMarkup(
        React.createElement(
          TooltipProvider,
          null,
          React.createElement(DocsMarkdownArticle, {
            blocks: doc.blocks,
            isHomePage: doc.slug === "/",
            guideCards: doc.slug === "/" ? docs.slice(1) : [],
          })
        )
      )
      assert.ok(html.length > 100, `Expected non-empty rendered article for ${doc.slug}`)
      for (const tableTag of html.match(/<table\b[^>]*>/g) ?? []) {
        assert.match(tableTag, /data-slot="table"/)
      }
      assert.equal(
        html.includes("wrap-anywhere"),
        false,
        `${doc.slug} must not render wrap-anywhere inside DocsMarkdownArticle`
      )
      assert.doesNotMatch(
        html,
        /<p[^>]*>---<\/p>/,
        `${doc.slug} must render thematic breaks as <Separator /> instead of literal <p>---</p>`
      )
      const withoutPre = html.replace(/<pre\b[\s\S]*?<\/pre>/g, "")
      assert.doesNotMatch(
        withoutPre,
        /<strong[^>]*>[^<]*`[^<]*<\/strong>/,
        `${doc.slug} must parse nested inline backticks inside <strong>`
      )
      assert.doesNotMatch(
        withoutPre,
        /<td[^>]*>[\s\S]*?\\\|[\s\S]*?<\/td>/,
        `${doc.slug} must unescape \\| inside rendered table cells`
      )
      for (const tableHtml of html.match(/<table\b[\s\S]*?<\/table>/g) ?? []) {
        const headerCount = (tableHtml.match(/<th\b/g) ?? []).length
        assert.ok(headerCount >= 2, `${doc.slug} table must have >= 2 columns`)
        const tbodyMatch = tableHtml.match(/<tbody\b[\s\S]*?<\/tbody>/)
        if (tbodyMatch) {
          for (const rowHtml of tbodyMatch[0].match(/<tr\b[\s\S]*?<\/tr>/g) ?? []) {
            const cellCount = (rowHtml.match(/<td\b/g) ?? []).length
            assert.equal(
              cellCount,
              headerCount,
              `${doc.slug} table row cell count (${cellCount}) must match header count (${headerCount})`
            )
          }
        }
      }
      assert.doesNotMatch(html, /<script/i)
    }
  })

  test("PR-D1: dynamicParams=false prevents 404->500, slim RSC helpers strip body/blocks/headings, and /api/feedback hardens production origins & Host spoofing", async () => {
    const slugPageMod = await import("@/app/[...slug]/page")
    assert.equal(slugPageMod.dynamicParams, false)

    const { getAllDocs, getDocSlimNavGroups, toDocShellPageMeta } = await import("@/lib/docs-server")
    const sampleDoc = getAllDocs().find((d) => d.slug === "/cli/setup")
    assert.ok(sampleDoc)
    const slimMeta = toDocShellPageMeta(sampleDoc) as Record<string, unknown>
    assert.equal("body" in slimMeta, false, "Slim page meta must not serialize raw markdown body")
    assert.equal("blocks" in slimMeta, false, "Slim page meta must not serialize parsed AST blocks")
    assert.equal("headings" in slimMeta, false, "Slim page meta must not duplicate headings")
    const slimGroups = getDocSlimNavGroups()
    assert.ok(slimGroups.length >= 3)
    const firstNavItem = slimGroups[0]!.items[0] as Record<string, unknown>
    assert.deepEqual(Object.keys(firstNavItem).sort(), ["slug", "title"])

    const prevVercel = process.env.VERCEL
    const prevVercelEnv = process.env.VERCEL_ENV
    const prevVercelGitRef = process.env.VERCEL_GIT_COMMIT_REF
    const prevNextPublicVercelGitRef = process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF
    const prevGithubRefName = process.env.GITHUB_REF_NAME
    const prevNodeEnv = process.env.NODE_ENV
    const prevTrustProxy = process.env.TRUST_PROXY
    const prevResendKey = process.env.RESEND_API_KEY
    const origFetch = globalThis.fetch
    try {
      delete process.env.VERCEL
      delete process.env.VERCEL_GIT_COMMIT_REF
      delete process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF
      delete process.env.GITHUB_REF_NAME
      delete process.env.RESEND_API_KEY
      process.env.TRUST_PROXY = "1"
      process.env.VERCEL_ENV = "production"
      ;(process.env as Record<string, string | undefined>).NODE_ENV = "production"

      // Reject localhost & staging origins in production
      const localhostProdRes = await postFeedback(
        new Request("https://docs.eggy.sh/api/feedback", {
          method: "POST",
          headers: {
            host: "docs.eggy.sh",
            Origin: "http://localhost:3002",
            "Content-Type": "application/json",
            "X-Forwarded-For": "198.51.100.71",
          },
          body: JSON.stringify({ message: "Cross-origin localhost attempt in prod" }),
        })
      )
      assert.equal(localhostProdRes.status, 403)

      const stagingProdRes = await postFeedback(
        new Request("https://docs.eggy.sh/api/feedback", {
          method: "POST",
          headers: {
            host: "docs.eggy.sh",
            Origin: "https://docs-stg.eggy.sh",
            "Content-Type": "application/json",
            "X-Forwarded-For": "198.51.100.72",
          },
          body: JSON.stringify({ message: "Staging origin attempt in prod" }),
        })
      )
      assert.equal(stagingProdRes.status, 403)

      // Host: localhost:3002 in non-Vercel NODE_ENV=production must NOT relay to localhost or silently dry-run
      delete process.env.VERCEL_ENV
      let attemptedUrl = ""
      globalThis.fetch = (async (input: RequestInfo | URL) => {
        attemptedUrl = String(input)
        throw new Error("ECONNREFUSED")
      }) as typeof fetch
      const spoofedHostRes = await postFeedback(
        new Request("https://docs.eggy.sh/api/feedback", {
          method: "POST",
          headers: {
            host: "localhost:3002",
            Origin: "https://docs.eggy.sh",
            "Content-Type": "application/json",
            "X-Forwarded-For": "198.51.100.73",
          },
          body: JSON.stringify({ message: "Spoofed Host header probe in prod" }),
        })
      )
      assert.equal(spoofedHostRes.status, 503)
      assert.equal(new URL(attemptedUrl).origin, "https://eggy.sh")

      // Self-hosted STG (NODE_ENV=production + NEXT_PUBLIC_APP_URL=https://docs-stg.eggy.sh) must relay to STG (not PROD) and ignore spoofed Host
      const prevAppUrl = process.env.NEXT_PUBLIC_APP_URL
      try {
        process.env.NEXT_PUBLIC_APP_URL = "https://docs-stg.eggy.sh"
        attemptedUrl = ""
        globalThis.fetch = (async (input: RequestInfo | URL) => {
          attemptedUrl = String(input)
          return Response.json({ ok: true }, { status: 200 })
        }) as typeof fetch
        const selfHostedStgRes = await postFeedback(
          new Request("https://docs-stg.eggy.sh/api/feedback", {
            method: "POST",
            headers: {
              host: "localhost:3002",
              Origin: "https://docs-stg.eggy.sh",
              "Content-Type": "application/json",
              "X-Forwarded-For": "198.51.100.74",
            },
            body: JSON.stringify({ message: "Self-hosted staging feedback relay probe" }),
          })
        )
        assert.equal(selfHostedStgRes.status, 200)
        assert.equal(new URL(attemptedUrl).origin, "https://stg.eggy.sh")
      } finally {
        if (prevAppUrl === undefined) delete process.env.NEXT_PUBLIC_APP_URL
        else process.env.NEXT_PUBLIC_APP_URL = prevAppUrl
      }
    } finally {
      globalThis.fetch = origFetch
      if (prevVercel === undefined) delete process.env.VERCEL
      else process.env.VERCEL = prevVercel
      if (prevVercelEnv === undefined) delete process.env.VERCEL_ENV
      else process.env.VERCEL_ENV = prevVercelEnv
      if (prevVercelGitRef === undefined) delete process.env.VERCEL_GIT_COMMIT_REF
      else process.env.VERCEL_GIT_COMMIT_REF = prevVercelGitRef
      if (prevNextPublicVercelGitRef === undefined) delete process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF
      else process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF = prevNextPublicVercelGitRef
      if (prevGithubRefName === undefined) delete process.env.GITHUB_REF_NAME
      else process.env.GITHUB_REF_NAME = prevGithubRefName
      ;(process.env as Record<string, string | undefined>).NODE_ENV = prevNodeEnv
      if (prevTrustProxy === undefined) delete process.env.TRUST_PROXY
      else process.env.TRUST_PROXY = prevTrustProxy
      if (prevResendKey === undefined) delete process.env.RESEND_API_KEY
      else process.env.RESEND_API_KEY = prevResendKey
    }
  })

  test("PR-D2 & MED-21: single <main> landmark, <ul> unordered sub-lists, multi-word search ranking, 24k keyword index, and strict self-only CSP", async () => {
    const slugPageMod = await import("@/app/[...slug]/page")
    const slugTree = await slugPageMod.default({
      params: Promise.resolve({ slug: ["guides", "quickstart"] }),
    })
    const slugHtml = renderToStaticMarkup(slugTree)
    assert.equal(
      (slugHtml.match(/<main\b/g) ?? []).length,
      1,
      "DocsShell must render exactly one <main> landmark without nesting <main> inside SidebarInset"
    )

    const nestedListHtml = renderToStaticMarkup(
      React.createElement(DocsMarkdownArticle, {
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              {
                tokens: [{ type: "text", value: "Step 1" }],
                subItems: {
                  ordered: false,
                  items: [[{ type: "text", value: "Unordered nested detail" }]],
                },
              },
            ],
          },
        ],
      })
    )
    assert.match(nestedListHtml, /<ol\b[\s\S]*<ul\b[\s\S]*Unordered nested detail[\s\S]*<\/ul>[\s\S]*<\/ol>/)

    const { getDocSearchEntries } = await import("@/lib/docs-server")
    const { searchDocsEntries } = await import("@/components/docs/docs-search-dialog")
    const entries = getDocSearchEntries()
    const multiWordHits = searchDocsEntries(entries, "dependabot pool")
    assert.ok(
      multiWordHits.length >= 1,
      "Tokenized multi-word query 'dependabot pool' must match even when terms are non-adjacent"
    )
    const syntheticHits = searchDocsEntries(
      [
        {
          slug: "/guides/body-only",
          title: "General Architecture",
          description: "Overview notes",
          group: "Core Guides",
          headings: [],
          keywords: "general architecture overview notes oidc tag signing",
        },
        {
          slug: "/guides/title-match",
          title: "OIDC Tag Signing",
          description: "Cloud tag verification",
          group: "Core Guides",
          headings: [],
          keywords: "oidc tag signing cloud verification",
        },
      ],
      "oidc signing"
    )
    assert.equal(
      syntheticHits[0]?.slug,
      "/guides/title-match",
      "Relevance ranking must prioritize title matches ahead of body-only keyword matches"
    )

    const nextConfigMod = await import("../../next.config")
    const headersFn = nextConfigMod.default.headers
    assert.equal(typeof headersFn, "function")
    const headerGroups = await headersFn!()
    const cspHeader = headerGroups
      .flatMap((g) => g.headers)
      .find((h) => h.key.toLowerCase() === "content-security-policy")
    assert.ok(cspHeader)
    assert.match(cspHeader.value, /connect-src 'self'(?:;|$)/)
    assert.doesNotMatch(cspHeader.value, /connect-src[^;]*https:/)
    assert.doesNotMatch(cspHeader.value, /fonts\.googleapis\.com/)
  })
})
