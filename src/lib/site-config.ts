/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
export const SITE_NAME = "Eggy Docs"
export const SITE_TAGLINE =
  "Zero-PAT GitHub Governance, 3-Tier GitFlow, OIDC Token Broker & Full-Stack Scaffolder"
export const SITE_DESCRIPTION =
  "Official public documentation for Eggy (docs.eggy.sh) — guides, CLI reference, GitHub Marketplace Action setup, Zero-PAT OIDC architecture, and 3-Tier Zero-Sync-Commit GitFlow handbook."

export const SITE_KEYWORDS = [
  "Eggy",
  "Eggy Docs",
  "docs.eggy.sh",
  "eggy-cli",
  "eggy-gitops",
  "GitHub OIDC Token Broker",
  "3-Tier Zero-Sync-Commit GitFlow",
  "Signed GitHub Releases",
  "shadcn b44FiwNyC",
]

const SEMVER_PART =
  "(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)(?:-(?:alpha|beta|rc)\\.(?:0|[1-9]\\d*))?"
const STAGE_BRANCH_RE = new RegExp(`^(?:release|hotfix)\\/v?(${SEMVER_PART})$`, "i")
const RELEASE_SUBJECT_RE = new RegExp(`^release:\\s+v(${SEMVER_PART})(?:\\s*\\(#\\d+\\))?$`, "i")

function normalizeVersionTag(raw?: string): string {
  const cleaned = raw?.trim()
  if (cleaned && cleaned !== "0.0.0-development" && cleaned !== "0.0.1" && cleaned !== "v0.0.1") {
    return cleaned.startsWith("v") ? cleaned : `v${cleaned}`
  }
  const refMatch = (process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF || "").trim().match(STAGE_BRANCH_RE)
  if (refMatch?.[1]) return `v${refMatch[1]}`
  const msgSubject = (process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_MESSAGE || "")
    .split(/\r?\n/, 1)[0]
    ?.trim() || ""
  const msgMatch = msgSubject.match(RELEASE_SUBJECT_RE)
  if (msgMatch?.[1]) return `v${msgMatch[1]}`
  if (!cleaned || cleaned === "0.0.0-development") {
    return "v0.0.1"
  }
  return cleaned.startsWith("v") ? cleaned : `v${cleaned}`
}

export const APP_VERSION = normalizeVersionTag(process.env.NEXT_PUBLIC_APP_VERSION)

export type RuntimeStageLabel = "LOCAL" | "DEV" | "STG" | "HOT" | "PROD"

export const EGGY_DOCS_STAGE_URLS: Record<Exclude<RuntimeStageLabel, "LOCAL">, string> = {
  PROD: "https://docs.eggy.sh",
  STG: "https://docs-stg.eggy.sh",
  HOT: "https://docs-hot.eggy.sh",
  DEV: "https://docs-dev.eggy.sh",
}

export const EGGY_LOCAL_DOCS_URL = "http://localhost:3002"
export const EGGY_LOCAL_SUPPORT_URL = "http://localhost:3003"
export const EGGY_LOCAL_STATUS_URL = "http://localhost:3004"

export const EGGY_STUDIO_STAGE_URLS: Record<RuntimeStageLabel, string> = {
  PROD: "https://eggy.sh",
  STG: "https://stg.eggy.sh",
  HOT: "https://hot.eggy.sh",
  DEV: "https://dev.eggy.sh",
  LOCAL: "http://localhost:3000",
}

export const EGGY_API_STAGE_URLS: Record<RuntimeStageLabel, string> = {
  PROD: "https://api.eggy.sh",
  STG: "https://api-stg.eggy.sh",
  HOT: "https://api-hot.eggy.sh",
  DEV: "https://api-dev.eggy.sh",
  LOCAL: "http://localhost:3001",
}

export const EGGY_SUPPORT_STAGE_URLS: Record<RuntimeStageLabel, string> = {
  PROD: "https://support.eggy.sh",
  STG: "https://support-stg.eggy.sh",
  HOT: "https://support-hot.eggy.sh",
  DEV: "https://support-dev.eggy.sh",
  LOCAL: EGGY_LOCAL_SUPPORT_URL,
}

export const EGGY_STATUS_STAGE_URLS: Record<RuntimeStageLabel, string> = {
  PROD: "https://status.eggy.sh",
  STG: "https://status-stg.eggy.sh",
  HOT: "https://status-hot.eggy.sh",
  DEV: "https://status-dev.eggy.sh",
  LOCAL: EGGY_LOCAL_STATUS_URL,
}

function joinOriginAndPath(origin: string, pathAndHash = "/"): string {
  const raw = pathAndHash.trim()
  if (!raw || raw === "/") return origin
  if (raw.startsWith("#")) return `${origin}/${raw}`
  const normalized = raw.startsWith("/") ? raw : `/${raw}`
  return `${origin}${normalized}`
}

