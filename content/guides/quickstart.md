---
title: "Quickstart"
description: "Create a governed, signed, production-ready repository visually on Eggy Studio or via npx @eggysh/cli, bootstrap local development, and ship your first release."
slug: "/guides/quickstart"
order: 1
---

# Quickstart

Launch a fully protected, cryptographically verified, production-ready repository in under two minutes either visually in [Eggy Studio](https://eggy.sh/create) or directly from your terminal with `@eggysh/cli`.

## Prerequisites

Verify your local toolchain meets Eggy's zero-dependency Node 24 requirements before creating or cloning a project:

| Tool | Required Version | Purpose |
| :--- | :--- | :--- |
| **Node.js** | `>= 24.0.0` | Runs `@eggysh/cli`, `@eggysh/core`, and `@eggysh/gitops` natively with built-in TypeScript stripping and zero npm runtime dependencies. |
| **Git** | `>= 2.38` | Manages local work branches, `.githooks/*` safety guards, and remote-first synchronization. |
| **GitHub CLI (`gh`)** | Latest authenticated | Authenticates repository creation, branch rulesets, and `gh secret set` CI secret syncing. |
| **pnpm** | `>= 10.x` | Mandatory package manager for scaffolded JavaScript/TypeScript repositories (`package-lock.json` and `yarn.lock` are rejected by verifiers). |

Run the built-in offline toolchain diagnostic at any time:

```sh
npx @eggysh/cli version --doctor
```

## Path A: Visual Builder on Eggy Studio (`/create`)

1. Open [Eggy Studio Create](https://eggy.sh/create) and choose your project architecture (`fullstack`, `frontend`, `backend`, `mobile`, `desktop`, `cli`, `npm-library`, `docker`, `github-app`, `github-action`, or `custom` polyglot).
2. Configure your `shadcn/ui` preset (`b44FiwNyC` by default), databases (`Supabase`, `Neon`, `MongoDB Atlas`, `Redis`), deployment target (`Vercel`, `Coolify v4`, or `NestJS Mau`), custom domain, authentication, notifications, and 3rd-party stack.
3. Click **Create Repository** directly in the browser, or copy the generated 9-character Base62 **Eggy Preset-Token** (`--eggy-preset e...`) to run locally.
4. Clone your newly created repository and auto-bootstrap your local workspace:

```sh
npx @eggysh/cli clone <owner>/<repo>
```

`eggy clone` automatically clones the repository, configures `dev` tracking `origin/dev`, checks out the Day-0 feature branch `feat/init-feat`, binds the open `feat: init feat` GitHub Issue, activates trusted `.githooks/*`, excludes `.env` / `.env.local` in `.git/info/exclude`, generates a `0600` `.env` file populated with fresh cryptographic secrets from `.env.example`, and runs `pnpm install`.

## Path B: One-Command CLI Bootstrap (`eggy create`)

Create a governed repository directly from your terminal with an Eggy Preset-Token or explicit flags:

```sh
npx @eggysh/cli create my-app --eggy-preset e09m --yes
```

Or specify your exact architecture inline (see all 135+ flags in [`eggy create`](/cli/setup#eggy-create)):

```sh
npx @eggysh/cli create my-org/my-saas \
  --project-type fullstack \
  --domain acme.io \
  --backend-db-provider supabase \
  --deployment vercel \
  --yes
```

## What Every Created Project Ships With on Day-0

Every repository created by Eggy completes a hardened, auditable Day-0 pipeline automatically:

1. **Empty Repo Hardening & Verified Initial Commit**: Creates an empty GitHub repository (`auto_init: false`), locks repository security settings and tag rulesets first, and commits `README.md` via GitHub's Contents API (`chore: init commit`) so the root commit is automatically **Verified**.
2. **6 Signed GitHub Rulesets**:
   - `main` (merge-commit-only, signed commits required, `0` bypass actors)
   - `dev` (squash-merge-only, signed commits required)
   - `release/v*` & `hotfix/v*` (ephemeral staging & hotfix release gates — strictly accepting non-breaking `fix/*` Squash PRs only)
   - Immutable SemVer tags (`v*.*.*`, `0` bypass actors)
   - Floating major/minor tags (`v*`)
   - `Eggy dependabot Pool Protection` (bot-only `chore/dependabot` isolation)
3. **Baseline `v0.0.1` Verified Release**: Tagged and signed in the cloud via `@eggyshbot` Ed25519 `SSHSIG` with zero diff between `main` and `dev`.
4. **Day-0 `chore: dependabot` Pool**: Opens the `chore: dependabot` tracking Issue and linked `chore/dependabot` branch with a `7-day` supply-chain cooldown in `.github/dependabot.yml`.
5. **Run-Ready Scaffolding, Zero-Untested-Code Harness & AI Governance**: Squash-merges runnable scaffolding via `feat: init scaff` -> `dev` including locked `shadcn/ui` (`b44FiwNyC`), Next.js 16, NestJS 11, ESLint v10 (`--max-warnings=0`), 100% unit/component/integration/E2E test suites, 40-char SHA-pinned CI/CodeQL workflows, `.githooks/*`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `eggy/*.md`, and `scripts/verify-{security,production-readiness,design-system,nextjs-best-practices}.mjs`.
6. **Ready-to-Code Feature Branch**: Opens Issue `feat: init feat` and checks out linked branch `feat/init-feat` so you can write code immediately without touching protected branches.

## Running Everything Locally (`pnpm dev`)

Inside an Eggy full-stack monorepo (or the multi-repo `@eggysh` workspace), a single `pnpm dev` command boots all local services concurrently with pre-wired cross-service origins:

| Local Service | URL | Purpose |
| :--- | :--- | :--- |
| **Eggy Studio / Web App** | `http://localhost:3000` | Next.js 16 App Router frontend (`apps/web`). |
| **Platform / Backend API** | `http://localhost:3001` | NestJS 11 API server (`apps/api`) with `/api/health`, OIDC broker, and webhooks. |
| **Eggy Docs UI** | `http://localhost:3002` | Next.js 16 3-pane documentation site (`docs`), auto-launched alongside platform when sibling `../docs` exists. |

```sh
pnpm dev
```

## Your First Governed Delivery Cycle

Once you finish building your first feature on `feat/init-feat` (or any new task branch created with idempotent `eggy task` — never use raw `git checkout -b`, and note that `eggy task <type> "<title>"` immediately creates the 1:1 GitHub Issue and auto-creates-or-checks-out `<type>/<slug>` from `dev` even when run from `release/*` or `hotfix/v*`):

```sh
# 1. Start or switch onto a feature task from dev (immediately opens 1:1 GitHub Issue + branch)
eggy task feat "user billing dashboard" --scope billing --desc "Add Polar subscription overview"

# 2. Sync origin/dev, run 100% unit/component/integration/E2E tests, README.md sync, ESLint (--max-warnings=0), & check:security, and commit locally
eggy commit --check

# 3. Push, open Draft PR, gate CI/Codecov & CodeRabbit, squash-merge into dev, & prune branch (leaving only main & dev locally)
eggy push

# 4. Prepare Staging release (cuts release/v0.1.0 -> stg; use `eggy task fix "<bug>" --release` for UAT fixes, or `eggy hotfix "<bug>"` for prod hotfixes)
eggy release

# 5. Promote Staging -> main via Signed Merge Commit, Cloud-Signed Tag/Release, & Production CD
eggy production --wait-deploy --health-check
```

Continue to [3-Tier Zero-Sync-Commit GitFlow](/guides/gitflow), [Scaffolding & Architecture Presets](/guides/scaffolding), [Automated Provisioning](/guides/provisioning), or [3rd-Party Integrations Catalog](/guides/integrations).
