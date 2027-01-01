---
title: "3-Tier Zero-Sync-Commit GitFlow"
description: "Complete specification of Eggy's strict branch topology, 12 commit conventions, 6 signed GitHub Rulesets, 1:1 Issue-Branch-PR governance, AI per-prompt commits, 3-Tier back-sync, Cloud SSHSIG tags, hotfixes, rollbacks, and Dependabot pool."
slug: "/guides/gitflow"
order: 2
---

# 3-Tier Zero-Sync-Commit GitFlow

Eggy enforces a deterministic, cryptographically verified GitFlow lifecycle from Day-0 task creation through signed Production releases — completely eliminating manual merge-back commits, unverified local commits on protected branches, and noisy dependency churn on `dev`.

## Protected Branch Topology & Merge Matrix

Every governed repository maintains two permanent protected branches (`main` and `dev`), ephemeral release/hotfix branches (`release/v*` and `hotfix/v*`), a bot-only dependency pool (`chore/dependabot`), and short-lived work branches (`<type>/<slug>`):

| Branch Pattern | Role & Stage | Allowed Source Branches | Enforced Merge Method | Direct Commits / Force Push |
| :--- | :--- | :--- | :--- | :--- |
| **`main`** | Production | `release/v*`, `hotfix/v*` | **Signed Merge Commit only** | Strictly Forbidden (0 bypass actors) |
| **`dev`** | Integration | `<type>/*`, `<type>-breaking/*`, `chore/dependabot`, `main` sync | **Signed Squash & Merge only** | Strictly Forbidden |
| **`release/v*`** | Staging UAT (ephemeral) | Cut from `dev`; UAT fixes strictly via non-breaking `fix/*` | **Signed Squash & Merge** | Strictly Forbidden |
| **`hotfix/v*`** | Urgent Hotfix (ephemeral) | Cut from `main`; incident fixes strictly via non-breaking `fix/*` | **Signed Squash & Merge** | Strictly Forbidden |
| **`chore/dependabot`** | Bot-Only Dependency Pool | Verified bots (`dependabot[bot]`, `renovate[bot]`, `step-security-bot[bot]`) | **Signed Squash & Merge** | Human direct commits blocked |
| **`<type>/<slug>`** | Ephemeral Task Branch | `<type>/*` & `<type>-breaking/*` from `dev`; non-breaking `fix/*` from `release/v*` or `hotfix/v*` | Deleted automatically after Squash & Merge | Local development allowed |

## The 12 Commit Conventions & Automatic SemVer 2.0 Calculation

Eggy strictly enforces Conventional Commits 1.0.0 across Issues, branch prefixes, local commits, and Pull Requests. All 12 canonical types live in `@eggysh/core`:

| Convention Type | Branch Prefix | Breaking Branch Prefix | SemVer 2.0 Bump | Typical Usage |
| :--- | :--- | :--- | :--- | :--- |
| **`feat`** | `feat/<slug>` | `feat-breaking/<slug>` | **Minor** | New user-facing or API features |
| **`fix`** | `fix/<slug>` | `fix-breaking/<slug>` | **Patch** | Bug fixes, UAT staging patches, and production hotfixes |
| **`security`** | `security/<slug>` | `security-breaking/<slug>` | **Patch** (or **Major** if `!`) | Vulnerability patches, OIDC/auth hardening, dependency CVE fixes |
| **`perf`** | `perf/<slug>` | `perf-breaking/<slug>` | **Patch** | Performance optimizations, caching, query tuning |
| **`refactor`** | `refactor/<slug>` | `refactor-breaking/<slug>` | **Patch** | Internal code restructuring with no behavior change |
| **`docs`** | `docs/<slug>` | `docs-breaking/<slug>` | **Patch** | Documentation, guides, README, and comments |
| **`build`** | `build/<slug>` | `build-breaking/<slug>` | **Patch** | Build system, bundler, Dockerfile, or dependency changes |
| **`ci`** | `ci/<slug>` | `ci-breaking/<slug>` | **Patch** | GitHub Actions workflows, runners, and verification pipelines |
| **`chore`** | `chore/<slug>` | `chore-breaking/<slug>` | **Patch** | Maintenance, release hygiene, and `chore/dependabot` pool |
| **`test`** | `test/<slug>` | `test-breaking/<slug>` | **Patch** | Unit, integration, and Playwright E2E test coverage |
| **`style`** | `style/<slug>` | `style-breaking/<slug>` | **Patch** | Formatting, linting, or non-semantic styling cleanup |
| **`revert`** | `revert/<slug>` | `revert-breaking/<slug>` | **Patch** | Auditable monotonic commit/release reverts |

