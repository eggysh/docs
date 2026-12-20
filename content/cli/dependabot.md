---
title: "eggy dependabot — Dependabot Pool Alias"
description: "Canonical alias for eggy deps to inspect, initialize, rebase, and promote Dependabot pool updates into dev."
slug: "/cli/dependabot"
order: 9
---

# `eggy dependabot`

`eggy dependabot` is the canonical alias for [`eggy deps`](/cli/deps).

## Status

```sh
npx @eggysh/cli dependabot status
```

## Initialize Pool

```sh
npx @eggysh/cli dependabot init-pool
```

## Rebase

```sh
npx @eggysh/cli dependabot rebase
```

## Promote

```sh
npx @eggysh/cli dependabot promote
npx @eggysh/cli dependabot promote --pool
npx @eggysh/cli dependabot promote --all
```

- Promotes pooled dependency updates from `chore/dependabot` (or parked Draft Pool PRs) into `dev` via a GitHub-signed Squash & Merge PR titled `chore: dependabot`.
- See [`eggy deps promote`](/cli/deps#promote) for full promotion flags and workflow details.
