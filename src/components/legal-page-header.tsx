/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { EggyBrandMark } from "@/components/eggy-brand-mark"
import { HistoryBackButton } from "@/components/history-back-button"
import {
  clearNonEssentialPreferenceStorage,
  readStoredPreferenceFlag,
} from "@/components/cookie-preferences-action-link"
import {
  EGGY_STUDIO_STAGE_URLS,
  resolveRuntimeStageLabel,
  resolveStudioLandingNavigationUrl,
  type RuntimeStageLabel,
} from "@/lib/site-config"
import { MoonIcon, SunIcon } from "lucide-react"

function subscribeNoop(): () => void {
  return () => {}
}

function resolveBrowserStageLabel(
  hostname: string,
  fallbackStage: RuntimeStageLabel
): RuntimeStageLabel {
  const host = hostname.trim().toLowerCase()
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host.endsWith(".localhost") ||
    host === "docs.eggy.sh" ||
    host === "docs-hot.eggy.sh" ||
    host === "docs-stg.eggy.sh" ||
    host === "docs-dev.eggy.sh" ||
    host.startsWith("hot.") ||
    host.startsWith("stg.") ||
    host.startsWith("dev.") ||
    host.includes("-hot.") ||
    host.includes("-stg.") ||
    host.includes("-dev.")
  ) {
    return resolveRuntimeStageLabel(host)
  }
  return fallbackStage
}

function useRuntimeStage(fallbackStage: RuntimeStageLabel): RuntimeStageLabel {
  return React.useSyncExternalStore(
    subscribeNoop,
    () =>
      typeof window !== "undefined"
        ? resolveBrowserStageLabel(window.location.hostname, fallbackStage)
        : fallbackStage,
    () => fallbackStage
  )
}

export function toggleLegalPageTheme(
  resolvedTheme: string | undefined,
  setTheme: (theme: string) => void
): void {
  setTheme(resolvedTheme === "dark" ? "light" : "dark")
  if (!readStoredPreferenceFlag()) {
    queueMicrotask(() => clearNonEssentialPreferenceStorage())
  }
}

export interface LegalPageHeaderProps {
  kind: "terms" | "privacy"
  initialStage?: RuntimeStageLabel
}

export function LegalPageHeader({
  kind,
  initialStage = "PROD",
}: LegalPageHeaderProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const stageLabel = useRuntimeStage(initialStage)
  const studioOrigin = EGGY_STUDIO_STAGE_URLS[stageLabel]
  const brandTitle =
    kind === "terms" ? "Eggy Terms of Service" : "Eggy Privacy Policy"
  const siblingHref = kind === "terms" ? "/privacy" : "/terms"
  const siblingLabel =
    kind === "terms" ? "Privacy Policy" : "Terms of Service"

  function handleLandingBrandClick(
    event: React.MouseEvent<HTMLAnchorElement>
  ) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      typeof window === "undefined"
    ) {
      return
    }
    const navUrl = resolveStudioLandingNavigationUrl(
      stageLabel,
      window.location.hostname
    )
    if (navUrl !== studioOrigin) {
      event.preventDefault()
      window.location.assign(navUrl)
    }
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <HistoryBackButton fallbackHref="/" iconOnly label="Go back" />
          <a
            href={studioOrigin}
            onClick={handleLandingBrandClick}
            className="flex min-w-0 items-center gap-2.5 rounded-4xl transition-opacity hover:opacity-90"
          >
            <EggyBrandMark size="sm" />
            <span className="truncate font-heading text-base font-semibold tracking-tight text-foreground">
              {brandTitle}
            </span>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href={siblingHref} />}
          >
            {siblingLabel}
          </Button>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() =>
                    toggleLegalPageTheme(resolvedTheme, setTheme)
                  }
                  aria-label="Toggle color theme"
                >
                  <MoonIcon className="dark:hidden" />
                  <SunIcon className="hidden dark:block" />
                </Button>
              }
            />
            <TooltipContent>
              <span className="dark:hidden">Switch to dark theme</span>
              <span className="hidden dark:inline">Switch to light theme</span>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  )
}
