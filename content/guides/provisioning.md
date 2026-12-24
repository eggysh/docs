---
title: "Automated Cloud & Self-Hosted Provisioning"
description: "Deep dive into every automated provisioning pipeline in Eggy: GitHub Rulesets & Apps, Zero-Touch Cryptographic .env & WebAuthn, Vercel + Supabase/Neon, Coolify v4 Zero-Trust VPS across 6 clouds, 4-stage DNS/SSL, Cloud SSHSIG Tag Signing, and Encrypted Vault Sync."
slug: "/guides/provisioning"
order: 4
---

# Automated Cloud & Self-Hosted Provisioning

Eggy eliminates brittle manual clicking across GitHub settings, cloud consoles, SSH terminals, and environment variable panels. Across `eggy create`, `eggy init`, `eggy clone`, `eggy vercel`, `eggy coolify`, `eggy slack`, `eggy integrations`, and `api.eggy.sh`, Eggy runs **eight end-to-end automated provisioning pipelines**.

## 1. GitHub Repository, Ruleset & App Provisioning (`eggy create` & `eggy init`)

When you run `eggy create` (or visually via [Eggy Studio `/create`](https://eggy.sh/create)), Eggy executes a strict fail-closed provisioning sequence against the GitHub API:

1. **Preflight Toolchain & Availability Check**: Verifies Git, GitHub CLI, internet connectivity, GitHub API health, required OAuth scopes, and repository name availability.
2. **Hardened Empty Creation**: Creates an empty repository, configures security settings (merge methods, auto-delete head branches, vulnerability alerts), and installs immutable tag rulesets **before** any commit exists.
3. **Verified Initial Commit & Branch Bootstrap**: Commits `README.md` via GitHub's Contents API so GitHub cryptographically signs it as **Verified**, then creates `dev` from `main` and applies all **6 Signed GitHub Rulesets**.
4. **Automated GitHub App Attachment**: Installs and attaches **Eggy**, **CodeRabbit**, **Codecov**, and optional **Mergify** onto the repository.
5. **Day-0 Baseline & Governance Merge**: Cuts the baseline `v0.0.1` Cloud-Signed Release, provisions the `chore: dependabot` tracking Issue + linked `chore/dependabot` pool branch, opens `feat: init scaff` + `feat/init-scaff`, squash-merges runnable scaffolding into `dev`, and checks out `feat/init-feat` bound to Issue `feat: init feat`.
6. **Brownfield / Polyglot Adoption**: Auto-detects existing Node.js, Go, Rust, Python, JVM, .NET, Ruby, or PHP repositories, applies security hardening + rulesets + GitHub Apps + `chore/dependabot` pool, and injects non-destructive governance files and AI rules without overwriting existing code unless `--overwrite` is explicitly passed.

## 2. Zero-Touch Local Workspace & Cryptographic `.env` Provisioning

Both `eggy clone` and generated `scripts/provision-*.mjs` blueprints provision local secrets safely with `0600` file permissions and zero external API keys required for core auth:

- **`eggy clone` Workspace Hardening**: Excludes `.env` and `.env.local` in `.git/info/exclude`, activates trusted `.githooks/*` (requiring explicit `--trust-hooks` for third-party repositories not owned by you), checks out `feat/init-feat`, binds the open GitHub Issue, and runs `pnpm install`.
- **Zero-Touch 2FA, Sessions & Passkeys (`scripts/provision-auth-mfa.mjs`)**:
  - Generates a 256-bit base64url **`AUTH_SECRET`** (sessions + OAuth PKCE state).
  - Generates an independent 256-bit **`ENCRYPTION_MASTER_KEY`** (AES-256-GCM envelope encryption for TOTP secrets + keyed HMAC-SHA256 for 10 single-use recovery codes).
  - Derives **`TOTP_ISSUER`** and **`WEBAUTHN_RP_NAME`** from your repository/app brand.
  - Derives **`WEBAUTHN_RP_ID`** and **`WEBAUTHN_RELATED_ORIGINS`** (`GET /.well-known/webauthn`) automatically when `APP_URL` / `NEXT_PUBLIC_APP_URL` uses a custom HTTPS domain — accurately handling multi-label Public Suffix List TLDs (`co.id`, `co.uk`, `com.au`, `com.sg`, etc.).
- **Zero-Token W3C Web Push**: Auto-generates ES256 **VAPID** public/private key pairs for Browser & OS Web Push notifications without any paid push broker.
- **Turnkey Backoffice & `$0` Tailscale Control-Plane Provisioning (`pnpm backoffice:provision` & `pnpm backoffice:bootstrap-owner`)**: Automatically validates read-only Tailscale OAuth (`devices:core:read`, auto-deriving client ID from `TAILSCALE_OAUTH_CLIENT_SECRET`), generates `BACKOFFICE_VPN_HEADER_SECRET`, bootstraps your isolated Superadmin Owner (`BACKOFFICE_OWNER_PASSWORD_HASH` + Resend First-Time Owner email), and syncs secrets as **Sensitive** Vercel environment variables with 2-Tier CGNAT/NAT64 and Per-OS `4s` disconnect enforcement.

## 3. Turnkey Vercel Serverless + 3rd-Party Cloud Provisioning (`eggy vercel`)

When `--deployment vercel` is selected (default for web/fullstack projects) or whenever you run [`eggy vercel`](/cli/vercel):

1. **Scaffold & Dedupe**: Generates `apps/api/vercel.json`, `.github/workflows/vercel-deploy.yml`, `eggy/VERCEL_INTEGRATIONS.md`, and optional Official NestJS Mau files (with `--dedupe-builds` to prevent duplicate native Vercel Git builds).
2. **Project Linkage**: Validates `VERCEL_TOKEN` against `https://api.vercel.com/v2/user`, creates or links your Vercel Project (supporting `--team <id-or-slug>`), and connects GitHub repository deployments.
3. **Serverless Database & Stack Wiring**:
   - **Supabase**: Connects via Supabase Management API and wires Supavisor transaction pooler (`:6543`) + direct migration URLs.
   - **Neon**: Connects via Neon Serverless PostgreSQL API v2 and wires `-pooler` SSL endpoints.
   - **MongoDB Atlas** & **NestJS Suite**: Wires MongoDB connection strings, Official **NestJS Devtools**, **NestJS Observe**, and optional **NestJS Mau** hybrid/cloud API deployment.
   - **Full 3rd-Party Wiring**: Wires Upstash Redis/QStash, Inngest/Trigger.dev, Resend + Svix, Sentry + OpenTelemetry, Better Stack, Cloudflare Turnstile, Cloudflare R2 & DNS, PostHog/Plausible/Vercel Analytics, Polar.sh/Stripe/Lemon Squeezy, and **Backoffice `$0` Serverless Tailscale Control-Plane OAuth (`devices:core:read`) + First-Time Owner Bootstrap** (auto-attaching `backoffice.<domain>` when a custom domain is configured).
4. **Encrypted & Sensitive Env + CI Secret Sync**: Upserts all runtime environment variables into Vercel **Production** and **Preview** (storing Backoffice Tailscale, VPN, and owner hash secrets as **Sensitive**), syncs CI secrets to GitHub Actions via `gh secret set` stdin, and automatically opens your live HTTPS deployment URL in the browser (disable via `--no-browser`).

## 4. Self-Hosted Coolify v4 Zero-Trust VPS Provisioning (`eggy coolify`)

When `--deployment coolify` is selected or whenever you run [`eggy coolify`](/cli/coolify), Eggy provisions and hardens an entire self-hosted Linux VPS end-to-end with zero SSH password authentication allowed:

### 6 Supported Cloud VM Providers

| Cloud Provider | CLI `--provider` | Cost & Free-Tier Allowance | Default Region & Shape | Direct 1-Token REST API VM Auto-Create |
| :--- | :--- | :--- | :--- | :--- |
| **Google Cloud Compute Engine** | `google-cloud` *(default #1)* | Always Free `e2-micro` (+2 GB swap) + $300 Free Credits | `us-central1-a` • `e2-medium` (amd64) | Cloud-init via Google Cloud CLI |
| **Amazon Web Services EC2** | `aws` | 12-Month Free Tier + up to $200 Credits | `ap-southeast-1` • `t4g.small` (arm64) | Cloud-init via AWS CLI |
| **DigitalOcean Droplets** | `digitalocean` | $200 Free Credits (60 Days / GitHub Student) | `sgp1` • `s-2vcpu-4gb` (amd64) | **Yes** — 1-Token REST API v2 via `DIGITALOCEAN_ACCESS_TOKEN` |
| **Microsoft Azure Linux VMs** | `azure` | 12-Month Free Tier + $200 Free Credits | `southeastasia` • `Standard_B2pts_v2` (arm64) | Cloud-init via Azure CLI |
| **Hetzner Cloud** | `hetzner` | Best Paid Value (~$4/mo • 4 GB RAM • 40 GB NVMe) | `sin` • `cax11` (arm64) | **Yes** — 1-Token REST API v1 via `HCLOUD_TOKEN` |
| **Custom Server / Bare-Metal** | `custom-server` | Bring Your Own Linux VPS or Home Lab | `on-premise` • Min 2 GB RAM (+2 GB swap) | Direct Ed25519 SSH + Tailscale / Cloudflare Tunnel |

### Zero-Trust Hardening Sequence Over Ed25519 SSH

1. **Key-Only SSH & MITM Pinning**: Auto-detects or generates a dedicated `0600` Ed25519 SSH keypair (`--generate-ssh-key`), verifies host identity via TOFU or explicit `--host-fingerprint SHA256:<base64>`, and inspects Linux distro, `root`/`sudo` privileges, RAM, and free disk space.
2. **Idempotent Hardened Bootstrap via SSH stdin**:
   - Configures **2 GB swap** (ensuring smooth builds on Always Free 1–2 GB VMs).
   - Locks `sshd` to **key-only authentication** and enables **Fail2ban**.
   - Configures Docker JSON log rotation (`10m x 3`) so logs never fill the disk.
   - Enables **UFW** firewall and **Tailscale Zero-Trust Mesh VPN** (`--network-security tailscale`, blocking public internet access to Coolify control plane `:8000`).
   - Supports either **Traefik + Let's Encrypt** (`--ingress traefik`, ports 80/443, with zero-domain `https://coolify.<ip>.sslip.io` fallback when `--user-domain` is omitted) or **Cloudflare Tunnel** (`--ingress cloudflare-tunnel`, **0 open inbound ports**).
   - Installs **Coolify v4** and wires **Supabase** or self-hosted **Coolify Postgres**, **Upstash Redis** or **Coolify Redis**, **Resend SMTP (`smtp.resend.com:465`)**, **Cloudflare R2** encrypted off-server S3 backups, and **Polar.sh / Stripe** billing.
3. **Release-Only Auto-Deploy Workflow**: Emits multi-stage Node 24 `Dockerfile`, `.dockerignore`, `coolify.compose.yaml`, `eggy/COOLIFY_SELF_HOSTING.md`, and `.github/workflows/coolify-deploy.yml` (deploying exclusively when a verified release merges into `main` + probing `/api/health`), and syncs `COOLIFY_*` secrets via `gh secret set`.

## 5. 4-Stage Domain, Subdomain & Cloudflare Universal SSL Provisioning

Passing `--domain <fqdn>` automatically maps single-level hostnames compatible with Cloudflare Free Universal SSL (avoiding multi-level `*.stg.domain.com` wildcard certificate failures):

- **Production**: `<domain>` (or `app.<domain>` / `www.<domain>` via `--prod-subdomain`), `api.<domain>`, optional `backoffice.<domain>`, `coolify.<domain>`, and custom `--subdomains <csv>` (e.g. `docs,cdn,status,webhooks`).
- **Staging / Hotfix / Dev**: `stg.<domain>`, `hot.<domain>`, `dev.<domain>`, and hyphenated service prefixes (`api-stg.<domain>`, `api-hot.<domain>`, `api-dev.<domain>`, `docs-stg.<domain>`, `docs-hot.<domain>`, `docs-dev.<domain>`).
- **Zero-Domain Fallbacks**: Without a custom domain, Vercel uses `<project>.vercel.app` and Coolify uses `https://coolify.<ip>.sslip.io` + `https://app.<ip>.sslip.io` HTTPS automatically.

## 6. Cloud `@eggyshbot` SSHSIG Tag Signing & Tokenless NPM OIDC

- **Zero Local GPG/SSH Keys**: `api.eggy.sh` signs annotated SemVer (`vX.Y.Z`) and floating (`vX.Y`, `vX`) tags in the cloud with `@eggyshbot`'s Ed25519 `SSHSIG` key via `POST /api/webhook` and OIDC `POST /api/tag-sign`.
- **Tokenless `npmjs.com` OIDC Trusted Publishing**: Scaffolded `publish-npmjs` workflows omit `registry-url` from `actions/setup-node`, enforce `npm >= 11.15.0`, publish with `npm publish --provenance --access public` (SLSA provenance with zero long-lived `NPM_TOKEN`), and automatically fall back to `npm stage publish` on `403 OIDC permission denied for this action`.

## 7. Eggy Studio Encrypted Vault & 1-Click Vercel Sync

Inside [Eggy Studio `/integrations`](https://eggy.sh/integrations) or via `eggy integrations`:

- All 3rd-party API keys and webhook secrets are encrypted at rest in Eggy Studio's Vault (CLI commands strictly read secrets from environment variables via `--env-var <NAME>` and **never** accept raw API keys on CLI `argv`).
- Run `eggy integrations sync-vercel --project <id-or-name>` (or click **Sync to Vercel** in Studio) to push all verified Vault environment variables into your linked Vercel project in a single encrypted operation.

## 8. Turnkey Slack Operations Hub Provisioning (`eggy slack`)

Whenever you run [`eggy slack`](/cli/slack) (or pass the opt-in `--slack` flag to `eggy create`), Eggy provisions a 100% self-custody, Zero-PII, Zero-OTP operational alerting hub inside your own Slack workspace (recommending clean `<brand>.slack.com` URLs without `-org`):

1. **Manifest, Runtime, & Route Auto-Mount**: Emits `slack/<repo>-ops-app-manifest.json` (`incoming-webhook` enabled, zero `(local)` suffix), `eggy/scaffolding/slack-ops-runtime.ts`, `.github/workflows/slack-ops-notify.yml`, `eggy/SLACK_OPS_SETUP.md`, and auto-mounts `/api/webhooks/slack-bridge/[provider]`, `/api/slack/status`, and `/api/cron/integrations-watchdog` honoring your project SPDX license.
2. **24 Unprefixed Channels & Smart Collision Guard**: Auto-creates 24 clean unprefixed channels (`#executive` [private], `#github`, `#ci`, `#releases`, `#vercel`, `#sentry`, `#betterstack`, `#observability`, ...) or 8 with `--preset compact` while automatically isolating pre-existing human channels and installed Slack App bot handles (`@vercel`, `@coderabbit`, `@betterstack` `name_taken`) via `--on-conflict prefix-conflict|reuse|prefix-all`.
3. **Always-Private Secret & Webhook Sync**: Syncs `SLACK_BOT_TOKEN` and `SLACK_CHANNEL_MAP_JSON` to GitHub Actions via `gh secret set` over `stdin`, upserts Vercel secrets as Always-Private `type: "sensitive"` with isolated `["production"]` per `eggy/SECRET_ENV_POLICY.md`, and auto-registers GitHub, Resend, and Vercel webhooks when `--app-domain` and tokens are present.

See every provider supported by Eggy's provisioning and Vault engines in the [3rd-Party Integrations Catalog](/guides/integrations).

---

## Private Repositories on GitHub Free (Zero Payment Method Required to Start)

When creating or adopting a **Private repository on GitHub Free** (via `eggy create --private`, `eggy init`, `/eggy setup`, or Eggy Studio `/create`), GitHub blocks server-side Branch & Tag Rulesets until you upgrade to **GitHub Pro** (personal) or **GitHub Team/Enterprise** (organization).

Eggy **never blocks** your creation, push, release, or Vercel/Coolify/Mau deployment on GitHub Free private repositories:

- Eggy safely disables `delete_branch_on_merge` (`false`) so GitHub never automatically deletes your `dev` branch after a pull request merge (while `.githooks/pre-push` blocks local direct pushes and deletion pushes to standing protected branches).
- Local `.githooks/*` and software CI/review/base-drift merge gates remain 100% active.
- Deploy workflows (`vercel-deploy.yml`, `coolify-deploy.yml`, `nestjs-mau-deploy.yml`) emit a non-blocking `::warning::` annotation and Step Summary banner on every deployment, and Eggy Studio & CLI show a persistent reminder to upgrade GitHub and re-run `eggy init` (or `/eggy setup`) once Rulesets are available.
