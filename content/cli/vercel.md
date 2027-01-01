---
title: "eggy vercel — Serverless Provisioner"
description: "Complete CLI reference and all 19 flags for eggy vercel — turnkey Vercel Serverless, Supabase Supavisor / Neon, NestJS suite, $0 Serverless Backoffice Tailscale OAuth, and encrypted/sensitive 3rd-party environment provisioning."
slug: "/cli/vercel"
order: 15
---

# `eggy vercel`

**Alias:** `serverless`

```sh
eggy vercel [options]
eggy vercel env set <KEY> [--from-env] [--project <name>] [--team <slug>] [--target <csv>] [--plain] [--dry-run] [--json]
eggy vercel harden-secrets [--project <name> | --all] [--team <slug>] [--dry-run] [--json]
eggy vercel deepsec [--max-cost-usd <n>] [--max-duration <dur>] [--agent <claude|codex>] [--model-auth <gateway|direct|local>] [--diff <working|staged|branch>] [--package-manager <pnpm|npm>] [--headless] [--dry-run] [--json]
```

Turnkey Non-Self-Hosted Vercel + Full 3rd-Party Cloud Provisioner. Automatically runs during `eggy create --deployment vercel` (default) or can be invoked anytime to wire or refresh cloud deployments.

## 4-Stage Automated Provisioning Pipeline

1. **Scaffold Deployment Artifacts**: Emits `apps/api/vercel.json`, `.github/workflows/vercel-deploy.yml`, `eggy/VERCEL_INTEGRATIONS.md`, and optional Official NestJS Mau configuration files.
2. **Verify & Link Vercel Project**: Authenticates `VERCEL_TOKEN` against `https://api.vercel.com/v2/user`, creates or links your Vercel Project (personal or `--team`), and binds the GitHub repository.
3. **Wire Serverless Databases, 3rd-Party Stack & `$0` Backoffice Tailscale**: Connects **Supabase** Management API + Supavisor transaction pooler, **Neon** Serverless Postgres API v2 SSL pooler, or **MongoDB Atlas**, Official **NestJS Devtools**, **NestJS Observe**, **NestJS Mau**, **Upstash Redis/QStash**, **Inngest/Trigger.dev**, **Resend + Svix**, **Sentry + OpenTelemetry**, **Better Stack**, **Cloudflare Turnstile**, **Cloudflare R2 & DNS**, **PostHog/Plausible/Vercel Analytics**, **Polar.sh/Stripe/Lemon Squeezy**, and turnkey **`$0` Serverless Backoffice Tailscale OAuth (`devices:core:read`)** + First-Time Owner bootstrap & Resend access email (zero Exit Node VPS required; 2-Tier CGNAT/NAT64 + Per-OS `4s` disconnect revocation).
4. **Encrypt & Sync Always-Private Environments**: Upserts all secret, sensitive, and unrecognized server environment variables (including Backoffice secrets) as Always-Private `type: "sensitive"` with isolated `production` target groups (`[["production"], ["preview", "development"]]` per `eggy/SECRET_ENV_POLICY.md`), forbids secrets in `NEXT_PUBLIC_*`, attaches `backoffice.<domain>` when a custom domain is set, syncs CI secrets to GitHub Actions via `gh secret set`, and automatically opens your live HTTPS URL in your browser.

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
| `--[no-]isolate-production-secrets` | `false` | Enforce value-aware isolation of production-only secrets (`OWNER_PRODUCTION_ONLY_SECRET_KEYS`, live payment/webhook secrets, and production DB credentials) out of Vercel `preview` and `development` targets when enabled with `--isolate-production-secrets`. Use `--no-isolate-production-secrets` to make the opt-out explicit. |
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
eggy vercel env set SLACK_BOT_TOKEN --project acme-api
eggy vercel harden-secrets --all
eggy vercel deepsec --max-cost-usd 10 --max-duration 30m
```

## Subcommands & Pre-Release AI Security Auditing (`deepsec`)

- **`eggy vercel env set <KEY> [--from-env]`**: Upserts a Vercel environment variable over piped `stdin`, interactive prompt, or `--from-env` (failing closed if `process.env[KEY]` is unset or empty; never accepting `--value`/`--secret` CLI flags), blocks `--plain` or `NEXT_PUBLIC_*` on secret keys, and enforces `type: "sensitive"` with isolated `production` target groups.
- **`eggy vercel harden-secrets [--project <name> | --all]`**: Scans linked Vercel projects for `readable-secret` or non-`sensitive` secrets and converts them in memory to `type: "sensitive"` without triggering deployments.
- **`eggy vercel deepsec` (Vercel Labs Deepsec)**: Ensures `.deepsec/` is present in `.gitignore`, then runs `pnpm dlx deepsec init --max-cost-usd 10 --max-duration 30m` (using `pnpm dlx` on `pnpm` repos to avoid `npx` `EBADDEVENGINES` and capping spend). Also available via `pnpm security:deepsec` in scaffolded Next.js/Vercel repositories.
  - **Recommended Phased Workflow:** Run budgeted `eggy vercel deepsec` (which initializes `.deepsec/` via `deepsec init` and auto-resumes from checkpoints) -> free local `pnpm deepsec scan` ($0) -> `pnpm deepsec revalidate` (false-positive check) -> optional Vercel Sandboxes fanout (`pnpm deepsec sandbox process --sandboxes 10 --concurrency 4`) -> export reports locally with `pnpm deepsec export --format md-dir --out .deepsec/findings`.
  - **Strict Hygiene:** `.deepsec/` is strictly gitignored and fail-closed blocked by `scripts/verify-security.mjs` and `eggy commit`. Never run paid AI scans inside per-commit hooks or unbudgeted CI.

See also [Automated Provisioning](/guides/provisioning#3-turnkey-vercel-serverless-3rd-party-cloud-provisioning-eggy-vercel), [Zero-PAT OIDC Security](/guides/security-oidc), [`eggy coolify`](/cli/coolify), and [`eggy slack`](/cli/slack).
