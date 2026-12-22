import { NextResponse } from "next/server"
import { getAllDocs } from "@/lib/docs-server"
import {
  APP_VERSION,
  EGGY_DOCS_STAGE_URLS,
  resolveRuntimeStageLabel,
} from "@/lib/site-config"

export const runtime = "nodejs"

export function GET(request: Request) {
  const host =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  const stage = resolveRuntimeStageLabel(host)
  const site =
    stage === "LOCAL"
      ? "http://localhost:3000"
      : EGGY_DOCS_STAGE_URLS[stage]
  const docs = getAllDocs()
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
      pageCount: docs.length,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    }
  )
}
