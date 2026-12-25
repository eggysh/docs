---
title: "eggy slack — Turnkey Slack Operations Hub"
description: "Complete CLI reference and all 28 flags for eggy slack — Zero-PII, Zero-OTP 24-channel Slack Operations Hub provisioning, Smart Collision Guard, 9 inbound webhook bridges, and Always-Private secret sync."
slug: "/cli/slack"
order: 17
---

# `eggy slack`

**Aliases:** `chatops`, `slack-ops`

```sh
eggy slack [options]
```

Provisions, scaffolds, and hardens a **100% self-custody, Zero-PII, Zero-OTP Slack Operations Hub** for your repository — giving every project the exact same 24-channel operational nerve center that powers Eggy itself, without storing your Slack bot tokens on Eggy's servers or requiring Slack Marketplace review.

## 3-Stage Automated Slack Operations Hub Pipeline

1. **Self-Custody Manifest & Live Route Auto-Mount**: Generates `slack/<repo>-ops-app-manifest.json` (with `incoming-webhook` enabled and zero `(local)` suffix), `eggy/scaffolding/slack-ops-runtime.ts`, `.github/workflows/slack-ops-notify.yml`, `eggy/SLACK_OPS_SETUP.md`, and empty placeholders in `.env.example`, and automatically mounts live Next.js App Router endpoints (`/api/webhooks/slack-bridge/[provider]`, `/api/slack/status`, `/api/cron/integrations-watchdog`) honoring your project's SPDX license.
2. **24 Unprefixed Channels & 3-Tier Smart Collision Guard**: Authenticates via `SLACK_BOT_TOKEN` (from environment, `0600` `.env`, or interactive prompt — raw `--token` CLI flags are strictly blocked), creates or reuses **24 clean unprefixed channels** (`full` preset) or **8 focused channels** (`--preset compact`) with HTTP `429 Retry-After` backoff, sets topics, and invites the workspace Founder/Owner to private `#executive`.
3. **Always-Private Secret & Outbound Webhook Sync (`eggy/SECRET_ENV_POLICY.md`)**: Generates 256-bit bridge secrets (`VERCEL_WEBHOOK_SECRET`, `SENTRY_WEBHOOK_SECRET`, `BETTERSTACK_WEBHOOK_SECRET`, `EGGY_SLACK_BRIDGE_SECRET`), writes clean single-quoted `SLACK_CHANNEL_MAP_JSON` into `0600` `.env` (or all 5 stages with `--all-stages`), syncs GitHub Actions Secrets via `gh secret set` over `stdin`, upserts secrets privately as `type: "sensitive"` with isolated `["production"]` on Vercel, registers GitHub/Resend/Vercel webhooks when `--app-domain` and tokens are present, and optionally installs local AGY & Tern hooks (`--setup-local`).

## 24-Channel Unprefixed Topology & Smart Collision Guard

- **Clean Brand Workspace URL**: Create your workspace using your clean brand name without `-org` (for example `https://<brand>.slack.com`, falling back to `<brand>sh.slack.com` or `<brand>-hq.slack.com` only if `<brand>.slack.com` is already taken globally on Slack).
- **24 Unprefixed Default Channels (`--preset full`)**: `#executive` *(private, with Founder `@mention`)*, `#agy`, `#tern`, `#github`, `#ci`, `#releases`, `#coderabbit`, `#codeql-security`, `#vercel`, `#sentry`, `#betterstack`, `#observability`, `#resend`, `#whatsapp`, `#sms`, `#telegram`, `#notifications`, `#supabase`, `#upstash`, `#cloudflare`, `#billing`, `#support`, `#auth-security`, and `#watchdog`.
- **8 Focused Channels (`--preset compact`)**: Maps all 24 logical operational keys onto 8 channels (`#executive` [private], `#dev-tools`, `#github`, `#ci-releases`, `#deployments`, `#observability`, `#messaging`, and `#security-ops`).
- **3-Tier Smart Collision Guard (`--on-conflict`)**:
  - Channels already owned by your bot or mapped in `.env` are automatically reused (or renamed in-place via `--rename-legacy-prefix`, preserving exact `C0...` Channel IDs and message history).
  - Pre-existing foreign human channels — or identifiers reserved in Slack's namespace by installed app/bot handles such as `@vercel`, `@coderabbit`, or `@betterstack` returning `name_taken` — automatically isolate to `#<repo>-<channel>` under `prefix-conflict` (default) without crashing or overwriting human topics.

## 9 Auto-Mounted Inbound Bridge Providers & $0 Free-Plan Fallbacks

