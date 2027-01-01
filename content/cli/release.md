---
title: "eggy release, production, hotfix & rollback"
description: "Complete CLI reference and all flags for Semantic Versioning releases, Staging UAT, Cloud-Signed Production promotion, urgent hotfixes, and monotonic patch rollbacks."
slug: "/cli/release"
order: 12
---

# Staging, Production & Recovery Commands

Complete flag-by-flag reference for cutting Staging releases, promoting verified releases to Production, executing urgent production hotfixes, and performing auditable monotonic rollbacks.

## `eggy release`

**Aliases:** `rel`, `stage`, `staging`

```sh
eggy release [options]
```

Calculates the next monotonic SemVer 2.0 tag from commits ahead of `main`, displays a full Release Plan preview, confirms `<owner>/<repo> v<version>`, opens & assigns Issue `release: v<version>`, cuts ephemeral branch `release/v<version>` from `dev`, opens a Draft PR targeting `main`, gates Draft CI/Codecov, promotes to Ready for Review, gates CodeRabbit & peer review, and pauses on Staging ready for UAT and `eggy production`.

### All `eggy release` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `-b, --breaking, --major` | `false` | Force a Major version increment (e.g., `v0.1.0 -> v1.0.0`, `v1.2.3 -> v2.0.0`). |
| `--minor` | `false` | Force at least a Minor version increment. |
| `--prerelease <channel>` | — | Publish pre-release tag channel: `alpha`, `beta`, or `rc`. |
| `--version <vX.Y.Z>` | Auto-calculated | Explicit SemVer target (must be strictly higher than latest tag). |
| `--confirm <token>` | Interactive prompt | One-line confirmation bypass (`<owner>/<repo>@v<version>` or `v<version>`). |
| `-y, --yes` | `false` | Auto-confirm calculated SemVer release version (CI/non-interactive parity). |
| `--domain <fqdn>` | — | Optional custom root domain for Staging/Production URL display. |
| `--hotfix` | `false` | Prepare release from `<hotfix-branch> -> <main-branch>` instead of `<dev-branch>`. |
| `--resume` | `false` | Advance an already-staged frozen `release/v*` PR through CI/CodeRabbit without pulling newer `<dev-branch>` commits. |
| `--sync-dev` | `false` | **[NOT RECOMMENDED]** Sync newer non-breaking `fix` commits from `<dev-branch>` into an active staged `release/v*` branch (breaks release freeze; strictly forbidden on `--hotfix`; re-runs CI & CodeRabbit). |
| `--sync-main` | `false` | Merge `<main-branch>` server-side into candidate branch when behind `main`. |
| `--allow-failing-source` | `false` | Allow cutting a release branch even if `dev` HEAD has a failing CI check. |
| `--allow-dirty-remote` | `false` | Override the mandatory Pre-Release Clean Remote Gate (`main`, `dev`, and `chore/dependabot` only on `origin` before creating `release/v*`). |
| `--ignore-stashes` | `false` | Proceed even if unapplied `[conflict]` Eggy auto-stashes remain in `git stash list` (`[no-carry]`, manual stashes, and emergency `--hotfix` never block). |
| `--merge` | `false` | Immediately Merge Commit into `<main-branch>` after checks & review pass. |
| `--stage` | `false` | Pause right after Draft CI/Codecov pass before CodeRabbit review. |
| `--draft-only` | `false` | Open/update Draft Release PR and exit immediately. |
| `--ready-only` | `false` | Gate CI/Codecov & CodeRabbit and mark Ready for Review without merging. |
| `--dry-run` | `false` | Preview calculated SemVer, commit list, and confirmation token without mutating GitHub. |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override. |
| `--main-branch <name>` | From `.github/eggy.json` or `main` | Release target branch override. |
| `--dev-branch <name>` | From `.github/eggy.json` or `dev` | Integration source branch override. |
| `--wait-timeout-ms <ms>` | `900000` | Max wait time per CI/review gate in milliseconds. |
| `--poll-interval-ms <ms>` | `5000` | Polling interval in milliseconds. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy production`

**Aliases:** `prod`, `promote`

```sh
eggy production [options]
```

Promotes an active Staging release or an urgent hotfix delivery into Production exclusively via **Signed Merge Commit**, deletes the ephemeral `release/v*` or `hotfix` branch, cryptographically verifies the **Cloud-Signed Annotated Tag** and **Signed GitHub Release**, triggers SLSA provenance / CD pipelines, optionally probes live HTTPS `/api/health`, and executes the 3-Tier Zero-Sync-Commit `main -> dev` hash sync.

### All `eggy production` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--confirm <token>` | Interactive prompt | One-line confirmation bypass (`<owner>/<repo>@v<version>` or `v<version>`). |
| `-y, --yes` | `false` | Auto-confirm the currently staged Ready-for-Review release version. |
| `--hotfix` | `false` | Force production promotion from `<hotfix-branch> -> <main-branch>`. |
| `--sync-main` | `false` | Merge `<main-branch>` server-side into staged branch when behind `main` (e.g., after hotfix). |
| `--allow-draft` | `false` | Allow promoting a Draft `release/v*` PR directly into `<main-branch>`. |
| `--ignore-stashes` | `false` | Proceed even if unapplied `[conflict]` Eggy auto-stashes remain in `git stash list` (never blocks `[no-carry]`, manual stashes, or emergency `--hotfix`). |
| `--wait-deploy` | `false` | Wait for post-release CD & package GitHub Actions workflows to finish green. |
| `--health-check` | `false` | Verify live HTTPS `<production-url>/api/health` returns `2xx` after promotion. |
| `--health-path <path>` | `/api/health` | Custom relative path for HTTPS Production health probe (implies `--health-check`). |
| `--domain <fqdn>` | — | Optional custom root domain override for Production URL display. |
| `--dry-run` | `false` | Preview target production version, branch flow, and confirmation token. |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override. |
| `--main-branch <name>` | From `.github/eggy.json` or `main` | Production target branch override. |
| `--dev-branch <name>` | `dev` | Integration branch override for post-release hash sync. |
| `--wait-timeout-ms <ms>` | `900000` | Max wait time per CI/review gate in milliseconds. |
| `--poll-interval-ms <ms>` | `5000` | Polling interval in milliseconds. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

