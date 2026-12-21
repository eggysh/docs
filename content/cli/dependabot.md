---
title: "eggy dependabot — Dependabot Pool Alias"
description: "Canonical alias for eggy deps to inspect, initialize, rebase, and promote Dependabot pool updates into dev."
slug: "/cli/dependabot"
order: 9
---

# `eggy dependabot`

`eggy dependabot` is the canonical alias for [`eggy deps`](/cli/deps).

> **Prerequisite:** Requires `@eggysh/cli` **v0.1.0+** (released in lockstep with `@eggysh/docs` `v0.1.0`; use `@eggysh/cli@^0.1.0` to ensure `npx` does not reuse a cached `0.0.1` install).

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
```

## Promote

```sh
npx @eggysh/cli@^0.1.0 dependabot promote
npx @eggysh/cli@^0.1.0 dependabot promote --pool
npx @eggysh/cli@^0.1.0 dependabot promote --all
```

- Promotes pooled dependency updates from `chore/dependabot` (or parked Draft Pool PRs) into `dev` via a GitHub-signed Squash & Merge PR titled `chore: dependabot`.
- Scheduled promotions default to a weekly Wednesday `rolling-pr` (with 7-day Dependabot cooldown and immediate Security Advisory fast-track), or opt-in `biweekly`/`monthly` `auto-merge` with 6 hard security guardrails.
- See [`eggy deps promote`](/cli/deps#promote) for full promotion flags, scheduling options, and guardrail details.
