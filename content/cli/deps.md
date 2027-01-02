---
title: "eggy deps — Dependabot Pool CLI"
description: "Complete CLI reference and all flags for eggy deps to inspect, initialize, rebase, and promote Dependabot updates from chore/dependabot or the Virtual Draft Pool into dev."
slug: "/cli/deps"
order: 13
---

# `eggy deps`

Manage, retarget, rebase, and safely promote trusted dependency bot PRs (`dependabot[bot]`, `renovate[bot]`, `step-security-bot[bot]`) parked in Eggy's Virtual Draft Pool or bot-only `chore/dependabot` branch pool onto `dev` without polluting `dev` with unsigned bot commits.

> **Prerequisite:** Requires `@eggysh/cli` **v0.3.0+**; use `@eggysh/cli@latest` so `npx` always resolves the latest published release.

```sh
eggy deps [status|init-pool|pool|check|rebase|promote] [<pr-number>] [options]
```

## Status

```sh
npx @eggysh/cli@latest deps status
```

- Lists open trusted dependency bot PRs targeting `chore/dependabot`, `dev`, or `main`, together with ahead/behind commit counts against `dev`.
- Default subaction when no subcommand is supplied.

## Initialize Pool

```sh
npx @eggysh/cli@latest deps init-pool
```

- Provisions the `chore: dependabot` tracking Issue (labeled `dependencies`, `do-not-close`, with native GitHub Issue Field `Priority: Low`), links `chore/dependabot` 1:1 from `dev`, and ensures the 6th Ruleset (`Eggy dependabot Pool Protection`) is active.

## Pool & Check (2-Stage Branch-Pool Verification)

```sh
npx @eggysh/cli@latest deps pool --all
npx @eggysh/cli@latest deps check
```

- **`deps pool [--all | <pr-number>]`**: Stage 1 of branch-pool mode — merges open trusted bot PRs into `chore/dependabot`.
- **`deps check`**: Verifies remote CI on `chore/dependabot` plus an isolated credential-scrubbed local `pnpm verify` worktree check before running `eggy deps promote --pool`.

## Rebase

```sh
npx @eggysh/cli@latest deps rebase
npx @eggysh/cli@latest deps rebase 42
npx @eggysh/cli@latest deps rebase --all
```

- Retargets security bot PRs opened against `main` onto `chore/dependabot` / `dev`, triggers `@dependabot rebase`, and re-syncs stale pool branches.

## Promote

```sh
npx @eggysh/cli@latest deps promote
npx @eggysh/cli@latest deps promote 42
npx @eggysh/cli@latest deps promote --pool
npx @eggysh/cli@latest deps promote --all
```

- Opens or reuses a `chore: dependabot` PR from `chore/dependabot` into `dev`, waits for required CI + CodeRabbit checks, and performs a GitHub-signed Squash & Merge into `dev`.
- After promotion, the old `chore: dependabot` Issue is automatically closed and `chore/dependabot` is automatically deleted, then Eggy creates a fresh `chore: dependabot` Issue and linked `chore/dependabot` branch from `dev` for the next cycle.
- Also available via canonical alias [`eggy dependabot promote`](/cli/dependabot#promote).

## All `eggy deps` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--all` | `false` | Apply `rebase` or `promote` sequentially to all open trusted bot PRs. |
| `--pool` | `false` | Promote the pooled `chore/dependabot` branch into `dev` (branch-pool mode). |
| `--no-local-verify` | `false` | Skip the isolated local worktree `pnpm verify` run during `eggy deps check`. |
| `--no-wait` | `false` | Mark Ready & trigger CI checks/review without waiting to merge. |
| `--dry-run` | `false` | Preview planned actions without mutating GitHub PRs. |
| `--repo <owner/name>` | Auto-detected from `origin` | Target GitHub repository override. |
| `--dev-branch <name>` | `dev` | Override target integration branch. |
| `--timeout-ms <ms>` | `30000` | GitHub API / promotion poll timeout in milliseconds (configurable up to `3600000` ms while preserving a `>= 120000` ms Git subprocess timeout floor). |
| `--json` | `false` | Emit machine-readable JSON output. |
| `-h, --help` | `false` | Show command help. |

## 3-Layer Smart Promotion & Cooldown

- **Layer 1 — 7-Day Supply-Chain Cooldown**: Scaffolded `.github/dependabot.yml` waits 7 days before opening non-security updates so malicious releases can be detected and yanked first.
- **Layer 2 — Default Weekly Rolling PR**: Every Wednesday at 09:00 UTC (if `chore/dependabot` is ahead of `dev`), Eggy opens or refreshes a single idempotent Rolling PR from `chore/dependabot` to `dev`, promotes it from Draft to Ready for Review once CI passes, and stops before merge so maintainers retain final approval. Security advisories fast-track immediately outside the Wednesday window with a `security` label.
- **Layer 3 — Opt-In Guarded Auto-Merge**: Configure `"dependabotPromote": { "mode": "auto-merge" }` in `.github/eggy.json` to enable automated squash-merge protected by 6 hard guardrails:
  1. Kill-switch labels (`do-not-merge`, `pause-dependabot`, `hold-dependencies`, `wip`, `pause-automerge`) immediately block auto-merge.
  2. Strict allowlist of dependency manifests, lockfiles, and workflow YAML files.
  3. Minor/patch-only enforcement (major bumps / `BREAKING CHANGE` stay held for human review).
  4. Workflow 40-char SHA-pinning & `package.json` install-script (`preinstall`/`install`/`postinstall`/`prepare`/`prepublishOnly`) guard.
  5. Pool soak window (`poolSoakHours: 24` default) before merging.
  6. Dormancy guard (`dormancyDays: 90` default) & zero human-review bypass (`REVIEW_REQUIRED` enables native GitHub auto-merge and waits for human approval).
