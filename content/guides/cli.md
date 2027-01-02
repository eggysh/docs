---
title: "Eggy CLI Overview & Master Index"
description: "Complete architecture and master 40-command index for @eggysh/cli with global options, automation flags, and direct links to every command and flag reference."
slug: "/guides/cli"
order: 9
---

# Eggy CLI Reference

`@eggysh/cli` is a **zero-runtime-dependency Node 24+ CLI** providing end-to-end local and cloud automation for GitHub repository creation, brownfield adoption, strict GitFlow delivery, Dependabot pool management, SemVer releases, Vercel, Coolify v4, & Slack Operations Hub provisioning, and full Eggy Studio Cloud parity.

## Installation & Quick Invocation

Run directly via `npx` (always pin `@latest` to avoid stale caches) or install globally:

```sh
# Zero-install execution
npx @eggysh/cli@latest --help

# Global install with pnpm
pnpm add -g @eggysh/cli
eggy version --doctor
```

## Global Options

| Flag | Short | Description |
| :--- | :--- | :--- |
| **`--cwd <dir>`** | `-C` | Run as if started in `<dir>`. Works before or after the subcommand. |
| **`--help`** | `-h` | Display detailed help, workflow steps, options, and examples for root or any specific command. |
| **`--version`** | `-v` | Display the installed `@eggysh/cli` SemVer version. |

## Universal Automation & Safety Conventions

- **Non-Interactive CI Mode**: Pass `-y` or `--yes` to accept defaults for unspecified prompts so every workflow runs deterministically in scripts and CI.
- **Zero-Mutation Preview**: Pass `--dry-run` to validate inputs, branch governance, SemVer calculations, or infrastructure plans locally without mutating Git refs or calling destructive APIs.
- **Machine-Readable Output**: Pass `--json` to emit structured JSON payloads for scripting, IDE extensions, and AI coding agents.
- **Typo-Tolerant Command Suggestions**: Bounded Levenshtein matching suggests the closest valid command if you mistype a command or help topic.
- **Idempotent Task Provisioning & Default Release Freeze**: Never create branches manually with `git checkout -b` or `git switch -c`. Running `eggy task` idempotently creates or reuses the 1:1 GitHub Issue and checks out `<type>/<slug>` from `origin/dev`. Ephemeral `release/*` and `hotfix/v*` lanes strictly accept non-breaking `fix/*` branches only, newer `dev` commits stay frozen out of active releases by default, and merged topic branches are automatically pruned so idle local clones keep only standing `main` and `dev` branches.
- **Secure Local Credentials**: Eggy SaaS Cloud sessions live at `~/.config/eggy/credentials.json` with 0600 permissions inside a 0700 directory; secrets for integrations and passwords are read strictly from environment variables.

## Master 40-Command Index

All 40 canonical Eggy CLI subcommands (plus the `eggy dependabot` alias row for [`eggy deps`](/cli/deps)):

