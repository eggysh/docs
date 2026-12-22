import type { Metadata } from "next"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EggyBrandIcon, EggyBrandMark } from "@/components/eggy-brand-mark"
import { HistoryBackButton } from "@/components/history-back-button"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import { APP_VERSION, SITE_NAME } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing use of ${SITE_NAME} (docs.eggy.sh).`,
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <EggyBrandMark size="sm" />
            <span className="font-heading text-sm font-semibold">
              {SITE_NAME}
            </span>
            <Badge variant="secondary" className="font-mono text-[10px]">
              {APP_VERSION}
            </Badge>
          </Link>
          <HistoryBackButton />
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-2xl">
              Terms of Service
            </CardTitle>
            <CardDescription>
              Open-source documentation terms for Eggy Docs (docs.eggy.sh).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              All documentation published under <strong className="font-medium text-foreground">@eggysh/docs</strong> is
              provided under the MIT License for informational and developer reference purposes.
            </p>
            <p>
              Examples, CLI commands, and workflow snippets are provided as-is. Never commit real
              secrets, tokens, or credentials into public repositories or issue reports.
            </p>
            <p>
              For security reports or governed platform terms, refer to{" "}
              <a
                href="https://eggy.sh/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                <EggyBrandIcon className="mr-1 inline-block size-3.5 align-[-2px] bg-transparent" />
                eggy.sh/terms
              </a>
              .
            </p>
          </CardContent>
        </Card>
      </main>

      <SiteLegalFooter />
    </div>
  )
}
