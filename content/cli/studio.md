---
title: "Eggy Studio Cloud CLI"
description: "Complete CLI reference and all flags for all 11 Eggy Studio Cloud parity commands: spaces, org, team, repo, graph, integrations, config, monitoring, audit, notifications, and chat."
slug: "/cli/studio"
order: 17
---

# Eggy Studio Cloud CLI

Every workspace, governance, Vault, observability, and audit capability inside [Eggy Studio](https://eggy.sh) is available directly from your terminal once authenticated via [`eggy login`](/cli/account#eggy-login).

## `eggy spaces`

**Alias:** `workspaces`

```sh
eggy spaces [options]
```

Inspects your GitHub-style 2-level **Repository Owner (Personal / Team) -> Repository** workspace hierarchy and active repository context synchronized with Eggy Studio (`/spaces`).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds (`250`–`120000`). |
| `--json` | `false` | Output structured JSON hierarchy. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy org`

**Aliases:** `orgs`, `organization`

```sh
eggy org [status] [options]
```

Inspects **Self-Hosted Eggy Instance Organization** metadata (resolved automatically when self-hosting Eggy at `eggy.<companyname>.com -> companyname`). Top-level Organizations do not exist on Eggy Cloud; use `eggy team` and `eggy repo` to manage Personal & Team/Organization repository owners.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--url <origin>` | Stored session origin | Eggy API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy team`

**Alias:** `teams`

```sh
eggy team <list|create|rename|invite|join|members|add-member|remove-member|delete|sync-github> [options]
```

Manages Personal & Team / GitHub Organization Repository Owners, single-use team invites, collaborators, and GitHub Organization synchronization.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--team <id>` | — | Target team / owner ID. |
| `--name <text>` | — | Team display name (for `create` / `rename`). |
| `--slug <slug>` | — | Optional owner slug (for `create`). |
| `--desc <text>` | — | Optional team description. |
| `--repo <repo-name>` | — | Optional starter repository name (for `create`). |
| `--role <role>` | `member` | Team role: `owner`, `admin`, `maintainer`, or `member`. |
| `--code <invite-code>` | — | Single-use team invite code (for `join`). |
| `--user <id-or-handle>` | — | Target user ID, `@username`, or email (for `add-member` / `remove-member`). |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy repo`

**Aliases:** `repos`, `repository`

```sh
eggy repo <list|active|select|add|move|remove> [repo-id-or-slug] [options]
```

Manages Repositories (`<owner>/<repo>`) across Personal & Team Repository Owners and switches your active Eggy Studio repository context.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--team <id>` | — | Repository owner / team ID (for `add` or `move` target). |
| `--repo <id-or-slug>` | — | Target repository ID or `owner/name`. |
| `--owner <login>` | — | GitHub owner login override (for `add`). |
| `--name <repo-name>` | — | Repository name (for `add`). |
| `--project-type <type>` | `fullstack` | Project type preset. |
| `--private` | `false` | Mark added repository metadata as private. |
| `--offline` | `false` | Inspect local `.github/eggy.json` without calling Eggy Cloud. |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy graph`

**Alias:** `git-graph`

```sh
eggy graph [options]
```

Renders the governed multi-lane Git Branch Graph (`main`, `dev`, `release/v*`, `hotfix`, and `<type>/*` work branches) in your terminal from local Git or Eggy Cloud (`/git-graph`).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--repo <id-or-slug>` | Active repo | Repository ID or `owner/repo` for cloud Git Graph query. |
| `--limit <n>` | `20` | Maximum commit rows to render. |
| `--cloud` | `false` | Fetch branch graph from Eggy Cloud (`/platform/git-graph`) instead of local Git. |
| `--gui`, `--visual` | `false` | Request interactive SVG swimlane GUI (emits Eggy Desktop App availability notice). |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON graph. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy integrations`

**Alias:** `integration`

```sh
eggy integrations <list|status|connect|disconnect|sync-vercel> [provider-id] [options]
```

Inspects and manages your 12-category, 73-provider 3rd-Party Integrations Hub (`/integrations`) and encrypted 1-click Vercel environment synchronization. **Secrets are read strictly from environment variables** (`EGGY_INTEGRATION_SECRET` or `--env-var <NAME>`) — never pass raw API keys on CLI `argv`.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--provider <id>` | Positional `[provider-id]` | Integration provider ID (e.g., `vercel`, `supabase`, `resend`, `sentry`, `upstash-redis`). |
| `--env-var <NAME>` | Provider default | Environment variable name holding the secret token to connect. |
| `--project <id-or-name>` | — | Target Vercel project ID or name (for `sync-vercel`). |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy config`

**Aliases:** `cfg`, `policy`

```sh
eggy config <show|validate|simulate|export|sync> [options]
```

Inspects, validates, simulates, exports, and synchronizes repository governance (`.github/eggy.json` & `.github/eggy-token-policy.json`) and runs the PR / OIDC Policy Simulator (`/config`).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--head <branch>` | — | Source head branch for `simulate` (e.g., `feat/user-auth` or `release/v0.2.0`). |
| `--base <branch>` | — | Target base branch for `simulate` (e.g., `dev`, `main`, or `hotfix`). |
| `--title <pr-title>` | — | Pull Request title for `simulate` (e.g., `"feat: user auth"`). |
| `--repo <id>` | Active repo | Cloud repository ID for `sync`. |
| `--push` | `false` | Push local `.github/eggy.json` to Eggy Cloud during `sync`. |
| `--gui`, `--chart` | `false` | Request interactive Radar Posture Chart GUI (emits Eggy Desktop App notice). |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy monitoring`

**Alias:** `monit`

```sh
eggy monitoring <status|test> [options]
```

Inspects Sentry + OpenTelemetry + `/api/health` observability readiness or triggers a live synthetic telemetry probe (`/monitoring`).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy audit`

**Aliases:** `audits`, `logs`

```sh
eggy audit [list] [options]
```

Inspects signed GitHub App webhook deliveries and ephemeral OIDC token-minting security audit logs (`/audit`).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--limit <n>` | `20` | Maximum audit entries to display. |
| `--kind <all\|webhooks\|tokens>` | `all` | Filter audit stream by event kind. |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON audit snapshot. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy notifications`

**Alias:** `notif`

```sh
eggy notifications <list|read|test|preferences|browser-push|tray> [options]
```

Inspects real-time Notification Center alerts, marks notifications read, dispatches test notifications, or configures delivery preferences.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--unread` | `false` | Show unread notifications only. |
| `--category <cat>` | `all` | Filter by category: `all`, `security`, `gitops`, `release`, `billing`, `system`. |
| `--id <notif-id>` | — | Notification ID to mark read (omit with `--all` to mark all read). |
| `--all` | `false` | Mark all notifications as read. |
| `--in-app <on\|off>` | — | Toggle In-App Notification Center preference. |
| `--email <on\|off>` | — | Toggle Transactional Email alert preference. |
| `--desktop-toast <on\|off>` | — | Toggle Desktop OS toast preference. |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy chat`

**Aliases:** `ai`, `assistant`

```sh
eggy chat [prompt] [options]
```

Inspects Eggy AI Assistant model catalog and readiness (interactive streaming AI Chat and autonomous coding agent execution run inside Eggy Desktop App).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--model <id>` | — | Model ID (`gemini-3.1-pro`, `gemini-3-flash`, `claude-opus-4-6`, `claude-sonnet-4-6`, `gpt-5.4`). |
| `--thinking <level>` | `high` | Thinking level (`low`, `medium`, `high`, `max`). |
| `--json` | `false` | Output structured JSON metadata. |
| `-h, --help` | `false` | Show command help. |
