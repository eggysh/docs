/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { randomUUID } from "node:crypto"
import {
  EGGY_DOCS_STAGE_URLS,
  EGGY_LOCAL_DOCS_URL,
  EGGY_STUDIO_STAGE_URLS,
  getSiteUrl,
  resolveRuntimeStageLabel,
  type RuntimeStageLabel,
} from "@/lib/site-config"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_FEEDBACK_BODY_BYTES = 16_384
const MAX_RATE_LIMIT_BUCKETS = 2_000
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 8
const REQUEST_ID_RE = /^[A-Za-z0-9._-]{1,128}$/
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

const FEEDBACK_CATEGORIES = {
  idea: "Idea & Feature",
  question: "Question",
  bug: "Bug Report",
  praise: "Love & Praise",
} as const

type FeedbackCategory = keyof typeof FEEDBACK_CATEGORIES

const rateLimitBuckets = new Map<string, number[]>()

function resolveRequestId(req: Request): string {
  const incoming = req.headers.get("x-request-id")?.trim()
  if (incoming && REQUEST_ID_RE.test(incoming)) {
    return incoming
  }
  return randomUUID()
}

function jsonNoStore(
  body: Record<string, unknown>,
  status: number,
  requestId: string,
  extraHeaders?: Record<string, string>
): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Request-Id": requestId,
      ...(extraHeaders ?? {}),
    },
  })
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function extractTrustedClientIp(req: Request): string {
  if (process.env.VERCEL === "1") {
    const vercelIp = req.headers
      .get("x-vercel-forwarded-for")
      ?.split(",")[0]
      ?.trim()
    if (vercelIp) return vercelIp
  }

  if (process.env.VERCEL === "1" || process.env.TRUST_PROXY === "1") {
    const forwarded = req.headers.get("x-forwarded-for")
    if (forwarded) {
      const hops = forwarded
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
      const parsedHops = Number.parseInt(process.env.TRUSTED_PROXY_HOPS || "1", 10)
      const trustedHops =
        Number.isFinite(parsedHops) && parsedHops >= 1
          ? Math.min(parsedHops, 16)
          : 1
      const idx = Math.max(0, hops.length - trustedHops)
      if (hops[idx]) return hops[idx]
    }
  }

  return "local"
}

function checkRateLimit(
  clientKey: string,
  nowMs = Date.now()
): { allowed: boolean; retryAfterSeconds: number } {
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS
  if (rateLimitBuckets.size >= MAX_RATE_LIMIT_BUCKETS) {
    for (const [key, timestamps] of rateLimitBuckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff)
      if (fresh.length === 0) rateLimitBuckets.delete(key)
      else rateLimitBuckets.set(key, fresh)
    }
    while (rateLimitBuckets.size >= MAX_RATE_LIMIT_BUCKETS) {
      const oldestKey = rateLimitBuckets.keys().next().value
      if (oldestKey === undefined) break
      rateLimitBuckets.delete(oldestKey)
    }
  }

  const existing = (rateLimitBuckets.get(clientKey) ?? []).filter(
    (ts) => ts > cutoff
  )
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? nowMs
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000)
    )
    rateLimitBuckets.delete(clientKey)
    rateLimitBuckets.set(clientKey, existing)
    return { allowed: false, retryAfterSeconds }
  }

  existing.push(nowMs)
  rateLimitBuckets.delete(clientKey)
  rateLimitBuckets.set(clientKey, existing)
  return { allowed: true, retryAfterSeconds: 0 }
}

function resolveTrustedFeedbackStage(req: Request): RuntimeStageLabel {
  if (process.env.VERCEL_ENV === "production") return "PROD"
  if (process.env.VERCEL === "1") {
    return resolveRuntimeStageLabel(
      req.headers.get("x-forwarded-host") || req.headers.get("host") || ""
    )
  }
  if (process.env.NODE_ENV === "production") {
    return resolveRuntimeStageLabel()
  }
  return resolveRuntimeStageLabel(req.headers.get("host") || "")
}

function isSameOriginMutation(req: Request, stage: RuntimeStageLabel): boolean {
  const isProdBuild =
    process.env.VERCEL_ENV === "production" ||
    process.env.NODE_ENV === "production"
  const allowedOrigins = new Set<string>(
    stage === "PROD"
      ? [EGGY_DOCS_STAGE_URLS.PROD]
      : isProdBuild && stage !== "LOCAL"
        ? [EGGY_DOCS_STAGE_URLS[stage]]
        : [...Object.values(EGGY_DOCS_STAGE_URLS), EGGY_LOCAL_DOCS_URL]
  )
  if (stage !== "PROD" && (!isProdBuild || process.env.VERCEL === "1")) {
    try {
      allowedOrigins.add(new URL(req.url).origin)
    } catch {
      // Ignore malformed request URL
    }
  }
  try {
    allowedOrigins.add(new URL(getSiteUrl()).origin)
  } catch {
    // Ignore malformed site URL
  }

  const originHeader = req.headers.get("origin")?.trim()
  if (originHeader) {
    try {
      return allowedOrigins.has(new URL(originHeader).origin)
    } catch {
      return false
    }
  }

  const refererHeader = req.headers.get("referer")?.trim()
  if (refererHeader) {
    try {
      return allowedOrigins.has(new URL(refererHeader).origin)
    } catch {
      return false
    }
  }

  return false
}