| Endpoint / Provider | Verification & Free-Tier Support |
| :--- | :--- |
| `POST /api/webhooks/slack-bridge/github` | Verifies `x-hub-signature-256`; routes PRs, Issues, Releases, CodeRabbit, CodeQL, Dependabot, and **`$0` Hobby Vercel `deployment_status`** events. |
| `POST /api/webhooks/slack-bridge/vercel` | Verifies `x-vercel-signature` (Pro/Team account webhooks). |
| `POST /api/webhooks/slack-bridge/sentry` | Verifies `sentry-hook-signature` (issue alerts & regressions). |
| `POST /api/webhooks/slack-bridge/betterstack` | Verifies bearer/shared secret & `x-eggy-slack-timestamp` (`±300s` anti-replay). |
| `POST /api/webhooks/slack-bridge/resend` | Verifies Svix HMAC (`svix-id`, `svix-timestamp`, `svix-signature`). |
| `POST /api/webhooks/slack-bridge/posthog` | Verifies `EGGY_SLACK_BRIDGE_SECRET` with Zero-PII payload scrubbing. |
| `POST /api/webhooks/slack-bridge/axiom` | Verifies `EGGY_SLACK_BRIDGE_SECRET` (or use the built-in `$0` Free native Slack Incoming Webhook enabled by `incoming-webhook` in the manifest for `#observability`). |
| `POST /api/webhooks/slack-bridge/cloudflare` | Verifies `cf-webhook-auth` / `EGGY_SLACK_BRIDGE_SECRET` for WAF/SSL/DNS alerts. |
| `POST /api/webhooks/slack-bridge/generic` | Verifies `EGGY_SLACK_BRIDGE_SECRET` + replay window for custom providers. |
| `GET /api/slack/status` & `POST /api/cron/integrations-watchdog` | Public non-secret readiness summary (`configuredChannelCount`) and fail-closed (`CRON_SECRET`) watchdog escalation. |

## All `eggy slack` Flags (28 Options)

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--prefix <slug>` | Clean unprefixed | Optional channel prefix (default creates clean unprefixed `#github`, `#ci`, ...). |
| `--no-prefix` | `true` | Explicitly force clean unprefixed channel names (default). |
| `--on-conflict <policy>` | `prefix-conflict` | Foreign channel collision policy: `prefix-conflict`, `reuse`, or `prefix-all`. |
| `--rename-legacy-prefix` | `false` | In-place rename own legacy `#<repo>-*` channels to clean unprefixed names preserving Channel IDs. |
| `--preset <full\|compact>` | `full` | Channel topology: `full` (24 channels) or `compact` (8 channels). |
| `--app-name <name>` | `<Repo> Ops` | Slack App display name inside the generated manifest. |
| `--app-domain <domain>` | — | Production app domain for webhook bridge URLs (e.g., `api.acme.io`). |
| `--domain <domain>` | — | Alias for `--app-domain`. |
| `--owner-email <email>` | — | Workspace Owner/Founder email for Slack user resolution. |
| `--owner-user-id <U...>` | — | Explicit Slack Owner/Founder user ID override. |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override (inferred from `origin`). |
| `--main-branch <name>` | `main` | Release branch for workflow notifications. |
| `--all-stages` | `false` | Write clean Slack envs to `.env`, `.env.dev`, `.env.stg`, `.env.hot`, and `.env.prod` (`0600`). |
| `--private` | `false` | Create all provisioned channels as private channels. |
| `--setup-local` | `false` | Install local AGY (and Tern when detected) Zero-PII Slack bridges. |
| `--with-tern` | `false` | Include Tern Luau plugin when `--setup-local` is enabled. |
| `--test-ping` | `false` | Send an `[OK]` verification ping to every provisioned Slack channel. |
| `--scaffold-only` | `false` | Write Slack manifest, runtime, routes, workflow, and guide without calling Slack APIs. |
| `--no-scaffold` | `false` | Provision remote Slack channels and secrets without writing repository files. |
| `--no-mount-routes` | `false` | Skip auto-mounting Next.js App Router API routes. |
| `--no-sync-secrets` | `false` | Skip syncing `SLACK_*` secrets to GitHub Actions via `gh secret set`. |
| `--no-sync-vercel` | `false` | Skip syncing private Sensitive (`type: "sensitive"`) Slack env vars to Vercel. |
| `--no-sync-webhooks` | `false` | Skip auto-registering GitHub, Resend, and Vercel outbound webhooks. |
| `--no-browser` | `false` | Skip auto-opening `api.slack.com/apps?new_app=1` when `SLACK_BOT_TOKEN` is missing. |
| `--dry-run` | `false` | Preview full Slack scaffolding and channel plan without writing files or calling APIs. |
| `-y, --yes` | `false` | Non-interactive mode accepting defaults (falls back to `scaffold-only` if no token is present). |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

## Opt-In Usage During `eggy create`

`eggy create` does **not** run `eggy slack` by default (and **Team ChatOps Alerts** is unchecked by default on [Eggy Studio `/create`](https://eggy.sh/create)). Pass `--slack` (or `--messaging-provider slack`) whenever you want Slack Operations Hub scaffolded and provisioned immediately during project creation:

```sh
SLACK_BOT_TOKEN=xoxb-... npx @eggysh/cli@latest create my-saas-app --domain acme.io --slack
```

## Examples

```sh
eggy slack
SLACK_BOT_TOKEN=xoxb-... eggy slack --test-ping --all-stages
eggy slack --preset compact --scaffold-only
SLACK_BOT_TOKEN=xoxb-... eggy slack --on-conflict prefix-conflict --app-domain api.acme.io
```

See also [Automated Provisioning](/guides/provisioning#8-turnkey-slack-operations-hub-provisioning-eggy-slack), [`eggy create`](/cli/setup#eggy-create), [`eggy vercel`](/cli/vercel), and [`eggy coolify`](/cli/coolify).
