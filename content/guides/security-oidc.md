---
title: "Zero-PAT OIDC Security & Cloud Tag Signing"
description: "Eliminate long-lived Personal Access Tokens and local GPG keys using short-lived GitHub Actions OIDC JWTs and cloud Ed25519 SSHSIG annotated tag signing."
slug: "/guides/security-oidc"
order: 5
---

# Zero-PAT OIDC Security & Cloud Tag Signing

Eggy never stores long-lived Personal Access Tokens (PATs) in GitHub Secrets and never requires developers to configure local GPG or SSH signing keys:

## 1. Short-Lived Single-Repo Installation Tokens (`POST /api/token`)

1. GitHub Actions mints a short-lived OIDC JWT (`id-token: write`) bound to `repository_id`, `repository_owner_id`, `job_workflow_ref`, `ref`, and unique `jti`.
2. `https://api.eggy.sh/api/token` verifies the OIDC signature against GitHub's JWKS, blocks `jti` replays, enforces `.github/eggy-token-policy.json`, and returns a single-repository GitHub App token.
3. `@eggysh/gitops` masks the token via `::add-mask::` and revokes it immediately when the job finishes.

## 2. Cloud-Signed Annotated Release Tags (`@eggyshbot`, Zero Local User GPG)

GitHub only renders the green `Verified` checkmark next to the **tag name** on `/releases` (as well as `/tags`) when `refs/tags/vX.Y.Z` points to a cryptographically signed **annotated Git tag object** (`object.type === "tag"`). Because GitHub's REST `POST /git/tags` endpoint leaves bot tags unsigned, Eggy performs tag signing 100% in the cloud:

1. `https://api.eggy.sh` (`POST /api/webhook` and OIDC-authenticated `POST /api/tag-sign`) constructs the canonical Git annotated tag object in pure Node 24 (`node:crypto` + `node:zlib`), signs it with OpenSSH `SSHSIG` (Ed25519) under the dedicated `@eggyshbot` (`bot@eggy.sh`) GitHub Signing Key identity, and pushes the single-object Git packfile over HTTPS Smart-HTTP (`git-receive-pack`) using the repository's short-lived GitHub App installation token.
2. Both exact SemVer tags (`vX.Y.Z`) and floating tags (`vX.Y`, `vX`) display GitHub's green `Verified` badge on `/releases` and `/tags` with zero local GPG/SSH key setup required from any user.

## 3. Tokenless `npmjs.com` OIDC Publishing (`eggy npm trust`)

Run `eggy npm trust` once on Day 0 to bind your package to GitHub Actions OIDC directly from the terminal (zero `NPM_TOKEN` secrets and zero manual `npmjs.com/package/<pkg>/access` browser setup). Every subsequent `eggy production` release publishes automatically with Sigstore Provenance under Eggy's 0-bypass signed `main` Ruleset.

Explore deployment isolation and tokenless `npmjs.com` OIDC publishing in [4-Stage Distribution (`prod`, `dev`, `stg`, `hot`)](/guides/distribution).
