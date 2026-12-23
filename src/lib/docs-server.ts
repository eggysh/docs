/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import "server-only"

import { cache } from "react"
import {
  extractMarkdownHeadings,
  loadAndValidateDocs,
  slugifyHeading,
} from "@/build-docs.mjs"

export interface DocHeadingItem {
  id: string
  text: string
  level: 2 | 3
}

export type InlineToken =
  | { type: "text"; value: string }
  | { type: "code"; value: string }
  | { type: "strong"; value: string }
  | { type: "em"; value: string }
  | { type: "link"; label: string; href: string; isCode?: boolean }

export type DocBlock =
  | { type: "heading"; level: 1 | 2 | 3 | 4; id: string; text: string; tokens: InlineToken[] }
  | { type: "paragraph"; tokens: InlineToken[] }
  | { type: "code"; lang: string; code: string }
  | { type: "blockquote"; title?: string; paragraphs: InlineToken[][] }
  | { type: "list"; ordered: boolean; items: DocListItem[] }
  | { type: "table"; headers: InlineToken[][]; rows: InlineToken[][][] }

export interface DocListItem {
  tokens: InlineToken[]
  codeBlocks?: { lang: string; code: string }[]
  subItems?: { ordered: boolean; items: InlineToken[][] }
}

export interface DocPageSummary {
  title: string
  description: string
  slug: string
  order: number
  sourcePath: string
  group: "Overview" | "Core Guides" | "CLI Commands"
  headings: DocHeadingItem[]
}

export interface DocPageDocument extends DocPageSummary {
  body: string
  blocks: DocBlock[]
  previous: DocPageSummary | null
  next: DocPageSummary | null
}

export interface DocNavGroup {
  label: "Overview" | "Core Guides" | "CLI Commands"
  items: DocPageSummary[]
}

export interface DocSearchEntry {
  slug: string
  title: string
  description: string
  group: "Overview" | "Core Guides" | "CLI Commands"
  headings: DocHeadingItem[]
  keywords: string
}

function classifyDocGroup(slug: string): "Overview" | "Core Guides" | "CLI Commands" {
  if (slug === "/" || slug === "/guides/quickstart") return "Overview"
  if (slug.startsWith("/cli/")) return "CLI Commands"
  return "Core Guides"
}

function isSafeHref(rawHref: string): boolean {
  const href = rawHref.trim()
  return (
    (href.startsWith("/") && !href.startsWith("//")) ||
    href.startsWith("#") ||
    href.startsWith("https://") ||
    href.startsWith("http://")
  )
}

function tokenizeInline(raw: string): InlineToken[] {
  const tokens: InlineToken[] = []
  const pattern = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", value: raw.slice(lastIndex, match.index) })
    }
    const seg = match[0]
    if (seg.startsWith("`") && seg.endsWith("`")) {
      tokens.push({ type: "code", value: seg.slice(1, -1) })
    } else if (seg.startsWith("**") && seg.endsWith("**")) {
      tokens.push({ type: "strong", value: seg.slice(2, -2) })
    } else if (seg.startsWith("*") && seg.endsWith("*")) {
      tokens.push({ type: "em", value: seg.slice(1, -1) })
    } else {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(seg)
      if (linkMatch && isSafeHref(linkMatch[2])) {
        const rawLabel = linkMatch[1]
        const isCode = rawLabel.startsWith("`") && rawLabel.endsWith("`")
        tokens.push({
          type: "link",
          label: isCode ? rawLabel.slice(1, -1) : rawLabel,
          href: linkMatch[2].trim(),
          isCode,
        })
      } else {
        tokens.push({ type: "text", value: seg })
      }
    }
    lastIndex = match.index + seg.length
  }

  if (lastIndex < raw.length) {
    tokens.push({ type: "text", value: raw.slice(lastIndex) })
  }
  return tokens
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim())
}

function isTableSeparator(line: string): boolean {
  const cells = splitTableRow(line)
  return cells.length >= 2 && cells.every((c) => /^:?-{3,}:?$/.test(c))
}

function stripFormatting(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim()
}

