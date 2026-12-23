/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { ImageResponse } from "next/og"
import { EggyOgBrandBadge } from "@/components/eggy-brand-mark"

export const size = {
  width: 180,
  height: 180,
}
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        backgroundColor: "#ffffff",
      }}
    >
      <EggyOgBrandBadge size={140} iconSize={82} />
    </div>,
    size
  )
}
