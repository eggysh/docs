---
title: "Eggy CLI Overview & Master Index"
description: "Complete architecture and master 37-command index for @eggysh/cli with global options, automation flags, and direct links to every command and flag reference."
slug: "/guides/cli"
order: 9
---

# Eggy CLI Reference (`@eggysh/cli`)

`@eggysh/cli` (`eggy`) is a **zero-runtime-dependency Node 24+ CLI** providing end-to-end local and cloud automation for GitHub repository creation, brownfield adoption, strict GitFlow delivery, Dependabot pool management, SemVer releases, Vercel & Coolify v4 provisioning, and full Eggy Studio Cloud parity.

## Installation & Quick Invocation

Run directly via `npx` (always pin `@^0.1.0` or `@latest` to avoid stale caches) or install globally:

```sh
# Zero-install execution
npx @eggysh/cli@latest --help

# Global install with pnpm
pnpm add -g @eggysh/cli
eggy version --doctor
```

## Global Options (Supported Across Commands)

| Flag | Short | Description |
| :--- | :--- | :--- |
| **`--cwd <dir>`** | `-C` | Run as if started in `<dir>` (identical to `git -C <dir>`). Works before or after the subcommand. |
| **`--help`** | `-h` | Display detailed help, workflow steps, options, and examples for root or any specific command. |
| **`--version`** | `-v` | Display the installed `@eggysh/cli` SemVer version. |

## Universal Automation & Safety Conventions

- **Non-Interactive CI Mode (`-y, --yes`)**: Accepts default values for unspecified prompts so every workflow runs deterministically in scripts and CI.
- **Zero-Mutation Preview (`--dry-run`)**: Validates inputs, branch governance, SemVer calculations, or infrastructure plans locally without mutating Git refs or calling destructive APIs.
- **Machine-Readable Output (`--json`)**: Emits structured JSON payloads for scripting, IDE extensions, and AI coding agents (including `eggy help --json` and `eggy version --verbose --json`).
- **Typo-Tolerant Command Suggestions**: Bounded Levenshtein matching suggests the closest valid command if you mistype a command or help topic.
- **Idempotent `eggy task` Provisioning, Strict `release/*` / `hotfix/v*` `fix/*`-Only Rule, & Default Release Freeze**: Never create branches manually with `git checkout -b` or `git switch -c`. Running `eggy task <type> "<title>"` idempotently creates (or reuses) the 1:1 GitHub Issue `<type>: <title>` immediately and creates-or-checks-out `<type>/<slug>` from `origin/dev` — even when executed while checked out on `release/*`, `hotfix/v*`, `main`, or `dev`. Ephemeral `release/*` and `hotfix/v*` lanes strictly accept non-breaking `fix/*` branches only (`eggy task fix "<bug>" --release` or `eggy hotfix "<bug>"`), newer `dev` commits are strictly excluded from active `release/v*` / `hotfix/v*` by default until `eggy production` + `main -> dev` sync complete (use `--resume` to advance a frozen Draft `release/v*`, or `[NOT RECOMMENDED]` `--sync-dev` on `release/v*` only — strictly forbidden on `hotfix/v*` — and `--cherry-pick <fix-sha>` on `release/v*` or `hotfix/v*` for non-breaking `fix` commits only), and merged topic branches are automatically pruned so idle local clones keep only standing `main` and `dev` branches.
- **Secure Local Credentials**: Eggy SaaS Cloud sessions live at `~/.config/eggy/credentials.json` (`0600` permissions inside `0700` directory); secrets for integrations and passwords are read strictly from environment variables and never accepted as raw CLI arguments.

## Master 37-Command Index

