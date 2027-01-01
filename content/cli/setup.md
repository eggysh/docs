---
title: "eggy create, clone & init"
description: "Complete CLI reference and exhaustive flag tables for eggy create, eggy clone, and eggy init."
slug: "/cli/setup"
order: 10
---

# Setup & Governance Adoption Commands

Complete flag-by-flag reference for creating new Eggy-governed repositories, bootstrapping existing Eggy clones, and adopting brownfield or polyglot repositories.

## `eggy create`

**Aliases:** `new`, `scaffold`

```sh
eggy create [name|owner/name] [options]
```

### Automated 6-Stage Bootstrap Pipeline

1. Verifies Git, GitHub CLI, internet connection, GitHub API health, and auth scopes.
2. Checks repository name availability, max 100 chars, and prepares the local directory.
3. Creates an empty GitHub repo, immediately locks repository security settings & tag rulesets, then commits `README.md` via GitHub's Contents API as `chore: init commit` — automatically **Verified**.
4. Creates `dev` from `main` and applies all Signed Branch & Tag Rulesets: merge-commit-only on `main`, squash-only on `dev` and `hotfix`.
5. Auto-installs and attaches **Eggy**, **CodeRabbit** Free, **Codecov** Free OIDC, and optional **Mergify**, plus the Day-0 `chore: dependabot` pool.
6. Creates Issue `feat: init scaff` + branch `feat/init-scaff` from `dev`, commits & squash-merges runnable scaffolding with 100% unit/component/integration/E2E test harness, ESLint `--max-warnings=0`, and `scripts/verify-security.mjs` into `dev`, then opens Issue `feat: init feat` and checks out linked branch `feat/init-feat` ready for coding.

### Repository, Branch & Governance Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--dir <path>` | `<repo>` (`"."` for current dir) | Local target directory for the created repository. |
| `-d, --description <text>` | `"Created by Eggy."` | GitHub repository description. |
| `--public` | Enabled *(default)* | Create a public GitHub repository. |
| `--private` | Disabled | Create a private GitHub repository. |
| `--homepage <url>` | — | Repository homepage URL (`http://` or `https://`). |
| `--hash <sha-1\|sha-256>` | `sha-1` | Local Git object hash algorithm. |
| `--license <spdx\|none>` | `MIT` | Initial license (`MIT`, `Apache-2.0`, `ISC`, `BSD-3-Clause`, `MPL-2.0`, `GPL-3.0`, `Unlicense`, `none`). |
| `--main-branch <name>` | `main` | Primary production branch name (e.g., `main` or `master`). |
| `--dev-branch <name>` | `dev` | Integration development branch name (e.g., `dev` or `development`). |
| `--commit-message <text>` | `"chore: init commit"` | Initial Verified commit title. |
| `--commit-description <text>` | `"Initial commit."` | Initial Verified commit body. |
| `--account-type <mode>` | `personal` | Ruleset governance preset: `personal` or `organization`. |
| `--bot-reviewer <app-slug>` | — | Optional GitHub App bot reviewer slug override (e.g., `coderabbit`). |
| `--bot-assignee <login>` | — | Optional GitHub bot account login to assign automated init issues to. |
| `--eggy <slug\|none>` | `eggysh` | Eggy GitHub App slug to auto-install (`none` switches to standalone Actions mode). |
| `--gitops-mode <app\|actions>` | `app` *(with `--eggy`)* | Scaffolding engine mode: `app` or standalone `actions`. |
| `--broker-url <https://...>` | `https://api.eggy.sh` | Override the Eggy Cloud / OIDC Token Broker HTTPS origin URL (origin-only, no path/query/fragment). |
| `--reviewer <csv>` | `coderabbit` | Automated AI PR reviewer provider(s): `coderabbit` (default), `greptile`, `cursor`, `copilot`, `gemini`, `claude`, `none`, or comma-separated multi-reviewer sets (e.g., `coderabbit,cursor`), scaffolding native zero-ping-pong reviewer configs (`.coderabbit.yaml` with `profile: "quiet"` & `min_blocking_severity: "major"`, `greptile.json`, `.cursor/BUGBOT.md`, `.gemini/config.yaml`, plus `eggy/CODE_REVIEW_ZERO_PING_PONG.md`). |
| `--reviewer-plan <free\|pro>` | `free` | CodeRabbit plan tier. |
| `--[no-]reviewer-drafts` | `false` | Auto-review Draft PRs before Ready for Review. |
| `--[no-]coderabbit-cli` | `true` *(when `--reviewer coderabbit`)* | Detect or install the optional local `coderabbit` CLI (`CR_CLI_SKIP_LOGIN=1`, PII-redacted `auth status --agent` check; non-blocking if skipped or offline). |
| `--tester <codecov\|none>` | `codecov` | Automated test coverage app. |
| `--tester-plan <free\|pro>` | `free` | Codecov plan tier. |
| `--merger <builtin\|mergify\|none>` | `builtin` | Automated squash merger engine. |
| `--merger-plan <free\|pro>` | `free` | Mergify plan tier when `--merger mergify`. |

