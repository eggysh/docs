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
  getStatusUrl,
  getStudioUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
  SITE_NAME,
} from "@/lib/site-config"
import { ExternalLinkIcon } from "lucide-react"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Open-source documentation terms, MIT licensing, warranty disclaimers, and trademark non-affiliation notice for ${SITE_NAME} (docs.eggy.sh).`,
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  const stage = resolveRuntimeStageLabel()
  const eggyTermsUrl = getStudioUrl("/terms", stage)
  const supportUrl = getSupportUrl("/", stage)
  const statusUrl = getStatusUrl("/", stage)

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <LegalPageHeader kind="terms" initialStage={stage} />

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2 pb-1">
              <Badge variant="outline">Effective December 23, 2026</Badge>
              <Badge variant="secondary">MIT License</Badge>
            </div>
            <CardTitle className="font-heading text-2xl">
              Eggy Docs Terms of Service
            </CardTitle>
            <CardDescription>
              Open-source documentation terms, warranty disclaimers, and trademark notices for Eggy Docs (docs.eggy.sh).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 text-sm leading-relaxed text-muted-foreground">
            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                1. MIT Open-Source Documentation License
              </h2>
              <p>
                All public documentation, guides, and reference pages published under{" "}
                <strong className="font-medium text-foreground">@eggysh/docs</strong> are provided
                under the MIT License (Copyright (c) 2026 Eggy; author{" "}
                <a
                  href="https://github.com/mnrendra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Muhammad Rendra
                </a>
                ) for informational and developer reference purposes.
              </p>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                2. Informational Reference Only &amp; &ldquo;AS IS&rdquo; Disclaimer
              </h2>
              <p>
                CLI commands, architecture blueprints, configuration snippets, and security guides
                are provided &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; without warranties
                of any kind, express or implied. Documentation content is technical reference only
                and does not constitute legal, tax, compliance, or certified security-audit advice.
                Never commit real secrets, private keys, or personal access tokens into public
                repositories, feedback forms, or issue reports.
              </p>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                3. Third-Party Trademarks &amp; Non-Affiliation
              </h2>
              <p>
                GitHub, GitHub Actions, GitHub Marketplace, and Octocat are registered trademarks or
                trademarks of GitHub, Inc. Google, Apple, Microsoft, Meta, AWS, OpenAI, Anthropic,
                npm, Vercel, Coolify, Supabase, Neon, Cloudflare, Resend, Polar.sh, Stripe,
                Midtrans, Xendit, DOKU, PayPal, Atlassian, Linear, Notion, Slack, Discord, WhatsApp,
                Telegram, Twilio, Sentry, PostHog, Tailscale, CodeRabbit, Codecov, Docker, Tauri,
                and all other third-party marks referenced in these guides are the property of their
                respective owners, are excluded from the MIT license grant, and are used strictly
                for nominative interoperability identification. Eggy (Jakarta, Republic of
                Indonesia) is an independent platform and is not affiliated with, sponsored by, or
                endorsed by GitHub, Inc. or any third-party vendor.
              </p>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                4. Eggy Terms of Service, Support &amp; Contact
              </h2>
              <p>
                Use of hosted Eggy services, the Eggy GitHub App, GitHub Marketplace subscriptions,
                and the Zero-PAT OIDC Token Broker is governed by the{" "}
                <a
                  href={eggyTermsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Eggy Terms of Service
                </a>{" "}
                (English-first international commercial terms governed by the laws of the
                Republic of Singapore, excluding the UN CISG, with 1958 New York Convention
                arbitration seated in Singapore under SIAC Rules and mandatory international
                consumer carve-outs). For customer assistance, visit{" "}
                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Eggy Support
                </a>
                ; for live operational telemetry, visit{" "}
                <a
                  href={statusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Eggy Status
                </a>
                . Legal notices may be submitted via{" "}
                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Eggy Support
                </a>{" "}
                and security disclosures privately via{" "}
                <a
                  href="https://github.com/eggysh/core/security/advisories/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  GitHub Private Vulnerability Reporting
                </a>
                .
              </p>
            </div>

            <Separator />

            <StatutoryIndonesianAnnex kind="terms" />
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
            <span className="text-xs text-muted-foreground">
              Governed by the Eggy Terms of Service.
            </span>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={eggyTermsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              Eggy Terms of Service
              <ExternalLinkIcon data-icon="inline-end" />
            </Button>
          </CardFooter>
        </Card>
      </main>

      <SiteLegalFooter stage={stage} />
    </div>
  )
}
