"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon } from "lucide-react"

export function HistoryBackButton({
  fallbackHref = "/",
  label = "Back to Docs",
}: {
  fallbackHref?: string
  label?: string
}) {
  const router = useRouter()

  function handleBack() {
    if (
      typeof window !== "undefined" &&
      window.history.length > 1 &&
      document.referrer &&
      document.referrer.startsWith(window.location.origin)
    ) {
      router.back()
      return
    }
    router.push(fallbackHref)
  }

  return (
    <Button variant="outline" size="sm" onClick={handleBack}>
      <ArrowLeftIcon data-icon="inline-start" />
      {label}
    </Button>
  )
}