### Preset-Token, Project Type & Polyglot Stack Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--eggy-preset <eBase62>` | — | Apply a 9-character Base62 Eggy Preset-Token (e.g., `eWcaxXOyy`) from [Eggy Studio `/create`](https://eggy.sh/create) (alias: `--preset`). |
| `--print-preset` | `false` | Compute and print the ultra-short Eggy Preset-Token for the given flags and exit without creating a repository. |
| `--project-type <type>` | `fullstack` | Architecture: `fullstack`, `frontend`, `backend`, `mobile`, `desktop`, `cli`, `npm-library`, `docker`, `github-app`, `github-action`, or `custom`. |
| `--custom-layers <csv>` | — | Composable layers when `--project-type custom`: `web,backend,mobile,desktop,package,docker,github-app,github-action,custom`. |
| `--languages <csv>` | `typescript` | Built-in languages: `typescript,javascript,go,rust,python,java,kotlin,swift,dart,csharp,php,ruby,cpp`. |
| `--custom-languages <csv>` | — | Custom polyglot language labels when `custom` layer is enabled. |
| `--web-framework <tpl>` | `next` | Web framework template: `next`, `start`, `vite`, `react-router`, `laravel`, `astro`. |
| `--[no-]use-shadcn` | `true` | Enable or disable the official `shadcn/ui` design system layer. |
| `--[no-]use-tailwind` | `true` | Enable or disable Tailwind CSS v4. |
| `--[no-]use-nestjs` | `true` | Enable or disable the NestJS 11 backend layer. |

### Locked `shadcn/ui` Design System Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--shadcn-preset <token>` | `b44FiwNyC` | Official `shadcn` Base62 preset token or style name. |
| `--shadcn-style <style>` | `maia` | Official `shadcn` style: `nova`, `vega`, `maia`, `lyra`, `mira`, `luma`, `sera`, `rhea`. |
| `--shadcn-base <base>` | `base` | Component primitive base: `base`, `radix`, `aria`, `ui-sdk`. |
| `--shadcn-base-color <color>` | `neutral` | Neutral base palette: `neutral`, `stone`, `zinc`, `gray`, `mauve`, `olive`, `mist`, `taupe`. |
| `--shadcn-theme <color>` | `pink` | Semantic accent theme color. |
| `--shadcn-chart-color <color>` | `pink` | Chart ramp color (`--chart-1`..`--chart-5`). |
| `--shadcn-heading <font>` | `outfit` | Heading font family or `inherit`. |
| `--shadcn-font <font>` | `outfit` | Primary body font family. |
| `--shadcn-icon-library <lib>` | `lucide` | Icon library: `lucide`, `hugeicons`, `tabler`, `phosphor`, `remixicon`. |
| `--shadcn-radius <radius>` | `default` | Radius token: `default`, `none`, `small`, `medium`, `large`. |
| `--shadcn-menu-color <mode>` | `default` | Menu background: `default`, `inverted`, `default-translucent`, `inverted-translucent`. |
| `--shadcn-menu-accent <mode>` | `subtle` | Menu accent intensity: `subtle` or `bold`. |
| `--shadcn-template <tpl>` | `next` | Official `shadcn` framework template (`next`, `start`, `vite`, `react-router`, `laravel`, `astro`). |
| `--[no-]shadcn-monorepo` | `true` | Enable or disable frontend monorepo `packages/ui` layout. |
| `--[no-]shadcn-pointer` | `true` | Enforce `cursor: pointer` on interactive buttons. |
| `--[no-]shadcn-rtl` | `false` | Enable or disable RTL layout support. |
| `--default-theme <dark\|light>` | `dark` | Initial color theme mode (alias: `--shadcn-default-theme`). |
| `--preview-ui` | `false` | Request interactive Live Design System preview (available in Eggy Desktop App). |

