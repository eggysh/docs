---
title: "Eggy GitOps Marketplace Action"
description: "Configure eggysh/gitops for zero-dependency Node 24 GitOps governance, Verified SemVer releases, and single-step OIDC token exchange."
slug: "/guides/gitops"
order: 4
---

# Eggy GitOps Marketplace Action (`@eggysh/gitops`)

Pin `eggysh/gitops` (`name: "Eggy GitOps"`) to an immutable 40-character commit SHA in your caller workflows:

```yaml
permissions:
  contents: read
  id-token: write

steps:
  - id: gitops
    uses: eggysh/gitops@0000000000000000000000000000000000000000
    with:
      use-oidc: "true"
```

`@eggysh/gitops` reads `.github/eggy.json` automatically unless explicit workflow inputs override a branch rule, and revokes any OIDC-minted installation token in its `post` step (`always()`).

## Dependabot Pool & 5-Environment GitHub App Matrix

- **Dependabot Governance Modes (`dependabotMode` & `dependabotPromote`)**: Defaults to `'branch-pool'` (`chore/dependabot`) in Eggy App mode and `'draft-pool'` (`dev`) in standalone Actions mode (`'auto-merge'` also supported). Scaffolded `.github/dependabot.yml` includes a `7-day` supply-chain `cooldown`, and `.github/eggy.json` defaults to `dependabotPromote` (`mode: 'rolling-pr'`, `schedule: 'weekly'`, `day: 'wednesday'`) so Eggy opens/updates 1 idempotent Rolling PR to `dev` (with immediate Security Advisory fast-track) without blind auto-merging; opt-in `mode: 'auto-merge'` (`biweekly`/`monthly`, Mon–Thu) enforces 6 hard security guardrails and never bypasses required human reviews.
- **5-Environment GitHub App Isolation**: Hosted SaaS deployments isolate each GitFlow stage with dedicated GitHub Apps (`eggysh` for Production/`main`, `eggysh-hot` for Hotfix/`hotfix/v*`, `eggysh-stg` for Release Staging/`release/v*`, `eggysh-dev` for Development/`dev` & `chore/dependabot`, and `eggysh-local` for Local Development), using `EGGY_WEBHOOK_STAGE_SCOPE=auto` and multi-app `bypass_actors` on `dev`, `release`, and `chore/dependabot` rulesets (keeping `main` and tags strictly at `0` bypasses).

Read [Zero-PAT OIDC Security Architecture](/guides/security-oidc) for token-broker verification details.
