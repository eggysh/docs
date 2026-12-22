"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { RotateCcwIcon } from "lucide-react"

export default function DocsError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="font-heading text-xl">
            Unable to Render Documentation Page
          </CardTitle>
          <CardDescription>
            An unexpected rendering error occurred. Try reloading this view or returning home.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-center gap-2">
          <Button onClick={reset}>
            <RotateCcwIcon data-icon="inline-start" />
            Try Again
          </Button>
          <Button variant="outline" nativeButton={false} render={<Link href="/" />}>
            Docs Home
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