### Scope, Breaking Changes & Pre-Release Channels

- **Optional Scope**: Use `-s` or `--scope` with lowercase `a-z`, `0-9`, and `-` up to 32 characters. Formats Issue/PR title as `<type>(<scope>): <title>` and 1:1 linked branch as `<type>/<scope>/<slug>`.
- **Breaking Changes**: Use `-b` or `--breaking` to add `!` after type/scope, include a `BREAKING CHANGE:` footer, map the branch prefix to `<type>-breaking/<slug>`, and trigger a **Major** bump on release.
- **Pre-Release Channels**: Use `--prerelease <alpha|beta|rc>` to emit monotonic pre-release SemVer tags (`v1.0.0-alpha.1`, `v1.0.0-beta.1`, `v1.0.0-rc.1`) without advancing floating `v1` / `v1.0` tags until a stable release ships.

## The 6 Signed GitHub Rulesets

`eggy create` and `eggy init` provision six non-bypassable GitHub Repository Rulesets automatically:

1. **`main` Protection**: Requires signed commits, verified merge-commit-only PRs, passing CI checks, zero force-pushes, zero branch deletion, and **0 bypass actors**.
2. **`dev` Protection**: Requires signed commits, squash-merge-only PRs, passing CI checks, and zero force-pushes. Stage-scoped Eggy GitHub Apps are authorized only for 3-Tier Zero-Sync-Commit fast-forward/replay operations.
3. **`release/v*` & `hotfix/v*` Protection**: Protects ephemeral Staging and Hotfix release branches from direct pushes or unsigned commits while allowing `fix/*` squash-merges and verified release promotions.
4. **Immutable SemVer Tags**: Permanently blocks tag deletion, force-updates, or unsigned tag creation on `v*.*.*` tags with 0 bypass actors.
5. **Floating Tags**: Protects floating major/minor `v*` tags so only verified release automation updates them on stable releases.
6. **`Eggy dependabot Pool Protection`**: Isolates `chore/dependabot` so only verified dependency bots (`dependabot[bot]`, `renovate[bot]`, `step-security-bot[bot]`) and Eggy sync automation can update the pool.

## Task, Branch, & Pull Request Lifecycle

