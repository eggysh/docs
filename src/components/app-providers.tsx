/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "@/components/theme-provider"

function GlobalDoubleSubmitGuard() {
  React.useEffect(() => {
    const onClickCapture = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      const target = event.target instanceof Element ? event.target : null
      if (!target) return
      if (target.closest('[aria-disabled="true"], [data-disabled]')) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const submitBtn = target.closest<HTMLButtonElement>(
        'button[type="submit"], form button:not([type])'
      )
      if (submitBtn) {
        const form = submitBtn.form ?? submitBtn.closest("form")
        if (
          submitBtn.disabled ||
          form?.dataset.eggySubmitLock === "true" ||
          form?.dataset.eggySubmitting === "true"
        ) {
          event.preventDefault()
          event.stopPropagation()
        }
      }
    }
    const onSubmitCapture = (event: SubmitEvent) => {
      const form = event.target instanceof HTMLFormElement ? event.target : null
      if (!form) return
      if (
        form.dataset.eggySubmitLock === "true" ||
        form.dataset.eggySubmitting === "true"
      ) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      form.dataset.eggySubmitLock = "true"
      window.setTimeout(() => {
        delete form.dataset.eggySubmitLock
      }, 600)
    }
    document.addEventListener("click", onClickCapture, true)
    document.addEventListener("submit", onSubmitCapture, true)
    return () => {
      document.removeEventListener("click", onClickCapture, true)
      document.removeEventListener("submit", onSubmitCapture, true)
    }
  }, [])
  return null
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider delay={150}>
        <GlobalDoubleSubmitGuard />
        {children}
        <Toaster position="bottom-right" visibleToasts={1} closeButton />
      </TooltipProvider>
    </ThemeProvider>
  )
}
