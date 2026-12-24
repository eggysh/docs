# Contributing Guidelines

Thank you for your interest in contributing to **@eggysh/docs** ([https://docs.eggy.sh](https://docs.eggy.sh))! By participating in this project, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md). Report security vulnerabilities privately via [SECURITY.md](./SECURITY.md).

## Prerequisites

- **Node.js 24+**
- **pnpm**
- **Git**

The Markdown compiler (`src/build-docs.mjs`) and all security/governance verifiers (`scripts/verify-*.mjs`) run purely on zero-dependency Node 24 built-ins, while the interactive 3-pane documentation reader builds on Next.js 16 App Router and untouched official `shadcn/ui` primitives (`b44FiwNyC`).

## Mandatory 5 Strict Eggy Task Rules (Zero Untested Code)

Every task branch created via `eggy task`, `eggy hotfix`, or Eggy Studio MUST satisfy all five gates before committing (`eggy commit --check`) or merging (`eggy push`):

1. **Zero Untested Code (100% Automated Tests):** Add or update **unit tests** (`pnpm test:unit`), **UI component tests** (`pnpm test:component`, covering every custom UI component, UI primitive, and App Router view), **integration tests** (`pnpm test:integration`), and **E2E tests** (`pnpm test:e2e`) so 100% of `src/**` files are covered.
2. **Synchronize `README.md`:** Update `README.md` whenever the task changes documented behavior or affects repository users/readers.
3. **100% Test Suite Pass:** Run all unit, component, integration, and E2E suites (`pnpm test`) with 100% pass.
4. **Zero-Warning ESLint (`--max-warnings=0`):** Run `pnpm lint` (`eslint --max-warnings=0 .`) with zero errors and zero warnings (never mutating untouched `src/components/ui/*.tsx` primitives).
5. **Zero-Risk Security Check:** Run `pnpm check:security` (`scripts/verify-security.mjs` + `scripts/verify-production-readiness.mjs`) to enforce zero hardcoded secrets, zero Trojan Source BiDi `CVE-2021-42574`, zero tracked credentials, zero `eval`/`new Function`/`shell: true`, and zero unescaped `dangerouslySetInnerHTML`.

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
   # Runs check:security, check:ui, check:nextjs, syntax check, ESLint (--max-warnings=0), typecheck, Next.js build, and 100% unit/component/integration/E2E tests
   ```
3. **Open a Pull Request** ([.github/PULL_REQUEST_TEMPLATE.md](./.github/PULL_REQUEST_TEMPLATE.md)):
   - **1 Issue = 1 Branch = 1 PR** with identical title (individual commits inside a task branch may use distinct Conventional Commit messages via `eggy commit`; `issues:` and `commits:` are populated automatically by `eggysh/gitops`, and merging closes the linked Issue and deletes the branch).
   - **Work branch → `dev`**: Squash & Merge (`eggy push`), leaving only standing `main` and `dev` branches locally.
   - **Staging (`fix/* → release/v*`) & Hotfix (`fix/* → hotfix/v*`)**: Non-breaking `fix/*` Squash & Merge only.
   - **`dev` → `release/v<version>` → `main`**: Stage on `release/v<version>` via `eggy release`, verify staging CI & reviews, and promote via `eggy production` (or `/production`) so Eggy merges as a GitHub-Verified Merge Commit, mints cloud-signed annotated tags (`@eggyshbot`), publishes the GitHub Release, and deploys `https://docs.eggy.sh`.

## Maintainer

[Muhammad Rendra](https://github.com/mnrendra)
