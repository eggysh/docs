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
  getDocSlimNavGroups,
  toDocShellNavLink,
  toDocShellPageMeta,
} from "@/lib/docs-server"
import { resolveRuntimeStageLabel } from "@/lib/site-config"

export const dynamicParams = false

export function generateStaticParams() {
  return getAllDocs()
    .filter((doc) => doc.slug !== "/")
    .map((doc) => ({
      slug: doc.slug.replace(/^\//, "").split("/"),
    }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = getDocBySlug(`/${slug.join("/")}`)
  if (!doc) {
    return { title: "Page Not Found" }
  }
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: doc.slug,
    },
  }
}

export default async function DocsSlugPage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  const doc = getDocBySlug(`/${slug.join("/")}`)
  if (!doc) {
    notFound()
  }

  const navGroups = getDocSlimNavGroups()
  const initialStage = resolveRuntimeStageLabel()

  return (
    <DocsShell
      currentPage={toDocShellPageMeta(doc)}
      headings={doc.headings}
      navGroups={navGroups}
      previous={toDocShellNavLink(doc.previous)}
      next={toDocShellNavLink(doc.next)}
      initialStage={initialStage}
    >
      <DocsMarkdownArticle blocks={doc.blocks} />
    </DocsShell>
  )
}
