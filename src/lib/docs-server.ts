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
  splitMarkdownTableRow,
} from "@/build-docs.mjs"

export interface DocHeadingItem {
  id: string
  text: string
  level: 2 | 3
}

export type InlineToken =
  | { type: "text"; value: string }
  | { type: "code"; value: string }
  | { type: "strong"; value: string; children?: InlineToken[] }
  | { type: "em"; value: string; children?: InlineToken[] }
  | {
      type: "link"
      label: string
      href: string
      isCode?: boolean
      children?: InlineToken[]
    }

export type DocBlock =
  | { type: "heading"; level: 1 | 2 | 3 | 4; id: string; text: string; tokens: InlineToken[] }
  | { type: "paragraph"; tokens: InlineToken[] }
  | { type: "code"; lang: string; code: string }
  | { type: "blockquote"; title?: string; paragraphs: InlineToken[][] }
  | { type: "list"; ordered: boolean; items: DocListItem[] }
  | { type: "table"; headers: InlineToken[][]; rows: InlineToken[][][] }
  | { type: "hr" }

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

export type DocShellPageMeta = Pick<
  DocPageSummary,
  "title" | "description" | "slug" | "group"
>

export type DocShellNavLink = Pick<DocPageSummary, "title" | "slug">

export interface DocSlimNavGroup {
  label: "Overview" | "Core Guides" | "CLI Commands"
  items: DocShellNavLink[]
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

function findClosingBackticks(raw: string, startIndex: number, tickCount: number): number {
  for (let i = startIndex; i < raw.length; i += 1) {
    if (raw[i] === "`") {
      let count = 1
      while (i + count < raw.length && raw[i + count] === "`") {
        count += 1
      }
      if (count === tickCount) {
        return i
      }
      i += count - 1
    }
  }
  return -1
}

function matchMarkdownLinkAt(
  raw: string,
  startIndex: number
): { rawLabel: string; href: string; endIndex: number } | null {
  if (raw[startIndex] !== "[") return null
  let bracketDepth = 0
  let labelEnd = -1
  for (let i = startIndex; i < raw.length; i += 1) {
    const ch = raw[i]
    if (ch === "\\" && i + 1 < raw.length) {
      i += 1
      continue
    }
    if (ch === "`") {
      let ticks = 1
      while (i + ticks < raw.length && raw[i + ticks] === "`") ticks += 1
      const closeIdx = findClosingBackticks(raw, i + ticks, ticks)
      if (closeIdx !== -1) {
        i = closeIdx + ticks - 1
        continue
      }
      i += ticks - 1
      continue
    }
    if (ch === "[") {
      bracketDepth += 1
    } else if (ch === "]") {
      bracketDepth -= 1
      if (bracketDepth === 0) {
        labelEnd = i
        break
      }
    }
  }
  if (labelEnd <= startIndex + 1 || raw[labelEnd + 1] !== "(") return null

  let parenDepth = 0
  let hrefEnd = -1
  for (let i = labelEnd + 1; i < raw.length; i += 1) {
    const ch = raw[i]
    if (ch === "\\" && i + 1 < raw.length) {
      i += 1
      continue
    }
    if (ch === "(") {
      parenDepth += 1
    } else if (ch === ")") {
      parenDepth -= 1
      if (parenDepth === 0) {
        hrefEnd = i
        break
      }
    }
  }
  if (hrefEnd <= labelEnd + 2) return null

  return {
    rawLabel: raw.slice(startIndex + 1, labelEnd),
    href: raw.slice(labelEnd + 2, hrefEnd).trim(),
    endIndex: hrefEnd + 1,
  }
}

function findClosingEmphasis(raw: string, startIndex: number, marker: "**" | "*"): number {
  if (startIndex >= raw.length || /\s/.test(raw[startIndex] ?? "")) return -1

  for (let i = startIndex; i < raw.length; i += 1) {
    const ch = raw[i]
    if (ch === "\\" && i + 1 < raw.length) {
      i += 1
      continue
    }
    if (ch === "`") {
      let ticks = 1
      while (i + ticks < raw.length && raw[i + ticks] === "`") ticks += 1
      const closeIdx = findClosingBackticks(raw, i + ticks, ticks)
      if (closeIdx !== -1) {
        i = closeIdx + ticks - 1
        continue
      }
      i += ticks - 1
      continue
    }
    if (ch === "[") {
      const linkMatch = matchMarkdownLinkAt(raw, i)
      if (linkMatch) {
        i = linkMatch.endIndex - 1
        continue
      }
    }
    if (marker === "**") {
      if (ch === "*" && raw[i + 1] === "*" && i > startIndex && !/\s/.test(raw[i - 1] ?? "")) {
        return i
      }
    } else if (
      ch === "*" &&
      raw[i - 1] !== "*" &&
      raw[i + 1] !== "*" &&
      i > startIndex &&
      !/\s/.test(raw[i - 1] ?? "")
    ) {
      return i
    }
  }
  return -1
}

function pushTextToken(tokens: InlineToken[], chunk: string): void {
  if (!chunk) return
  const prev = tokens[tokens.length - 1]
  if (prev?.type === "text") {
    prev.value += chunk
  } else {
    tokens.push({ type: "text", value: chunk })
  }
}

function tokenizeInline(raw: string): InlineToken[] {
  const tokens: InlineToken[] = []
  let i = 0

  while (i < raw.length) {
    const ch = raw[i] ?? ""

    if (ch === "`") {
      let ticks = 1
      while (i + ticks < raw.length && raw[i + ticks] === "`") ticks += 1
      const closeIdx = findClosingBackticks(raw, i + ticks, ticks)
      if (closeIdx !== -1) {
        let codeValue = raw.slice(i + ticks, closeIdx)
        if (
          codeValue.length >= 2 &&
          codeValue.startsWith(" ") &&
          codeValue.endsWith(" ") &&
          codeValue.trim().length > 0
        ) {
          codeValue = codeValue.slice(1, -1)
        }
        tokens.push({ type: "code", value: codeValue })
        i = closeIdx + ticks
        continue
      }
    }

    if (ch === "[") {
      const linkMatch = matchMarkdownLinkAt(raw, i)
      if (linkMatch) {
        if (isSafeHref(linkMatch.href)) {
          const rawLabel = linkMatch.rawLabel
          const labelChildren = tokenizeInline(rawLabel)
          const singleCodeChild =
            labelChildren.length === 1 && labelChildren[0]?.type === "code"
              ? labelChildren[0]
              : null
          const isSingleCode = singleCodeChild !== null
          const hasRichChildren =
            !isSingleCode &&
            labelChildren.some((child) => child.type !== "text")
          tokens.push({
            type: "link",
            label: singleCodeChild
              ? singleCodeChild.value
              : stripFormatting(rawLabel),
            href: linkMatch.href,
            isCode: isSingleCode,
            ...(hasRichChildren ? { children: labelChildren } : {}),
          })
        } else {
          pushTextToken(tokens, raw.slice(i, linkMatch.endIndex))
        }
        i = linkMatch.endIndex
        continue
      }
    }

    if (ch === "*" && raw[i + 1] === "*") {
      const closeIdx = findClosingEmphasis(raw, i + 2, "**")
      if (closeIdx !== -1) {
        const inner = raw.slice(i + 2, closeIdx)
        const children = tokenizeInline(inner)
        tokens.push({
          type: "strong",
          value: stripFormatting(inner),
          children,
        })
        i = closeIdx + 2
        continue
      }
    }

    if (ch === "*" && raw[i + 1] !== "*") {
      const closeIdx = findClosingEmphasis(raw, i + 1, "*")
      if (closeIdx !== -1) {
        const inner = raw.slice(i + 1, closeIdx)
        const children = tokenizeInline(inner)
        tokens.push({
          type: "em",
          value: stripFormatting(inner),
          children,
        })
        i = closeIdx + 1
        continue
      }
    }

    pushTextToken(tokens, ch)
    i += 1
  }

  return tokens
}

function splitTableRow(line: string): string[] {
  return splitMarkdownTableRow(line) as string[]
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
        const parsedCells = splitTableRow(rowLine)
        const normalizedRow = headers.map((_, colIdx) =>
          tokenizeInline(parsedCells[colIdx] ?? "")
        )
        rows.push(normalizedRow)
        i += 1
      }
      blocks.push({ type: "table", headers, rows })
      continue
    }

    // Thematic break (---, ***, ___)
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" })
      i += 1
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
      const quoteGroups: string[][] = [[]]
      while (i < lines.length && (lines[i] ?? "").trim().startsWith(">")) {
        const stripped = (lines[i] ?? "").trim().replace(/^>\s?/, "")
        if (!stripped) {
          if (quoteGroups[quoteGroups.length - 1]!.length > 0) {
            quoteGroups.push([])
          }
        } else {
          quoteGroups[quoteGroups.length - 1]!.push(stripped)
        }
        i += 1
      }
      const rawParagraphs = quoteGroups
        .map((group) => group.join(" ").trim())
        .filter(Boolean)
      const firstPara = rawParagraphs[0] ?? ""
      const titleMatch = /^\*\*([^*:]+):\*\*\s*(.*)$/.exec(firstPara)
      if (titleMatch) {
        const remaining = [titleMatch[2]!.trim(), ...rawParagraphs.slice(1)].filter(Boolean)
        blocks.push({
          type: "blockquote",
          title: titleMatch[1]!.trim(),
          paragraphs: remaining.map((p) => tokenizeInline(p)),
        })
      } else {
        blocks.push({
          type: "blockquote",
          paragraphs: rawParagraphs.map((p) => tokenizeInline(p)),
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
        /^(#{1,6}\s|[-*]\s|\d+\.\s|>|```|\||(?:-{3,}|\*{3,}|_{3,})$)/.test(nextTrimmed)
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

let cachedProdDocRecords: DocPageDocument[] | null = null

const loadAllDocRecords = cache((): DocPageDocument[] => {
  if (process.env.NODE_ENV === "production" && cachedProdDocRecords) {
    return cachedProdDocRecords
  }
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

  const records = rawPages.map((p, idx) => {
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
  if (process.env.NODE_ENV === "production") {
    cachedProdDocRecords = records
  }
  return records
})

export function toDocShellPageMeta(doc: DocPageSummary): DocShellPageMeta {
  return {
    title: doc.title,
    description: doc.description,
    slug: doc.slug,
    group: doc.group,
  }
}

export function toDocShellNavLink(doc: DocPageSummary | null): DocShellNavLink | null {
  if (!doc) return null
  return { title: doc.title, slug: doc.slug }
}

export function getDocSlimNavGroups(): DocSlimNavGroup[] {
  return getDocNavGroups().map((group) => ({
    label: group.label,
    items: group.items.map(({ slug, title }) => ({ slug, title })),
  }))
}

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
