/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import { ArrowLeftIcon, RotateCcwIcon } from "lucide-react"

export default function DocsError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <main className="flex flex-1 items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="font-heading text-xl">
              Unable to Render Documentation Page
            </CardTitle>
            <CardDescription>
              An unexpected rendering error occurred. Try reloading this view or returning home.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/" />}
            >
              <ArrowLeftIcon data-icon="inline-start" />
              Docs Home
            </Button>
            <Button size="sm" onClick={reset}>
              <RotateCcwIcon data-icon="inline-start" />
              Try Again
            </Button>
          </CardFooter>
        </Card>
      </main>
      <SiteLegalFooter />
    </div>
  )
}
