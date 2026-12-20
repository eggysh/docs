---
title: "eggy deps — Dependabot Pool CLI"
description: "Inspect, initialize, rebase, and promote Dependabot updates from chore/dependabot or the Virtual Draft Pool into dev."
slug: "/cli/deps"
order: 8
---

# `eggy deps`

Manage grouped Dependabot updates in Eggy's bot-only pool (`chore/dependabot`) and Virtual Draft Pool without polluting `dev` with unsigned bot commits.

## Status

```sh
npx @eggysh/cli deps status
```

- Lists open bot PRs targeting `chore/dependabot` or `dev`, together with ahead/behind commit counts against `dev`.

## Initialize Pool

```sh
npx @eggysh/cli deps init-pool
```

- Provisions the `chore: dependabot` tracking Issue (labeled `dependencies`, `do-not-close`, with native GitHub Issue Field `Priority: Low`), links `chore/dependabot` 1:1 from `dev`, and ensures `Eggy dependabot Pool Protection` is active.

## Rebase

```sh
npx @eggysh/cli deps rebase
```

- Triggers `@dependabot rebase` on open bot PRs and re-syncs stale pool branches.

## Promote

```sh
npx @eggysh/cli deps promote
npx @eggysh/cli deps promote --pool
npx @eggysh/cli deps promote --all
```

- Opens or reuses a `chore: dependabot` PR from `chore/dependabot` into `dev`, waits for required CI + CodeRabbit checks, and performs a GitHub-signed Squash & Merge into `dev`.
- After promotion, the old `chore: dependabot` Issue is automatically closed and `chore/dependabot` is automatically deleted, then Eggy creates a fresh `chore: dependabot` Issue and linked `chore/dependabot` branch from `dev` for the next cycle.
- Also available via alias [`eggy dependabot promote`](/cli/dependabot#promote).