> **Unprotected Repository Warnings (`eggy release` & `eggy production`):** Staging and production promotion proceed smoothly on unprotected repositories (including Private repos on GitHub Free) while emitting a persistent upgrade/protection warning on every run and enforcing software CI & Organization peer-review checks before merging into unprotected `main`.

---

## `eggy hotfix`

**Alias:** `hf`

```sh
eggy hotfix <slug|fix/slug> [options]
```

Prepares an isolated, GitHub-signed production hotfix without requiring local GPG/SSH keys: aligns remote `<hotfix-branch>` with latest Verified `<main-branch>`, opens & assigns Issue `fix: <summary>`, creates & checks out linked `fix/<slug>` with `branch.fix/<slug>.eggyBase = <hotfix-branch>`, and locks local `<hotfix-branch>` against direct local merges. Ship via `eggy push` -> `eggy production --hotfix`.

### All `eggy hotfix` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override. |
| `--main-branch <name>` | From `.github/eggy.json` or `main` | Release branch override. |
| `--hotfix-branch <name>` | From `.github/eggy.json` or `hotfix` | Hotfix staging branch override. |
| `--[no-]create-issue` | `true` | Auto-create matching `fix: <summary>` Issue. |
| `-d, --desc <text>` | — | Custom incident summary text for the created hotfix Issue. |
| `--carry` | `false` | Auto-stash uncommitted local work and re-apply onto `fix/<slug>`. |
| `--allow-stacked` | `false` | Allow branching onto `<hotfix-branch>` when unreleased hotfix commits already exist. |
| `--dry-run` | `false` | Preview hotfix branch & Issue plan locally without calling GitHub APIs. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `-y, --yes` | `false` | Non-interactive parity flag. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy rollback`

**Alias:** `undo`

```sh
eggy rollback [vX.Y.Z] [options]
```

Prepares an auditable, signed monotonic patch rollback without force-pushing protected branches or deleting immutable SemVer tags: resolves the target release tag to restore (defaulting to the **prior stable `vX.Y.Z` tag**), creates & assigns a governed rollback Issue and linked branch `fix/rollback-to-<tag>`, and restores the exact repository tree of `<vX.Y.Z>` (or reverts only that single release commit when `--revert-commit` is passed) targeting the next monotonic patch release.

### All `eggy rollback` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--repo <owner/repo>` | Auto-detected | Target GitHub repository override. |
| `--revert-commit` | `false` | Revert only the single release commit `<vX.Y.Z>` instead of restoring `<vX.Y.Z>`'s full repository tree. |
| `--dry-run` | `false` | Preview target release tag, next monotonic patch version, and rollback branch locally. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |
