/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import type { DocHeadingItem } from "@/lib/docs-server"
import {
  ArrowDownToLineIcon,
  ArrowUpToLineIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ListTreeIcon,
} from "lucide-react"

interface ScrollStateSnapshot {
  activeId: string
  progress: number
}

const SERVER_SCROLL_SNAPSHOT: ScrollStateSnapshot = {
  activeId: "",
  progress: 0,
}

function useDocsScrollSpy(headingIds: readonly string[]): ScrollStateSnapshot {
  const idsKey = headingIds.join("|")
  const snapshotRef = React.useRef<ScrollStateSnapshot>(SERVER_SCROLL_SNAPSHOT)

  const subscribe = React.useCallback((onStoreChange: () => void) => {
    if (typeof window === "undefined") return () => {}
    let rafId: number | null = null
    const notify = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        onStoreChange()
      })
    }
    window.addEventListener("scroll", notify, { passive: true })
    window.addEventListener("resize", notify, { passive: true })
    window.addEventListener("hashchange", notify)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", notify)
      window.removeEventListener("resize", notify)
      window.removeEventListener("hashchange", notify)
    }
  }, [])

  const getSnapshot = React.useCallback((): ScrollStateSnapshot => {
    if (typeof window === "undefined") return SERVER_SCROLL_SNAPSHOT

    const ids = idsKey ? idsKey.split("|") : []
    const docEl = document.documentElement
    const scrollableHeight = Math.max(0, docEl.scrollHeight - window.innerHeight)
    const progress =
      scrollableHeight > 0
        ? Math.min(100, Math.max(0, Math.round((window.scrollY / scrollableHeight) * 100)))
        : 100

    let activeId = ids[0] ?? ""
    const threshold = 112
    for (const id of ids) {
      const el = document.getElementById(id)
      if (!el) continue
      const rect = el.getBoundingClientRect()
      if (rect.top <= threshold) {
        activeId = id
      } else {
        break
      }
    }

    if (
      scrollableHeight > 0 &&
      window.scrollY >= scrollableHeight - 16 &&
      ids.length > 0
    ) {
      activeId = ids[ids.length - 1] ?? activeId
    }

    const prev = snapshotRef.current
    if (prev.activeId === activeId && prev.progress === progress) {
      return prev
    }
    const next = { activeId, progress }
    snapshotRef.current = next
    return next
  }, [idsKey])

  return React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => SERVER_SCROLL_SNAPSHOT
  )
}

export function DocsRightTocContent({
  headings,
  onNavigate,
}: {
  headings: DocHeadingItem[]
  onNavigate?: () => void
}) {
  const headingIds = React.useMemo(
    () => headings.map((h) => h.id),
    [headings]
  )
  const { activeId, progress } = useDocsScrollSpy(headingIds)
  const effectiveActiveId = activeId || headings[0]?.id || ""
  const activeIndex = headings.findIndex((h) => h.id === effectiveActiveId)

  function scrollToHeading(id: string) {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
      window.history.replaceState(null, "", `#${id}`)
    }
    onNavigate?.()
  }

  function handlePrevSection() {
    if (headings.length === 0) {
      window.scrollTo({ top: 0, behavior: "smooth" })
      onNavigate?.()
      return
    }
    const targetIdx = activeIndex > 0 ? activeIndex - 1 : 0
    const target = headings[targetIdx]
    if (target) {
      scrollToHeading(target.id)
    }
  }

  function handleNextSection() {
    if (headings.length === 0) {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      })
      onNavigate?.()
      return
    }
    const targetIdx =
      activeIndex >= 0 && activeIndex < headings.length - 1
        ? activeIndex + 1
        : headings.length - 1
    const target = headings[targetIdx]
    if (target) {
      scrollToHeading(target.id)
    }
  }

  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" })
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      )
    }
    onNavigate?.()
  }

  function handleScrollBottom() {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    })
    onNavigate?.()
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="space-y-2.5 px-4 pt-5 pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-tight text-foreground">
            <ListTreeIcon className="size-3.5 text-primary" />
            <span>On this page</span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            {progress}%
          </span>
        </div>
        <Progress value={progress} aria-label="Reading scroll progress" />
      </div>

      <Separator />

      <ScrollArea className="min-h-0 flex-1 px-3 py-3">
        {headings.length === 0 ? (
          <p className="px-2 py-2 text-xs text-muted-foreground">
            Use the scroll controls below to jump to the top or bottom of this page.
          </p>
        ) : (
          <nav aria-label="Sub-navigation on this page" className="space-y-1">
            {headings.map((heading) => {
              const isActive = heading.id === effectiveActiveId
              return (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToHeading(heading.id)
                  }}
                  className={cn(
                    "block rounded-lg border-l-2 py-1.5 pr-2 text-xs leading-snug transition-colors",
                    heading.level === 3 ? "pl-5" : "pl-3",
                    isActive
                      ? "border-primary bg-accent/70 font-medium text-foreground"
                      : "border-transparent text-muted-foreground hover:border-border hover:bg-muted/50 hover:text-foreground"
                  )}
                >
                  {heading.text}
                </a>
              )
            })}
          </nav>
        )}
      </ScrollArea>

      <Separator />

      <div className="space-y-2 p-3">
        <div className="grid grid-cols-2 gap-1.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="xs"
                  className="w-full"
                  onClick={handlePrevSection}
                  aria-label="Scroll to previous section"
                >
                  <ChevronUpIcon data-icon="inline-start" />
                  Prev
                </Button>
              }
            />
            <TooltipContent>Jump up to previous section</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="xs"
                  className="w-full"
                  onClick={handleNextSection}
                  aria-label="Scroll to next section"
                >
                  Next
                  <ChevronDownIcon data-icon="inline-end" />
                </Button>
              }
            />
            <TooltipContent>Jump down to next section</TooltipContent>
          </Tooltip>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="xs"
                  className="w-full"
                  onClick={handleScrollTop}
                  aria-label="Scroll to top of page"
                >
                  <ArrowUpToLineIcon data-icon="inline-start" />
                  Top
                </Button>
              }
            />
            <TooltipContent>Scroll smoothly to top</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="xs"
                  className="w-full"
                  onClick={handleScrollBottom}
                  aria-label="Scroll to bottom of page"
                >
                  <ArrowDownToLineIcon data-icon="inline-start" />
                  Bottom
                </Button>
              }
            />
            <TooltipContent>Scroll smoothly to bottom</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  )
}

export function DocsRightTocRail({
  headings,
}: {
  headings: DocHeadingItem[]
}) {
  return (
    <aside
      aria-label="On this page sub-navigation"
      className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-64 shrink-0 flex-col border-l bg-background/50 xl:flex"
    >
      <DocsRightTocContent headings={headings} />
    </aside>
  )
}