export function getStudioUrl(
  pathAndHash = "/",
  stage: RuntimeStageLabel = resolveRuntimeStageLabel()
): string {
  return joinOriginAndPath(EGGY_STUDIO_STAGE_URLS[stage], pathAndHash)
}

export function getSupportUrl(
  pathAndHash = "/",
  stage: RuntimeStageLabel = resolveRuntimeStageLabel()
): string {
  return joinOriginAndPath(EGGY_SUPPORT_STAGE_URLS[stage], pathAndHash)
}

export function getStatusUrl(
  pathAndHash = "/",
  stage: RuntimeStageLabel = resolveRuntimeStageLabel()
): string {
  return joinOriginAndPath(EGGY_STATUS_STAGE_URLS[stage], pathAndHash)
}

function normalizeHostName(rawHost?: string): string {
  const cleaned = (rawHost || "").trim().toLowerCase()
  if (!cleaned) return ""
  if (cleaned.startsWith("[")) {
    const closeIdx = cleaned.indexOf("]")
    return closeIdx > 0 ? cleaned.slice(0, closeIdx + 1) : cleaned
  }
  const firstColon = cleaned.indexOf(":")
  const lastColon = cleaned.lastIndexOf(":")
  if (firstColon > 0 && firstColon === lastColon) {
    return cleaned.slice(0, firstColon)
  }
  return cleaned
}

export function resolveRuntimeStageLabel(
  hostname?: string,
  fallbackStage?: RuntimeStageLabel
): RuntimeStageLabel {
  const host = normalizeHostName(hostname)
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host === "::1" ||
    host.endsWith(".localhost")
  ) {
    return "LOCAL"
  }
  if (host === "docs-hot.eggy.sh" || host.startsWith("hot.") || host.includes("-hot.")) {
    return "HOT"
  }
  if (host === "docs-stg.eggy.sh" || host.startsWith("stg.") || host.includes("-stg.")) {
    return "STG"
  }
  if (host === "docs-dev.eggy.sh" || host.startsWith("dev.") || host.includes("-dev.")) {
    return "DEV"
  }
  if (host === "docs.eggy.sh" || host === "eggy.sh") {
    return "PROD"
  }
  if (host && fallbackStage) {
    return fallbackStage
  }
  if (host && !host.endsWith(".vercel.app")) {
    return "PROD"
  }

  const branchRef = (
    process.env.VERCEL_GIT_COMMIT_REF ||
    process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF ||
    process.env.GITHUB_REF_NAME ||
    ""
  )
    .trim()
    .toLowerCase()
  if (branchRef.startsWith("hotfix/")) return "HOT"
  if (branchRef.startsWith("release/")) return "STG"
  if (branchRef === "dev") return "DEV"

  if (process.env.VERCEL_ENV === "preview") {
    return "STG"
  }
  if (process.env.VERCEL_ENV === "development") {
    return "DEV"
  }
  try {
    const parsed = new URL(getSiteUrl())
    return resolveRuntimeStageLabel(parsed.hostname)
  } catch {
    return process.env.NODE_ENV === "production" ? "PROD" : "LOCAL"
  }
}

export function isIndexingAllowed(
  stage: RuntimeStageLabel = resolveRuntimeStageLabel(),
  version: string = APP_VERSION
): boolean {
  if (stage !== "PROD") return false
  const clean = version.trim().replace(/^v/i, "")
  if (/-/.test(clean)) return false
  const major = Number(clean.split(".")[0] || "0")
  return Number.isFinite(major) && major >= 1
}

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_APP_URL?.trim()
  if (explicit) {
    try {
      return new URL(explicit).origin
    } catch {
      // Fall through to Vercel / default origin
    }
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "")}`
  }

  const vercelUrl = process.env.VERCEL_URL?.trim()
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "")}`
  }

  return process.env.NODE_ENV === "production"
    ? "https://docs.eggy.sh"
    : EGGY_LOCAL_DOCS_URL
}

export function isSameSiteStudioHost(
  currentHostname: string | undefined,
  studioOrigin: string
): boolean {
  const current = normalizeHostName(currentHostname)
  if (!current) return false
  try {
    const target = new URL(studioOrigin).hostname.trim().toLowerCase()
    if (current === target) return true
    const isLocalhost = (host: string) =>
      host === "localhost" || host.endsWith(".localhost")
    if (isLocalhost(current) && isLocalhost(target)) return true
    if (
      (current === "eggy.sh" || current.endsWith(".eggy.sh")) &&
      (target === "eggy.sh" || target.endsWith(".eggy.sh"))
    ) {
      return true
    }
    return false
  } catch {
    return false
  }
}

export function resolveStudioLandingNavigationUrl(
  stage: RuntimeStageLabel,
  currentHostname?: string
): string {
  const studioOrigin = EGGY_STUDIO_STAGE_URLS[stage]
  if (isSameSiteStudioHost(currentHostname, studioOrigin)) {
    return `${studioOrigin}/surface?to=landing`
  }
  return studioOrigin
}