### Domains, Subdomains & Application Surfaces Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--domain <fqdn>` | — | Optional custom root domain (auto-maps `<domain>`, `stg.<domain>`, `hot.<domain>`, & `dev.<domain>`). |
| `--prod-subdomain <mode>` | `root` | Production hostname mode: `root`, `app`, `www`, or custom prefix. |
| `--stg-subdomain <prefix\|none>` | `stg` | Staging subdomain prefix (`none` disables). |
| `--hotfix-subdomain <pre\|none>` | `hot` | Hotfix subdomain prefix (`none` or `--no-hotfix-subdomain` disables). |
| `--dev-subdomain <prefix\|none>` | `dev` | Development subdomain prefix (`none` disables). |
| `--[no-]api-subdomain` | `true` *(when backend enabled)* | Enable or disable dedicated `api.<domain>` subdomain. |
| `--[no-]backoffice-subdomain` | `true` *(on fullstack `web + backend`)* | Enable or disable dedicated `backoffice.<domain>` subdomain. |
| `--[no-]coolify-subdomain` | `true` *(on Coolify)* | Enable or disable `coolify.<domain>` dashboard subdomain. |
| `--subdomains <csv>` | — | Additional custom subdomains (e.g., `docs,cdn,status,webhooks`). |
| `--surfaces <csv>` | `landing,auth,dashboard,profile,cookie-dialog,backoffice` *(on fullstack)* | Active app surfaces: `landing,auth,dashboard,profile,cookie-dialog,backoffice` (or `all`/`none`). |
| `--[no-]surface-landing` | `true` | Enable or disable Landing Page surface. |
| `--[no-]surface-auth` | `true` | Enable or disable Auth (`/login` & `/signup`) surface. |
| `--[no-]surface-dashboard` | `true` | Enable or disable Dashboard Shell surface. |
| `--[no-]surface-profile` | `true` | Enable or disable User Profile & Security surface. |
| `--[no-]surface-cookie-dialog` | `true` | Enable or disable non-blocking Cookie Consent surface. |
| `--[no-]surface-backoffice` | `true` *(on fullstack `web + backend`)* | Enable or disable dedicated VPN-only Backoffice app (`apps/backoffice`, alias: `--[no-]backoffice`) with 100% isolated staff auth/2FA (`{BrandName} Backoffice` QR), `$0` Serverless Tailscale Control-Plane OAuth (2-Tier CGNAT/NAT64 + Per-OS `4s` disconnect gate), turnkey `pnpm backoffice:provision` & `pnpm backoffice:bootstrap-owner` onboarding email, Passkey-primary + Google + Email/Password default login, and operational tabs. |
| `--[no-]backoffice` | `true` *(on fullstack `web + backend`)* | Ergonomic alias for `--[no-]surface-backoffice` (auto-checked by default for fullstack `web + backend`; auto-enables `backoffice.<domain>` unless `--no-backoffice-subdomain` is passed). |