- **Strict 1:1 Issue ↔ Branch ↔ PR Identity (Remote-First, Never Manual `git checkout -b`)**: Never create local branches manually with raw `git checkout -b`, `git switch -c`, or `git branch`. Opening a Conventional Commit Issue on GitHub triggers Eggy to provision the 1:1 linked remote topic branch (`perf: fast github dashboard load` ⇄ `perf/fast-github-dashboard-load`). Locally, running idempotent `eggy task <type> "<title>"` auto-creates or reuses/checks out the task across 10 steps: fails closed on Git conflicts, auto-stashes uncommitted edits, resolves the governed base branch, immediately creates (or reuses) & assigns the 1:1 GitHub Issue, creates (or reuses) the 1:1 linked remote branch, fetches/prunes, validates sync, deletes stale ephemeral local branches, and checks out `<type>/<slug>` locally.
- **Strict `fix/*`-Only Rule on `release/*` & `hotfix/v*` and Automatic `dev` Routing**: Ephemeral `release/*` (`release/vX.Y.Z`) and `hotfix/v*` (`hotfix/vX.Y.Z`) branches **strictly accept non-breaking `fix/*` (`fix: <bug>`) task branches only** — created via `eggy task fix "<bug>" --release` or `eggy hotfix "<bug>"` (`eggy task fix "<bug>" --hotfix`). Every non-`fix` task (`feat`, `docs`, `refactor`, `perf`, `chore`, `test`, `ci`, `build`, `style`, `security`, `revert`) and every breaking `!` (`<type>-breaking/*`) task is rejected on `release/*` and `hotfix/v*`, and running `eggy task <non-fix-type> "<title>"` — **even while currently checked out on `release/*`, `hotfix/v*`, `main`, `dev`, or a `fix/*` release/hotfix branch** — automatically creates the 1:1 GitHub Issue `<type>: <title>` immediately and creates-or-checks-out `<type>/<slug>` from `origin/dev`.
- **Default Auto-Stash & Auto-Apply**: Uncommitted local edits present during `eggy task` or `eggy sync` are automatically stashed (`git stash push --include-untracked`) and re-applied onto the checked-out work branch by default (pass `--no-carry` to keep edits safely in `git stash list`).
- **Dev Merge-Queue Lock (`devQueueLock`)**: Configurable in `.github/eggy.json` as `all` (locks `dev` whenever any PR targets `dev`), `ready-only` (locks only when a Ready PR is open), or `off`, preventing parallel merge races and keeping CI green on `dev`.
- **Two-Stage Draft PR Gate (`eggy push`)**:
  1. Runs `eggy commit` locally first (syncing `origin/<base>`, running checks, scanning staged files, and committing any local changes).
  2. Pushes the branch, synchronizes `1 Issue = 1 Branch = 1 PR` title, and opens/updates a **Draft PR** assigned to the author.
  3. While Draft, waits for CI & Codecov checks with live progress heartbeats — stopping immediately with actionable diagnostics if tests fail.
  4. Promotes the PR to **Ready for Review** and gates configured **Universal Multi-Reviewer** AI & human reviews (CodeRabbit default, Greptile, Cursor Bugbot, GitHub Copilot, Gemini Code Assist, Claude, or `none`) on the **exact current head commit SHA** using 3-signal evaluation (completion signal, explicit review state, and active inline thread severity under `min_blocking_severity: "major"`), blocking strictly on **`Critical` and `Major`** findings while treating `Minor` and `Trivial` advisory notes as non-blocking and enforcing Anti-Flip-Flop resolved-thread memory plus the Hard 2-Round Circuit Breaker (plus required human approvals in `organization` mode). Pass `--async` to hand off waiting and auto-merging to Eggy Cloud in the background.
  5. Squash-merges into `dev`, auto-closes the linked Issue, deletes the remote branch, unlocks any clean secondary worktree holding `dev`, switches the local clone back to `dev`, fetches & prunes, and removes merged/squash-merged local branches (always preserving unrelated local WIP branches that still contain unpushed commits).

### Zero-Garbage-Branch, Worktree, & Zero-Orphan-Stash Hygiene (Local & Remote)

- **Idle Local Clone Invariant**: Once a task branch is squash-merged (`eggy push`) or a release ships (`eggy production`), an idle local clone retains **only `main` and `dev`** (checked out on `dev` aligned with `origin/dev`), with zero leftover merged work branches, zero local ephemeral branches (`release/v*`, `hotfix/v*`, `chore/dependabot`), zero abandoned linked `git worktree` directories (`git worktree prune`), and zero redundant auto-stashes.
- **Squash-Merge & Remote Garbage Cleanup (`eggy sync --clean`)**: `eggy sync` runs a fetch-first zero-stash fast-path (skipping stashing whenever `HEAD` already matches `origin/<branch>`), uses read-only 3-way `git merge-tree --write-tree` equivalence to detect multi-commit squash-merged branches, and automatically prunes stale remote merged/orphan/already-released branches on `origin` while strictly protecting `main`, `dev`, `chore/dependabot`, active open PR branches, and branches linked to open Issues. Pass `--clean` to also sweep never-pushed local branches with zero unmerged changes and 100%-redundant manual stashes.
- **Zero-Orphan-Stash Cryptographic Sweeper (`eggy stash`)**: Every Eggy auto-stash is tracked by exact commit SHA (`S`, staged index `S^2`, and untracked/all tree `S^3`), restored automatically on mid-flight errors, and pruned in TOCTOU-safe reverse order whenever read-only 3-parent `git merge-tree --write-tree` + exact blob verification proves 100% of its tracked edits, staged-only edits, file modes, and untracked files already live in `origin/dev` or `origin/main` (strictly protecting ignored/untracked secrets like `git stash -a` `.env` files and any stash with unique unmerged work). Unapplied `[conflict]` Eggy auto-stashes fail-closed on `eggy release` / regular `eggy production` (inspect/resolve via `eggy stash` or override via `--ignore-stashes`), while `[no-carry]` parked stashes, manual stashes, and emergency `eggy production --hotfix` never block recovery.

