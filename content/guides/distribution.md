---
title: "4-Stage Multi-Target Distribution"
description: "Deterministic prod, dev, stg, hot, and local environments across Vercel, Self-Hosted Coolify v4, Mobile App Stores, Desktop Auto-Updaters, NPM OIDC Trusted Publishing, Multi-Arch OCI Docker, and GitHub Marketplace."
slug: "/guides/distribution"
order: 8
---

# 4-Stage Distribution (`prod`, `dev`, `stg`, `hot`)

Eggy aligns every target platform to 4 deterministic remote GitFlow stages (plus unified `LOCAL` development) using single-level Cloudflare Universal-SSL-compatible hostnames:

| Stage | Branch Trigger | Root-Apex Domain | Service Subdomain (e.g. `docs`, `api`) | SEO Indexing Gate |
| :--- | :--- | :--- | :--- | :--- |
| **Production (`prod`)** | `main` (`release: vX.Y.Z`) | `domain.com` | `docs.domain.com` / `api.domain.com` | `noindex` on `0.x.y`; unlocked at `>= v1.0.0` |
| **Development (`dev`)** | `dev` | `dev.domain.com` | `docs-dev.domain.com` / `api-dev.domain.com` | Always `noindex` |
| **Staging (`stg`)** | `release/v*` (ephemeral) | `stg.domain.com` | `docs-stg.domain.com` / `api-stg.domain.com` | Always `noindex` |
| **Hotfix (`hot`)** | `hotfix/v*` (ephemeral) | `hot.domain.com` | `docs-hot.domain.com` / `api-hot.domain.com` | Always `noindex` |

Non-web packages (`npm-library`, `cli`) and GitHub Marketplace Actions (`github-action`) set `"domains": null` in `.github/eggy.json` and ship directly to `npmjs.org`, GitHub Packages, or cloud-signed GitHub Releases without synthetic `.vercel.app` hosts.

## Tokenless `npmjs.com` OIDC Trusted Publishing (`eggy npm trust`)

For public `npm-library` and `cli` packages, `.github/workflows/release.yml` publishes directly to `https://registry.npmjs.org` via OIDC (`id-token: write`, without `registry-url` in `actions/setup-node` and without a long-lived `NPM_TOKEN`) so every release displays the green **Sigstore Verified Provenance** badge on `npmjs.com`:

- **1-Time CLI Setup, 100% Automatic Forever (Zero Manual `/access` Browser Steps)**: Run `eggy npm trust` once on Day 0 (automatically invoked by `eggy create` on public npm packages when authenticated). It verifies `npm >= 11.15.0`, handles `npm login` once if needed, bootstraps the initial `0.0.1` publish if the package is `404` on `registry.npmjs.org`, upgrades any stage-only trust config, and runs:
  ```sh
  eggy npm trust
  # Equivalent under the hood:
  # npm trust github <pkg> --repo <owner/repo> --file release.yml --allow-publish --allow-stage-publish -y
  ```
- **Why `--allow-publish` Is Enterprise-Safe on Eggy Repos**: `npmjs.com`'s web UI displays a generic `"Not recommended..."` caution on `"Allow npm publish"` because ordinary ungoverned GitHub repos allow direct unsigned pushes to `main` or mutable third-party actions. Every Eggy repository already enforces **0-bypass `Eggy main Protection`** (`required_signatures`, merge-commit only from `release/v*` or `hotfix/v*`, mandatory CI + CodeRabbit checks) plus **40-character SHA-pinned Actions** and `persist-credentials: false`, eliminating static `NPM_TOKEN` theft while keeping every `eggy production` release 100% hands-free forever.
- **Optional Regulated Staged Mode (`--staged-only`)**: Teams that intentionally require human 2FA approval on every single release can run `eggy npm trust --staged-only`; `publish-npmjs` automatically falls back to `npm stage publish`, and maintainers approve queued releases in one command via `eggy npm approve`.

## Single-Level Hostname & Universal SSL Discipline

