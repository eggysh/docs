/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { LegalPageHeader } from "@/components/legal-page-header"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import { StatutoryIndonesianAnnex } from "@/components/statutory-indonesian-annex"
import {
  getStudioUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
  SITE_NAME,
} from "@/lib/site-config"
import { ExternalLinkIcon } from "lucide-react"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Zero-PII documentation privacy posture, feedback handling, subprocessors, and global data rights for ${SITE_NAME} (docs.eggy.sh).`,
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  const stage = resolveRuntimeStageLabel()
  const eggyPrivacyUrl = getStudioUrl("/privacy", stage)
  const supportUrl = getSupportUrl("/", stage)

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <LegalPageHeader kind="privacy" initialStage={stage} />

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2 pb-1">
              <Badge variant="outline">Effective December 23, 2026</Badge>
              <Badge variant="secondary">Zero-PII &amp; Cookie-Free Reading</Badge>
            </div>
            <CardTitle className="font-heading text-2xl">
              Eggy Docs Privacy Policy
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
                credentials, honors Global Privacy Control (<code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">Sec-GPC: 1</code>),
                and sets zero advertising or cross-site tracking cookies. In compliance with EU
                ePrivacy / CJEU <em>Planet49</em> (C-673/17), non-essential local theme and sidebar
                UI preference storage defaults to off until you explicitly opt in via Cookie in the
                footer (<code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">eggy_cookie_consent</code>).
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
                Eggy Docs (Data Controller: Eggy, Jakarta, Republic of Indonesia) hosting and
                optional feedback email delivery operate via vetted subprocessors (Vercel Inc. and
                Resend Inc.) in the United States and European Union over TLS 1.3. You may request
                access to or deletion of any feedback correspondence within applicable global
                statutory timelines (EU/UK GDPR 30 days, Swiss revFADP 30 days, California
                CCPA/CPRA 45 days, Brazil LGPD 15 days, Singapore PDPA / Japan APPI / Australia
                APPs / South Korea PIPA / India DPDP / Canada PIPEDA, and Indonesia UU PDP
                3 x 24 hours where applicable) via{" "}
                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Eggy Support
                </a>
                . For the complete international Eggy ecosystem, GitHub App, and GitHub Marketplace
                privacy disclosures, visit the{" "}
                <a
                  href={eggyPrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Eggy Privacy Policy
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

            <Separator />

            <StatutoryIndonesianAnnex kind="privacy" />
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
            <span className="text-xs text-muted-foreground">
              Governed by the Eggy Privacy Policy.
            </span>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={eggyPrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              Eggy Privacy Policy
              <ExternalLinkIcon data-icon="inline-end" />
            </Button>
          </CardFooter>
        </Card>
      </main>

      <SiteLegalFooter stage={stage} />
    </div>
  )
}
