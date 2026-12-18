---
title: "Zero-PAT OIDC Security Architecture"
description: "Eliminate long-lived Personal Access Tokens using short-lived GitHub Actions OIDC JWTs and single-repo installation tokens."
slug: "/guides/security-oidc"
order: 5
---

# Zero-PAT OIDC Security Architecture

Eggy never stores long-lived Personal Access Tokens (PATs) in GitHub Secrets:

1. GitHub Actions mints a short-lived OIDC JWT (`id-token: write`) bound to `repository_id`, `repository_owner_id`, `job_workflow_ref`, `ref`, and unique `jti`.
2. `https://api.eggy.sh/api/token` verifies the OIDC signature against GitHub's JWKS, blocks `jti` replays, enforces `.github/eggy-token-policy.json`, and returns a single-repository GitHub App token.
3. `@eggysh/gitops` masks the token via `::add-mask::` and revokes it immediately when the job finishes.

Explore deployment isolation in [4-Stage Distribution (`prod`, `dev`, `stg`, `hot`)](/guides/distribution).
