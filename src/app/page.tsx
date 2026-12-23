/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { DocsMarkdownArticle } from "@/components/docs/docs-markdown-article"
import { DocsShell } from "@/components/docs/docs-shell"
import {
  getAllDocs,
  getDocBySlug,
  getDocNavGroups,
  getDocSearchEntries,
} from "@/lib/docs-server"
import {
  APP_VERSION,
  getSiteUrl,
  resolveRuntimeStageLabel,
  SITE_NAME,
} from "@/lib/site-config"

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} (${APP_VERSION}) — Guides, CLI & GitOps Reference`,
  },
  alternates: {
    canonical: "/",
  },
}

function buildDocsJsonLd(): string {
  const siteUrl = getSiteUrl()
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl,
    inLanguage: "en-US",
  }
  return JSON.stringify(schema).replace(/</g, "\\u003c")
}

export default function DocsHomePage() {
  const doc = getDocBySlug("/")
  if (!doc) notFound()

  const navGroups = getDocNavGroups()
  const searchEntries = getDocSearchEntries()
  const guideCards = getAllDocs()
    .filter((d) => d.slug !== "/")
    .map(({ slug, title, description, sourcePath, group, order, headings }) => ({
      slug,
      title,
      description,
      sourcePath,
      group,
      order,
      headings,
    }))
  const initialStage = resolveRuntimeStageLabel()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: buildDocsJsonLd() }}
      />
      <DocsShell
        currentPage={doc}
        headings={doc.headings}
        navGroups={navGroups}
        searchEntries={searchEntries}
        previous={doc.previous}
        next={doc.next}
        initialStage={initialStage}
      >
        <DocsMarkdownArticle
          blocks={doc.blocks}
          isHomePage
          guideCards={guideCards}
        />
      </DocsShell>
    </>
  )
}
