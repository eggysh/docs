---
title: "eggy dependabot — Dependabot Pool Alias"
description: "Canonical alias for eggy deps to inspect, initialize, rebase, and promote GitHub Dependabot pool updates into dev."
slug: "/cli/dependabot"
order: 14
---

# `eggy dependabot`

`eggy dependabot` is the canonical alias for [`eggy deps`](/cli/deps), supporting 100% identical subcommands and flags.

> **Prerequisite:** Requires `@eggysh/cli` **v0.1.0+** (released in lockstep with `@eggysh/docs` `v0.1.0`; use `@eggysh/cli@^0.1.0` to ensure `npx` does not reuse a cached `0.0.1` install).

```sh
eggy dependabot [status|init-pool|rebase|promote] [<pr-number>] [options]
```

## Status

```sh
npx @eggysh/cli@^0.1.0 dependabot status
```

## Initialize Pool

```sh
npx @eggysh/cli@^0.1.0 dependabot init-pool
```

## Rebase

```sh
npx @eggysh/cli@^0.1.0 dependabot rebase
npx @eggysh/cli@^0.1.0 dependabot rebase --all
```

## Promote

```sh
npx @eggysh/cli@^0.1.0 dependabot promote
npx @eggysh/cli@^0.1.0 dependabot promote --pool
npx @eggysh/cli@^0.1.0 dependabot promote --all
```

- Promotes pooled dependency updates from `chore/dependabot` (or parked Draft Pool PRs) into `dev` via a GitHub-signed Squash & Merge PR titled `chore: dependabot`.
- Scheduled promotions default to a weekly Wednesday `rolling-pr` (with 7-day Dependabot cooldown and immediate Security Advisory fast-track), or opt-in `biweekly`/`monthly` `auto-merge` with 6 hard security guardrails.

## All `eggy dependabot` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--all` | `false` | Apply `rebase` or `promote` sequentially to all open trusted bot PRs. |
| `--pool` | `false` | Promote the pooled `chore/dependabot` branch into `dev`. |
| `--no-wait` | `false` | Mark Ready & trigger CI checks/review without waiting to merge. |
| `--dry-run` | `false` | Preview planned actions without mutating GitHub PRs. |
| `--repo <owner/name>` | Auto-detected | Target GitHub repository override. |
| `--dev-branch <name>` | `dev` | Override target integration branch. |
| `--timeout-ms <ms>` | `30000` | GitHub API / wait timeout in milliseconds. |
| `--json` | `false` | Emit machine-readable JSON output. |
| `-h, --help` | `false` | Show command help. |

See [`eggy deps promote`](/cli/deps#promote) for complete 3-layer cooldown, rolling-PR, and guardrail documentation.
