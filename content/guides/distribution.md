---
title: "4-Stage Multi-Target Distribution"
description: "Automated prod, dev, stg, and hot environments across Vercel, Self-Host Coolify, Mobile Stores, Desktop Auto-Updater, NPM, and OCI Docker."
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

Non-web packages (`npm-library`, `cli`) and GitHub Marketplace Actions (`github-action`) set `"domains": null` in `.github/eggy.json` and ship directly to `npmjs.org`, GitHub Packages, or signed GitHub Releases without synthetic `.vercel.app` hosts.

Return to [Eggy Documentation](/) or [Quickstart](/guides/quickstart).
