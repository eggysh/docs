---
title: "Eggy GitOps Marketplace Action"
description: "Configure eggysh/gitops for zero-dependency Node 24 GitOps governance, cloud-signed Verified SemVer releases, and single-step OIDC token exchange."
slug: "/guides/gitops"
order: 4
---

# Eggy GitOps Marketplace Action (`@eggysh/gitops`)

Pin `eggysh/gitops` (`name: "Eggysh GitOps"`, listed on [GitHub Marketplace](https://github.com/marketplace/actions/eggysh-gitops)) to an immutable 40-character commit SHA in your caller workflows:

```yaml
permissions:
  contents: read
  id-token: write

steps:
  - id: gitops
    uses: eggysh/gitops@d6aee6d0685a8ccdcab0341c18b7a8a81c4d5752 # v0.1.2
    with:
      use-oidc: "true"
```

`@eggysh/gitops` reads `.github/eggy.json` automatically unless explicit workflow inputs override a branch rule, and revokes any OIDC-minted installation token in its `post` step (`always()`).

## Automated Marketplace Release Pipeline & Cloud Tag Signing

- **Automated Verification, Cloud-Signed Tags, & SLSA Attestation:** On every `release: vX.Y.Z` merge to `main`, `.github/workflows/release.yml` validates `action.yml` Marketplace metadata, requests cloud-signed annotated SemVer (`vX.Y.Z`) and floating (`vX.Y`, `vX`) tags via `https://api.eggy.sh/api/tag-sign` (`@eggyshbot` Ed25519 `SSHSIG`, zero local user GPG), publishes the GitHub Release, attaches a SLSA-attested source archive (`actions/attest` + `SHA256SUMS.txt`), and writes a 1-click Marketplace version-picker link to `$GITHUB_STEP_SUMMARY`.
- **GitHub Marketplace Catalog Version Picker Note:** Downstream workflows referencing floating tags (`v0`, `v0.1`) or commit SHAs update automatically on release. GitHub does not expose a REST/GraphQL API for the web UI *"Publish this Action to the GitHub Marketplace"* checkbox on `/releases/edit/<tag>`, so Eggy never uses unsafe credential-scraping browser scripts and instead prints the direct 1-click edit link in the release summary.
- **Strict `release/*` & `hotfix/v*` `fix/*`-Only Matrix Enforcement:** In `issue` and `pr-validate` modes, `@eggysh/gitops` honors `eggy-task-base` on `release/v*` or `hotfix/v*` strictly for non-breaking `fix: <bug>` Issues/PRs only (`hotfix-allowed-prefixes` hard-clamped to `fix/`), routing every non-`fix` and breaking `!` Issue/PR automatically onto `dev-branch`.
- **Tier-3 Zero-Sync-Commit Linear Promotion (`/sync-dev`):** When `main -> dev` back-sync encounters a true line-level conflict (`HTTP 409`), `@eggysh/gitops` provisions one idempotent `chore/sync-<main>-<tag>` Draft PR and `1:1` Issue, validates trusted Eggy/Actions bot sync PRs, and promotes resolved branches linearly onto `dev` via `/sync-dev` with zero synthetic `chore: sync` commits.

## Dependabot Pool & 5-Environment GitHub App Matrix

- **Dependabot Governance Modes (`dependabotMode` & `dependabotPromote`)**: Defaults to `'branch-pool'` (`chore/dependabot`) in Eggy App mode and `'draft-pool'` (`dev`) in standalone Actions mode (`'auto-merge'` also supported). Scaffolded `.github/dependabot.yml` includes a `7-day` supply-chain `cooldown`, and `.github/eggy.json` defaults to `dependabotPromote` (`mode: 'rolling-pr'`, `schedule: 'weekly'`, `day: 'wednesday'`) so Eggy opens/updates 1 idempotent Rolling PR to `dev` (with immediate Security Advisory fast-track) without blind auto-merging; opt-in `mode: 'auto-merge'` (`biweekly`/`monthly`, Mon–Thu) enforces 6 hard security guardrails and never bypasses required human reviews.
- **5-Environment GitHub App Isolation**: Hosted SaaS deployments isolate each GitFlow stage with dedicated GitHub Apps and API origins (`eggysh-local` → `http://localhost:3000` for Local Development, `eggysh-dev` → `https://api-dev.eggy.sh` for Development/`dev` & `chore/dependabot`, `eggysh-stg` → `https://api-stg.eggy.sh` for Release Staging/`release/v*`, `eggysh-hot` → `https://api-hot.eggy.sh` for Hotfix/`hotfix/v*`, and `eggysh` → `https://api.eggy.sh` for Production/`main`), enforcing stage-scoped routing across `issues`, `push`, `pull_request`, `pull_request_review`, `check_suite`, `check_run`, `issue_comment`, and `release` events via `EGGY_WEBHOOK_STAGE_SCOPE=auto` and multi-app `bypass_actors` on `dev`, `release`, and `chore/dependabot` rulesets (keeping `main` and tags strictly at `0` bypasses).

Read [Zero-PAT OIDC Security & Cloud Tag Signing](/guides/security-oidc) for token-broker and cloud tag signing details.
