---
title: "Scaffolding & Architecture Presets"
description: "Complete guide to Eggy's 11 project types, composable custom polyglot stacks across 13+ languages, locked shadcn/ui b44FiwNyC design system, 9-character Eggy Preset-Tokens, NestJS + multi-database matrix, 6 UI surfaces, and generated AI governance artifacts."
slug: "/guides/scaffolding"
order: 3
---

# Scaffolding & Architecture Presets

Eggy's scaffolding engine (`@eggysh/core` + `@eggysh/cli` + [Eggy Studio `/create`](https://eggy.sh/create)) generates complete, runnable, lint-clean, security-hardened repositories on Day-0 — never hollow boilerplate. Every generated stack ships with passing tests, 40-char SHA-pinned CI/CD workflows, local Git hooks, and automated architecture verifiers.

## 11 Built-In Project Types + Composable `custom` Polyglot Mode

Select your architecture via `--project-type <type>` (or visually on [Eggy Studio](https://eggy.sh/create)):

| Project Type | Primary Target | Default Stack & Distribution |
| :--- | :--- | :--- |
| **`fullstack`** *(default)* | Web + API Monorepo | Next.js 16 App Router + shadcn/ui + NestJS 11 API + Prisma 7 + Supabase PostgreSQL + Vercel Serverless (or Coolify v4 / NestJS Mau). |
| **`frontend`** | Web SPA / SSR App | Next.js 16, TanStack Start, Vite, React Router, Laravel, or Astro + shadcn/ui + Tailwind CSS v4. |
| **`backend`** | Standalone API Service | NestJS 11 strict TypeScript + Prisma, Drizzle, TypeORM, or Mongoose + `/api/health` + OpenTelemetry + Vercel, NestJS Mau, or Coolify v4. |
| **`mobile`** | iOS & Android Apps | Expo, Flutter, Ionic, or Native with webview or native shell, EAS OTA updates, Google Play Console & Apple App Store tracks. |
| **`desktop`** | Cross-Platform Desktop | Tauri, Electron, Neutralinojs, or Native across macOS, Windows & Linux with signed auto-updater, Mac App Store Notarization, Microsoft Store WinGet/MSIX, & Homebrew Cask tap. |
| **`cli`** | Command-Line Tool | Zero-dependency Node 24 TypeScript CLI with dual NPM OIDC SLSA provenance & GitHub Packages publishing. |
| **`npm-library`** | Reusable NPM Package | Zero-dependency or minimal ESM TypeScript library with strict `tsc`, `node:test`, OIDC Trusted Publishing, and dual registry support. |
| **`docker`** | Containerized Service | Hardened multi-stage OCI Dockerfile with multi-arch `linux/amd64,linux/arm64` QEMU/Buildx + keyless Sigstore Cosign signing. |
| **`github-app`** | GitHub Marketplace App | Hardened webhook server with HMAC verification, delivery replay guard, RS256 App JWT, `marketplace_purchase` billing handler, 1-click `/api/github/manifest`, and `MARKETPLACE.md`. |
| **`github-action`** | GitHub Marketplace Action | Zero-dependency Node 24 `action.yml`, `src/main.mjs`, automatic Cloud-Signed floating `v1` & `v1.0` tags, and marketplace readiness verification. |
| **`custom`** | Composable Polyglot | Mix and match any layers via `--custom-layers`. |

### 13 Built-In Programming Languages + Custom Languages

Polyglot and custom workspaces support 13 first-class languages via `--languages <csv>` plus arbitrary custom labels via `--custom-languages <csv>`:

- `typescript`, `javascript`, `go`, `rust`, `python`, `java`, `kotlin`, `swift`, `dart`, `csharp`, `php`, `ruby`, `cpp`

## 6 Web Frameworks & Locked shadcn/ui Design System

Web projects support six official shadcn templates via `--web-framework`: **`next`** (default), **`start`**, **`vite`**, **`react-router`**, **`laravel`**, and **`astro`**.

By default, every Eggy web UI locks to the official shadcn Base62 preset `b44FiwNyC`, verified automatically in CI and `.githooks/pre-commit` by `scripts/verify-design-system.mjs`:

| Parameter | Locked Default | CLI Override Flag |
| :--- | :--- | :--- |
| **Preset Token** | `b44FiwNyC` | `--shadcn-preset <token>` |
| **Style** | `maia` | `--shadcn-style <nova\|vega\|maia\|lyra\|mira\|luma\|sera\|rhea>` |
| **Component Base** | `base` | `--shadcn-base <base\|radix\|aria\|ui-sdk>` |
| **Base Color** | `neutral` | `--shadcn-base-color <neutral\|stone\|zinc\|gray\|mauve\|olive\|mist\|taupe>` |
| **Theme & Chart Accent** | `pink` | `--shadcn-theme <color>`, `--shadcn-chart-color <color>` |
| **Typography** | `outfit` | `--shadcn-heading <font>`, `--shadcn-font <font>` |
| **Icon Library** | `lucide` | `--shadcn-icon-library <lucide\|hugeicons\|tabler\|phosphor\|remixicon>` |
| **Border Radius** | `default` (`0.625rem`) | `--shadcn-radius <default\|none\|small\|medium\|large>` |
| **Menu Style & Accent** | `default` / `subtle` | `--shadcn-menu-color`, `--shadcn-menu-accent` |
| **Monorepo / Pointer / RTL** | `monorepo: true`, `pointer: true`, `rtl: false` | `--[no-]shadcn-monorepo`, `--[no-]shadcn-pointer`, `--[no-]shadcn-rtl` |
| **Initial Color Mode** | `dark` | `--default-theme <dark\|light>` |

### 9-Character Base62 Eggy Preset-Tokens

Every combination of architecture, shadcn design tokens, databases, domains, surfaces, auth providers, notifications, payment gateways, and 3rd-party stack encodes losslessly into a compact Base62 **Eggy Preset-Token**:

```sh
# Compute a shareable Eggy Preset-Token without creating a repo
npx @eggysh/cli@latest create --project-type fullstack --domain acme.io --print-preset

# Replay an identical architecture anywhere
npx @eggysh/cli@latest create my-new-project --eggy-preset eWcaxXOyy --yes
```

## 6 Built-In Full-Stack Application Surfaces

Toggle which production UI surfaces are scaffolded via `--surfaces <csv>` (or `all` / `none`) and individual `--[no-]surface-*` flags:

| Surface | Default | CLI Flag | Included Production UX |
| :--- | :--- | :--- | :--- |
| **Landing Page** | Enabled | `--[no-]surface-landing` | Sticky glass navbar, theme toggle, hero/feature grid, legal footer, SEO JSON-LD & Open Graph. |
| **Authentication** | Enabled | `--[no-]surface-auth` | Credentials + optional `@username`, up to 14 Social OAuth + PKCE providers, WebAuthn Passkeys, Cloudflare Turnstile anti-bot, & self-service password reset. |
| **Dashboard Shell** | Enabled | `--[no-]surface-dashboard` | Inset collapsible Sidebar, instant client-side switching, portrait auto-close, breadcrumb header, & clean version + stage footer. |
| **User Profile & Security** | Enabled | `--[no-]surface-profile` | Circular canvas avatar crop/pan/zoom, linked Social OAuth accounts, WebAuthn Passkeys manager, Authenticator App TOTP 2FA + 10 HMAC recovery codes, and Multi-Channel Phone OTP. |
| **Cookie Consent Dialog** | Enabled | `--[no-]surface-cookie-dialog` | Non-blocking GDPR-friendly consent banner with granular preference storage. |
| **VPN-Only Backoffice App** | Enabled on Fullstack | `--[no-]backoffice` | Dedicated Next.js 16 operations console in `apps/backoffice` with 2-Tier Zero-Trust VPN gate (`$0` Serverless Tailscale Control-Plane OAuth), isolated staff auth/2FA/Passkey realm, turnkey `pnpm backoffice:provision` & `pnpm backoffice:bootstrap-owner` onboarding email, Passkey + Google + Email/Password login, Forgot/Reset Password, operational tabs, and dedicated `backoffice.<domain>` subdomain. |

### Backoffice Zero-Trust VPN & Automated Tailscale Setup Guide

Backoffice fails closed with **HTTP 403** for public internet traffic so your admin console is never exposed on the open web. Eggy automates the full Tailscale + Owner bootstrap flow so you never hit first-connect `403` errors or first-disconnect shared-Wi-Fi leaks:

1. **Option 1A — `$0` Serverless Tailscale Control-Plane OAuth (Recommended for Vercel & Serverless — Zero VPS / Zero Exit Node Required):**
   - Sign up free at `https://tailscale.com`, install the official **Tailscale** app (macOS, Windows, Linux, iOS, Android), and click **Connect** (or run `tailscale up`).
   - In the Tailscale Admin Console (`Settings -> OAuth clients`), create a least-privilege read-only OAuth client with **`devices:core:read`** scope and export `TAILSCALE_OAUTH_CLIENT_SECRET` (Eggy automatically derives the client ID from the secret prefix).
   - Run **one turnkey command** — `eggy vercel` (or `pnpm backoffice:provision --vercel --verify-live`; append `--allow-cgnat-asn` or set `BACKOFFICE_TAILSCALE_ALLOW_CGNAT_ASN=1` when operators connect over mobile CGNAT / Dual-SIM / DNS64-NAT64 without an Exit Node). Eggy verifies your Tailscale tailnet & connected devices, generates `BACKOFFICE_VPN_HEADER_SECRET`, bootstraps your Superadmin Owner (`BACKOFFICE_OWNER_PASSWORD_HASH`) and sends the First-Time Owner Access email via Resend, and syncs all secrets to Vercel as **Sensitive** environment variables.
   - **Why First-Time Connect & First-Time Disconnect Work Reliably:**
     - **2-Tier CGNAT & IPv6 DNS64/NAT64 Engine:** Tier 1 matches exact public STUN endpoints + active device OS family in `0ms` with zero DNS calls by default; Tier 2 adds an explicit opt-in privacy-preserving anonymized `/24` IPv4 and `/48` IPv6 BGP autonomous-system (ASN) continuity pre-filter (`BACKOFFICE_TAILSCALE_ALLOW_CGNAT_ASN=1` or `pnpm backoffice:provision --vercel --allow-cgnat-asn`, never sending full host IPs or `/64`/`/128` interface IDs over DNS and avoiding roaming country-mismatch false lockouts) ahead of mandatory Passkey/2FA + Staff RBAC to eliminate `403` errors on mobile/fiber CGNAT, Dual-SIM phones, and IPv6 NAT64 carriers (and is hard-disabled whenever `BACKOFFICE_TAILSCALE_STRICT_EXACT_IP=1`).
     - **Per-OS Family Isolation + `4s` Disconnect Revocation:** Backoffice verifies the requesting device OS (`macOS`, `iOS`, `Windows`, `Linux`, `Android`) against active connected tailnet devices with a `4s` snapshot TTL, so turning Tailscale OFF on your laptop re-locks Backoffice with HTTP 403 within 4 seconds even when your phone stays connected on the same Wi-Fi.
     - **Local development:** Keep opening `http://localhost:3005/login` so browser WebAuthn Passkeys work natively; Backoffice detects your active local VPN tunnel interface automatically (`HTTP 200` when connected, `HTTP 403` immediately when disconnected).
     - **Google SSO & Passkey Isolation:** Google OAuth routes enforce the same async VPN check (redirecting blocked browsers cleanly to `/vpn-required`), and Backoffice Passkeys stay 100% isolated from end-user Dashboard Passkeys.
2. **Option 1B — Self-Hosted VPS / Coolify Tailscale:**
   - Install Tailscale on your VPS (`eggy coolify --network-security tailscale`) and serve Backoffice privately via `tailscale serve --bg 3005` with zero public ports open.
3. **Option 2 — WireGuard (Self-Hosted Open-Source Alternative):**
   - Deploy WireGuard (e.g., `wg-easy` Docker) on your private VPS, import the generated `.conf` file or scan the QR code in the official **WireGuard** client app, click **Activate**, and add the VPS public IP to `BACKOFFICE_VPN_ALLOWED_IPS` (or subnet to `BACKOFFICE_VPN_ALLOWED_CIDRS`).
4. **Option 3 — Zero-Trust Cloud Tunnel Header (Serverless Alternative):**
   - Place Cloudflare Tunnel (`cloudflared`) or a private ingress proxy in front of Backoffice and forward the constant-time secret header (`BACKOFFICE_VPN_HEADER_NAME` + `BACKOFFICE_VPN_HEADER_SECRET`).

## Backend, ORM & Multi-Database Compatibility Matrix

Eggy's backend preset defaults to **NestJS 11** (`--[no-]use-nestjs`, `--[no-]backend-monorepo`, `--[no-]backend-strict`) with optional Official **NestJS Devtools** (`--[no-]nestjs-devtools`), **NestJS Observe** (`--[no-]nestjs-observe`), and **NestJS Mau** (`--[no-]nestjs-mau`), plus strict database compatibility validation across primary and repeatable additional databases (`--add-db <engine[:orm[:provider]]>`):

| Database Engine | Compatible ORMs / Clients | Compatible Cloud Hosts | Default Pair |
| :--- | :--- | :--- | :--- |
| **`postgres`** *(default)* | `prisma`, `drizzle`, `typeorm` | `supabase`, `neon`, `railway`, `rds`, `cloud-sql`, `self-hosted` | `prisma` + `supabase` |
| **`mongodb`** | `prisma`, `mongoose`, `typeorm` | `mongodb-atlas`, `railway`, `self-hosted` | `prisma` + `mongodb-atlas` |
| **`mysql`** | `prisma`, `drizzle`, `typeorm` | `railway`, `rds`, `cloud-sql`, `self-hosted` | `prisma` + `railway` |
| **`sqlite`** | `prisma`, `drizzle`, `typeorm` | `self-hosted` | `prisma` + `self-hosted` |
| **`cockroachdb`** | `prisma`, `typeorm` | `railway`, `self-hosted` | `prisma` + `railway` |
| **`sqlserver`** | `prisma`, `typeorm` | `rds`, `cloud-sql`, `self-hosted` | `prisma` + `rds` |
| **`redis`** *(via `--add-db`)* | `ioredis`, `upstash-sdk`, `node-redis` | `upstash-redis`, `redis-cloud`, `railway`, `self-hosted` | `ioredis` + `upstash-redis` |

```sh
# Example: Primary Supabase PostgreSQL + secondary Upstash Redis + MongoDB Atlas
npx @eggysh/cli@latest create my-app \
  --backend-database postgres --backend-orm prisma --backend-db-provider supabase \
  --add-db redis:ioredis:upstash-redis \
  --add-db mongodb:prisma:mongodb-atlas
```

## Notifications, Payment Gateways & Initial AI Product Prompt

- **4 Notification Channels & 4 Realtime Transports**:
  - Channels: In-App Notification Center (`--[no-]notif-in-app`, default `true`), Browser Web Push ES256 VAPID (`--[no-]notif-web-push`, default `true`), Transactional Email Alerts (`--[no-]notif-email`, default `true`), and Desktop Native OS Tray IPC (`--[no-]notif-desktop-ipc`, default `false`).
  - Realtime transports (`--notif-transport`): `sse-builtin` (default, zero external vendor), `ably`, `pusher`, or `supabase-realtime`.
- **Multi-Select Payment Gateways (`--payment-gateways <csv>`)**: Scaffold ready-to-wire webhooks and checkout adapters for `xendit`, `midtrans`, `doku` (Indonesia/SEA), `stripe`, `polar`, `lemonsqueezy`, `paddle`, and `paypal`.
- **Initial AI Product Prompt (`eggy/INITIAL_AI_PROMPT.md`)**: Supply `--ai-prompt "<text|@file>"`, `--ai-model <gemini-3.1-pro|gemini-3-flash|claude-opus-4-6|claude-sonnet-4-6|gpt-5.4>`, and `--thinking-level <low|medium|high|max>` to seed a tailored architectural build brief on `feat/init-feat`.

## Generated Governance, Security & AI Autopilot File Tree

Every scaffolded repository includes a standardized governance layer protected by `.github/CODEOWNERS`:

```text
.github/
  CODEOWNERS                  # Protects .github/, .githooks/, eggy/, SECURITY.md, & verify scripts
  copilot-instructions.md     # GitHub Copilot governance instructions
  dependabot.yml              # Grouped updates with 7-day supply-chain cooldown
  eggy.json                   # Branch matrix, Dependabot pool & promotion policy, 4-stage domains
  eggy-token-policy.json      # Least-privilege OIDC token broker policy
  workflows/
    ci.yml                    # 40-char SHA-pinned CI, Dependency Review, & Codecov OIDC
    codeql.yml                # Automated GitHub CodeQL SAST security analysis
    vercel-deploy.yml / coolify-deploy.yml / release-*.yml  # Stage-scoped CD & provenance
.githooks/
  pre-commit                  # Protected branch guard + fast governance verifiers
  pre-merge-commit            # Blocks unauthorized local merges onto protected branches
  pre-push                    # Protected ref & force-push guard
  reference-transaction       # Guards local ref history rewrites
.coderabbit.yaml              # Zero-ping-pong AI reviewer config (or greptile.json / .cursor/BUGBOT.md / .gemini/config.yaml via --reviewer)
codecov.yml                   # OIDC coverage thresholds (default 80% patch target)
eslint.config.mjs             # Strict zero-warning ESLint v10 flat config (--max-warnings=0)
AGENTS.md / CLAUDE.md / GEMINI.md  # Universal AI agent entrypoints referencing eggy/*.md
eggy/
  README.md                   # Governance overview
  GITFLOW_STRICT.md           # Non-negotiable GitFlow, 5 strict mandatory task rules (zero untested code), & per-prompt eggy commit rule
  AI_AUTOPILOT.md             # Autonomous agent execution, 5 strict task rules (100% tests, README, ESLint, check:security), & safety rules
  CODE_REVIEW_ZERO_PING_PONG.md # Direct Minimal CodeRabbit review contract (Critical/Major-only fixes, non-blocking Minor/Trivial, zero over-engineering)
  DESIGN_SYSTEM.md            # Locked shadcn b44FiwNyC specification (for web projects)
  NEXTJS_BEST_PRACTICES.md    # App Router Server Component & CSP/HSTS rules (for Next.js)
  PRODUCTION_READINESS.md     # Production security, health probes, & audit checklist
  THIRD_PARTY_STACK.md        # Active free-tier 3rd-party stack inventory
  FEATURES_SETUP.md           # Setup guide for auth, email, billing, monitoring, & messaging
  scaffolding/                # Runtime integration blueprints & Playwright E2E config
scripts/
  verify-security.mjs              # Enforces zero secrets, zero BiDi CVE-2021-42574, zero eval/shell:true, & zero unescaped HTML (pnpm check:security)
  verify-production-readiness.mjs  # Enforces 40-char action pins, persist-credentials: false, & hooks
  verify-design-system.mjs         # Enforces preset b44FiwNyC, no rival UI kits, no hardcoded colors/RTL
  verify-nextjs-best-practices.mjs # Enforces App Router Server Components, CSP/HSTS, & SEO boundaries
  provision-auth-mfa.mjs           # Zero-touch 0600 .env cryptographic secret & WebAuthn provisioner
test/
  unit/                            # 100% module unit tests + zero-untested-code filesystem coverage gate
  component/                       # UI component tests rendering every custom component, primitive, & view
  integration/                     # API Route Handler, database/service, & Markdown pipeline integration tests
  e2e/                             # End-to-end user journey & Playwright browser suites
```

## Programmatic SDK & Zero-Dependency SSoT Sync (`@eggysh/core`)

`@eggysh/core` is Eggy's canonical zero-runtime-dependency TypeScript Single Source of Truth (Node 24 built-ins only), publishing **14 modular subpath exports** for programmatic integrations, custom CI/CD tooling, and self-hosted orchestrators:

| Subpath Export | Purpose |
| :--- | :--- |
| **`@eggysh/core`** | Full barrel exporting SemVer/GitFlow validators, Preset-Token codecs, scaffolding builders, and enums. |
| **`@eggysh/core/enums`** | Locked tuple enums for project types, databases, commit types, and runtime stages. |
| **`@eggysh/core/presets`** | Base62 Eggy Preset-Token codec, database compatibility matrices, and PSL domain/icon validators. |
| **`@eggysh/core/distribution`** | 4-stage distribution targets, mobile/desktop store metadata, and OCI image builders. |
| **`@eggysh/core/blueprints`** | Generators for `eggy/*.md` governance specifications. |
| **`@eggysh/core/errors`** | Structured `GitOpsError` and error-code primitives. |
| **`@eggysh/core/gitops`** | Strict 3-Tier Zero-Sync-Commit GitFlow matrix, PR/Issue validators, and Dependabot pool classifiers. |
| **`@eggysh/core/policy`** | `.github/eggy-token-policy.json` schema parser, least-privilege evaluator, and offline policy simulator. |
| **`@eggysh/core/governance`** | GitHub Repository Rulesets builders for `main`, `dev`, `release`, `hotfix`, and zero-bypass tags. |
| **`@eggysh/core/scaffolding`** | 40-char SHA-pinned workflow generators, `.githooks/*`, `CODEOWNERS`, and `rulesets.preview.json` builders. |
| **`@eggysh/core/oidc-client`** | GitHub Actions OIDC JWT requester and SSRF-hardened token broker exchange client. |
| **`@eggysh/core/cloud-tag-signer`** | Pure Node 24 Ed25519 SSHSIG annotated Git tag builder and Smart-HTTP `git-receive-pack` pusher. |
| **`@eggysh/core/github-client`** | Hardened GitHub REST & GraphQL client with redirect blocking, timeouts, and IPv6/NAT64 SSRF defenses. |
| **`@eggysh/core/mfa-webauthn`** | Public-Suffix-List-aware WebAuthn FIDO2 related origins, RP ID guards, and MFA secret provisioning. |

### Why Sibling Eggy Repositories Use SHA-256 SSoT Synchronization Instead of Runtime `dependencies`

You will intentionally see **zero** `"@eggysh/core"` entry inside `@eggysh/cli/package.json`, `@eggysh/gitops/package.json`, or `@eggysh/platform/package.json`:

- **Zero npm Runtime Dependencies (`@eggysh/cli` & `@eggysh/gitops`)**: `@eggysh/cli` and `@eggysh/gitops` ship with zero runtime `dependencies` so `npx @eggysh/cli` and GitHub Actions `node24` runners execute with minimal install latency and zero transitive supply-chain drift.
- **Standalone Next.js 16 `turbopack.root` Isolation (`@eggysh/platform`)**: `@eggysh/platform` keeps its monorepo self-contained inside `packages/core/src/*` with zero out-of-root symlinks so Vercel/Turbopack builds deterministically.
- **Deterministic SHA-256 Parity (`scripts/sync-consumers.mjs`)**: Every edit under `@eggysh/core/src/*` is synchronized into `@eggysh/platform` (`packages/core/src/*`) and `@eggysh/cli` (`src/{enums,blueprints}/*`, `eggy-blueprint.ts`, `presets/public-suffix-list.ts`) and verified byte-for-byte via `pnpm check:sync` (`node scripts/sync-consumers.mjs --check`), alongside cross-repo semantic parity checks (`eggysh/gitops` SHA pin, `DEFAULT_COMMIT_TYPES`, and prototype-safe lookups).

Explore what Eggy provisions automatically next in [Automated Cloud & Self-Hosted Provisioning](/guides/provisioning) or inspect every bundled provider in [3rd-Party Integrations Catalog](/guides/integrations).
