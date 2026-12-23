/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import "@/app/globals.css"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Toaster } from "@/components/ui/sonner"
import { CookiePreferencesActionLink } from "@/components/cookie-preferences-action-link"
import { FeedbackActionLink } from "@/components/feedback-action-dialog"
import {
  APP_VERSION,
  getStatusUrl,
  getStudioUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
} from "@/lib/site-config"
import { ArrowLeftIcon, RotateCcwIcon } from "lucide-react"

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const stage = resolveRuntimeStageLabel(
    typeof window !== "undefined" ? window.location.hostname : undefined
  )

  return (
    <html lang="en" data-font-sans="outfit">
      <body className="flex min-h-svh flex-col bg-background font-sans text-foreground antialiased">
        <main className="flex flex-1 items-center justify-center p-6">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="font-heading text-xl">
                Eggy Docs Encountered an Error
              </CardTitle>
              <CardDescription>
                A critical application error interrupted rendering.
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={<a href="/" />}
              >
                <ArrowLeftIcon data-icon="inline-start" />
                Docs Home
              </Button>
              <Button size="sm" onClick={reset}>
                <RotateCcwIcon data-icon="inline-start" />
                Reload Docs
              </Button>
            </CardFooter>
          </Card>
        </main>
        <footer className="mt-auto w-full border-t py-4 text-xs text-muted-foreground">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
            <span>
              &copy; {new Date().getFullYear()} Eggy Docs. All rights reserved.{" "}
              <span className="whitespace-nowrap">&mdash; {APP_VERSION}</span>
            </span>
            <nav aria-label="Eggy surfaces and legal links" className="flex flex-wrap items-center gap-3">
              <a
                href={getStudioUrl("/surface?to=dashboard", stage)}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                Studio
              </a>
              <a
                href={getSupportUrl("/", stage)}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                Support
              </a>
              <a
                href={getStatusUrl("/", stage)}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                Status
              </a>
              <a href="/terms" className="underline-offset-4 hover:text-foreground hover:underline">
                Terms of Service
              </a>
              <a href="/privacy" className="underline-offset-4 hover:text-foreground hover:underline">
                Privacy Policy
              </a>
              <FeedbackActionLink surface="docs-error" />
              <CookiePreferencesActionLink />
            </nav>
          </div>
        </footer>
        <Toaster position="bottom-right" visibleToasts={1} closeButton />
      </body>
    </html>
  )
}
