import type { MetadataRoute } from "next"
import {
  APP_VERSION,
  getSiteUrl,
  isIndexingAllowed,
  resolveRuntimeStageLabel,
} from "@/lib/site-config"

export default function robots(): MetadataRoute.Robots {
  const stage = resolveRuntimeStageLabel()
  const siteUrl = getSiteUrl()

  if (stage !== "PROD") {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: ["/"],
        },
      ],
    }
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/api/"],
      },
    ],
    ...(isIndexingAllowed(stage, APP_VERSION)
      ? { sitemap: `${siteUrl}/sitemap.xml` }
      : {}),
  }
}