Cloudflare Free Universal SSL certificates cover `*.domain.com` (1 subdomain level), **not** `*.stg.domain.com` (2 levels). Eggy automatically formats all service subdomains with hyphens (`api-stg.domain.com`, `docs-stg.domain.com`, `api-hot.domain.com`, `docs-hot.domain.com`, `api-dev.domain.com`, `docs-dev.domain.com`) so TLS works out of the box at `$0` cost without purchasing Advanced Certificate Manager.

## Local Development Port Topology (`LOCAL`)

Running `pnpm dev` in the Eggy workspace starts all local services on deterministic ports with automatic cross-service origin resolution:

| Service | Local Origin | Environment Stage Label |
| :--- | :--- | :--- |
| **Eggy Studio Web (`apps/web`)** | `http://localhost:3000` | `LOCAL` |
| **Eggy Platform API (`apps/api`)** | `http://localhost:3001` | `LOCAL` |
| **Eggy Docs UI (`docs`)** | `http://localhost:3002` | `LOCAL` |

## Target-Specific Multi-Stage Pipelines

| Target | `DEV` (`dev`) | `STG` (`release/v*`) | `HOT` (`hotfix/v*`) | `PROD` (`main` `vX.Y.Z`) |
| :--- | :--- | :--- | :--- | :--- |
| **Web & API (Vercel)** | `dev.<domain>` / `api-dev.<domain>` | `stg.<domain>` / `api-stg.<domain>` | `hot.<domain>` / `api-hot.<domain>` | `<domain>` / `api.<domain>` + `/api/health` probe |
| **Self-Hosted Coolify v4** | Local / Preview builds | Staging UAT verification | Hotfix verification | Release-only auto-deploy (`coolify-deploy.yml`) + `/api/health` |
| **NPM Packages (`cli` / `npm-library`)** | CI typecheck & unit tests | Optional `--prerelease alpha\|beta\|rc` dist-tag | Patch release candidate | Tokenless OIDC `npm publish --provenance` (`latest`) + GitHub Packages |
| **Multi-Arch OCI Docker** | Build & security scan | Tagged pre-release image | Hotfix image | Multi-arch `linux/amd64,linux/arm64` push to Docker Hub & GHCR + keyless Cosign + SLSA |
| **Mobile (Expo / Flutter / Native)** | Dev client / EAS preview | Internal Play Track & TestFlight Internal | Urgent store hotfix | `internal-until-v1` -> Play Production & `testflight-until-v1` -> App Store Production at `>= v1.0.0` |
| **Desktop (Tauri / Electron)** | Local OS verification | Pre-release updater manifest | Hotfix updater build | 3-OS (`macOS`, `Windows`, `Linux`) builds + Mac App Store Notarization + Microsoft Store WinGet/MSIX + Homebrew Cask SHA-256 tap |
| **GitHub Marketplace (App & Action)** | `verify-marketplace-readiness.mjs` | Pre-release verification | Hotfix tag | Cloud-Signed `vX.Y.Z` + floating `vX` & `vX.Y` annotated tags + Verified GitHub Release |

## Topological Multi-Repository Rollout Order

When shipping coordinated releases across all 5 `@eggysh` ecosystem repositories, release in strict dependency order so downstream packages always consume the latest cloud tag signer and pinned 40-char Action SHA:

1. **`@eggysh/platform`** (`api.eggy.sh` & `eggy.sh`) — updates OIDC Broker & `@eggyshbot` Cloud Tag Signer first.
2. **`@eggysh/gitops`** (`eggysh/gitops`) — pins new Action SHA for caller workflows.
3. **`@eggysh/core`** (`@eggysh/core`) — publishes updated SSoT enums, presets, and scaffolding generators.
4. **`@eggysh/cli`** (`@eggysh/cli`) — ships updated CLI commands consuming `@eggysh/core` and pinned `@eggysh/gitops`.
5. **`@eggysh/docs`** (`docs.eggy.sh`) — publishes synchronized public documentation and CLI references.

Continue to [Eggy CLI Overview & Master 36-Command Index](/guides/cli) or return to [Eggy Documentation](/).
