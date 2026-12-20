---
title: "Eggy CLI Reference"
description: "Complete command reference for @eggysh/cli (create, clone, init, task, commit, push, deps, release, production, hotfix, vercel, coolify)."
slug: "/guides/cli"
order: 3
---

# Eggy CLI Reference (`@eggysh/cli`)

`@eggysh/cli` is a zero-runtime-dependency Node 24 CLI (`eggy`).

```sh
npx @eggysh/cli task feat "add passkey login" --desc "Implement WebAuthn passkeys"
npx @eggysh/cli commit --check
npx @eggysh/cli push
npx @eggysh/cli deps status
npx @eggysh/cli release --stage
npx @eggysh/cli production
```

## Key Commands

- `eggy create` — Provision a governed GitHub repository, baseline `v0.0.1`, Day-0 `chore: dependabot` issue + linked `chore/dependabot` pool branch + 6th Ruleset (`Eggy dependabot Pool Protection`), AI agent rules (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `eggy/*`), and cloud deployment.
- `eggy init` — Adopt any existing brownfield or polyglot repository into Eggy governance (including `chore: dependabot` pool provisioning in Eggy App mode) and inject non-destructive AI agent rules enforcing `eggy commit` on every completed prompt with file changes.
- `eggy task [type]` — Open a governed Issue + linked branch (`--hotfix` cuts from `hotfix/v*`, `--release` targets active `release/v*`).
- `eggy commit` — Sync latest remote/local base branch, run fast uncommitted checks (`--check`), stage all/tracked/specific files (`--staged`, `-u/--tracked`, `-f/--file`, `-C/--cwd <dir>`), guard NUL-delimited staged paths & content against secrets/BiDi/symlinks/gitlinks, and commit locally with Eggy convention + diff description without pushing (automatically executed by AI coding agents at the end of every completed prompt that modifies files: `1 prompt = 1 local commit`).
- `eggy push` — Run `eggy commit` (with full `-C`, `-m`, `-d`, `-s`, `-b`, `-u`, `-f`, `--check`, `--ai` flag parity), push, keep `1 Issue = 1 Branch = 1 PR` synchronized, wait for CI & CodeRabbit with live heartbeats, and squash-merge.
- [`eggy deps`](/cli/deps#promote) (alias [`eggy dependabot`](/cli/dependabot#promote)) — Inspect (`status`), provision (`init-pool`), rebase (`rebase`), and promote (`promote --pool` / `--all`) Dependabot updates from `chore/dependabot` or Virtual Draft Pool into `dev` via GitHub-signed squash merge.
- `eggy release` & `eggy production` — Cut `release/v*` Staging UAT PRs and publish signed annotated tags + production deployments.

Learn how CI automation works in [Eggy GitOps Marketplace Action (`@eggysh/gitops`)](/guides/gitops).
