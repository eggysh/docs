/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { NextResponse } from "next/server"
import { getAllDocs } from "@/lib/docs-server"
import {
  APP_VERSION,
  EGGY_DOCS_STAGE_URLS,
  EGGY_LOCAL_DOCS_URL,
  resolveRuntimeStageLabel,
} from "@/lib/site-config"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export function GET(request: Request) {
  const host =
    (process.env.VERCEL === "1"
      ? request.headers.get("x-forwarded-host")
      : null) ||
    request.headers.get("host") ||
    ""
  const stage = resolveRuntimeStageLabel(host)
  const site =
    stage === "LOCAL"
      ? EGGY_LOCAL_DOCS_URL
      : EGGY_DOCS_STAGE_URLS[stage]
  let pageCount = 21
  try {
    pageCount = getAllDocs().length
  } catch {
    // Fallback if markdown directory is unavailable in minimal serverless trace
  }
  const version = APP_VERSION.replace(/^v/i, "")

  return NextResponse.json(
    {
      ok: true,
      status: "ok",
      stage,
      site,
      package: "@eggysh/docs",
      version,
      release_version: `v${version}`,
      pageCount,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    }
  )
}
