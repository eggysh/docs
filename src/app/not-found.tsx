/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EggyBrandMark } from "@/components/eggy-brand-mark"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import { getStudioUrl, resolveRuntimeStageLabel } from "@/lib/site-config"
import { ArrowLeftIcon } from "lucide-react"

export default function NotFound() {
  const stage = resolveRuntimeStageLabel()
  const landingUrl = getStudioUrl("/surface?to=landing", stage)
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href={landingUrl}
            className="flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-85"
          >
            <EggyBrandMark size="sm" />
            <span className="truncate font-heading">Eggy Docs</span>
          </a>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="gap-3">
            <div className="flex items-center gap-2.5">
              <EggyBrandMark size="md" />
              <Badge variant="outline" className="font-mono">
                404
              </Badge>
            </div>
            <CardTitle className="font-heading text-xl">
              Documentation Page Not Found
            </CardTitle>
            <CardDescription>
              The requested documentation route does not exist or was moved.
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
              Return to Eggy Docs
            </Button>
          </CardFooter>
        </Card>
      </main>
      <SiteLegalFooter stage={stage} />
    </div>
  )
}
