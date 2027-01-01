---
title: "Eggy Documentation"
description: "Complete developer handbook for Eggy — Zero-PAT GitHub Governance, 3-Tier Zero-Sync-Commit GitFlow, Automated Provisioning, Full-Stack Scaffolding, 73+ 3rd-Party Integrations, and all 40 CLI Commands."
slug: "/"
order: 0
---

# Eggy Documentation

Welcome to **Eggy** — the unified developer platform for **Strict 3-Tier Zero-Sync-Commit GitFlow**, **100% Cloud-Signed Commits & SemVer Releases**, **Zero-PAT OIDC Tokens**, **Turnkey Cloud & Self-Hosted VPS Provisioning**, **Full-Stack & Polyglot Scaffolding**, and **4-Stage Multi-Target Distribution**.

## Platform Architecture

Eggy spans five tightly synchronized open-source and SaaS packages built around a single zero-dependency TypeScript source of truth (`@eggysh/core`):

| Service | Package / Origin | Role in the Eggy Ecosystem |
| :--- | :--- | :--- |
| **Eggy Core** | `@eggysh/core` | Zero-dependency Node 24 Single Source of Truth with [14 programmatic SDK subpath exports](/guides/scaffolding#programmatic-sdk-zero-dependency-ssot-sync-eggyshcore), Base62 Preset-Token codec, shadcn/ui preset, 73-provider Integration Catalog, and SHA-256 consumer synchronization. |
| **Eggy CLI** | `@eggysh/cli` | Zero-dependency Node 24 terminal CLI covering all 40 commands: repository creation, brownfield adoption, daily governed commits/PRs, universal multi-reviewer PR watching, Dependabot pool promotion, SemVer releases, Vercel, Coolify, & Slack Operations Hub provisioning, and Eggy Studio Cloud parity. |
| **GitHub Marketplace Action** | `@eggysh/gitops` | Zero-dependency Node 24 GitHub Action supporting `auto`, `token`, `issue`, `pr-validate`, `pr-merge`, `pr-close`, and `release` modes with single-step OIDC token exchange and automatic post-job revocation. |
| **Eggy Studio** | [`eggy.sh`](https://eggy.sh) & `api.eggy.sh` | Visual `/create` architecture builder, GitHub-style Spaces, SVG Git Graph, 12-category 3rd-Party Integrations Hub & encrypted Vault, PR/OIDC Policy Simulator, OIDC Token Broker, and Cloud Ed25519 SSHSIG tag signer. |
| **Eggy Docs** | `docs.eggy.sh` | Strict 3-pane Next.js 16 + shadcn/ui documentation suite across Production, Staging, Hotfix, Development, and Local environments, enforced by unit, component, integration, and E2E test suites, zero-warning ESLint, and security verification. |

## End-to-End Governed Lifecycle

Every Eggy repository follows one predictable, cryptographically verified path from Day-0 creation to Production:

```sh
# 1. Create, harden, protect, scaffold, and wire cloud hosting in one command
npx @eggysh/cli@latest create my-saas-app --domain acme.io --yes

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
| **Production** | `main` | [`eggy.sh`](https://eggy.sh) | `https://api.eggy.sh` | `https://docs.eggy.sh` |
| **Staging** | `release/v*` | [`stg.eggy.sh`](https://stg.eggy.sh) | `https://api-stg.eggy.sh` | `https://docs-stg.eggy.sh` |
| **Hotfix** | `hotfix/v*` | [`hot.eggy.sh`](https://hot.eggy.sh) | `https://api-hot.eggy.sh` | `https://docs-hot.eggy.sh` |
| **Development** | `dev` & `chore/dependabot` | [`dev.eggy.sh`](https://dev.eggy.sh) | `https://api-dev.eggy.sh` | `https://docs-dev.eggy.sh` |
| **Local** | Local work branch | `http://localhost:3000` | `http://localhost:3001` | `http://localhost:3002` |

## Complete Documentation Map

### Core Architecture & Platform Guides

- [Quickstart](/guides/quickstart)
- [3-Tier Zero-Sync-Commit GitFlow & Cloud-Signed Releases](/guides/gitflow)
- [Scaffolding & Architecture Presets](/guides/scaffolding)
- [Automated Cloud & Self-Hosted Provisioning](/guides/provisioning)
- [3rd-Party Integrations Catalog](/guides/integrations)
- [Eggy GitOps Marketplace Action](/guides/gitops)
- [Zero-PAT OIDC & Supply-Chain Security Architecture](/guides/security-oidc)
- [4-Stage Multi-Target Distribution](/guides/distribution)
- [Eggy CLI Overview & Master 40-Command Index](/guides/cli)

### Complete CLI Command & Flag Reference

- [`eggy create`, `eggy clone` & `eggy init`](/cli/setup)
- [`eggy task`, `eggy commit`, `eggy push`, `eggy status`, `eggy watch`, `eggy sync` & `eggy stash`](/cli/delivery)
- [`eggy release`, `eggy production`, `eggy hotfix` & `eggy rollback`](/cli/release)
- [`eggy deps`](/cli/deps) & [`eggy dependabot`](/cli/dependabot)
- [`eggy vercel`](/cli/vercel)
- [`eggy coolify`](/cli/coolify)
- [`eggy slack`](/cli/slack)
- [`eggy npm`](/cli/npm)
- [Eggy Studio Cloud CLI](/cli/studio)
- [Account, Profile, Billing, Daemon & Manual](/cli/account)
