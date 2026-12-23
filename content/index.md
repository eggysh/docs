---
title: "Eggy Documentation"
description: "Complete developer handbook for Eggy — Zero-PAT GitHub Governance, 3-Tier Zero-Sync-Commit GitFlow, Automated Provisioning, Full-Stack Scaffolding, 73+ 3rd-Party Integrations, and all 37 CLI Commands."
slug: "/"
order: 0
---

# Eggy Documentation

Welcome to **Eggy** (`docs.eggy.sh`) — the unified developer platform for **Strict 3-Tier Zero-Sync-Commit GitFlow**, **100% Cloud-Signed Commits & SemVer Releases**, **Zero-PAT OIDC Tokens**, **Turnkey Cloud & Self-Hosted VPS Provisioning**, **Full-Stack & Polyglot Scaffolding**, and **4-Stage Multi-Target Distribution**.

## Platform Architecture

Eggy spans five tightly synchronized open-source and SaaS packages built around a single zero-dependency TypeScript source of truth (`@eggysh/core`):

| Service | Package / Origin | Role in the Eggy Ecosystem |
| :--- | :--- | :--- |
| **Eggy Core** | `@eggysh/core` | Zero-dependency Node 24 Single Source of Truth with [14 programmatic SDK subpath exports](/guides/scaffolding#programmatic-sdk-zero-dependency-ssot-sync-eggyshcore) (including `./mfa-webauthn` and `./cloud-tag-signer`), Base62 Preset-Token codec (`e...`), `shadcn` `b44FiwNyC` preset, 73-provider Integration Catalog, and SHA-256 consumer synchronization. |
| **Eggy CLI** | `@eggysh/cli` | Zero-dependency Node 24 terminal CLI (`eggy`) covering all 37 commands: repository creation, brownfield adoption, daily governed commits/PRs, Dependabot pool promotion, SemVer releases, Vercel & Coolify provisioning, and Eggy Studio Cloud parity. |
| **GitHub Marketplace Action** | `@eggysh/gitops` (`eggysh/gitops`) | Zero-dependency Node 24 GitHub Action (`mode: auto \| token \| issue \| pr-validate \| pr-merge \| pr-close \| release`) with single-step OIDC token exchange and automatic `post` revocation. |
| **Eggy Studio** | [`eggy.sh`](https://eggy.sh) & `api.eggy.sh` | Visual `/create` architecture builder, GitHub-style Spaces (`Owner -> Repository`), SVG Git Graph, 12-category 3rd-Party Integrations Hub & encrypted Vault, PR/OIDC Policy Simulator, OIDC Token Broker (`POST /api/token`), and Cloud `@eggyshbot` Ed25519 `SSHSIG` tag signer (`POST /api/webhook` & `POST /api/tag-sign`). |
| **Eggy Docs** | `docs.eggy.sh` | Strict 3-pane Next.js 16 + `shadcn/ui` (`b44FiwNyC`) documentation suite across `PROD`, `STG`, `HOT`, `DEV`, and `LOCAL`, enforced by 100% unit/component/integration/E2E test coverage, ESLint v10 (`--max-warnings=0`), and zero-risk security verification (`pnpm check:security`). |

## End-to-End Governed Lifecycle

Every Eggy repository follows one predictable, cryptographically verified path from Day-0 creation to Production:

```sh
# 1. Create, harden, protect, scaffold, and wire cloud hosting in one command
npx @eggysh/cli create my-saas-app --domain acme.io --yes

# 2. Start a governed task (creates Issue + 1:1 linked branch + checks it out)
eggy task feat "add passkey login" --scope auth --desc "Implement WebAuthn FIDO2 passkeys"

# 3. Sync remote/local dev, enforce 100% unit/component/integration/E2E tests, README.md sync, ESLint (--max-warnings=0), & check:security, and commit locally
eggy commit --check

# 4. Push, open Draft PR, gate CI/Codecov & CodeRabbit, squash-merge to dev, and prune branch
eggy push

# 5. Cut versioned Staging release branch (release/v0.1.0 -> stg) and gate UAT checks
eggy release

# 6. Merge release/v0.1.0 -> main via Signed Merge Commit, publish Cloud-Signed Tag/Release, & sync dev
eggy production --wait-deploy --health-check
```

## Five Isolated Runtime Environments

Eggy isolates every stage with dedicated subdomains, stage-scoped GitHub Apps, and local development ports:

| Stage | Branch Trigger | Eggy Studio | Eggy API Broker | Eggy Docs |
| :--- | :--- | :--- | :--- | :--- |
| **Production (`PROD`)** | `main` (`release: vX.Y.Z`) | [`eggy.sh`](https://eggy.sh) | `https://api.eggy.sh` | `https://docs.eggy.sh` |
| **Staging (`STG`)** | `release/v*` (ephemeral) | [`stg.eggy.sh`](https://stg.eggy.sh) | `https://api-stg.eggy.sh` | `https://docs-stg.eggy.sh` |
| **Hotfix (`HOT`)** | `hotfix/v*` (ephemeral) | [`hot.eggy.sh`](https://hot.eggy.sh) | `https://api-hot.eggy.sh` | `https://docs-hot.eggy.sh` |
| **Development (`DEV`)** | `dev` & `chore/dependabot` | [`dev.eggy.sh`](https://dev.eggy.sh) | `https://api-dev.eggy.sh` | `https://docs-dev.eggy.sh` |
| **Local (`LOCAL`)** | Local work branch (`<type>/*`) | `http://localhost:3000` | `http://localhost:3001` | `http://localhost:3002` |

## Complete Documentation Map

### Core Architecture & Platform Guides

- [Quickstart (`eggy create`, `eggy clone` & Local `pnpm dev`)](/guides/quickstart)
- [3-Tier Zero-Sync-Commit GitFlow & Cloud-Signed Releases](/guides/gitflow)
- [Scaffolding & Architecture Presets (11 Project Types, `shadcn` `b44FiwNyC`, & AI Governance)](/guides/scaffolding)
- [Automated Cloud & Self-Hosted Provisioning (GitHub, Vercel, Coolify v4, & Zero-Touch `.env`)](/guides/provisioning)
- [3rd-Party Integrations Catalog (Auto-Integrated Defaults + All 73 Providers & 14 Social OAuth)](/guides/integrations)
- [Eggy GitOps Marketplace Action (`@eggysh/gitops`)](/guides/gitops)
- [Zero-PAT OIDC & Supply-Chain Security Architecture](/guides/security-oidc)
- [4-Stage Multi-Target Distribution (`prod`, `dev`, `stg`, `hot`)](/guides/distribution)
- [Eggy CLI Overview & Master 37-Command Index](/guides/cli)

### Complete CLI Command & Flag Reference

- [`eggy create`, `eggy clone` & `eggy init` (Setup & Governance Adoption)](/cli/setup)
- [`eggy task`, `eggy commit`, `eggy push`, `eggy status` & `eggy sync` (Daily Delivery)](/cli/delivery)
- [`eggy release`, `eggy production`, `eggy hotfix` & `eggy rollback` (Staging, Production & Recovery)](/cli/release)
- [`eggy deps` (Dependabot Pool CLI)](/cli/deps) & [`eggy dependabot` (Alias)](/cli/dependabot)
- [`eggy vercel` (Turnkey Serverless & 3rd-Party Provisioner)](/cli/vercel)
- [`eggy coolify` (Self-Hosted Zero-Trust VPS Provisioner)](/cli/coolify)
- [Eggy Studio Cloud CLI (`spaces`, `org`, `team`, `repo`, `graph`, `integrations`, `config`, `monitoring`, `audit`, `notifications`, `chat`)](/cli/studio)
- [Account, Profile, Billing, Daemon & Manual (`login`, `whoami`, `logout`, `profile`, `billing`, `device`, `daemon`, `version`, `help`, `man`)](/cli/account)
