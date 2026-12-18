---
title: "Quickstart"
description: "Create a governed, signed, production-ready repository visually on eggy.sh/create or via npx @eggysh/cli."
slug: "/guides/quickstart"
order: 1
---

# Quickstart

Create a governed repository visually at [`https://eggy.sh/create`](https://eggy.sh/create) or from your terminal using `@eggysh/cli`:

```sh
npx @eggysh/cli create my-app --eggy-preset e09m --yes
```

Every created project ships with:

1. **5 Signed GitHub Rulesets** (`main`, `dev`, `release/v*` + `hotfix/v*`, immutable SemVer tags `v*.*.*`, and floating tags `v*`).
2. **Baseline `v0.0.1` Verified Release** with zero diff between `main` and `dev`.
3. **Locked Design System & Best-Practice Verifiers** (`shadcn/ui` `b44FiwNyC`, Next.js 16, NestJS, and supply-chain checks).

Continue to [3-Tier Zero-Sync-Commit GitFlow](/guides/gitflow) or [Eggy CLI Reference (`@eggysh/cli`)](/guides/cli).
