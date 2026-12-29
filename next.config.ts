/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { execFileSync } from "node:child_process"
import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import type { NextConfig } from "next"

const rootDir = dirname(fileURLToPath(import.meta.url))

function resolveDocsBuildVersion(): string {
  const semverPart =
    "(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)(?:-(?:alpha|beta|rc)\\.(?:0|[1-9]\\d*))?"
  const exactRe = new RegExp(`^v?(${semverPart})$`, "i")
  const branchRe = new RegExp(`^(?:release|hotfix)\\/v?(${semverPart})$`, "i")
  const subjectRe = new RegExp(`^release:\\s+v(${semverPart})(?:\\s*\\(#\\d+\\))?$`, "i")

  for (const raw of [process.env.APP_VERSION, process.env.NEXT_PUBLIC_APP_VERSION]) {
    const m = raw?.trim().match(exactRe)
    if (m?.[1] && m[1] !== "0.0.1") return `v${m[1]}`
  }

  const branchRef = (
    process.env.VERCEL_GIT_COMMIT_REF ||
    process.env.GITHUB_REF_NAME ||
    process.env.COOLIFY_BRANCH ||
    ""
  ).trim()
  const branchMatch = branchRef.match(branchRe)
  if (branchMatch?.[1]) return `v${branchMatch[1]}`

  const msgSubject = (process.env.VERCEL_GIT_COMMIT_MESSAGE || "").split(/\r?\n/, 1)[0]?.trim() || ""
  const msgMatch = msgSubject.match(subjectRe)
  if (msgMatch?.[1]) return `v${msgMatch[1]}`

  const parseTuple = (v: string): [number, number, number, string, number] | null => {
    const m = /^v?(\d+)\.(\d+)\.(\d+)(?:-(alpha|beta|rc)\.(\d+))?$/i.exec(v)
    return m
      ? [Number(m[1]), Number(m[2]), Number(m[3]), m[4] ? m[4].toLowerCase() : "", m[5] ? Number(m[5]) : -1]
      : null
  }
  const cmp = (a: string, b: string): number => {
    const pa = parseTuple(a)
    const pb = parseTuple(b)
    if (!pa || !pb) return 0
    if (pa[0] !== pb[0]) return pa[0] - pb[0]
    if (pa[1] !== pb[1]) return pa[1] - pb[1]
    if (pa[2] !== pb[2]) return pa[2] - pb[2]
    if (!pa[3] && pb[3]) return 1
    if (pa[3] && !pb[3]) return -1
    if (pa[3] !== pb[3]) return pa[3].localeCompare(pb[3])
    return pa[4] - pb[4]
  }

  let best = ""
  try {
    const logOut = execFileSync("git", ["log", "-n", "200", "--format=%s"], {
      cwd: rootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 2500,
    })
    for (const line of logOut.split(/\r?\n/)) {
      const m = line.trim().match(subjectRe)
      if (m?.[1]) {
        const cand = `v${m[1]}`
        if (!best || cmp(cand, best) > 0) best = cand
      }
    }
  } catch {
    // Ignore when .git is unavailable
  }
  try {
    const tagOut = execFileSync("git", ["tag", "--merged", "HEAD", "--list", "v*"], {
      cwd: rootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 2500,
    })
    for (const line of tagOut.split(/\r?\n/)) {
      const m = line.trim().match(exactRe)
      if (m?.[1]) {
        const cand = `v${m[1]}`
        if (!best || cmp(cand, best) > 0) best = cand
      }
    }
  } catch {
    // Ignore when .git is unavailable
  }
  return best || "v0.0.1"
}

const resolvedDocsVersion = resolveDocsBuildVersion()
const isDev = process.env.NODE_ENV !== "production"

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https:",
  "worker-src 'self'",
  "manifest-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ")

const isNonProdStage = (() => {
  const ref = (process.env.VERCEL_GIT_COMMIT_REF || process.env.GITHUB_REF_NAME || "").trim().toLowerCase()
  const vercelEnv = (process.env.VERCEL_ENV || "").trim().toLowerCase()
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || process.env.VERCEL_URL || "").trim().toLowerCase()
  if (vercelEnv && vercelEnv !== "production") return true
  if (ref && ref !== "main") return true
  if (appUrl.includes("docs-dev.") || appUrl.includes("docs-stg.") || appUrl.includes("docs-hot.") || appUrl.includes("localhost")) {
    return true
  }
  return false
})()

const isPreV1Release =
  /^v?0\./i.test(resolvedDocsVersion) || /-(?:alpha|beta|rc)\./i.test(resolvedDocsVersion)

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/api/health": ["./content/**/*"],
  },
  turbopack: {
    root: rootDir,
  },
  env: {
    NEXT_PUBLIC_APP_VERSION: resolvedDocsVersion,
    NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF:
      process.env.VERCEL_GIT_COMMIT_REF || process.env.GITHUB_REF_NAME || "",
    NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA:
      process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || "",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    const baseHeaders = [
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
      {
        key: "Content-Security-Policy",
        value: contentSecurityPolicy,
      },
      {
        key: "Cross-Origin-Opener-Policy",
        value: "same-origin",
      },
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "X-Frame-Options",
        value: "DENY",
      },
      {
        key: "X-DNS-Prefetch-Control",
        value: "off",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      ...(isNonProdStage
        ? [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow, noarchive, nosnippet",
            },
          ]
        : isPreV1Release
          ? [
              {
                key: "X-Robots-Tag",
                value: "noindex, nofollow",
              },
            ]
          : []),
    ]

    return [
      {
        source: "/:path*",
        headers: baseHeaders,
      },
      {
        source: "/api/:path*",
        headers: [
          ...baseHeaders,
          {
            key: "Cache-Control",
            value: "no-store, max-age=0",
          },
        ],
      },
    ]
  },
}

export default nextConfig
