/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import type { MetadataRoute } from "next"
import { getAllDocs } from "@/lib/docs-server"
import {
  APP_VERSION,
  getSiteUrl,
  isIndexingAllowed,
  resolveRuntimeStageLabel,
} from "@/lib/site-config"

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexingAllowed(resolveRuntimeStageLabel(), APP_VERSION)) {
    return []
  }

  const siteUrl = getSiteUrl()
  const now = new Date()

  return [
    ...getAllDocs().map((doc) => ({
      url: doc.slug === "/" ? siteUrl : `${siteUrl}${doc.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: doc.slug === "/" ? 1 : 0.8,
    })),
    {
      url: `${siteUrl}/terms`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
  ]
}
