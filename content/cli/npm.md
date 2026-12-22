---
title: "eggy npm (OIDC Trusted Publishing)"
description: "Complete CLI reference and all flags for eggy npm trust, status, and approve — 1-time tokenless npmjs.com OIDC Trusted Publishing with Sigstore Provenance."
slug: "/cli/npm"
order: 17
---

# `eggy npm` — Tokenless NPM OIDC Trusted Publishing

**Aliases:** `npmjs`, `trust-npm`

```sh
eggy npm [trust|status|approve] [options]
```

One-time CLI setup for **100% hands-free forever `npmjs.com` OIDC Trusted Publishing** with Sigstore Build Provenance — completely eliminating manual `npmjs.com/package/<pkg>/access` browser visits and static `NPM_TOKEN` secrets.

## Subcommands

| Subcommand | Description |
| :--- | :--- |
| **`trust`** *(default)* | Verifies `npm >= 11.15.0` and `npm login`, bootstraps initial `v0.0.1` publish if the package returns `404` on `registry.npmjs.org` (unless `--no-bootstrap`), upgrades any stage-only trust config, and runs `npm trust github ... --allow-publish --allow-stage-publish -y`. Safe under Eggy's `0`-bypass signed `main` Ruleset and 40-char SHA-pinned workflows. |
| **`status`** | Inspects live registry version, active `npm` login, Trusted Publisher permissions, and any pending staged releases. |
| **`approve [id]`** | Approves pending staged releases (`npm stage approve <id>`) when `--staged-only` policy is intentionally enabled for regulated teams. |

## All `eggy npm` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| **`--package <name>`** | `package.json` `"name"` | Override the target npm package name (e.g. `@scope/pkg`). |
| **`--repo <owner/repo>`** | Detected from `origin` | Override the GitHub repository bound to OIDC Trusted Publishing. |
| **`--file <workflow.yml>`** | Auto-detected `release.yml` | Override the GitHub Actions workflow filename trusted by `npmjs.com`. |
| **`--environment <name>`** | — | Optional GitHub Actions Environment bound to the OIDC trust policy. |
| **`--registry <url>`** | `https://registry.npmjs.org` | Custom npm registry URL. |
| **`--staged-only`** | `false` | Restrict Trusted Publisher to `npm stage publish` (requires manual 2FA approval per release via `eggy npm approve`). |
| **`--no-bootstrap`** | `false` | Skip the initial `npm publish --access public` bootstrap if the package does not yet exist (`404`) on `npmjs.com`. |
| **`--dry-run`** | `false` | Preview trust configuration commands without modifying `npmjs.com`. |
| **`--json`** | `false` | Output structured JSON result. |
| **`-h, --help`** | `false` | Show command help. |

## Examples

```sh
# 1-time Day-0 setup for hands-free forever tokenless OIDC publishing
eggy npm trust

# Preview exact npm trust commands without mutating registry settings
eggy npm trust --dry-run

# Inspect current OIDC Trusted Publisher status and pending staged releases
eggy npm status

# Approve a pending staged release when --staged-only is active
eggy npm approve
```

See [Zero-PAT OIDC Security & Cloud Tag Signing](/guides/security-oidc) and [4-Stage Distribution](/guides/distribution) for how `eggy npm` pairs with `@eggyshbot` cloud-signed release tags and Sigstore Provenance.
