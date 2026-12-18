---
title: "4-Stage Multi-Target Distribution"
description: "Automated prod, dev, stg, and hot environments across Vercel, Self-Host Coolify, Mobile Stores, Desktop Auto-Updater, NPM, and OCI Docker."
slug: "/guides/distribution"
order: 6
---

# 4-Stage Distribution (`prod`, `dev`, `stg`, `hot`)

Eggy aligns every target platform to 4 deterministic GitFlow stages:

| Stage | Branch Trigger | Web / API Subdomain | SEO Indexing Gate |
| :--- | :--- | :--- | :--- |
| **Production (`prod`)** | `main` (`release: vX.Y.Z`) | `domain.com` | `noindex` on `0.x.y`; unlocked at `>= v1.0.0` |
| **Development (`dev`)** | `dev` | `dev.domain.com` | Always `noindex` |
| **Staging (`stg`)** | `release/v*` (ephemeral) | `stg.domain.com` | Always `noindex` |
| **Hotfix (`hot`)** | `hotfix/v*` (ephemeral) | `hot.domain.com` | Always `noindex` |

Return to [Eggy Documentation](/) or [Quickstart](/guides/quickstart).