### Setup & Governance Adoption

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy create`** | `new`, `scaffold` | Create, protect, harden, and scaffold a new GitHub repository with 135+ options | [`eggy create`](/cli/setup#eggy-create) |
| **`eggy clone`** | `checkout-repo` | Clone an Eggy repository, check out `feat/init-feat`, activate hooks, & bootstrap `0600` `.env` | [`eggy clone`](/cli/setup#eggy-clone) |
| **`eggy init`** | `adopt` | Adopt any existing brownfield or polyglot repo (Node, Go, Rust, Python, JVM, .NET, Ruby, PHP) | [`eggy init`](/cli/setup#eggy-init) |

### Daily Governed Delivery

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy task`** | `branch`, `issue` | Idempotently create/reuse 1:1 Issue `<type>[(<scope>)]: <title>` & create-or-checkout `<type>/<slug>` from `dev` (`--release`/`--hotfix` strictly for non-breaking `fix/*` only) | [`eggy task`](/cli/delivery#eggy-task) |
| **`eggy commit`** | `ci-local`, `checkpoint` | Sync remote/local base, run fast uncommitted checks (`--check`), scan staged files, & commit locally | [`eggy commit`](/cli/delivery#eggy-commit) |
| **`eggy push`** | `pr`, `ship` | Run `eggy commit`, push, open Draft PR, gate CI/Codecov & CodeRabbit (or `--async`), & squash-merge | [`eggy push`](/cli/delivery#eggy-push) |
| **`eggy status`** | `st`, `info` | Show active branch, linked Issue, dev queue lock state, ahead/behind delta, & next SemVer tag | [`eggy status`](/cli/delivery#eggy-status) |
| **`eggy sync`** | `pull` | Fetch-first zero-stash sync, prune remotes & merged branches, sweep redundant stashes, & carry WIP | [`eggy sync`](/cli/delivery#eggy-sync) |
| **`eggy stash`** | `stashes` | Inspect (`list`/`show`), clean 100%-redundant stashes (`clean`), `apply`/`pop`/`drop`, or promote to governed Issue+branch (`branch`) | [`eggy stash`](/cli/delivery#eggy-stash) |
| **`eggy deps`** | `dependabot` | Inspect (`status`), provision (`init-pool`), `rebase`, & `promote` Dependabot pool PRs into `dev` | [`eggy deps`](/cli/deps#promote) / [`eggy dependabot`](/cli/dependabot#promote) |

### Staging, Production & Recovery

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy release`** | `rel`, `stage`, `staging` | Calculate SemVer, confirm repo+version, cut linked `release/v<ver>` -> Staging (`stg`), & gate checks | [`eggy release`](/cli/release#eggy-release) |
| **`eggy production`** | `prod`, `promote` | Merge `release/v<ver>` (or `hotfix/v<ver>`) -> `main` via Signed Merge Commit, Cloud-Signed Tag/Release, & CD | [`eggy production`](/cli/release#eggy-production) |
| **`eggy hotfix`** | `hf` | Cut `hotfix/v<ver>` from `main`, open Issue `fix: <bug>`, & check out `fix/<slug>` (`fix/*` only) | [`eggy hotfix`](/cli/release#eggy-hotfix) |
| **`eggy rollback`** | `undo` | Prepare an auditable signed monotonic patch revert (`fix/rollback-<tag>`) without deleting tags | [`eggy rollback`](/cli/release#eggy-rollback) |

### Cloud, Self-Hosted, & NPM OIDC Provisioning

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy vercel`** | `serverless` | Link Vercel Serverless project, wire Supabase/Neon + NestJS suite + 3rd-party APIs, & sync envs | [`eggy vercel`](/cli/vercel) |
| **`eggy coolify`** | `self-host`, `selfhost`, `vps` | Provision & harden a self-hosted Coolify v4 VPS over Ed25519 SSH with Tailscale, Resend, & R2 | [`eggy coolify`](/cli/coolify) |
| **`eggy npm`** | `npmjs`, `trust-npm` | Configure 1-time tokenless `npmjs.com` OIDC Trusted Publishing (`trust`, `status`, `approve`) | [`eggy npm`](/cli/npm) |

### Eggy Studio Workspaces, Graph, Config & Observability

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy spaces`** | `workspaces` | Inspect 2-level Repository Owner (Personal / Team) -> Repository hierarchy & active context | [`eggy spaces`](/cli/studio#eggy-spaces) |
| **`eggy org`** | `orgs`, `organization` | Inspect Self-Hosted Eggy Instance Organization metadata (`eggy.<company>.com`) | [`eggy org`](/cli/studio#eggy-org) |
| **`eggy team`** | `teams` | Manage Personal & Team owners (`list`, `create`, `rename`, `invite`, `join`, `members`, `delete`, `sync-github`) | [`eggy team`](/cli/studio#eggy-team) |
| **`eggy repo`** | `repos`, `repository` | Manage Repositories (`list`, `active`, `select`, `add`, `move`, `remove`) & switch active repo | [`eggy repo`](/cli/studio#eggy-repo) |
| **`eggy graph`** | `git-graph` | Render multi-lane Git Branch Graph from local Git or Eggy Cloud (`--cloud`, `--limit`, `--gui`) | [`eggy graph`](/cli/studio#eggy-graph) |
| **`eggy integrations`** | `integration` | Manage 12-category 3rd-Party Integrations Hub (`list`, `status`, `connect`, `disconnect`, `sync-vercel`) | [`eggy integrations`](/cli/studio#eggy-integrations) |
| **`eggy config`** | `cfg`, `policy` | Inspect, `validate`, `simulate` PR/OIDC policies, `export`, or `sync` `.github/eggy.json` | [`eggy config`](/cli/studio#eggy-config) |
| **`eggy monitoring`** | `monit` | Inspect Sentry/OpenTelemetry health readiness or trigger a synthetic telemetry test probe | [`eggy monitoring`](/cli/studio#eggy-monitoring) |
| **`eggy audit`** | `audits`, `logs` | Inspect signed GitHub Webhook deliveries & OIDC Token Minting security audit logs | [`eggy audit`](/cli/studio#eggy-audit) |
| **`eggy notifications`** | `notif` | Inspect Notification Center alerts, mark read, dispatch test, or toggle channel preferences | [`eggy notifications`](/cli/studio#eggy-notifications) |
| **`eggy chat`** | `ai`, `assistant` | Inspect Eggy AI Assistant model catalog (`gemini`, `claude`, `gpt-5.4`) & thinking levels | [`eggy chat`](/cli/studio#eggy-chat) |

### Account, Profile, Billing, Daemon & Reference

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy login`** | `auth`, `signin` | Sign in to Eggy SaaS Cloud (`https://eggy.sh`) via OAuth 2.0 Device Code flow | [`eggy login`](/cli/account#eggy-login) |
| **`eggy whoami`** | `me` | Show active Eggy SaaS Cloud identity, workspace tier, and connected API origin | [`eggy whoami`](/cli/account#eggy-whoami) |
| **`eggy logout`** | `signout` | Revoke active Eggy SaaS Cloud session and delete local `0600` credentials | [`eggy logout`](/cli/account#eggy-logout) |
| **`eggy profile`** | `account` | Manage Profile, 14 Social OAuth, Passkeys, 2FA MFA, Phone OTP, `@eggyshbot`, & password | [`eggy profile`](/cli/account#eggy-profile) |
| **`eggy billing`** | `plan` | Inspect workspace subscription tier, seat entitlements, or generate billing upgrade URL | [`eggy billing`](/cli/account#eggy-billing) |
| **`eggy device`** | `devices` | List or revoke authorized Eggy CLI & Desktop workstation device sessions | [`eggy device`](/cli/account#eggy-device) |
| **`eggy daemon`** | — | Manage optional local `127.0.0.1` IPC daemon (`start`, `stop`, `status`, `list`, `register`, `unregister`, `run`) | [`eggy daemon`](/cli/account#eggy-daemon) |
| **`eggy version`** | `doctor` | Show CLI SemVer version or offline Node 24/Git/`gh`/workspace diagnostics | [`eggy version`](/cli/account#eggy-version) |
| **`eggy help`** | — | Show topic help, consolidated manual (`--all`), or machine-readable JSON catalog (`--json`) | [`eggy help`](/cli/account#eggy-help) |
| **`eggy man`** | `manual` | Open the Eggy CLI manual page (`eggy.1`) via `man`, `--plain`, or `--raw` | [`eggy man`](/cli/account#eggy-man) |

Learn how CI automation pairs with `@eggysh/cli` in [Eggy GitOps Marketplace Action (`@eggysh/gitops`)](/guides/gitops).
