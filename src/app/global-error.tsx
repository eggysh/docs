"use client"

import "@/app/globals.css"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Toaster } from "@/components/ui/sonner"
import { FeedbackActionLink } from "@/components/feedback-action-dialog"
import {
  APP_VERSION,
  getStatusUrl,
  getStudioUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
} from "@/lib/site-config"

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
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <CardTitle className="font-heading text-xl">
                Eggy Docs Encountered an Error
              </CardTitle>
              <CardDescription>
                A critical application error interrupted rendering.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button onClick={reset}>Reload Docs</Button>
            </CardContent>
          </Card>
        </main>
        <footer className="mt-auto w-full border-t py-4 text-xs text-muted-foreground">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span>&copy; {new Date().getFullYear()} Eggy Docs. All rights reserved.</span>
              <Badge
                variant="outline"
                className="h-5 px-2 font-mono text-[11px] font-normal text-muted-foreground"
              >
                {APP_VERSION}
              </Badge>
            </div>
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
            </nav>
          </div>
        </footer>
        <Toaster position="bottom-right" visibleToasts={1} closeButton />
      </body>
    </html>
  )
}
