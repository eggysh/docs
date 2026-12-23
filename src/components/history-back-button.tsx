"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon } from "lucide-react"

export interface HistoryBackButtonProps {
  fallbackHref?: string
  label?: string
}

export function HistoryBackButton({
  fallbackHref = "/",
  label = "Back",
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

      if (historyIdx > 0 || hasSameOriginReferrer) {
        router.back()
        return
      }
    }
    router.push(fallbackHref)
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={handleBack}>
      <ArrowLeftIcon data-icon="inline-start" />
      {label}
    </Button>
  )
}