### Backend, Multi-Database & NestJS Suite Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--backend-database <engine>` | `postgres` | Primary DB engine: `postgres`, `mysql`, `sqlite`, `mongodb`, `cockroachdb`, `sqlserver`, `none`. |
| `--backend-orm <orm>` | `prisma` | Primary ORM: `prisma`, `typeorm`, `drizzle`, `mongoose`, `none`. |
| `--backend-db-provider <host>` | `supabase` | Primary DB host: `supabase`, `neon`, `mongodb-atlas`, `railway`, `rds`, `cloud-sql`, `self-hosted`, `none`. |
| `--add-db <engine[:orm[:prov]]>` | *(repeatable)* | Attach extra database engines (e.g., `redis:ioredis:upstash-redis`, `mongodb:prisma:mongodb-atlas`). |
| `--backend-deployment <cloud>` | `vercel` | Backend target: `vercel`, `mau` (Official NestJS Cloud), or `coolify`. |
| `--[no-]backend-monorepo` | `true` | Enable or disable NestJS monorepo mode. |
| `--[no-]backend-strict` | `true` | Enable or disable NestJS strict TypeScript preset. |
| `--[no-]nestjs-devtools` | `false` | Enable or disable `@nestjs/devtools-integration`. |
| `--[no-]nestjs-observe` | `false` | Enable or disable Official NestJS Observe diagnostics. |
| `--[no-]nestjs-mau` | `false` | Enable or disable Official NestJS Mau managed cloud configuration. |

### Authentication, 14 Social OAuth, Passkeys & MFA Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--[no-]auth` | `true` *(app projects)* | Master switch for Authentication scaffolding preset. |
| `--[no-]auth-credentials` | `true` | Enable or disable email/password credentials sign-in. |
| `--[no-]auth-username` | `true` | Enable or disable `@username` sign-in alongside email. |
| `--[no-]auth-password-reset` | `true` | Enable or disable self-service forgot/reset password flow. |
| `--[no-]auth-passkeys` | `true` | Enable or disable WebAuthn / FIDO2 Passkeys sign-in & step-up. |
| `--[no-]auth-mfa` | `true` | Enable or disable RFC 6238 Authenticator App TOTP MFA + 6-digit auto-verify. |
| `--social-auth <csv>` | `google,apple,microsoft` | Select up to 3 featured Social OAuth providers (e.g., `github,google,apple` or `none`). |
| `--[no-]auth-google` | `true` | Toggle Google OAuth 2.0 / OIDC sign-in. |
| `--[no-]auth-apple` | `true` | Toggle Sign in with Apple OIDC + PKCE (auto-prioritized on Apple User-Agents). |
| `--[no-]auth-microsoft` | `true` | Toggle Microsoft OIDC + PKCE (auto-prioritized on Windows/Microsoft User-Agents). |
| `--[no-]auth-meta` | `false` | Toggle Meta (Facebook) OAuth 2.0 sign-in. |
| `--[no-]auth-github` | `false` | Toggle GitHub OAuth 2.0 + PKCE sign-in. |
| `--[no-]auth-gitlab` | `false` | Toggle GitLab OAuth 2.0 + PKCE sign-in. |
| `--[no-]auth-bitbucket` | `false` | Toggle Atlassian Bitbucket OAuth 2.0 sign-in. |
| `--[no-]auth-linkedin` | `false` | Toggle LinkedIn OpenID Connect sign-in. |
| `--[no-]auth-slack` | `false` | Toggle Sign in with Slack OpenID Connect. |
| `--[no-]auth-discord` | `false` | Toggle Discord OAuth 2.0 sign-in. |
| `--[no-]auth-x` | `false` | Toggle X (Twitter) OAuth 2.0 + PKCE sign-in. |
| `--[no-]auth-amazon` | `false` | Toggle Login with Amazon OAuth 2.0 sign-in. |
| `--[no-]auth-figma` | `false` | Toggle Figma OAuth 2.0 sign-in. |
| `--[no-]auth-vercel` | `false` | Toggle Sign in with Vercel OIDC + PKCE. |