function parseMarkdownBlocks(markdown: string): DocBlock[] {
  const lines = markdown.split(/\r?\n/)
  const blocks: DocBlock[] = []
  const seenHeadingIds = new Map<string, number>()

  let i = 0
  while (i < lines.length) {
    const rawLine = lines[i] ?? ""
    const trimmed = rawLine.trim()
    if (!trimmed) {
      i += 1
      continue
    }

    // Fenced code block
    const openFence = /^\s*(`{3,})([A-Za-z0-9_-]*)\s*$/.exec(rawLine)
    if (openFence) {
      const fenceLen = openFence[1].length
      const lang = openFence[2] || "text"
      const codeLines: string[] = []
      i += 1
      while (i < lines.length) {
        const closeFence = /^\s*(`{3,})\s*$/.exec(lines[i] ?? "")
        if (closeFence && closeFence[1].length >= fenceLen) {
          i += 1
          break
        }
        codeLines.push(lines[i] ?? "")
        i += 1
      }
      blocks.push({ type: "code", lang, code: codeLines.join("\n") })
      continue
    }

    // GFM Table
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1] ?? "")) {
      const headers = splitTableRow(trimmed).map((cell) => tokenizeInline(cell))
      const rows: InlineToken[][][] = []
      i += 2
      while (i < lines.length) {
        const rowLine = (lines[i] ?? "").trim()
        if (!rowLine.startsWith("|") || !rowLine.includes("|")) break
        rows.push(splitTableRow(rowLine).map((cell) => tokenizeInline(cell)))
        i += 1
      }
      blocks.push({ type: "table", headers, rows })
      continue
    }

    // Headings
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed)
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4
      const rawHeadingText = headingMatch[2].trim()
      const plainText = stripFormatting(rawHeadingText)
      const baseId = slugifyHeading(plainText) || `section-${blocks.length + 1}`
      let id = baseId
      if (level === 2 || level === 3) {
        const count = seenHeadingIds.get(baseId) ?? 0
        seenHeadingIds.set(baseId, count + 1)
        id = count === 0 ? baseId : `${baseId}-${count + 1}`
      }
      blocks.push({
        type: "heading",
        level,
        id,
        text: plainText,
        tokens: tokenizeInline(rawHeadingText),
      })
      i += 1
      continue
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = []
      while (i < lines.length && (lines[i] ?? "").trim().startsWith(">")) {
        quoteLines.push((lines[i] ?? "").trim().replace(/^>\s?/, ""))
        i += 1
      }
      const joined = quoteLines.join(" ").trim()
      const titleMatch = /^\*\*([^*:]+):\*\*\s*(.*)$/.exec(joined)
      if (titleMatch) {
        blocks.push({
          type: "blockquote",
          title: titleMatch[1].trim(),
          paragraphs: [tokenizeInline(titleMatch[2].trim())],
        })
      } else {
        blocks.push({
          type: "blockquote",
          paragraphs: [tokenizeInline(joined)],
        })
      }
      continue
    }

    // Unordered or Ordered List (with nested indented sub-items or code blocks)
    const ulMatch = /^[-*]\s+(.+)$/.exec(rawLine)
    const olMatch = /^\d+\.\s+(.+)$/.exec(rawLine)
    if (ulMatch || olMatch) {
      const ordered = Boolean(olMatch)
      const items: DocListItem[] = []
      while (i < lines.length) {
        const cur = lines[i] ?? ""
        const topMatch = ordered
          ? /^\d+\.\s+(.+)$/.exec(cur)
          : /^[-*]\s+(.+)$/.exec(cur)
        if (!topMatch) break
        const item: DocListItem = { tokens: tokenizeInline(topMatch[1].trim()) }
        i += 1

        // Check indented continuations (nested code blocks or nested numbered/bulleted items)
        while (i < lines.length) {
          const nextLine = lines[i] ?? ""
          if (!nextLine.trim()) break
          const indentFence = /^\s{2,}(`{3,})([A-Za-z0-9_-]*)\s*$/.exec(nextLine)
          if (indentFence) {
            const fenceLen = indentFence[1].length
            const lang = indentFence[2] || "text"
            const nestedCode: string[] = []
            i += 1
            while (i < lines.length) {
              const closeF = /^\s*(`{3,})\s*$/.exec(lines[i] ?? "")
              if (closeF && closeF[1].length >= fenceLen) {
                i += 1
                break
              }
              nestedCode.push((lines[i] ?? "").replace(/^\s{2}/, ""))
              i += 1
            }
            item.codeBlocks = [...(item.codeBlocks ?? []), { lang, code: nestedCode.join("\n") }]
            continue
          }
          const subOl = /^\s{2,}\d+\.\s+(.+)$/.exec(nextLine)
          const subUl = /^\s{2,}[-*]\s+(.+)$/.exec(nextLine)
          if (subOl || subUl) {
            const subOrdered = Boolean(subOl)
            const subItems: InlineToken[][] = []
            while (i < lines.length) {
              const sm = subOrdered
                ? /^\s{2,}\d+\.\s+(.+)$/.exec(lines[i] ?? "")
                : /^\s{2,}[-*]\s+(.+)$/.exec(lines[i] ?? "")
              if (!sm) break
              subItems.push(tokenizeInline(sm[1].trim()))
              i += 1
            }
            item.subItems = { ordered: subOrdered, items: subItems }
            continue
          }
          break
        }
        items.push(item)
      }
      blocks.push({ type: "list", ordered, items })
      continue
    }

    // Paragraph
    const paraLines: string[] = [trimmed]
    i += 1
    while (i < lines.length) {
      const nextTrimmed = (lines[i] ?? "").trim()
      if (
        !nextTrimmed ||
        /^(#{1,6}\s|[-*]\s|\d+\.\s|>|```|\|)/.test(nextTrimmed)
      ) {
        break
      }
      paraLines.push(nextTrimmed)
      i += 1
    }
    blocks.push({ type: "paragraph", tokens: tokenizeInline(paraLines.join(" ")) })
  }

  return blocks
}

