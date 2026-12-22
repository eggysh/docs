---
title: "3rd-Party Integrations Catalog"
description: "Complete breakdown of every 3rd-party service auto-integrated during eggy create plus all 73 available Studio Hub integrations across 12 categories and all 14 Social OAuth identity providers."
slug: "/guides/integrations"
order: 5
---

# 3rd-Party Integrations Catalog

Eggy follows a **Free-Tier-First, Zero-Lock-In** integration philosophy. Every project created with `eggy create` or [Eggy Studio `/create`](https://eggy.sh/create) comes pre-wired with battle-tested defaults out of the box, while Eggy's **12-Category Integrations Hub** gives you **73 supported 3rd-party providers** (`72` included directly in scaffolding blueprints + `cloudflare-dns` for Studio custom-domain DNS management) plus **14 Social OAuth / OIDC Identity Providers**.

## Part 1: Auto-Integrated Out-of-the-Box During `eggy create`

When you run `eggy create` (or generate a project from [Eggy Studio `/create`](https://eggy.sh/create)), Eggy automatically wires the following providers based on your selected project type — every single one can be customized or disabled via CLI flags:

| Provider | Category | Default Active Scope | Free-Tier Allowance | Config / Artifact | Override / Disable Flag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Eggy GitHub App (`eggysh`)** | GitOps Governance | **All Repos** | Free for public & solo | `.github/eggy.json` + 6 Rulesets | `--eggy <slug\|none>`, `--gitops-mode <app\|actions>` |
| **CodeRabbit (`coderabbitai`)** | AI PR Reviewer | **All Repos** | Free Plan (OSS & Ready PRs) | `.coderabbit.yaml` | `--reviewer <coderabbit\|none>`, `--reviewer-plan`, `--[no-]reviewer-drafts` |
| **Codecov (`codecov`)** | Test Coverage Gate | **All Repos** | Free Plan + Tokenless OIDC (`80%` patch) | `codecov.yml` + `ci.yml` | `--tester <codecov\|none>`, `--tester-plan` |
| **GitHub CodeQL & Dependency Review** | SAST & Supply Chain | **All Repos** | Free for public repos | `.github/workflows/codeql.yml` & `ci.yml` | Always enforced by `verify-production-readiness.mjs` |
| **GitHub Dependabot** | Dependency Updates | **All Repos** | Free (`7-day` cooldown + `chore/dependabot` pool) | `.github/dependabot.yml` + 6th Ruleset | Configured in `.github/eggy.json` (`dependabotMode`, `dependabotPromote`) |
| **Eggy Built-In Auto-Merger** | Merge Automation | **All Repos** | Included (`$0`) | `.github/eggy.json` | `--merger <builtin\|mergify\|none>` |
| **Vercel Serverless & Edge** | Hosting & CDN | `fullstack`, `frontend`, `backend` | Hobby Free Tier | `vercel.json` + `vercel-deploy.yml` | `--deployment <vercel\|coolify\|mau\|none>` |
| **Supabase PostgreSQL & Supavisor** | Primary Database | `fullstack`, `backend`, `mobile`, `desktop` | Free Tier (`500 MB` + `:6543` pooler) | Prisma 7 schema + `.env.example` | `--backend-db-provider <supabase\|neon\|mongodb-atlas\|railway\|rds\|cloud-sql\|self-hosted\|none>` |
| **Google OAuth 2.0 / OIDC** | Social Identity | App projects (`fullstack`, `frontend`, `mobile`, `desktop`) | Built-in OIDC + PKCE | Auth routes + OAuth blueprint | `--[no-]auth-google`, `--social-auth <csv>` |
| **Apple Sign In (OIDC + PKCE)** | Social Identity | App projects (auto-prioritized on Apple User-Agents) | Built-in OIDC + PKCE | Auth routes + OAuth blueprint | `--[no-]auth-apple`, `--social-auth <csv>` |
| **Microsoft Entra OIDC + PKCE** | Social Identity | App projects (auto-prioritized on Windows/Microsoft User-Agents) | Built-in OIDC + PKCE | Auth routes + OAuth blueprint | `--[no-]auth-microsoft`, `--social-auth <csv>` |
| **W3C Web Push (VAPID ES256)** | Browser/OS Push | App projects | Zero-token auto-generated ES256 VAPID | `scripts/provision-*.mjs` + Push service | `--[no-]notif-web-push` |
| **Resend + Svix Inbound** | Transactional Email | Projects with API (`fullstack`, `backend`, `mobile`, `desktop`) | Free Tier (`3,000/mo`, `100/day`) | Outbound + Svix inbound webhook | `--email-provider <resend\|none>`, `--email-plan`, `--[no-]email-outbound`, `--[no-]email-inbound` |
| **Sentry + OpenTelemetry** | Error & Trace Monitoring | Studio `/create` preset default (opt-in on bare CLI via `--monitoring sentry`) | Developer Free (`5,000` errors/mo + W3C `traceparent`) | `/api/health` + Sentry Envelope v7 + OTel | `--monitoring-provider <sentry\|otel\|none>`, `--monitoring-plan`, `--[no-]monitoring-tracing` |
| **Cloudflare Turnstile** | Anti-Bot Protection | App projects | Free Unlimited Assessments | Auth forms + server verification | `--bot-protection <turnstile\|none>` |
| **Better Stack** | Uptime & Status Page | App projects | Free Tier (`10` monitors) | `/api/health` uptime monitor config | `--uptime-provider <betterstack\|checkly\|none>` |
| **PostHog** | Zero-PII Product Analytics | Projects with Web UI | Free Tier (`1,000,000` events/mo) | Zero-PII analytics provider | `--analytics-provider <posthog\|vercel\|plausible\|none>` |
| **Upstash Serverless Redis** | Serverless Cache / Rate Limit | Projects with API | Free Tier (`10,000` commands/day) | Redis client & rate-limit adapter | `--cache-provider <upstash-redis\|none>` |
| **Inngest** | Durable Background Jobs | Projects with API | Free Tier (`50,000` runs/mo) | Durable workflow blueprints | `--queue-provider <inngest\|qstash\|triggerdev\|none>` |
| **Polar.sh** | Global SaaS Billing (MoR) | Full-product (`fullstack`, `mobile`, `desktop`) | Developer Merchant of Record | Billing checkout & webhook adapter | `--billing-provider <polar\|stripe\|lemonsqueezy\|none>` |
| **Cloudflare R2** | Object Storage | Projects with API | Free Tier (`10 GB/mo` + Zero Egress) | S3-compatible R2 storage adapter | `--storage-provider <cloudflare-r2\|supabase-storage\|uploadthing\|none>` |
| **Playwright** | End-to-End QA | Projects with Web UI | Open Source (`$0`) | `eggy/scaffolding/playwright.config.ts` | `--e2e-provider <playwright\|none>` |
| **Meta WhatsApp Cloud + Zenziva / Twilio** | Geo-Smart Phone OTP | When `--phone` or phone channels enabled | 1k free WhatsApp service msgs; `+62` defaults to **Zenziva**, Global `>200` countries defaults to **Twilio** | Multi-channel OTP router (`geo-smart`) | `--phone <e164>`, `--whatsapp-gateway`, `--sms-gateway`, `--telegram-gateway`, `--messaging-routing` |

## Part 2: Complete Available 3rd-Party Integrations (All 73 Studio Hub Providers across 12 Categories)

Every provider below is defined in `@eggysh/core` (`STUDIO_INTEGRATION_CATALOG`) and can be wired during `eggy create` (`72/73` included directly in scaffolding; `cloudflare-dns` managed in Studio DNS) or connected/synced anytime via `eggy integrations connect --provider <id>` and [Eggy Studio `/integrations`](https://eggy.sh/integrations).

### 1. Deployment, Cloud Hosts & Distribution Registries (`deployment` — 11 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Selection / Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Vercel Serverless & Edge** | `vercel` | Hobby Tier (Default) | Yes | `--deployment vercel` / `eggy vercel` |
| **NestJS Mau (Official Managed AWS)** | `nestjs-mau` | Official NestJS Cloud | Yes | `--deployment mau` / `--nestjs-mau` |
| **Coolify v4 Self-Hosted Control Plane** | `coolify` | OSS Self-Hosted (`$0`) | Yes | `--deployment coolify` / `eggy coolify` |
| **DigitalOcean Droplets API** | `digitalocean` | `$200` Free Credits (60 Days) | Yes | `--coolify-provider digitalocean --provision-vm` |
| **Hetzner Cloud API** | `hetzner` | `~$4/mo` • 4 GB RAM CAX11 | Yes | `--coolify-provider hetzner --provision-vm` |
| **Docker Hub & Container Registry** | `docker` | Personal Free Plan | Yes | `--container-registry docker` / `--docker-registry` |
| **NPM Registry (`npmjs.com`) & SLSA Provenance** | `npm-registry` | Free Public Packages (Tokenless OIDC) | Yes | `--npm-registry <npmjs-and-github\|npmjs\|github-packages>` |
| **Expo EAS Build & Instant OTA Updates** | `expo-eas` | Free Tier (`30` Builds/mo) | Yes | `--project-type mobile --mobile-framework expo` |
| **Google Play Console (Android)** | `google-play` | `$25` One-Time Developer Fee | Yes | `--play-track`, `--play-store-url` |
| **Apple App Store Connect & Notarization (iOS & macOS)** | `apple-app-store` | `$99/yr` Apple Developer | Yes | `--apple-team-id`, `--ios-app-store-id`, `--ios-track`, `--mac-app-store` |
| **Microsoft Partner Center & Windows Store** | `microsoft-store` | Official Windows Store (WinGet/MSIX) | Yes | `--microsoft-store` |

> **Additional Coolify Cloud VM Hosts**: Alongside DigitalOcean and Hetzner above, `eggy coolify --provider <cloud>` also natively supports **Google Cloud** (`google-cloud`, Always Free `e2-micro` + `$300` credits — default #1), **AWS EC2** (`aws`), **Microsoft Azure** (`azure`), and **Custom Server / Bare-Metal** (`custom-server`). See [Automated Provisioning](/guides/provisioning#4-self-hosted-coolify-v4-zero-trust-vps-provisioning-eggy-coolify).

### 2. Cloud Databases (`database` — 6 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **Supabase PostgreSQL & Supavisor** | `supabase` | Free Tier (`500 MB` + `:6543` Pooler) | Yes | `--backend-db-provider supabase` |
| **Neon Serverless PostgreSQL** | `neon` | Free Tier (`0.5 GB` + Branching) | Yes | `--backend-db-provider neon` |
| **MongoDB Atlas Cloud Database** | `mongodb-atlas` | Free Forever (`M0` Cluster) | Yes | `--backend-database mongodb --backend-db-provider mongodb-atlas` |
| **Railway Managed Databases & Services** | `railway` | Usage-Based Cloud | Yes | `--backend-db-provider railway` |
| **Amazon RDS (PostgreSQL / MySQL / SQL Server)** | `rds` | AWS Free Tier (12 Months) | Yes | `--backend-db-provider rds` |
| **Google Cloud SQL (PostgreSQL / MySQL / SQL Server)** | `cloud-sql` | `$300` GCP Free Credit | Yes | `--backend-db-provider cloud-sql` |

### 3. Official NestJS Platform Suite (`nestjs` — 2 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **NestJS Devtools** | `nestjs-devtools` | Official NestJS Graph & Sandbox | Yes | `--[no-]nestjs-devtools` |
| **NestJS Observe** | `nestjs-observe` | Official NestJS Runtime Diagnostics | Yes | `--[no-]nestjs-observe` |

### 4. AI Foundation Models (`ai-llm` — 3 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag & Recommended Models |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini API (Gemini 4)** | `gemini` | Free Tier (Google AI Studio) | Yes | `--ai-provider gemini` (`gemini-3.1-pro`, `gemini-3-flash`) |
| **Anthropic Claude API** | `claude` | Usage-Based (Claude 4.6) | Yes | `--ai-provider claude` (`claude-opus-4-6`, `claude-sonnet-4-6`) |
| **OpenAI ChatGPT & Responses API** | `chatgpt` | Usage-Based (OpenAI Platform) | Yes | `--ai-provider chatgpt` (`gpt-5.4`) |

### 5. Team ChatOps & Project Management (`collab-pm` — 6 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **Slack Bot & Incoming Webhooks** | `slack` | Free Slack Plan | Yes | `--messaging-provider slack` |
| **Discord Bot v10 & Webhooks** | `discord` | Free Forever | Yes | `--messaging-provider discord` |
| **Linear App (Issues & GitOps Sync)** | `linear` | Free Plan | Yes | `--pm-provider linear` |
| **Notion API (Docs & Databases)** | `notion` | Free Plan | Yes | `--pm-provider notion` |
| **ClickUp Tasks & Sprints API** | `clickup` | Free Forever Plan | Yes | `--pm-provider clickup` |
| **Jira Cloud (Atlassian REST API v3)** | `jira` | Free up to 10 Users | Yes | `--pm-provider jira` |

### 6. Serverless Cache & Background Queues (`cache-queue` — 5 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **Upstash Serverless Redis** | `upstash-redis` | Free Tier (`10,000` cmd/day) | Yes | `--cache-provider upstash-redis` / `--add-db redis:ioredis:upstash-redis` |
| **Upstash QStash HTTP Queue & Cron** | `upstash-qstash` | Free Tier (`500` msg/day) | Yes | `--queue-provider qstash` |
| **Inngest Durable Workflows** | `inngest` | Free Tier (`50,000` runs/mo) | Yes | `--queue-provider inngest` |
| **Trigger.dev v3 Background Jobs** | `triggerdev` | Free Developer Tier | Yes | `--queue-provider triggerdev` |
| **Redis Cloud Managed Database** | `redis-cloud` | `30 MB` Free Tier | Yes | `--add-db redis:ioredis:redis-cloud` |

### 7. Realtime Pub/Sub & Web Push (`realtime-push` — 3 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **Ably Realtime (Pub/Sub & SSE)** | `ably` | Free Tier (`6M` msg/mo) | Yes | `--notif-transport ably` |
| **Pusher Channels (Private WebSocket)** | `pusher` | Free Sandbox (`200k` msg/day) | Yes | `--notif-transport pusher` |
| **W3C Browser & OS Web Push (VAPID ES256)** | `web-push-vapid` | Auto-Generated (`$0`) | Yes | `--[no-]notif-web-push` |

### 8. Transactional & Inbound Email (`email` — 1 Provider)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **Resend Email + Svix Inbound** | `resend` | Free Tier (`3,000/mo`, `100/day`) | Yes | `--email-provider resend`, `--email-plan <free\|pro>`, `--[no-]email-outbound`, `--[no-]email-inbound` |

### 9. Multi-Channel SMS, WhatsApp & Telegram Gateways (`sms-whatsapp` — 9 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **Meta WhatsApp Cloud API (Official Direct)** | `whatsapp-cloud` | `1,000` Free Service Msgs | Yes | `--whatsapp-gateway meta-cloud` |
| **Twilio Verify & SMS (Default Global)** | `twilio` | `~$15` Free Trial + Pay-As-You-Go | Yes | `--sms-gateway twilio`, `--whatsapp-gateway twilio-whatsapp` |
| **Telnyx Messaging (US, Canada & EU)** | `telnyx` | Free Trial + Pay-As-You-Go | Yes | `--sms-gateway telnyx` |
| **Vonage (Nexmo) Global SMS** | `vonage` | Free Trial + Pay-As-You-Go | Yes | `--sms-gateway vonage` |
| **AWS End User Messaging (SNS SigV4)** | `aws-sms` | Pay-As-You-Go | Yes | `--sms-gateway aws-sms` |
| **Zenziva Direct-Bind SMS (Default Indonesia `+62`)** | `zenziva` | Free Trial + Pay-As-You-Go | Yes | `--sms-gateway zenziva` |
| **Telegram Bot API (`@BotFather`)** | `telegram-bot` | Free Forever | Yes | `--telegram-gateway telegram-bot` / `--messaging-provider telegram` |
| **Telegram Gateway API (Phone OTP)** | `telegram-gateway` | Free Self-Test + Pay-Per-Delivered-OTP | Yes | `--telegram-gateway telegram-gateway` |
| **Custom Messaging Webhook (HMAC-SHA256)** | `messaging-webhook` | Custom BYO | Yes | `--whatsapp-gateway custom-webhook` / `--sms-gateway custom-webhook` / `--telegram-gateway custom-webhook` |

### 10. Observability & Uptime Monitoring (`observability` — 4 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **Sentry Error Monitoring (Envelope v7)** | `sentry` | Developer Free (`5,000` errors/mo) | Yes | `--monitoring-provider sentry`, `--monitoring-plan <free\|team>` |
| **OpenTelemetry OTLP (Axiom / Grafana)** | `opentelemetry` | Free Tier (Axiom `500 GB/mo`) | Yes | `--monitoring-provider otel`, `--[no-]monitoring-tracing` |
| **Better Stack Uptime & Status Page** | `betterstack` | Free Tier (`10` Monitors) | Yes | `--uptime-provider betterstack` |
| **Checkly Synthetic Monitoring** | `checkly` | Free Developer Plan | Yes | `--uptime-provider checkly` |

### 11. Zero-Trust Network, Anti-Bot, Storage & DNS (`security-storage` — 6 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag / Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Tailscale Zero-Trust Mesh VPN** | `tailscale` | Personal Free (`100` Devices) | Yes | `eggy coolify --network-security tailscale` (`TAILSCALE_AUTH_KEY`) |
| **Cloudflare Turnstile Anti-Bot** | `turnstile` | Free Unlimited Assessments | Yes | `--bot-protection turnstile` |
| **Cloudflare R2 Object Storage** | `cloudflare-r2` | Free Tier (`10 GB/mo` + Zero Egress) | Yes | `--storage-provider cloudflare-r2` / `eggy coolify --backup-provider cloudflare-r2` |
| **Cloudflare Zone DNS (Custom Domains)** | `cloudflare-dns` | Free Anycast DNS | Studio DNS Only (`false`) | `eggy integrations connect --provider cloudflare-dns` |
| **Supabase Storage (RLS Buckets)** | `supabase-storage` | Free Tier (`1 GB` + CDN) | Yes | `--storage-provider supabase-storage` |
| **UploadThing File Uploads** | `uploadthing` | Free Tier (`2 GB`) | Yes | `--storage-provider uploadthing` |

### 12. Analytics, Billing, Payment Gateways, OAuth & QA (`analytics-billing-qa` — 17 Providers)

| Provider | Catalog ID | Free Tier / Pricing | Scaffolding | CLI Flag |
| :--- | :--- | :--- | :--- | :--- |
| **PostHog Zero-PII Product Analytics** | `posthog` | Free Tier (`1,000,000` events/mo) | Yes | `--analytics-provider posthog` |
| **Plausible GDPR Analytics** | `plausible` | Cookie-Free GDPR Compliant | Yes | `--analytics-provider plausible` |
| **Vercel Web Analytics & Speed Insights** | `vercel-analytics` | Hobby Included | Yes | `--analytics-provider vercel` |
| **Polar.sh Merchant of Record** | `polar` | Developer MoR | Yes | `--billing-provider polar` / `--payment-gateways polar` |
| **Stripe Global Subscriptions** | `stripe` | Pay-As-You-Earn | Yes | `--billing-provider stripe` / `--payment-gateways stripe` |
| **Lemon Squeezy Merchant of Record** | `lemonsqueezy` | Global MoR | Yes | `--billing-provider lemonsqueezy` / `--payment-gateways lemonsqueezy` |
| **PayPal Checkout & Subscriptions** | `paypal` | Global Pay-As-You-Go | Yes | `--payment-gateways paypal` |
| **Paddle Billing Merchant of Record** | `paddle` | Global MoR | Yes | `--payment-gateways paddle` |
| **Xendit Payment Gateway (SEA & Indonesia)** | `xendit` | QRIS / VA / Cards | Yes | `--payment-gateways xendit` |
| **Midtrans Snap & Core API** | `midtrans` | GoPay / QRIS / VA | Yes | `--payment-gateways midtrans` |
| **DOKU Checkout & Direct API** | `doku` | Enterprise Indonesia Gateway | Yes | `--payment-gateways doku` |
| **GitHub OAuth + GitOps QA** | `github-oauth` | Free Plan + OIDC | Yes | `--auth-github` |
| **Google OIDC / OAuth 2.0 + PKCE** | `google-oauth` | Built-In Identity | Yes | `--[no-]auth-google` |
| **Playwright End-to-End QA** | `playwright` | Open Source (`$0`) | Yes | `--e2e-provider playwright` |
| **CodeRabbit AI PR Reviewer** | `coderabbit` | Free for OSS | Yes | `--reviewer coderabbit` |
| **Codecov Test Coverage Gate** | `codecov` | OIDC + Free OSS | Yes | `--tester codecov` |
| **Mergify Merge Queue** | `mergify` | Free OSS Queue | Yes | `--merger mergify` |

## All 14 Social Identity / OAuth 2.0 & OIDC Providers

Eggy supports 14 official Social Login providers across both Eggy Studio (`/profile`) and scaffolded applications (`--social-auth <csv>` up to 3 featured providers, or granular per-provider flags):

| Identity Provider | Provider ID | Default on `eggy create` | CLI Flag |
| :--- | :--- | :--- | :--- |
| **Google** | `google` | **Enabled** | `--[no-]auth-google` |
| **Apple** | `apple` | **Enabled** *(prioritized on Apple User-Agents)* | `--[no-]auth-apple` |
| **Microsoft** | `microsoft` | **Enabled** *(prioritized on Windows/Microsoft User-Agents)* | `--[no-]auth-microsoft` |
| **Meta (Facebook)** | `meta` | Optional | `--[no-]auth-meta` |
| **GitHub** | `github` | Optional | `--[no-]auth-github` |
| **GitLab** | `gitlab` | Optional | `--[no-]auth-gitlab` |
| **Bitbucket** | `bitbucket` | Optional | `--[no-]auth-bitbucket` |
| **LinkedIn** | `linkedin` | Optional | `--[no-]auth-linkedin` |
| **Slack** | `slack` | Optional | `--[no-]auth-slack` |
| **Discord** | `discord` | Optional | `--[no-]auth-discord` |
| **X (Twitter)** | `x` | Optional | `--[no-]auth-x` |
| **Amazon** | `amazon` | Optional | `--[no-]auth-amazon` |
| **Figma** | `figma` | Optional | `--[no-]auth-figma` |
| **Vercel** | `vercel` | Optional | `--[no-]auth-vercel` |

## Connecting & Syncing Integrations Post-Creation

Manage your encrypted Vault and 1-click Vercel environment sync from your terminal without ever exposing secrets on command-line arguments:

```sh
# List all 12 categories and connection states
eggy integrations list

# Connect a provider by referencing an environment variable (never pass raw keys in argv!)
RESEND_API_KEY="re_..." eggy integrations connect --provider resend --env-var RESEND_API_KEY

# Push all verified Vault secrets encrypted into your Vercel project
eggy integrations sync-vercel --project my-saas-app
```

See all flags in [Eggy Studio Cloud CLI (`eggy integrations`)](/cli/studio#eggy-integrations).
