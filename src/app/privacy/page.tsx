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
  title: "Privacy Policy",
  description: `Privacy posture for ${SITE_NAME} (docs.eggy.sh).`,
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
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
              Privacy Policy
            </CardTitle>
            <CardDescription>
              Zero-PII documentation privacy posture for Eggy Docs (docs.eggy.sh).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              <strong className="font-medium text-foreground">Eggy Docs</strong> is a public,
              open-source documentation site that does not require user accounts, does not collect
              personal credentials, and stores only local theme and sidebar UI preferences in your
              browser.
            </p>
            <p>
              For the full Eggy Studio SaaS privacy policy, visit{" "}
              <a
                href="https://eggy.sh/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                <EggyBrandIcon className="mr-1 inline-block size-3.5 align-[-2px] bg-transparent" />
                eggy.sh/privacy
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
