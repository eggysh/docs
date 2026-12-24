/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { resolveDocIcon } from "@/components/docs/doc-nav-icons"
import type { DocSearchEntry } from "@/lib/docs-server"
import { HashIcon, SearchIcon } from "lucide-react"

interface SearchHit {
  key: string
  slug: string
  href: string
  title: string
  subtitle: string
  group: string
  isHeading: boolean
}

export function DocsSearchDialog({
  open,
  onOpenChange,
  entries,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  entries: DocSearchEntry[]
}) {
  const router = useRouter()
  const [query, setQuery] = React.useState("")

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange])

  const deferredQuery = React.useDeferredValue(query)
  const normalizedQuery = deferredQuery.trim().toLowerCase()
  const hits: SearchHit[] = React.useMemo(() => {
    const out: SearchHit[] = []
    for (const entry of entries) {
      const pageMatches =
        !normalizedQuery ||
        entry.title.toLowerCase().includes(normalizedQuery) ||
        entry.description.toLowerCase().includes(normalizedQuery) ||
        entry.keywords.includes(normalizedQuery)

      if (pageMatches) {
        out.push({
          key: `page:${entry.slug}`,
          slug: entry.slug,
          href: entry.slug,
          title: entry.title,
          subtitle: entry.description,
          group: entry.group,
          isHeading: false,
        })
      }

      if (normalizedQuery) {
        for (const h of entry.headings) {
          if (h.text.toLowerCase().includes(normalizedQuery)) {
            out.push({
              key: `heading:${entry.slug}#${h.id}`,
              slug: entry.slug,
              href: `${entry.slug === "/" ? "" : entry.slug}#${h.id}`,
              title: h.text,
              subtitle: entry.title,
              group: entry.group,
              isHeading: true,
            })
          }
        }
      }
    }
    return out.slice(0, 24)
  }, [entries, normalizedQuery])

  function handleSelect(href: string) {
    onOpenChange(false)
    setQuery("")
    router.push(href)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid-cols-1 max-h-[min(90svh,calc(100vh-2rem))] overflow-x-hidden overflow-y-auto sm:max-w-lg">
        <DialogHeader className="min-w-0 pr-8">
          <DialogTitle>Search Documentation</DialogTitle>
          <DialogDescription>
            Jump directly to any Eggy guide, CLI command, or section heading.
          </DialogDescription>
        </DialogHeader>

        <div className="grid min-w-0 gap-3">
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor="docs-search-input" className="sr-only">
              Search guides and headings
            </Label>
            <div className="relative flex items-center">
              <SearchIcon className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
              <Input
                id="docs-search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides, CLI commands, OIDC, GitFlow..."
                className="pl-9"
                autoFocus
              />
            </div>
          </div>

          <ScrollArea className="h-[min(18rem,45svh)] rounded-2xl border bg-muted/20 p-2">
            {hits.length === 0 ? (
              <div className="flex h-full min-h-40 items-center justify-center px-4 text-center text-sm text-muted-foreground">
                No matching documentation pages or headings for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                {hits.map((hit) => {
                  const PageIcon = resolveDocIcon(hit.slug)
                  return (
                    <Button
                      key={hit.key}
                      variant="ghost"
                      className="h-auto w-full justify-start rounded-xl px-3 py-2.5 text-left whitespace-normal"
                      onClick={() => handleSelect(hit.href)}
                    >
                      <div className="flex w-full min-w-0 items-start gap-2.5">
                        {hit.isHeading ? (
                          <HashIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                        ) : (
                          <PageIcon className="mt-0.5 size-4 shrink-0 bg-transparent text-muted-foreground" />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-medium text-foreground">
                              {hit.title}
                            </span>
                            <Badge variant="secondary" className="shrink-0 text-[10px]">
                              {hit.group}
                            </Badge>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs font-normal text-muted-foreground">
                            {hit.subtitle}
                          </p>
                        </div>
                      </div>
                    </Button>
                  )
                })}
              </div>
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  )
}
