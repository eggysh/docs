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
import { Separator } from "@/components/ui/separator"
import { EggyBrandIcon, EggyBrandMark } from "@/components/eggy-brand-mark"
import { HistoryBackButton } from "@/components/history-back-button"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import {
  APP_VERSION,
  getStudioUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
  SITE_NAME,
} from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Zero-PII documentation privacy posture, feedback handling, subprocessors, and global data rights for ${SITE_NAME} (docs.eggy.sh).`,
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  const stage = resolveRuntimeStageLabel()
  const masterPrivacyUrl = getStudioUrl("/privacy", stage)
  const supportUrl = getSupportUrl("/", stage)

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
            <div className="flex flex-wrap items-center gap-2 pb-1">
              <Badge variant="outline">Effective December 22, 2026</Badge>
              <Badge variant="secondary">Zero-PII &amp; Cookie-Free Reading</Badge>
            </div>
            <CardTitle className="font-heading text-2xl">
              Privacy Policy
            </CardTitle>
            <CardDescription>
              Zero-PII documentation privacy posture, voluntary feedback handling, and subprocessors for Eggy Docs (docs.eggy.sh).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 text-sm leading-relaxed text-muted-foreground">
            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                1. Public Zero-Account Reading Posture
              </h2>
              <p>
                <strong className="font-medium text-foreground">Eggy Docs</strong> is a public,
                open-source documentation site that requires no user account, collects zero personal
                credentials, and sets zero advertising or cross-site tracking cookies. Only local
                theme and sidebar UI preferences are stored in your browser.
              </p>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                2. Voluntary Feedback Submissions &amp; Purpose Limitation
              </h2>
              <p>
                If you voluntarily submit the footer Feedback dialog (<code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">POST /api/feedback</code>),
                we process only the selected topic, feedback message, current page path, and any
                optional reply email address you provide, plus an ephemeral in-memory IP rate-limit
                counter for anti-abuse protection. Feedback data is used strictly to improve
                documentation and reply to your inquiry — never sold, rented, shared with data
                brokers, or used to train AI/ML models.
              </p>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                3. Subprocessors, Storage Regions &amp; Deletion Rights
              </h2>
              <p>
                Eggy Docs hosting and optional feedback email delivery operate via vetted
                subprocessors (Vercel Inc. and Resend Inc.) in the United States and European Union
                over TLS 1.3. You may request access to or deletion of any feedback correspondence
                within 30 days by emailing{" "}
                <strong className="font-mono text-foreground">privacy@eggy.sh</strong>. For the
                complete Eggy Studio, GitHub App, and GitHub Marketplace Privacy Policy (including
                GDPR, UK GDPR, CCPA/CPRA, and Indonesia UU PDP rights), visit{" "}
                <a
                  href={masterPrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  <EggyBrandIcon className="mr-1 inline-block size-3.5 align-[-2px] bg-transparent" />
                  Eggy Studio Privacy Policy
                </a>{" "}
                or contact{" "}
                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Eggy Support
                </a>
                .
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <SiteLegalFooter stage={stage} />
    </div>
  )
}