### Notifications, Messaging, Phone OTP, Payments, Email, AI & 3rd-Party Stack Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--[no-]notif-in-app` | `true` | Toggle In-App Notification Center. |
| `--[no-]notif-web-push` | `true` | Toggle Browser Web Push ES256 VAPID notifications. |
| `--[no-]notif-email` | `true` | Toggle Transactional Email notifications. |
| `--[no-]notif-desktop-ipc` | `false` | Toggle Desktop native OS tray IPC notifications. |
| `--notif-transport <mode>` | `sse-builtin` | Realtime transport: `sse-builtin`, `ably`, `pusher`, `supabase-realtime`. |
| `--email-provider <provider>` | `resend` *(app projects)* | Email preset: `resend` or `none`. |
| `--email-plan <plan>` | `free` | Resend plan tier: `free` for 3,000 emails/mo or `pro`. |
| `--[no-]email-outbound` | `true` | Toggle Resend outbound transactional template. |
| `--[no-]email-inbound` | `true` | Toggle Resend inbound Svix webhook receiver. |
| `--monitoring-provider <prov>` | `none` *(CLI; `sentry` in Studio preset)* | Monitoring preset: `sentry` Free + OTel, `otel`, or `none` (alias: `--monitoring`). |
| `--monitoring-plan <plan>` | `free` | Sentry plan tier: `free` for 5,000 errors/mo or `team`. |
| `--[no-]monitoring-tracing` | `true` | Toggle W3C OpenTelemetry `traceparent` tracing. |
| `--[no-]monitoring-uptime` | `true` | Toggle `/api/health` uptime probe scaffolding. |
| `--bot-protection <provider>` | `turnstile` | Anti-bot preset: `turnstile` (Cloudflare Turnstile) or `none`. |
| `--uptime-provider <provider>` | `betterstack` | Uptime & status page preset: `betterstack`, `checkly`, or `none`. |
| `--analytics-provider <prov>` | `posthog` | Zero-PII analytics: `posthog`, `vercel`, `plausible`, or `none`. |
| `--cache-provider <provider>` | `upstash-redis` | Serverless Redis preset: `upstash-redis` or `none`. |
| `--queue-provider <provider>` | `inngest` | Background jobs: `inngest`, `qstash`, `triggerdev`, or `none`. |
| `--billing-provider <prov>` | `polar` | Global SaaS billing: `polar`, `stripe`, `lemonsqueezy`, or `none`. |
| `--payment-gateways <csv>` | `none` | Multi-select payment gateways: `xendit,midtrans,doku,stripe,polar,lemonsqueezy,paddle,paypal`. |
| `--storage-provider <prov>` | `cloudflare-r2` | Object storage: `cloudflare-r2`, `supabase-storage`, `uploadthing`, or `none`. |
| `--e2e-provider <provider>` | `playwright` | E2E browser testing preset: `playwright` or `none`. |
| `--ai-provider <provider>` | `none` | AI Foundation Model SDK: `gemini`, `claude`, `chatgpt`, or `none`. |
| `--ai-model <id>` | — | Initial AI prompt model: `gemini-3.1-pro`, `gemini-3-flash`, `claude-opus-4-6`, `claude-sonnet-4-6`, `gpt-5.4`. |
| `--thinking-level <level>` | `high` | Initial AI prompt thinking level: `low`, `medium`, `high`, `max`. |
| `--ai-prompt <text\|@file>` | — | Initial AI product prompt written to `eggy/INITIAL_AI_PROMPT.md`. |
| `--execute-ai-prompt` | `false` | Request autonomous AI agent build execution (available in Eggy Desktop App). |
| `--messaging-provider <prov>` | `none` | Team ChatOps preset: `slack` ([`eggy slack`](/cli/slack)), `discord`, `telegram`, or `none`. |
| `--[no-]slack` | `false` | Opt-in turnkey Slack Operations Hub provisioning (`eggy slack`) during `eggy create` (disabled by default). |
| `--slack-preset <full\|compact>` | `full` | Channel topology when `--slack` is enabled: `full` (24 channels) or `compact` (8 channels). |
| `--slack-prefix <slug>` | Clean unprefixed | Optional channel prefix when `--slack` is enabled. |
| `--slack-on-conflict <policy>` | `prefix-conflict` | Smart Collision Guard policy when `--slack` is enabled: `prefix-conflict`, `reuse`, or `prefix-all`. |
| `--pm-provider <provider>` | `none` | Project management preset: `linear`, `notion`, `clickup`, `jira`, or `none`. |
| `--container-registry <prov>` | `none` | Container registry preset: `docker` or `none`. |
| `--phone <e164>` | — | Optional phone number for WhatsApp & SMS Gateway setup (`+62` -> Zenziva, Global -> Twilio). |
| `--whatsapp-gateway <prov>` | `meta-cloud` | WhatsApp gateway: `meta-cloud`, `twilio-whatsapp`, `custom-webhook`, `none`. |
| `--telegram-gateway <prov>` | `telegram-bot` | Telegram gateway: `telegram-bot`, `telegram-gateway`, `custom-webhook`, `none`. |
| `--sms-gateway <provider>` | Auto (`zenziva` / `twilio`) | SMS gateway: `twilio`, `zenziva`, `telnyx`, `vonage`, `aws-sms`, `custom-webhook`, `none`. |
| `--messaging-routing <mode>` | `geo-smart` | Multi-channel OTP routing: `geo-smart`, `whatsapp-first`, or `sms-first`. |