## Local Git Hooks & AI Per-Prompt Auto-Commit Discipline

Every governed repository installs six zero-dependency local hooks under `.githooks/`:

- **`.githooks/pre-commit`**: Blocks direct commits on `main`, `dev`, `release/*`, and `hotfix/*`, scans staged diffs for leaked secrets and Trojan Source BiDi characters (`CVE-2021-42574`), and runs fast repository security & governance verifiers (`scripts/verify-security.mjs`, `scripts/verify-*.mjs`).
- **`.githooks/pre-merge-commit`**: Blocks unauthorized local `git merge` commits into protected branches.
- **`.githooks/pre-push`**: Blocks direct pushes or force-pushes to protected refs (`--no-verify` and `--force` are strictly forbidden by governance).
- **`.githooks/reference-transaction`**: Guards local ref mutations against accidental history rewrites on protected branches.
- **`.githooks/post-checkout`**: Read-only (`< 15ms`, zero background mutations, suppressed during internal `eggy` CLI operations) hygiene guard that alerts developers immediately when raw `git checkout -b` creates an unlinked local branch or when unapplied Eggy auto-stashes sit in `git stash list`.
- **`.githooks/post-merge`**: Read-only raw-`git` hygiene notice reminding developers of any pending unapplied Eggy auto-stashes after local merges/pulls.

### Mandatory AI Coding Agent Rule (`1 Prompt Completed = 1 New Local Commit`)

