"use client"

import "@/app/globals.css"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en" data-font-sans="outfit">
      <body className="flex min-h-svh items-center justify-center bg-background p-6 font-sans text-foreground antialiased">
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
            <Button onClick={reset}>Reload Documentation</Button>
          </CardContent>
        </Card>
      </body>
    </html>
  )
}
