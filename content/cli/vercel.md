---
title: "eggy vercel — Serverless Provisioner"
description: "Complete CLI reference and all 18 flags for eggy vercel — turnkey Vercel Serverless, Supabase Supavisor / Neon, NestJS suite, $0 Serverless Backoffice Tailscale OAuth, and encrypted/sensitive 3rd-party environment provisioning."
slug: "/cli/vercel"
order: 15
---

# `eggy vercel`

**Alias:** `serverless`

```sh
eggy vercel [options]
```

Turnkey Non-Self-Hosted Vercel + Full 3rd-Party Cloud Provisioner. Automatically runs during `eggy create --deployment vercel` (default) or can be invoked anytime to wire or refresh cloud deployments.

## 4-Stage Automated Provisioning Pipeline

1. **Scaffold Deployment Artifacts**: Emits `apps/api/vercel.json`, `.github/workflows/vercel-deploy.yml`, `eggy/VERCEL_INTEGRATIONS.md`, and optional Official NestJS Mau configuration files.
2. **Verify & Link Vercel Project**: Authenticates `VERCEL_TOKEN` against `https://api.vercel.com/v2/user`, creates or links your Vercel Project (personal or `--team`), and binds the GitHub repository.
3. **Wire Serverless Databases, 3rd-Party Stack & `$0` Backoffice Tailscale**: Connects **Supabase** Management API + Supavisor transaction pooler, **Neon** Serverless Postgres API v2 SSL pooler, or **MongoDB Atlas**, Official **NestJS Devtools**, **NestJS Observe**, **NestJS Mau**, **Upstash Redis/QStash**, **Inngest/Trigger.dev**, **Resend + Svix**, **Sentry + OpenTelemetry**, **Better Stack**, **Cloudflare Turnstile**, **Cloudflare R2 & DNS**, **PostHog/Plausible/Vercel Analytics**, **Polar.sh/Stripe/Lemon Squeezy**, and turnkey **`$0` Serverless Backoffice Tailscale OAuth (`devices:core:read`)** + First-Time Owner bootstrap & Resend access email (zero Exit Node VPS required; 2-Tier CGNAT/NAT64 + Per-OS `4s` disconnect revocation).
4. **Encrypt & Sync Environments**: Upserts all runtime environment variables into Vercel **Production** and **Preview** (storing Backoffice secrets as **Sensitive**), attaches `backoffice.<domain>` when a custom domain is set, syncs CI secrets to GitHub Actions via `gh secret set`, and automatically opens your live HTTPS URL in your browser.

## All `eggy vercel` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--project <name>` | `<repo-name>` | Vercel project name. |
| `--team <id-or-slug>` | — | Optional Vercel Team / Organization ID or slug. |
| `--db-provider <provider>` | `supabase` | Cloud database: `supabase`, `neon`, `mongodb-atlas`, or `none`. |
| `--user-domain <domain>` | Free `<project>.vercel.app` | Custom root domain (e.g., `acme.io`) auto-mapping 4-stage hostnames. |
| `--domain <fqdn>` | — | Explicit custom production domain override (e.g., `app.acme.io`). |
| `--[no-]nestjs-devtools` | `true` | Toggle Official NestJS Devtools snapshot integration. |
| `--[no-]nestjs-observe` | `true` | Toggle Official NestJS Observe runtime diagnostics. |
| `--[no-]nestjs-mau` | `false` | Toggle Official NestJS Mau hybrid/cloud API deployment. |
| `--[no-]dedupe-builds` | `false` | Disable duplicate native Vercel Git builds so `vercel-deploy.yml` orchestrates single builds. |
| `--[no-]backoffice` | Auto-detected | Enable/disable turnkey Backoffice `$0` Serverless Tailscale OAuth verification (`TAILSCALE_OAUTH_CLIENT_SECRET`), sensitive secret sync, First-Time Owner bootstrap email, and `backoffice.<domain>` attachment. |
| `--repo <owner/repo>` | Auto-detected from `origin` | GitHub repository slug override. |
| `--main-branch <name>` | `main` | Production release branch name. |
| `--scaffold-only` | `false` | Emit Vercel + NestJS files locally without calling external APIs. |
| `--dry-run` | `false` | Preview planned Vercel files and resolved URLs without writing or calling APIs. |
| `--no-browser` | `false` | Skip auto-opening the live Vercel deployment URL in a browser tab. |
| `-y, --yes` | `false` | Run non-interactively using environment variables and defaults. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

## Examples

```sh
eggy vercel
eggy vercel --user-domain acme.io --db-provider supabase
eggy vercel --db-provider neon --dedupe-builds --no-browser --yes
eggy vercel --dry-run
```

See also [Automated Provisioning](/guides/provisioning#3-turnkey-vercel-serverless-3rd-party-cloud-provisioning-eggy-vercel) and [`eggy coolify`](/cli/coolify).
