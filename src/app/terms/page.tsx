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
  getStatusUrl,
  getStudioUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
  SITE_NAME,
} from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Open-source documentation terms, MIT licensing, warranty disclaimers, and trademark non-affiliation notice for ${SITE_NAME} (docs.eggy.sh).`,
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  const stage = resolveRuntimeStageLabel()
  const masterTermsUrl = getStudioUrl("/terms", stage)
  const supportUrl = getSupportUrl("/", stage)
  const statusUrl = getStatusUrl("/", stage)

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
              <Badge variant="secondary">MIT License</Badge>
            </div>
            <CardTitle className="font-heading text-2xl">
              Terms of Service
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
                under the MIT License (Copyright (c) Muhammad Nur Rendra and Eggy contributors) for
                informational and developer reference purposes.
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
                trademarks of GitHub, Inc. npm, Vercel, Coolify, Supabase, Cloudflare, Resend,
                Polar.sh, Stripe, CodeRabbit, Codecov, Docker, Google, and all other third-party
                marks referenced in these guides are the property of their respective owners and are
                used strictly for nominative interoperability identification. Eggy is an independent
                platform and is not affiliated with, sponsored by, or endorsed by GitHub, Inc.
              </p>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                4. Master Platform Terms, Support &amp; Contact
              </h2>
              <p>
                Use of hosted Eggy services, the Eggy GitHub App, GitHub Marketplace subscriptions,
                and the Zero-PAT OIDC Token Broker is governed by the master Eggy Terms of Service at{" "}
                <a
                  href={masterTermsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  <EggyBrandIcon className="mr-1 inline-block size-3.5 align-[-2px] bg-transparent" />
                  Eggy Studio Terms of Service
                </a>
                . For customer assistance, visit{" "}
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
                . Legal notices may be sent to{" "}
                <strong className="font-mono text-foreground">legal@eggy.sh</strong> and security
                disclosures to{" "}
                <strong className="font-mono text-foreground">security@eggy.sh</strong>.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <SiteLegalFooter stage={stage} />
    </div>
  )
}
