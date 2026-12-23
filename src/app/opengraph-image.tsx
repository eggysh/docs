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
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px",
          backgroundColor: "hsl(0, 0%, 7%)",
          color: "hsl(0, 0%, 98%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <EggyOgBrandBadge size={52} radius={26} iconSize={28} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 700 }}>
              {SITE_NAME}
            </span>
            <span style={{ fontSize: "16px", color: "hsl(0, 0%, 66%)" }}>
              docs.eggy.sh — Official Guides &amp; CLI Reference
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            Zero-PAT GitHub Governance &amp; 3-Tier GitFlow Documentation
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              lineHeight: 1.45,
              color: "hsl(0, 0%, 72%)",
            }}
          >
            Guides, 37-command CLI reference, Eggy GitOps Action, Zero-PAT OIDC
            Token Broker, and Cloud Ed25519 Tag Signing.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid hsl(0, 0%, 18%)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "hsl(0, 0%, 74%)",
          }}
        >
          <span>npx @eggysh/cli@latest --help</span>
          <span style={{ color: "hsl(338, 78%, 62%)", fontWeight: 600 }}>
            Eggy Platform • {APP_VERSION}
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
