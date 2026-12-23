/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { ImageResponse } from "next/og"
import { EggyOgBrandBadge } from "@/components/eggy-brand-mark"
import { APP_VERSION, SITE_NAME, SITE_TAGLINE } from "@/lib/site-config"

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        backgroundColor: "#0a0a0a",
        color: "#fafafa",
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <EggyOgBrandBadge size={64} iconSize={38} />
        <div style={{ fontSize: 34, fontWeight: 700 }}>{SITE_NAME}</div>
        <div
          style={{
            marginLeft: "auto",
            fontSize: 22,
            color: "#f472b6",
          }}
        >
          {APP_VERSION}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.15 }}>
          Zero-PAT GitHub Governance &amp; 3-Tier GitFlow Documentation
        </div>
        <div style={{ fontSize: 26, color: "#a3a3a3" }}>
          docs.eggy.sh · Guides, CLI Reference, GitOps Action &amp; 4-Stage Distribution
        </div>
      </div>
    </div>,
    size
  )
}
