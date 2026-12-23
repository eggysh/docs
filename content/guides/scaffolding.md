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
| **`fullstack`** *(default)* | Web + API Monorepo | Next.js 16 App Router + `shadcn/ui` (`b44FiwNyC`) + NestJS 11 API + Prisma 7 + Supabase PostgreSQL + Vercel Serverless (or Coolify v4 / NestJS Mau). |
| **`frontend`** (`web-frontend`) | Web SPA / SSR App | Next.js 16 (`next`), TanStack Start (`start`), Vite (`vite`), React Router (`react-router`), Laravel (`laravel`), or Astro (`astro`) + `shadcn/ui` + Tailwind CSS v4. |
| **`backend`** | Standalone API Service | NestJS 11 strict TypeScript + Prisma/Drizzle/TypeORM/Mongoose + `/api/health` + OpenTelemetry + Vercel, NestJS Mau, or Coolify v4. |
| **`mobile`** | iOS & Android Apps | Expo (`expo`), Flutter (`flutter`), Ionic (`ionic`), or Native (`native`) with `webview` or `native` shell, EAS OTA updates, Google Play Console & Apple TestFlight/App Store tracks. |
| **`desktop`** | Cross-Platform Desktop | Tauri (`tauri`), Electron (`electron`), Neutralinojs (`neutralinojs`), or Native (`native`) across macOS, Windows & Linux with signed auto-updater, Mac App Store Notarization, Microsoft Store WinGet/MSIX, & Homebrew Cask tap. |
| **`cli`** | Command-Line Tool | Zero-dependency Node 24 TypeScript CLI with dual NPM (`npmjs.com` OIDC SLSA provenance) & GitHub Packages publishing (`domains: null`). |
| **`npm-library`** | Reusable NPM Package | Zero-dependency or minimal ESM TypeScript library with strict `tsc`, `node:test`, OIDC Trusted Publishing (`npm publish --provenance`), and dual registry support. |
| **`docker`** | Containerized Service | Hardened multi-stage OCI Dockerfile (`node24-alpine`, `go-distroless`, `rust-distroless`, `python312-slim`, or `custom-dockerfile`) with multi-arch `linux/amd64,linux/arm64` QEMU/Buildx + keyless Sigstore Cosign signing (`dockerhub-and-ghcr`). |
| **`github-app`** | GitHub Marketplace App | Hardened webhook server (`timingSafeEqual` `X-Hub-Signature-256` HMAC, `X-GitHub-Delivery` replay guard, RS256 App JWT, `marketplace_purchase` billing handler, 1-click `/api/github/manifest`), `MARKETPLACE.md`, square icon validation, & `verify-marketplace-readiness.mjs`. |
| **`github-action`** | GitHub Marketplace Action | Zero-dependency Node 24 `action.yml` (`branding` icon & color), `src/main.mjs` (`::add-mask::`, `redirect: "error"`, `AbortSignal.timeout`), automatic Cloud-Signed floating `v1` & `v1.0` tags, & `verify-marketplace-readiness.mjs`. |
| **`custom`** | Composable Polyglot | Mix and match any layers via `--custom-layers web,backend,mobile,desktop,package,docker,github-app,github-action,custom`. |

### 13 Built-In Programming Languages + Custom Languages

Polyglot and custom workspaces support 13 first-class languages via `--languages <csv>` plus arbitrary custom labels via `--custom-languages <csv>`:

- `typescript`, `javascript`, `go`, `rust`, `python`, `java`, `kotlin`, `swift`, `dart`, `csharp`, `php`, `ruby`, `cpp`

## 6 Web Frameworks & Locked `shadcn/ui` Design System (`b44FiwNyC`)

Web projects support six official `shadcn` templates via `--web-framework <tpl>` (`--shadcn-template`): **`next`** (default), **`start`**, **`vite`**, **`react-router`**, **`laravel`**, and **`astro`**.

By default, every Eggy web UI locks to the official `shadcn` Base62 preset **`b44FiwNyC`**, verified automatically in CI and `.githooks/pre-commit` by `scripts/verify-design-system.mjs`:

| Parameter | Locked Default (`b44FiwNyC`) | CLI Override Flag |
| :--- | :--- | :--- |
| **Preset Token** | `b44FiwNyC` | `--shadcn-preset <token>` |
| **Style** | `maia` (`base-maia`) | `--shadcn-style <nova\|vega\|maia\|lyra\|mira\|luma\|sera\|rhea>` |
| **Component Base** | `base` (`@base-ui/react`) | `--shadcn-base <base\|radix\|aria\|ui-sdk>` |
| **Base Color** | `neutral` | `--shadcn-base-color <neutral\|stone\|zinc\|gray\|mauve\|olive\|mist\|taupe>` |
| **Theme & Chart Accent** | `pink` (OKLCH semantic tokens) | `--shadcn-theme <color>`, `--shadcn-chart-color <color>` |
| **Typography** | `outfit` (heading & body, with `1px` optical baseline) | `--shadcn-heading <font>`, `--shadcn-font <font>` |
| **Icon Library** | `lucide` (`lucide-react`) | `--shadcn-icon-library <lucide\|hugeicons\|tabler\|phosphor\|remixicon>` |
| **Border Radius** | `default` (`0.625rem`) | `--shadcn-radius <default\|none\|small\|medium\|large>` |
| **Menu Style & Accent** | `default` / `subtle` | `--shadcn-menu-color`, `--shadcn-menu-accent` |
| **Monorepo / Pointer / RTL** | `monorepo: true`, `pointer: true`, `rtl: false` | `--[no-]shadcn-monorepo`, `--[no-]shadcn-pointer`, `--[no-]shadcn-rtl` |
| **Initial Color Mode** | `dark` | `--default-theme <dark\|light>` |

### 9-Character Base62 Eggy Preset-Tokens (`--eggy-preset`)

Every combination of architecture, `shadcn` design tokens, databases, domains, surfaces, auth providers, notifications, payment gateways, and 3rd-party stack encodes losslessly into a compact Base62 **Eggy Preset-Token** (`e...`, e.g., `eWcaxXOyy`):

```sh
# Compute a shareable Eggy Preset-Token without creating a repo
npx @eggysh/cli create --project-type fullstack --domain acme.io --print-preset

# Replay an identical architecture anywhere
npx @eggysh/cli create my-new-project --eggy-preset eWcaxXOyy --yes
```

## 6 Built-In Full-Stack Application Surfaces

Toggle which production UI surfaces are scaffolded via `--surfaces <csv>` (or `all` / `none`) and individual `--[no-]surface-*` flags:

| Surface | Default | CLI Flag | Included Production UX |
| :--- | :--- | :--- | :--- |
| **Landing Page** (`/`) | Enabled | `--[no-]surface-landing` | Sticky glass navbar, theme toggle, hero/feature grid, legal footer, SEO JSON-LD & Open Graph. |
| **Authentication** (`/login`, `/signup`, `/forgot`, `/reset`) | Enabled | `--[no-]surface-auth` | Credentials + optional `@username`, up to 14 Social OAuth + PKCE providers, WebAuthn Passkeys, Cloudflare Turnstile anti-bot, & self-service password reset (`--[no-]auth-password-reset`). |
| **Dashboard Shell** | Enabled | `--[no-]surface-dashboard` | `shadcn` `<Sidebar variant="inset" collapsible="icon">`, instant client-side switching, portrait auto-close, breadcrumb header, & clean `v<version>` + stage footer. |
| **User Profile & Security** (`/profile`) | Enabled | `--[no-]surface-profile` | Circular canvas avatar crop/pan/zoom, linked Social OAuth accounts, WebAuthn Passkeys manager, RFC 6238 Authenticator App TOTP 2FA (default-enabled 6-digit auto-verify + 10 HMAC recovery codes), and Multi-Channel Phone OTP (WhatsApp/SMS/Telegram). |
| **Cookie Consent Dialog** | Enabled | `--[no-]surface-cookie-dialog` | Non-blocking GDPR-friendly consent banner with granular preference storage. |
| **VPN-Only Backoffice App** (`apps/backoffice`, `:3005`) | Enabled by default on Fullstack (`web + backend`); optional on frontend-only | `--[no-]backoffice` / `--[no-]surface-backoffice` | Dedicated Next.js 16 operations console with Zero-Trust VPN-only gate (`proxy.ts`), **100% isolated staff auth/2FA/Passkey realm** (separate cookies, separate `{BrandName} Backoffice` TOTP QR issuer even for the same owner email), `pnpm backoffice:bootstrap-owner` 24-char (~140-bit) word-safe CSPRNG first-time password + formatted HTML onboarding email (`1-click select` password box + client-only RFC 3986 `#fragment` **Copy Password & Auto-Fill Login** button scrubbed via `history.replaceState`) + 4-step recommended onboarding (`1. Change Password -> 2. SMS + WhatsApp + Telegram OTP -> 3. Backoffice 2FA/MFA -> 4. Passkey`), mandatory **Passkey** (`variant="default"`, primary #1) + **Google** (`variant="outline"`) + **Email & Password** (`variant="secondary"`) default login, Forgot/Reset Password, 8 operational tabs (Users & Subscriptions + Connected Repos directory, Workspaces & Billing, Tickets, Incidents, Broadcasts, Audit Logs, Account Security), and dedicated `backoffice.<domain>` subdomain (`--[no-]backoffice-subdomain`). |

### Backoffice Zero-Trust VPN Setup Guide (Tailscale & WireGuard)

Backoffice fails closed with **HTTP `403`** for public internet traffic so your admin console is never exposed on the open web:

1. **Tailscale (Recommended — Free, 2-Minute Zero-Config Setup):**
   - Sign up free at `https://tailscale.com`, install the official **Tailscale** app (macOS, Windows, Linux, iOS, Android), and click **Connect** (or run `tailscale up`).
   - **Local development:** Keep opening `http://localhost:3005/login` so browser WebAuthn Passkeys work natively; Backoffice detects your active local VPN tunnel interface automatically (`HTTP 200` when connected, `HTTP 403` when disconnected).
   - **Production:** On a self-hosted VPS/Coolify, run `tailscale serve --bg 3005` with zero public ports open. On Vercel/serverless, route through a Tailscale Exit Node and add its static IP to `BACKOFFICE_VPN_ALLOWED_IPS`.
2. **WireGuard (Self-Hosted Open-Source Alternative):**
   - Deploy WireGuard (e.g., `wg-easy` Docker) on your private VPS, import the generated `.conf` file or scan the QR code in the official **WireGuard** client app, click **Activate**, and add the VPS public IP to `BACKOFFICE_VPN_ALLOWED_IPS` (or subnet to `BACKOFFICE_VPN_ALLOWED_CIDRS`).
3. **Zero-Trust Cloud Tunnel Header (Serverless Alternative):**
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
npx @eggysh/cli create my-app \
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
.coderabbit.yaml              # Automated AI code review config (Free/Pro)
codecov.yml                   # OIDC coverage thresholds (default 80% patch target)
eslint.config.mjs             # Strict zero-warning ESLint v10 flat config (--max-warnings=0)
AGENTS.md / CLAUDE.md / GEMINI.md  # Universal AI agent entrypoints referencing eggy/*.md
eggy/
  README.md                   # Governance overview
  GITFLOW_STRICT.md           # Non-negotiable GitFlow, 5 strict mandatory task rules (zero untested code), & per-prompt eggy commit rule
  AI_AUTOPILOT.md             # Autonomous agent execution, 5 strict task rules (100% tests, README, ESLint, check:security), & safety rules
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
| **`@eggysh/core`** (`.`) | Full barrel exporting SemVer/GitFlow validators, Preset-Token codecs, scaffolding builders, and enums. |
| **`@eggysh/core/enums`** | Locked tuple enums (`EGGY_PRIMARY_PROJECT_TYPES`, `BACKEND_DATABASES`, `DEFAULT_COMMIT_TYPES`, `RUNTIME_STAGE_IDS`). |
| **`@eggysh/core/presets`** | Base62 Eggy Preset-Token codec (`e...`), database compatibility matrices, and PSL domain/icon validators. |
| **`@eggysh/core/distribution`** | 4-stage (`prod`/`stg`/`hot`/`dev`) distribution targets, mobile/desktop store metadata, and OCI image builders. |
| **`@eggysh/core/blueprints`** | Generators for `eggy/*.md` governance specifications (`GITFLOW_STRICT.md`, `AI_AUTOPILOT.md`, `DESIGN_SYSTEM.md`). |
| **`@eggysh/core/errors`** | Structured `GitOpsError` and error-code primitives. |
| **`@eggysh/core/gitops`** | Strict 3-Tier Zero-Sync-Commit GitFlow matrix, PR/Issue validators, and Dependabot pool classifiers. |
| **`@eggysh/core/policy`** | `.github/eggy-token-policy.json` schema parser, least-privilege evaluator, and offline policy simulator. |
| **`@eggysh/core/governance`** | GitHub Repository Rulesets builders (`main` merge-only, `dev`/`release`/`hotfix` squash-only, `0`-bypass tags). |
| **`@eggysh/core/scaffolding`** | 40-char SHA-pinned workflow generators, `.githooks/*`, `CODEOWNERS`, and `rulesets.preview.json` builders. |
| **`@eggysh/core/oidc-client`** | GitHub Actions OIDC JWT requester and SSRF-hardened token broker exchange client. |
| **`@eggysh/core/cloud-tag-signer`** | Pure Node 24 Ed25519 `SSHSIG` annotated Git tag builder and Smart-HTTP `git-receive-pack` pusher. |
| **`@eggysh/core/github-client`** | Hardened GitHub REST & GraphQL client with `redirect: "error"`, `AbortSignal.timeout`, and IPv6/NAT64 SSRF defenses. |
| **`@eggysh/core/mfa-webauthn`** | Public-Suffix-List-aware WebAuthn FIDO2 related origins, RP ID guards, and `0600` MFA secret provisioning. |

### Why Sibling Eggy Repositories Use SHA-256 SSoT Synchronization Instead of Runtime `dependencies`

You will intentionally see **zero** `"@eggysh/core"` entry inside `@eggysh/cli/package.json`, `@eggysh/gitops/package.json`, or `@eggysh/platform/package.json`:

- **Zero npm Runtime Dependencies (`@eggysh/cli` & `@eggysh/gitops`)**: `@eggysh/cli` and `@eggysh/gitops` ship with zero runtime `dependencies` so `npx @eggysh/cli` and GitHub Actions `node24` runners execute with minimal install latency and zero transitive supply-chain drift.
- **Standalone Next.js 16 `turbopack.root` Isolation (`@eggysh/platform`)**: `@eggysh/platform` keeps its monorepo self-contained inside `packages/core/src/*` with zero out-of-root symlinks so Vercel/Turbopack builds deterministically.
- **Deterministic SHA-256 Parity (`scripts/sync-consumers.mjs`)**: Every edit under `@eggysh/core/src/*` is synchronized into `@eggysh/platform` (`packages/core/src/*`) and `@eggysh/cli` (`src/{enums,blueprints}/*`, `eggy-blueprint.ts`, `presets/public-suffix-list.ts`) and verified byte-for-byte via `pnpm check:sync` (`node scripts/sync-consumers.mjs --check`), alongside cross-repo semantic parity checks (`eggysh/gitops` SHA pin, `DEFAULT_COMMIT_TYPES`, and prototype-safe lookups).

Explore what Eggy provisions automatically next in [Automated Cloud & Self-Hosted Provisioning](/guides/provisioning) or inspect every bundled provider in [3rd-Party Integrations Catalog](/guides/integrations).
