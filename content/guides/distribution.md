---
title: "4-Stage Multi-Target Distribution"
description: "Automated prod, dev, stg, and hot environments across Vercel, Self-Host Coolify, Mobile Stores, Desktop Auto-Updater, NPM OIDC Trusted Publishing, and OCI Docker."
slug: "/guides/distribution"
order: 6
---

# 4-Stage Distribution (`prod`, `dev`, `stg`, `hot`)

Eggy aligns every target platform to 4 deterministic GitFlow stages using single-level Cloudflare Universal-SSL-compatible hostnames:

| Stage | Branch Trigger | Root-Apex Domain | Service Subdomain (e.g. `docs`, `api`) | SEO Indexing Gate |
| :--- | :--- | :--- | :--- | :--- |
| **Production (`prod`)** | `main` (`release: vX.Y.Z`) | `domain.com` | `docs.domain.com` / `api.domain.com` | `noindex` on `0.x.y`; unlocked at `>= v1.0.0` |
| **Development (`dev`)** | `dev` | `dev.domain.com` | `docs-dev.domain.com` / `api-dev.domain.com` | Always `noindex` |
| **Staging (`stg`)** | `release/v*` (ephemeral) | `stg.domain.com` | `docs-stg.domain.com` / `api-stg.domain.com` | Always `noindex` |
| **Hotfix (`hot`)** | `hotfix/v*` (ephemeral) | `hot.domain.com` | `docs-hot.domain.com` / `api-hot.domain.com` | Always `noindex` |

Non-web packages (`npm-library`, `cli`) and GitHub Marketplace Actions (`github-action`) set `"domains": null` in `.github/eggy.json` and ship directly to `npmjs.org`, GitHub Packages, or cloud-signed GitHub Releases without synthetic `.vercel.app` hosts.

## Tokenless `npmjs.com` OIDC Trusted Publishing & Stage Fallback

For public `npm-library` and `cli` packages, `.github/workflows/release.yml` publishes directly to `https://registry.npmjs.org` via OIDC (`id-token: write`, without `registry-url` in `actions/setup-node` and without a long-lived `NPM_TOKEN`) so every release displays the green **Sigstore Verified Provenance** badge on `npmjs.com`:

- **Hands-Free Direct Publishing (Recommended):** On `npmjs.com`, Trusted Publishers default **Allowed actions** to `npm stage publish` only (which returns `403 OIDC permission denied for this action` on direct `npm publish`). Enable **Allow `npm publish` (Direct publishing)** in Package Settings -> **Trusted Publisher**, or run:
  ```sh
  npm login
  npm trust github @eggysh/core --repo eggysh/core --file release.yml --allow-publish --allow-stage-publish -y
  ```
- **Automatic `npm stage publish` Fallback:** If a repository keeps npm's default `npm stage publish`-only policy, Eggy's `publish-npmjs` job automatically upgrades `npm >= 11.15.0` and retries with `npm stage publish` so CI stays green and queues the version for `npm stage approve`.

Return to [Eggy Documentation](/) or [Quickstart](/guides/quickstart).