### Setup & Governance Adoption

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy create`** | `new`, `scaffold` | Create, protect, harden, and scaffold a new GitHub repository with 135+ options | [`eggy create`](/cli/setup#eggy-create) |
| **`eggy clone`** | `checkout-repo` | Clone an Eggy repository, check out `feat/init-feat`, activate hooks, & bootstrap `.env` | [`eggy clone`](/cli/setup#eggy-clone) |
| **`eggy init`** | `adopt` | Adopt any existing brownfield or polyglot repository | [`eggy init`](/cli/setup#eggy-init) |

### Daily Governed Delivery

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy task`** | `branch`, `issue` | Create or reuse 1:1 Issue & work branch from `dev` (or non-breaking `fix/*` on release/hotfix) | [`eggy task`](/cli/delivery#eggy-task) |
| **`eggy commit`** | `ci-local`, `checkpoint` | Sync remote/local base, run uncommitted checks, scan staged files, & commit locally | [`eggy commit`](/cli/delivery#eggy-commit) |
| **`eggy push`** | `pr`, `ship` | Run commit checks, push, open Draft PR, gate CI/Codecov & Universal Multi-Reviewer, & squash-merge | [`eggy push`](/cli/delivery#eggy-push) |
| **`eggy status`** | `st`, `info` | Show active branch, linked Issue, dev queue lock state, ahead/behind delta, & next SemVer tag | [`eggy status`](/cli/delivery#eggy-status) |
| **`eggy watch`** | — | Stream zero-token PR CI checks & 3-signal Universal Multi-Reviewer gates until merged or blocked | [`eggy watch`](/cli/delivery#eggy-watch) |
| **`eggy sync`** | `pull` | Fetch-first zero-stash sync, prune remotes & merged branches, sweep redundant stashes, & carry WIP | [`eggy sync`](/cli/delivery#eggy-sync) |
| **`eggy stash`** | `stashes` | Inspect, clean 100%-redundant stashes, apply/pop/drop, or promote to a governed Issue & branch | [`eggy stash`](/cli/delivery#eggy-stash) |
| **`eggy deps`** | — | Inspect, initialize, pool, check, rebase, & promote Dependabot pool PRs into `dev` | [`eggy deps`](/cli/deps#promote) |
| **`eggy dependabot`** | — | Canonical Dependabot pool alias supporting identical 2-stage pool & promotion workflows | [`eggy dependabot`](/cli/dependabot#promote) |

### Staging, Production & Recovery

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy release`** | `rel`, `stage`, `staging` | Calculate SemVer, confirm repo+version, cut linked `release/v<ver>` for Staging, & gate checks | [`eggy release`](/cli/release#eggy-release) |
| **`eggy production`** | `prod`, `promote` | Merge `release/v<ver>` or `hotfix/v<ver>` into `main` via Signed Merge Commit, Cloud-Signed Tag/Release, & CD | [`eggy production`](/cli/release#eggy-production) |
| **`eggy hotfix`** | `hf` | Cut `hotfix/v<ver>` from `main`, open `fix:` Issue, & check out `fix/<slug>` | [`eggy hotfix`](/cli/release#eggy-hotfix) |
| **`eggy rollback`** | `undo` | Prepare an auditable signed monotonic patch revert without deleting tags | [`eggy rollback`](/cli/release#eggy-rollback) |

### Cloud, Self-Hosted, ChatOps, & NPM OIDC Provisioning

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy vercel`** | `serverless` | Link Vercel Serverless project, wire Supabase/Neon + NestJS suite + 3rd-party APIs, & sync envs | [`eggy vercel`](/cli/vercel) |
| **`eggy coolify`** | `self-host`, `selfhost`, `vps` | Provision & harden a self-hosted Coolify v4 VPS over Ed25519 SSH with Tailscale, Resend, & R2 | [`eggy coolify`](/cli/coolify) |
| **`eggy slack`** | `chatops`, `slack-ops` | Provision Zero-PII 24-channel Slack Operations Hub, Smart Collision Guard, 9 webhook bridges, & private secret sync | [`eggy slack`](/cli/slack) |
| **`eggy npm`** | `npmjs`, `trust-npm` | Configure 1-time tokenless `npmjs.com` OIDC Trusted Publishing | [`eggy npm`](/cli/npm) |

### Eggy Studio Workspaces, Graph, Config & Observability

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy spaces`** | `workspaces` | Inspect 2-level Repository Owner to Repository hierarchy & active context | [`eggy spaces`](/cli/studio#eggy-spaces) |
| **`eggy org`** | `orgs`, `organization` | Inspect Self-Hosted Eggy Instance Organization metadata | [`eggy org`](/cli/studio#eggy-org) |
| **`eggy team`** | `teams` | Manage Personal & Team owners, invites, members, & GitHub sync | [`eggy team`](/cli/studio#eggy-team) |
| **`eggy repo`** | `repos`, `repository` | Manage connected repositories & switch active repo | [`eggy repo`](/cli/studio#eggy-repo) |
| **`eggy graph`** | `git-graph` | Render multi-lane Git Branch Graph from local Git or Eggy Cloud | [`eggy graph`](/cli/studio#eggy-graph) |
| **`eggy integrations`** | `integration` | Manage 12-category 3rd-Party Integrations Hub & Vercel env sync | [`eggy integrations`](/cli/studio#eggy-integrations) |
| **`eggy config`** | `cfg`, `policy` | Inspect, validate, simulate PR/OIDC policies, export, or sync `.github/eggy.json` | [`eggy config`](/cli/studio#eggy-config) |
| **`eggy monitoring`** | `monit` | Inspect Sentry/OpenTelemetry health readiness or trigger a synthetic telemetry test probe | [`eggy monitoring`](/cli/studio#eggy-monitoring) |
| **`eggy audit`** | `audits`, `logs` | Inspect signed GitHub Webhook deliveries & OIDC Token Minting security audit logs | [`eggy audit`](/cli/studio#eggy-audit) |
| **`eggy notifications`** | `notif` | Inspect Notification Center alerts, mark read, dispatch test, or toggle channel preferences | [`eggy notifications`](/cli/studio#eggy-notifications) |
| **`eggy chat`** | `ai`, `assistant` | Inspect Eggy AI Assistant model catalog & thinking levels | [`eggy chat`](/cli/studio#eggy-chat) |

### Account, Profile, Billing, Daemon & Reference

| Command | Aliases | Summary | Full Flags Reference |
| :--- | :--- | :--- | :--- |
| **`eggy login`** | `auth`, `signin` | Sign in to Eggy SaaS Cloud via OAuth 2.0 Device Code flow | [`eggy login`](/cli/account#eggy-login) |
| **`eggy whoami`** | `me` | Show active Eggy SaaS Cloud identity, workspace tier, and connected API origin | [`eggy whoami`](/cli/account#eggy-whoami) |
| **`eggy logout`** | `signout` | Revoke active Eggy SaaS Cloud session and delete local credentials | [`eggy logout`](/cli/account#eggy-logout) |
| **`eggy profile`** | `account` | Manage Profile, 14 Social OAuth, Passkeys, 2FA MFA, Phone OTP, `@eggyshbot`, & password | [`eggy profile`](/cli/account#eggy-profile) |
| **`eggy billing`** | `plan` | Inspect workspace subscription tier, seat entitlements, or generate billing upgrade URL | [`eggy billing`](/cli/account#eggy-billing) |
| **`eggy device`** | `devices` | List or revoke authorized Eggy CLI & Desktop workstation device sessions | [`eggy device`](/cli/account#eggy-device) |
| **`eggy daemon`** | — | Manage optional local loopback IPC daemon & registered workspaces | [`eggy daemon`](/cli/account#eggy-daemon) |
| **`eggy version`** | `doctor` | Show CLI SemVer version or offline Node 24, Git, GitHub CLI, & workspace diagnostics | [`eggy version`](/cli/account#eggy-version) |
| **`eggy help`** | — | Show topic help, consolidated manual, or machine-readable JSON catalog | [`eggy help`](/cli/account#eggy-help) |
| **`eggy man`** | `manual` | Open the Eggy CLI manual page in man, plain, or raw format | [`eggy man`](/cli/account#eggy-man) |

Learn how CI automation pairs with `@eggysh/cli` in [Eggy GitOps Marketplace Action](/guides/gitops).
