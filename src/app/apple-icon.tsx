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
    <EggyOgBrandBadge size={180} radius={40} iconSize={148} />,
    { ...size }
  )
}
