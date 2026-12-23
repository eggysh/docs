# Contributing Guidelines

Thank you for your interest in contributing to **@eggysh/docs** ([https://docs.eggy.sh](https://docs.eggy.sh))! By participating in this project, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md). Report security vulnerabilities privately via [SECURITY.md](./SECURITY.md).

## Prerequisites

- **Node.js 24+**
- **pnpm**
- **Git**

This documentation site intentionally builds with **zero npm runtime dependencies**.

## GitOps Workflow (Mandatory)

This repository follows Eggy's automated GitFlow branch and release workflow enforced by [`eggysh/gitops`](https://github.com/eggysh/gitops):

1. **Open an Issue** ([.github/ISSUE_TEMPLATE.md](./.github/ISSUE_TEMPLATE.md)):
   - Work issue: `<type>: <summary>` (e.g., `docs: update gitops guide`, `fix: repair broken link`) — automatically creates `<type>/<slug>` from `dev` via `eggy task <type> "<summary>"` (never create local branches manually with `git checkout -b` / `git switch -c`).
   - Staging/Hotfix fix issue: `release/v*` and `hotfix/v*` strictly accept **ONLY** non-breaking `fix/*` (`fix: <summary>`) bug-fix branches (`eggy task fix "<bug>" --release` or `eggy hotfix "<bug>"`); all non-`fix` and breaking `!` tasks must branch from `dev`.
   - Release issue: `release: v<major>.<minor>.<patch>` (strictly greater than the latest existing release, cut onto `release/v<version>` via `eggy release`).
2. **Verify Locally**:
   ```sh
   pnpm install
   pnpm verify
   # (runs production readiness, syntax check, static build, and docs tests)
   ```
3. **Open a Pull Request** ([.github/PULL_REQUEST_TEMPLATE.md](./.github/PULL_REQUEST_TEMPLATE.md)):
   - **1 Issue = 1 Branch = 1 PR** with identical title (individual commits inside a task branch may use distinct Conventional Commit messages via `eggy commit`; `issues:` and `commits:` are populated automatically by `eggysh/gitops`, and merging closes the linked Issue and deletes the branch).
   - **Work branch → `dev`**: Squash & Merge (`eggy push`), leaving only standing `main` and `dev` branches locally.
   - **Staging (`fix/* → release/v*`) & Hotfix (`fix/* → hotfix/v*`)**: Non-breaking `fix/*` Squash & Merge only.
   - **`dev` → `release/v<version>` → `main`**: Stage on `release/v<version>` via `eggy release`, verify staging CI & reviews, and promote via `eggy production` (or `/production`) so Eggy merges as a GitHub-Verified Merge Commit, mints cloud-signed annotated tags (`@eggyshbot`), publishes the GitHub Release, and deploys `https://docs.eggy.sh`.

## Maintainer

[Muhammad Rendra](https://github.com/mnrendra)