### Mobile, Desktop, NPM, Docker & GitHub Marketplace Distribution Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--mobile-framework <fw>` | `expo` | Mobile framework: `expo`, `flutter`, `ionic`, `native`. |
| `--mobile-platforms <target>` | `both` | Mobile targets: `both`, `android`, `ios`. |
| `--desktop-framework <fw>` | `tauri` | Desktop framework: `tauri`, `electron`, `neutralinojs`, `native`. |
| `--shell-mode <mode>` | `webview` | Mobile/Desktop UI shell: `webview` or `native`. |
| `--bundle-id <reverse-dns>` | — | Mobile App Bundle ID / Package Name (e.g., `com.myteam.myapp`). |
| `--apple-team-id <10-char>` | — | 10-character Apple Developer Team ID for iOS TestFlight / App Store. |
| `--ios-app-store-id <digits>` | — | Numeric Apple App Store Connect App ID. |
| `--play-track <track>` | `internal-until-v1` | Android Play Store track: `internal-until-v1`, `internal`, `closed-alpha`, `open-beta`, `production`. |
| `--ios-track <track>` | `testflight-until-v1` | iOS release track: `testflight-until-v1`, `testflight-internal`, `testflight-external`, `app-store-production`. |
| `--play-store-url <https>` | — | Public Google Play Store listing URL. |
| `--desktop-app-id <rev-dns>` | — | Desktop App Bundle Identifier (e.g., `com.myteam.myapp`). |
| `--desktop-os <target>` | `all` | Desktop OS build matrix: `all`, `macos-windows`, `macos`, `windows`, `linux`. |
| `--download-url <https>` | — | Desktop direct download page URL (e.g., `https://<domain>/download`). |
| `--[no-]mac-app-store` | `false` | Toggle Apple Mac App Store & Notarization channel. |
| `--[no-]microsoft-store` | `false` | Toggle Microsoft Store WinGet/MSIX channel. |
| `--[no-]homebrew-tap` | `false` | Toggle Homebrew Cask SHA-256 formula generation. |
| `--npm-registry <target>` | `npmjs-and-github` | NPM registry target: `npmjs-and-github`, `npmjs`, `github-packages`. |
| `--npm-package-name <name>` | — | Override published NPM package name (e.g., `@scope/pkg`). |
| `--docker-registry <target>` | `dockerhub-and-ghcr` | Container registry target: `dockerhub-and-ghcr`, `ghcr`, `dockerhub`. |
| `--docker-namespace <ns/img>` | — | Override Docker Hub image namespace (e.g., `myorg/myservice`). |
| `--docker-runtime <runtime>` | `node24-alpine` | OCI base runtime: `node24-alpine`, `go-distroless`, `rust-distroless`, `python312-slim`, `custom-dockerfile`. |
| `--docker-platforms <arch>` | `linux/amd64,linux/arm64` | Multi-arch OCI build matrix. |
| `--marketplace-category <cat>` | `continuous-integration` | Primary GitHub Marketplace category. |
| `--marketplace-secondary-category <cat\|none>` | `security` | Secondary GitHub Marketplace category. |
| `--marketplace-icon <path>` | — | Custom square SVG, PNG, or WebP icon, up to 256 KiB, committed to `assets/marketplace-icon.*`. |
| `--action-icon <feather-icon>` | `send` | Official `action.yml` branding icon. |
| `--action-color <color>` | `red` | Official `action.yml` badge color (`red`, `purple`, `blue`, `green`, `orange`, `yellow`, `gray-dark`, `white`). |
| `--app-permissions <preset>` | `checks-and-prs` | GitHub App manifest permission preset: `checks-and-prs`, `gitops-release`, `read-only-auditor`. |
| `--app-events <csv>` | `pull_request,issue_comment,push,release` | GitHub App subscribed webhook events. |
| `--[no-]floating-action-tags` | `true` | Sync Verified signed floating `v1` & `v1.0` annotated tags. |