Every scaffolded `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `eggy/GITFLOW_STRICT.md`, `eggy/AI_AUTOPILOT.md`, and `eggy/CODE_REVIEW_ZERO_PING_PONG.md` enforces the same contract for AI coding agents:

1. **Enforce `release/*` & `hotfix/v*` `fix/*`-Only Routing + Immediate 1:1 Issue Creation (`eggy task`)**: Never run raw `git checkout -b` or `git switch -c`. Whenever a user requests any task other than a non-breaking bug fix (`fix: *`) — even while checked out on `release/*`, `hotfix/v*`, `main`, `dev`, or an active `fix/*` release/hotfix branch — the agent must immediately run `eggy task <type> "<title>"` (targeting `dev`, adding `--carry` if moving uncommitted edits) so the 1:1 GitHub Issue `<type>: <title>` (with Eggy's 5-rule Definition-of-Done checklist) is created immediately and `<type>/<slug>` is created or checked out from `origin/dev`. After any explicit `eggy push` or `eggy production`, keep **only standing `main` and `dev` branches** locally.
2. **Enforce Eggy's 5 Strict Mandatory Task Rules on Every Task (`eggy task` & Eggy Studio — Zero Untested Code)**: (1) always add/update **unit tests**, **component tests** (covering every UI component and view), **integration tests**, and **E2E tests** so zero source modules remain untested; (2) always update **`README.md`** whenever changes relate to documented behavior or affect repository users/readers; (3) always run **unit, integration, component, and E2E test suites** (`pnpm test`) at the end of the task with **100% pass**; (4) always run mandatory **code lint checks** (**ESLint** `--max-warnings=0` by default via `pnpm lint`, zero errors and zero warnings); and (5) always run zero-risk **security checks** (`pnpm check:security` executing `scripts/verify-security.mjs` + `scripts/verify-production-readiness.mjs` + secret/Trojan-Source scan).
3. Sync from `origin/<base>` first (falling back to local `<base>` only when offline) and resolve any conflict markers (`<<<<<<< / ======= / >>>>>>>`) semantically without dropping changes.
4. Run `eggy commit --check` locally before ending the reply — automatically scanning NUL-delimited staged paths/content for leaked secrets, `50 MiB` file limits, symlink escapes, orphan nested `.git` gitlinks, and Trojan Source BiDi characters, executing workspace lint (`eslint --max-warnings=0` default), 100% unit/integration/component/E2E test suites, and zero-risk security checks (`check:security`), then writing a Conventional Commit header + diff summary.
5. **Never** run `git push`, `eggy push`, `git tag`, `eggy release`, `eggy production`, `vercel deploy`, or `npm publish` unless explicitly instructed by the user.
6. **Universal Multi-Reviewer Zero-Ping-Pong Execution (`eggy/CODE_REVIEW_ZERO_PING_PONG.md`, `.coderabbit.yaml` `min_blocking_severity: "major"`, & `UniversalReviewerAdapter`)**: Eggy defaults to CodeRabbit (`profile: "quiet"`, `auto_approvals: { enabled: true, min_blocking_severity: "major", approve_on_skipped_review: false }`) and natively supports Greptile (`greptile.json`), Cursor Bugbot (`.cursor/BUGBOT.md`), GitHub Copilot, Gemini Code Assist (`.gemini/config.yaml`), Claude, and comma-separated multi-reviewer combinations (`--reviewer coderabbit,cursor`). Because comment-only bots never submit GitHub `APPROVED` review states, Eggy evaluates 3 signals simultaneously (verified bot completion on `headSha`, zero `CHANGES_REQUESTED` reviews, and zero unresolved `Critical`/`Major` inline threads), fixes **only** active `Critical` and `Major` findings with surgical minimal patches, ignores non-blocking `Minor`/`Trivial` suggestions, preserves resolved-thread anti-flip-flop memory, and enforces a Hard 2-Round Circuit Breaker.

## 3-Tier Zero-Sync-Commit Protocol

Eggy eliminates synthetic `Merge branch 'main' into dev` pollution after every release or hotfix:

1. **Tier 1 (Atomic Fast-Forward)**: When `dev` has no unshipped commits ahead of `main`, `dev` advances atomically to `main`'s exact release commit SHA — guaranteeing zero diff and identical commit hashes across `main` and `dev`.
2. **Tier 2 (Linear Verified Tree Replay)**: When `dev` already contains new `feat/*` commits while a `release/v*` or `hotfix/v*` lands on `main`, Eggy replays those unique `dev` commits linearly onto `main`'s new SHA via GitHub's Git Data API (preserving GitHub `Verified` commit signatures on every replayed commit) and cascade-replays open work PRs.
3. **Tier 3 (Unified Zero-Sync-Commit Linear Promotion)**: If a true line-level conflict (`HTTP 409`) occurs during back-sync, Eggy never corrupts history or force-drops code — it fails closed and opens **one idempotent governed `chore/sync-<main>-<tag>` Draft PR** (with its 1:1 `chore: sync <main> <tag>` Issue, preserving any clean prefix commits). Maintainers can resolve conflicts either via **`eggy sync --resolve`** (guided linear cherry-pick dropping 0-diff backports) or directly via GitHub Web UI's *"Resolve conflicts"* button. Once CI and CodeRabbit pass, `eggy push`, Cloud Auto-Merge, or `/sync-dev` promotes the resolved branch linearly onto `dev` with **0 synthetic `chore: sync` commits**, replays any concurrent `dev` drift safely, aligns `SHA(dev) === SHA(main)` if 0 net unreleased changes remain (or updates the PR head before `dev` so GitHub natively marks the PR purple `Merged`), closes the linked Issue, deletes `chore/sync-*`, and cascades `chore/dependabot` and open work PRs.

## 100% Cloud-Signed Annotated Tags (`@eggyshbot` SSHSIG)

Eggy users **never** need to generate, manage, or rotate local GPG or SSH commit-signing keys:

- During `eggy production` (or release webhook / `@eggysh/gitops` release mode), `api.eggy.sh` cryptographically signs every annotated SemVer tag (`vX.Y.Z`) and floating tag (`vX.Y`, `vX`) in the cloud using **`@eggyshbot`'s Ed25519 `SSHSIG` key** over Git Smart-HTTP (`POST /api/webhook` and OIDC-authenticated `POST /api/tag-sign`).
- Because the signing key is registered as a verified SSH signing key on `@eggyshbot`, GitHub displays green **`Verified`** badges on both `/releases` and `/tags` automatically.
- Local developers commit normally on `<type>/<slug>` work branches without local GPG configuration; GitHub signs the Squash Commit onto `dev` and the Merge Commit onto `main`, while `@eggyshbot` signs every release tag.

## Staging UAT Repairs, Urgent Hotfixes & Monotonic Rollbacks

### Fixing Bugs Found in Staging (`release/v*`) & Default Release Freeze

By default, once a `release/v*` or `hotfix/v*` branch is active, **all newer commits merged into `dev` are strictly frozen out of the active release/hotfix**:
- `eggy release` blocks cutting a new release while any `release/v*` or `hotfix/v*` is active, OR while `dev` has not received 100% of `main` commits (`dev` behind `main` or unresolved `chore/sync-main-*` PR open).
- `eggy production` promotes **only** the frozen `release/v*` or `hotfix/v*` into `main` without pulling newer `dev` commits (with active `hotfix/v*` taking strict priority over `release/v*`), then automatically syncs `main -> dev`.
- `eggy release --resume` advances an already-staged frozen Draft `release/v*` through CI/CodeRabbit without pulling newer `dev` commits.
- **Escape Hatches (`[NOT RECOMMENDED]`):** `--sync-dev` on `eggy release` is strictly forbidden on `--hotfix`, fails closed if any delta commit in `release/v*..dev` is not a non-breaking `fix`, and forces full CI/Codecov/CodeRabbit re-verification. To backport an isolated non-breaking `fix` commit from `dev` onto `release/v*` or `hotfix/v*` through a governed `fix/*` PR, use `eggy task fix "<bug>" --release|--hotfix --cherry-pick <fix-sha>` (`[NOT RECOMMENDED]`).

When QA discovers an issue on Staging (`stg`) while `release/v0.2.0` is open:

```sh
eggy task fix "resolve checkout tax rounding" --release
# ... apply fix & test ...
eggy commit --check
eggy push          # squash-merges fix/resolve-checkout-tax-rounding -> release/v0.2.0
```

### Urgent Production Hotfix (`main -> hotfix/v* -> fix/* -> main -> dev`)

When Production (`main`) requires an emergency patch independent of unreleased work on `dev`:

```sh
eggy hotfix "auth token leak" --desc "Patch JWT clock-skew validation"
# (or: eggy task fix "auth token leak" --hotfix)
# ... apply fix & test ...
eggy commit --check
eggy push                  # signed squash-merge fix/auth-token-leak -> hotfix/vX.Y.Z
eggy production --hotfix   # signed merge-commit hotfix/vX.Y.Z -> main, cloud-signed patch tag, & 3-Tier sync -> dev
```

### Auditable Monotonic Patch Rollback (`eggy rollback`)

Eggy never deletes immutable SemVer tags or force-pushes `main`. Instead, `eggy rollback [vX.Y.Z]` resolves the target release tag to restore (defaulting to the prior stable `vX.Y.Z` tag), opens a governed Issue and linked `fix/rollback-to-<tag>` branch restoring the exact repository tree of `<vX.Y.Z>` (or reverting only that single release commit via `--revert-commit`), and ships it as the next monotonic patch tag (for example rolling back from `v1.4.0` to `v1.3.2` ships cleanly as `v1.4.1`), preserving 100% of Git audit history.

## Bot-Only Dependabot Pool (`chore/dependabot`)

To keep `dev` completely clean of dependency noise while retaining GitHub-signed commits:

- **Day-0 Pool Provisioning**: `eggy create`, `eggy init`, and `eggy deps init-pool` automatically create an open `chore: dependabot` tracking Issue (labeled `dependencies`, `do-not-close`, with native GitHub Issue Field `Priority: Low`), a 1:1 linked `chore/dependabot` branch from `dev`, and the 6th Ruleset (`Eggy dependabot Pool Protection`).
- **Bot-Only Isolation & Auto-Retarget**: Only verified dependency bots (`dependabot[bot]`, `renovate[bot]`, `step-security-bot[bot]`) may merge into `chore/dependabot`. Dependabot Security Updates targeting `main` are automatically retargeted onto `chore/dependabot` and rebased.
- **CI-Gated Minor/Patch Pooling vs. Major Draft Parking**: Minor and patch bumps passing 100% of CI checks and 0 unresolved review threads auto-squash-merge into `chore/dependabot`. Major bumps and `0.x` breaking bumps park as Draft PRs for explicit human review.
- **3-Layer Smart Promotion & 7-Day Cooldown**: Scaffolded `.github/dependabot.yml` enforces a 7-day supply-chain cooldown. By default, Eggy opens or refreshes one idempotent Wednesday Rolling PR from `chore/dependabot` to `dev` with immediate Security Advisory fast-track; opt-in `auto-merge` mode enforces 6 hard security guardrails. For explicit CLI promotion in `branch-pool` mode, follow the 2-stage SOP: merge open bot PRs into `chore/dependabot` (`eggy deps pool --all`), verify remote CI + isolated local `pnpm verify` (`eggy deps check`), and once 100% green squash-merge `chore/dependabot -> dev` (`eggy deps promote --pool`).
- **Pre-Release Clean Remote Gate**: Before `eggy release` creates a new `release/v*` branch, Eggy prunes stale remote branches and enforces that `origin` contains strictly standing branches (`main`, `dev`, and `chore/dependabot`) with zero leftover topic or `dependabot/*` branches (`--allow-dirty-remote` explicit override only). After `eggy production` syncs `main -> dev`, Eggy also aligns `dev -> chore/dependabot` automatically. See [`eggy deps`](/cli/deps#promote) and [Eggy GitOps Marketplace Action](/guides/gitops).

---

## Unprotected & GitHub Free Private Repository Compatibility

Private repositories on GitHub Free (personal accounts without GitHub Pro, or organizations without GitHub Team/Enterprise) return HTTP `403` when configuring GitHub Branch & Tag Rulesets and may block Draft Pull Requests on Free organizations. Eggy allows **push, PR validation, release staging, production promotion, and deployment** to proceed smoothly on unprotected private and public repositories while surfacing a **persistent warning on every push & deploy** reminding you to upgrade GitHub (Pro/Team) or run `eggy init` / `/eggy setup` on public repos (`$0` free Rulesets).

To preserve strict Eggy GitFlow & security principles even without server-side GitHub Rulesets, Eggy enforces **5 compensating software guards**:

1. **Automatic `delete_branch_on_merge: false` Rollback**: Whenever `Eggy dev Protection` or Repository Rulesets cannot be activated, Eggy automatically keeps `delete_branch_on_merge: false` so GitHub never deletes `dev` upon Release PR merge.
2. **Software-Enforced CI, Codecov, CodeRabbit, & Peer-Review Gates**: `eggy push`, `eggy production`, `@eggysh/gitops`, and Eggy Studio verify head-commit CI checks, base-branch drift, and non-author human `APPROVED` reviews (for organizations) before merging into unprotected branches.
3. **Client-Side Local `.githooks` Guards**: `.githooks/pre-commit` and `.githooks/pre-push` block direct commits and direct pushes to `main`, `dev`, `release/*`, `hotfix/*`, and `refs/tags/v*`.
4. **Plan-Scoped Draft PR Auto-Fallback**: On GitHub Free private organization repos that reject Draft PRs, Eggy falls back to a non-Draft PR under full CI/review gates while keeping generic permission `403` errors fail-closed.
5. **Cloud Tag Signer & Attestation Integrity**: `api.eggy.sh` `/api/tag-sign` remains locked to `refs/heads/main`, `release.yml`, ancestry, and monotonic SemVer; private repositories guard `actions/attest` and public-Rekor `cosign` via `github.event.repository.private == false || vars.ENABLE_ATTESTATIONS == 'true'`.