const loadAllDocRecords = cache((): DocPageDocument[] => {
  const rawPages = loadAndValidateDocs() as Array<{
    title: string
    description: string
    slug: string
    order: number
    body: string
    sourcePath: string
  }>

  const summaries: DocPageSummary[] = rawPages.map((p) => ({
    title: p.title,
    description: p.description,
    slug: p.slug,
    order: p.order,
    sourcePath: p.sourcePath,
    group: classifyDocGroup(p.slug),
    headings: extractMarkdownHeadings(p.body) as DocHeadingItem[],
  }))

  return rawPages.map((p, idx) => {
    const blocks = parseMarkdownBlocks(p.body)
    // Skip duplicate top-level H1 matching the frontmatter title since the shell renders the page header
    const filteredBlocks =
      blocks[0]?.type === "heading" && blocks[0].level === 1
        ? blocks.slice(1)
        : blocks
    return {
      ...summaries[idx]!,
      body: p.body,
      blocks: filteredBlocks,
      previous: idx > 0 ? summaries[idx - 1]! : null,
      next: idx < summaries.length - 1 ? summaries[idx + 1]! : null,
    }
  })
})

export function getAllDocs(): DocPageDocument[] {
  return loadAllDocRecords()
}

export function getDocBySlug(slug: string): DocPageDocument | null {
  const normalized = slug === "/" ? "/" : `/${slug.replace(/^\/+|\/+$/g, "")}`
  return loadAllDocRecords().find((doc) => doc.slug === normalized) ?? null
}

export function getDocNavGroups(): DocNavGroup[] {
  const docs = loadAllDocRecords()
  const order: Array<DocNavGroup["label"]> = ["Overview", "Core Guides", "CLI Commands"]
  return order
    .map((label) => ({
      label,
      items: docs
        .filter((d) => d.group === label)
        .map(({ title, description, slug, order: itemOrder, sourcePath, group, headings }) => ({
          title,
          description,
          slug,
          order: itemOrder,
          sourcePath,
          group,
          headings,
        })),
    }))
    .filter((group) => group.items.length > 0)
}

export function getDocSearchEntries(): DocSearchEntry[] {
  return loadAllDocRecords().map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    group: doc.group,
    headings: doc.headings,
    keywords: `${doc.title} ${doc.description} ${doc.headings.map((h) => h.text).join(" ")} ${doc.body.replace(/\s+/g, " ").slice(0, 24000)}`.toLowerCase(),
  }))
}
