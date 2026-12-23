/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { ImageResponse } from "next/og"
import { EggyOgBrandBadge } from "@/components/eggy-brand-mark"

export const size = {
  width: 64,
  height: 64,
}
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "64px",
          height: "64px",
          backgroundColor: "transparent",
        }}
      >
        <EggyOgBrandBadge size={62} radius={31} iconSize={34} />
      </div>
    ),
    { ...size }
  )
}
