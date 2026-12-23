/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import * as React from "react"
import Link from "next/link"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CodeBlockCard } from "@/components/docs/code-block-card"
import { resolveDocIcon } from "@/components/docs/doc-nav-icons"
import {
  resolveExternalLinkBrandIcon,
  resolveProviderNameBrandIcon,
} from "@/components/third-party-brand-icons"
import type {
  DocBlock,
  DocPageSummary,
  InlineToken,
} from "@/lib/docs-server"
import { ArrowRightIcon, HashIcon, InfoIcon } from "lucide-react"

const PROVIDER_COLUMN_HEADER_RE =
  /^(?:provider|service|platform|integration|app|github app|cloud|cloud provider|gateway|identity provider|tool|registry|target)\b/i

function extractPlainTextFromTokens(tokens: InlineToken[]): string {
  return tokens
    .map((token) => (token.type === "link" ? token.label : token.value))
    .join("")
    .trim()
}

function renderInlineTokens(tokens: InlineToken[], keyPrefix: string): React.ReactNode {
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`
    if (token.type === "text") {
      return <React.Fragment key={key}>{token.value}</React.Fragment>
    }
    if (token.type === "code") {
      return (
        <code
          key={key}
          className="wrap-anywhere rounded-md border bg-muted/70 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {token.value}
        </code>
      )
    }
    if (token.type === "strong") {
      return (
        <strong key={key} className="font-semibold text-foreground">
          {token.value}
        </strong>
      )
    }
    if (token.type === "em") {
      return (
        <em key={key} className="italic">
          {token.value}
        </em>
      )
    }
    const isExternal =
      token.href.startsWith("https://") || token.href.startsWith("http://")
    const content = token.isCode ? (
      <code className="wrap-anywhere rounded-md border bg-muted/70 px-1.5 py-0.5 font-mono text-[0.85em] text-primary">
        {token.label}
      </code>
    ) : (
      token.label
    )
    if (isExternal) {
      const ExternalBrandIcon = !token.isCode
        ? resolveExternalLinkBrandIcon(token.href, token.label)
        : null
      return (
        <a
          key={key}
          href={token.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
        >
          {ExternalBrandIcon && (
            <ExternalBrandIcon className="mr-1 inline-block size-3.5 shrink-0 align-[-2px] bg-transparent" />
          )}
          {content}
        </a>
      )
    }
    return (
      <Link
        key={key}
        href={token.href}
        className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
      >
        {content}
      </Link>
    )
  })
}

export function DocsMarkdownArticle({
  blocks,
  isHomePage = false,
  guideCards = [],
}: {
  blocks: DocBlock[]
  isHomePage?: boolean
  guideCards?: DocPageSummary[]
}) {
  return (
    <div className="min-w-0 space-y-5 text-sm leading-7 text-muted-foreground sm:text-[15px]">
      {blocks.map((block, index) => {
        const key = `block-${index}`
        if (block.type === "heading") {
          if (block.level === 2) {
            return (
              <h2
                key={key}
                id={block.id}
                className="group mt-10 flex scroll-mt-20 items-center gap-2 border-b pb-2 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              >
                <span>{renderInlineTokens(block.tokens, key)}</span>
                <a
                  href={`#${block.id}`}
                  aria-label={`Link to section ${block.text}`}
                  className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <HashIcon className="size-3.5" />
                </a>
              </h2>
            )
          }
          if (block.level === 3) {
            return (
              <h3
                key={key}
                id={block.id}
                className="group mt-7 flex scroll-mt-20 items-center gap-2 font-heading text-lg font-semibold tracking-tight text-foreground"
              >
                <span>{renderInlineTokens(block.tokens, key)}</span>
                <a
                  href={`#${block.id}`}
                  aria-label={`Link to section ${block.text}`}
                  className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <HashIcon className="size-3.5" />
                </a>
              </h3>
            )
          }
          return (
            <h4
              key={key}
              id={block.id}
              className="mt-6 scroll-mt-20 font-heading text-base font-semibold tracking-tight text-foreground"
            >
              {renderInlineTokens(block.tokens, key)}
            </h4>
          )
        }

        if (block.type === "paragraph") {
          return (
            <p key={key} className="leading-7 text-muted-foreground">
              {renderInlineTokens(block.tokens, key)}
            </p>
          )
        }

        if (block.type === "code") {
          return <CodeBlockCard key={key} code={block.code} lang={block.lang} />
        }

        if (block.type === "blockquote") {
          return (
            <Alert key={key} className="my-5 rounded-2xl border bg-card">
              <InfoIcon className="size-4 text-primary" />
              {block.title && <AlertTitle>{block.title}</AlertTitle>}
              <AlertDescription>
                {block.paragraphs.map((tokens, pIdx) => (
                  <p key={`${key}-p-${pIdx}`}>
                    {renderInlineTokens(tokens, `${key}-p-${pIdx}`)}
                  </p>
                ))}
              </AlertDescription>
            </Alert>
          )
        }

        if (block.type === "table") {
          const firstHeaderText = block.headers[0]
            ? extractPlainTextFromTokens(block.headers[0])
            : ""
          const showProviderColumnIcons = PROVIDER_COLUMN_HEADER_RE.test(firstHeaderText)
          return (
            <div
              key={key}
              className="my-6 w-full min-w-0 max-w-full overflow-hidden rounded-2xl border bg-card"
            >
              <Table className="min-w-[540px] text-xs sm:text-sm">
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    {block.headers.map((headerTokens, hIdx) => (
                      <TableHead
                        key={`${key}-th-${hIdx}`}
                        className="px-4 py-3 font-medium whitespace-nowrap"
                      >
                        {renderInlineTokens(headerTokens, `${key}-th-${hIdx}`)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {block.rows.map((row, rIdx) => (
                    <TableRow key={`${key}-tr-${rIdx}`}>
                      {row.map((cellTokens, cIdx) => {
                        const RowBrandIcon =
                          cIdx === 0 && showProviderColumnIcons
                            ? resolveProviderNameBrandIcon(
                                extractPlainTextFromTokens(cellTokens)
                              )
                            : null
                        return (
                          <TableCell
                            key={`${key}-td-${rIdx}-${cIdx}`}
                            className="px-4 py-3 align-top whitespace-normal text-muted-foreground"
                          >
                            {RowBrandIcon ? (
                              <span className="inline-flex items-start gap-2">
                                <RowBrandIcon className="mt-0.5 size-4 shrink-0 bg-transparent text-foreground" />
                                <span className="min-w-0 wrap-anywhere">
                                  {renderInlineTokens(cellTokens, `${key}-td-${rIdx}-${cIdx}`)}
                                </span>
                              </span>
                            ) : (
                              renderInlineTokens(cellTokens, `${key}-td-${rIdx}-${cIdx}`)
                            )}
                          </TableCell>
                        )
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )
        }

        const ListTag = block.ordered ? "ol" : "ul"
        return (
          <ListTag
            key={key}
            className={
              block.ordered
                ? "my-4 list-decimal space-y-2.5 pl-6 text-muted-foreground marker:font-medium marker:text-foreground"
                : "my-4 list-disc space-y-2.5 pl-6 text-muted-foreground marker:text-primary"
            }
          >
            {block.items.map((item, itemIdx) => (
              <li key={`${key}-li-${itemIdx}`} className="pl-1">
                <div>{renderInlineTokens(item.tokens, `${key}-li-${itemIdx}`)}</div>
                {item.codeBlocks?.map((cb, cbIdx) => (
                  <CodeBlockCard
                    key={`${key}-li-${itemIdx}-cb-${cbIdx}`}
                    code={cb.code}
                    lang={cb.lang}
                  />
                ))}
                {item.subItems && (
                  <ol
                    className={
                      item.subItems.ordered
                        ? "mt-2 list-decimal space-y-1.5 pl-5 text-sm"
                        : "mt-2 list-disc space-y-1.5 pl-5 text-sm"
                    }
                  >
                    {item.subItems.items.map((subTokens, sIdx) => (
                      <li key={`${key}-li-${itemIdx}-sub-${sIdx}`}>
                        {renderInlineTokens(
                          subTokens,
                          `${key}-li-${itemIdx}-sub-${sIdx}`
                        )}
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ListTag>
        )
      })}

      {isHomePage && guideCards.length > 0 && (
        <section aria-label="Explore Eggy Documentation" className="pt-4">
          <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2">
            {guideCards.map((guide) => {
              const GuideIcon = resolveDocIcon(guide.slug)
              return (
                <Link
                  key={guide.slug}
                  href={guide.slug}
                  className="group block min-w-0 focus-visible:outline-none"
                >
                  <Card className="h-full transition-colors group-hover:border-primary/40 group-hover:bg-accent/40 group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between gap-2 text-base">
                        <span className="flex min-w-0 items-center gap-2">
                          <GuideIcon className="size-4 shrink-0 bg-transparent text-foreground/85" />
                          <span className="truncate">{guide.title}</span>
                        </span>
                        <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </CardTitle>
                      <CardDescription className="line-clamp-2 text-xs leading-relaxed sm:text-sm">
                        {guide.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