async function readBoundedUtf8Body(
  req: Request,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false; status: number }> {
  const declaredLen = Number(req.headers.get("content-length") || "0")
  if (Number.isFinite(declaredLen) && declaredLen > maxBytes) {
    return { ok: false, status: 413 }
  }
  if (!req.body) {
    return { ok: true, text: "" }
  }

  const reader = req.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (value) {
        total += value.byteLength
        if (total > maxBytes) {
          await reader.cancel().catch(() => undefined)
          return { ok: false, status: 413 }
        }
        chunks.push(value)
      }
    }
  } finally {
    reader.releaseLock()
  }

  const merged = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    merged.set(chunk, offset)
    offset += chunk.byteLength
  }
  return { ok: true, text: new TextDecoder("utf-8").decode(merged) }
}

function stripDisallowedControlChars(raw: string): string {
  return raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
}

export async function POST(req: Request): Promise<Response> {
  const requestId = resolveRequestId(req)
  const stage = resolveTrustedFeedbackStage(req)

  if (!isSameOriginMutation(req, stage)) {
    return jsonNoStore(
      { error: "Cross-origin feedback submission rejected.", requestId },
      403,
      requestId
    )
  }

  const clientIp = extractTrustedClientIp(req)
  const limit = checkRateLimit(clientIp)
  if (!limit.allowed) {
    return jsonNoStore(
      {
        error:
          "Too many feedback submissions. Please try again in a few minutes.",
        requestId,
      },
      429,
      requestId,
      { "Retry-After": String(limit.retryAfterSeconds) }
    )
  }

  const bodyRes = await readBoundedUtf8Body(req, MAX_FEEDBACK_BODY_BYTES)
  if (!bodyRes.ok) {
    return jsonNoStore(
      { error: "Feedback payload is too large.", requestId },
      bodyRes.status,
      requestId
    )
  }

  let parsed: Record<string, unknown>
  try {
    const raw = JSON.parse(bodyRes.text || "{}")
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      throw new Error("Expected JSON object")
    }
    parsed = raw as Record<string, unknown>
  } catch {
    return jsonNoStore(
      { error: "Invalid JSON feedback payload.", requestId },
      400,
      requestId
    )
  }

  const rawCategory =
    typeof parsed.category === "string"
      ? parsed.category.trim().toLowerCase()
      : "idea"
  const category: FeedbackCategory =
    rawCategory in FEEDBACK_CATEGORIES
      ? (rawCategory as FeedbackCategory)
      : "idea"
  const categoryLabel = FEEDBACK_CATEGORIES[category]

  const rawMessage =
    typeof parsed.message === "string"
      ? stripDisallowedControlChars(parsed.message).trim()
      : ""
  if (rawMessage.length < 3 || rawMessage.length > 2000) {
    return jsonNoStore(
      {
        error: "Please write between 3 and 2,000 characters of feedback.",
        requestId,
      },
      400,
      requestId
    )
  }

  const rawEmail =
    typeof parsed.email === "string"
      ? stripDisallowedControlChars(parsed.email).trim()
      : ""
  if (rawEmail && (rawEmail.length > 254 || !EMAIL_RE.test(rawEmail))) {
    return jsonNoStore(
      {
        error: "Please enter a valid email address or leave it blank.",
        requestId,
      },
      400,
      requestId
    )
  }

  const rawPagePath =
    typeof parsed.pagePath === "string"
      ? stripDisallowedControlChars(parsed.pagePath).trim().slice(0, 200)
      : "/"
  const rawSurface =
    typeof parsed.surface === "string"
      ? stripDisallowedControlChars(parsed.surface).trim().slice(0, 40)
      : "docs-footer"

  // 1. Direct Resend delivery when RESEND_API_KEY and a configured recipient are set in secret `.env`
  const resendApiKey = process.env.RESEND_API_KEY?.trim()
  const recipient =
    process.env.EGGY_FEEDBACK_TO?.trim() ||
    process.env.RESEND_INBOUND_FORWARD_TO?.split(/[,;]+/)[0]?.trim() ||
    process.env.RESEND_INBOUND_ADDRESS?.trim() ||
    process.env.RESEND_REPLY_TO_EMAIL?.trim() ||
    ""
  if (resendApiKey && recipient) {
    const snippet = rawMessage.replace(/\s+/g, " ").slice(0, 48)
    const subject = `[Eggy Docs Feedback] ${categoryLabel} — ${snippet}`
    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() || "Eggy <onboarding@resend.dev>"

    const html = [
      `<div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.5;color:#111;">`,
      `<h2 style="margin:0 0 12px;">New Eggy Docs Feedback (${escapeHtml(categoryLabel)})</h2>`,
      `<p style="margin:0 0 16px;padding:12px 14px;background:#f5f5f5;border-radius:10px;">${escapeHtml(rawMessage).replace(/\r?\n/g, "<br />")}</p>`,
      `<p style="margin:0;font-size:13px;color:#555;">`,
      `<strong>From:</strong> ${escapeHtml(rawEmail || "Anonymous visitor")}<br />`,
      `<strong>Surface:</strong> ${escapeHtml(rawSurface || "docs-footer")} (${escapeHtml(rawPagePath || "/")})<br />`,
      `<strong>Request ID:</strong> ${escapeHtml(requestId)}`,
      `</p>`,
      `</div>`,
    ].join("")

    const text = [
      `New Eggy Docs Feedback (${categoryLabel})`,
      "",
      rawMessage,
      "",
      `From: ${rawEmail || "Anonymous visitor"}`,
      `Surface: ${rawSurface || "docs-footer"} (${rawPagePath || "/"})`,
      `Request ID: ${requestId}`,
    ].join("\n")

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(8_000),
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `docs-feedback-${requestId}`,
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: rawEmail || undefined,
          subject,
          html,
          text,
        }),
      })

      if (!resendRes.ok) {
        return jsonNoStore(
          {
            error:
              "We could not deliver your feedback right now. Please try again or submit a request via Eggy Support (https://support.eggy.sh).",
            requestId,
          },
          502,
          requestId
        )
      }

      return jsonNoStore(
        {
          ok: true,
          requestId,
          deliveryMode: "resend",
        },
        200,
        requestId
      )
    } catch {
      return jsonNoStore(
        {
          error:
            "We could not deliver your feedback right now. Please try again or submit a request via Eggy Support (https://support.eggy.sh).",
          requestId,
        },
        502,
        requestId
      )
    }
  }

  // 2. Stage-matched server-to-server relay to Eggy Studio (/api/feedback)
  const docsOrigin =
    stage === "LOCAL" ? EGGY_LOCAL_DOCS_URL : EGGY_DOCS_STAGE_URLS[stage]
  const studioOrigin = (
    process.env.EGGY_STUDIO_ORIGIN?.trim() || EGGY_STUDIO_STAGE_URLS[stage]
  ).replace(/\/+$/, "")

  try {
    const relayRes = await fetch(`${studioOrigin}/api/feedback`, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(5_000),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Origin: docsOrigin,
        "X-Request-Id": requestId,
        ...(clientIp !== "local" ? { "X-Forwarded-For": clientIp } : {}),
      },
      body: JSON.stringify({
        category,
        message: rawMessage,
        email: rawEmail,
        pagePath: rawPagePath,
        surface: rawSurface,
      }),
    })

    if (relayRes.ok) {
      return jsonNoStore(
        {
          ok: true,
          requestId,
          deliveryMode: "studio-relay",
        },
        200,
        requestId
      )
    }
    if (relayRes.status === 429) {
      const rawRetryAfter = (relayRes.headers.get("retry-after") || "").trim()
      const retryAfter = /^\d{1,6}$/.test(rawRetryAfter) ? rawRetryAfter : "60"
      return jsonNoStore(
        {
          error: "Too many feedback submissions. Please wait a few minutes and try again.",
          requestId,
        },
        429,
        requestId,
        { "Retry-After": retryAfter }
      )
    }
  } catch {
    // Fall through to dry-run fallback in non-production / standalone local dev
  }

  // 3. Graceful zero-PII dry-run fallback when running standalone locally or outside live production
  if (stage === "LOCAL" || (stage !== "PROD" && process.env.NODE_ENV !== "production")) {
    const safeSurface = rawSurface.replace(/[\r\n]+/g, " ")
    const safePagePath = rawPagePath.replace(/[\r\n]+/g, " ")
    console.info(
      `[eggy-docs][feedback:dry-run] RequestId=${requestId} Category=${category} Surface=${safeSurface} Page=${safePagePath}`
    )
    return jsonNoStore(
      {
        ok: true,
        requestId,
        deliveryMode: "dry-run",
      },
      200,
      requestId
    )
  }

  return jsonNoStore(
    {
      error:
        "We could not deliver your feedback right now. Please try again or submit a request via Eggy Support (https://support.eggy.sh).",
      requestId,
    },
    503,
    requestId
  )
}
