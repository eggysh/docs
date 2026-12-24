/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ArrowLeftIcon } from "lucide-react"

export interface HistoryBackButtonProps {
  fallbackHref?: string
  label?: string
  iconOnly?: boolean
  ariaLabel?: string
}

export function HistoryBackButton({
  fallbackHref = "/",
  label = "Back",
  iconOnly = false,
  ariaLabel,
}: HistoryBackButtonProps) {
  const router = useRouter()
  const backLockRef = React.useRef(false)

  function handleBack() {
    if (backLockRef.current) return
    backLockRef.current = true
    window.setTimeout(() => {
      backLockRef.current = false
    }, 1200)
    if (typeof window !== "undefined") {
      const state = window.history.state as { idx?: number } | null
      const historyIdx = typeof state?.idx === "number" ? state.idx : 0
      let hasSameOriginReferrer = false
      if (typeof document !== "undefined" && document.referrer) {
        try {
          hasSameOriginReferrer =
            new URL(document.referrer).origin === window.location.origin
        } catch {
          hasSameOriginReferrer = false
        }
      }

      if (window.history.length > 1 && (historyIdx > 0 || hasSameOriginReferrer)) {
        router.back()
        return
      }
    }
    router.push(fallbackHref)
  }

  if (iconOnly) {
    const resolvedLabel = ariaLabel ?? label
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label={resolvedLabel}
              onClick={handleBack}
            >
              <ArrowLeftIcon />
            </Button>
          }
        />
        <TooltipContent>{resolvedLabel}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={handleBack}>
      <ArrowLeftIcon data-icon="inline-start" />
      {label}
    </Button>
  )
}