### Deployment & Execution Flags

| Flag | Default / Values | Description |
| :--- | :--- | :--- |
| `--deployment <method>` | `vercel` | Auto-wire deployment: `vercel`, `coolify`, `mau`, or `none`. |
| `--[no-]vercel-dedupe-builds` | `false` | Disable duplicate native Vercel Git builds so `vercel-deploy.yml` orchestrates single builds. |
| `--coolify-provider <cloud>` | `google-cloud` | Cloud host for `--deployment coolify`: `google-cloud`, `aws`, `digitalocean`, `azure`, `hetzner`, `custom-server`. |
| `--coolify-host <ip\|fqdn>` | — | Target Linux VPS IP/FQDN when `--deployment coolify`. |
| `--coolify-user <username>` | `root` | SSH username when `--deployment coolify`. |
| `--coolify-port <1..65535>` | `22` | SSH port when `--deployment coolify`. |
| `--coolify-ssh-key <path>` | — | SSH private key path when `--deployment coolify`. |
| `--coolify-generate-ssh-key` | `false` | Auto-generate dedicated 0600 Ed25519 SSH keypair when `--deployment coolify`. |
| `--provision-vm` | `false` | Auto-provision a new Linux cloud VM when `--deployment coolify`. |
| `--skip-install` | `false` | Skip automatic local `pnpm install` during repository creation. |
| `--async` | `false` | Hand off initial Draft PR CI/CodeRabbit/Squash-Merge to Eggy Cloud in background and check out `feat/init-feat` immediately. |
| `-y, --yes` | `false` | Accept default values for unspecified prompts. |
| `--json` | `false` | Output structured JSON result. |
| `--dry-run` | `false` | Preview empty GitHub repository creation payload & architecture plan without executing. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy clone`

**Alias:** `checkout-repo`

```sh
eggy clone <owner/repo | https://github.com/owner/repo> [directory] [options]
```

Clones an Eggy-governed repository created on [Eggy Studio `/create`](https://eggy.sh/create) or via `eggy create`, sets up `dev` tracking `origin/dev`, automatically checks out `feat/init-feat`, excludes `.env` & `.env.local` in `.git/info/exclude`, activates trusted `.githooks/*`, binds the open `feat: init feat` GitHub Issue, bootstraps a 0600 `.env` file with fresh cryptographic secrets from `.env.example`, and runs `pnpm install`.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--dir <path>` | `[directory]` or `<repo>` | Local target directory override. |
| `-b, --branch <name>` | `feat/init-feat` | Work branch to check out after cloning. |
| `--main-branch <name>` | `main` | Primary release branch name. |
| `--dev-branch <name>` | `dev` | Integration branch name. |
| `--ssh` | `false` | Clone via SSH (`git@github.com:<owner>/<repo>.git`) instead of HTTPS. |
| `--host <hostname>` | `github.com` | GitHub Enterprise Server hostname override. |
| `--skip-install`, `--no-install` | `false` | Skip automatic `pnpm install` after cloning. |
| `--trust-hooks` | `false` | Explicitly trust `.githooks/*` on third-party repositories not owned by you. |
| `--dry-run` | `false` | Preview resolved clone URL, target directory, and checkout branch only. |
| `--json` | `false` | Output structured JSON result. |
| `--timeout-ms <ms>` | `10000` | HTTP timeout in milliseconds for GitHub Issue discovery. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy init`

**Alias:** `adopt`

```sh
eggy init [options]
```

Adopts any existing brownfield or polyglot GitHub repository (Node.js, Go, Rust, Python, JVM, .NET, Ruby, or PHP) into Eggy governance non-destructively: detects the ecosystem, applies repository security hardening, immutable tag rulesets, signed branch rulesets, Eggy/CodeRabbit/Codecov GitHub Apps, optional turnkey local `coderabbit` CLI detection/setup (`--[no-]coderabbit-cli`), Day-0 `chore: dependabot` pool, `.github/eggy.json`, `.githooks/*`, `.coderabbit.yaml` (`profile: "quiet"`, `min_blocking_severity: "major"`), `codecov.yml`, `scripts/verify-security.mjs`, and AI agent instructions (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `eggy/GITFLOW_STRICT.md`, `eggy/AI_AUTOPILOT.md`, `eggy/CODE_REVIEW_ZERO_PING_PONG.md`) enforcing Eggy's **5 Strict Mandatory Task Rules** (zero untested code across automated unit/integration/component/E2E tests, `README.md` sync, 100% task-end test execution, mandatory ESLint `--max-warnings=0`, and `pnpm check:security` zero-risk security checks).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--repo <owner/repo>` | Auto-detected from `origin` | Target GitHub repository slug. |
| `--main-branch <name>` | `main` | Production default branch name. |
| `--dev-branch <name>` | `dev` | Integration development branch name. |
| `--account-type <personal\|organization>` | `personal` | Governance review preset. |
| `--eggy <slug\|none>` | `eggysh` | Eggy GitHub App slug to verify/install. |
| `--broker-url <https://...>` | `https://api.eggy.sh` | Override the Eggy Cloud / OIDC Token Broker HTTPS origin URL (origin-only, no path/query/fragment). |
| `--reviewer <csv>` | `coderabbit` | Automated AI PR reviewer provider(s): `coderabbit`, `greptile`, `cursor`, `copilot`, `gemini`, `claude`, `none`, or comma-separated multi-reviewer sets. |
| `--reviewer-plan <free\|pro>` | `free` | Reviewer plan tier. |
| `--[no-]reviewer-drafts` | `false` | Auto-review Draft PRs before Ready for Review. |
| `--[no-]coderabbit-cli` | `true` | Detect or install the optional local `coderabbit` CLI (`CR_CLI_SKIP_LOGIN=1`, PII-redacted auth check; non-blocking if offline or skipped). |
| `--overwrite` | `false` | Replace existing governance workflow files. |
| `--dry-run` | `false` | Preview detected ecosystem and planned files without writing or calling APIs. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

> **GitHub Free Private Repositories:** Both `eggy create --private` and `eggy init` complete end-to-end even when GitHub Free returns HTTP `403` for Branch/Tag Rulesets — Eggy automatically sets `delete_branch_on_merge: false`, activates local `.githooks/*` and software GitFlow guards, and prints a persistent upgrade reminder (re-run `eggy init` anytime after upgrading to GitHub Pro/Team to activate server-side Rulesets).
