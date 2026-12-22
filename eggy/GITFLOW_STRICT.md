# Strict Eggy GitFlow & Deployment Discipline (Non-Negotiable, Zero-Exception)

This specification defines the **immutable, zero-exception Eggy GitFlow, Branch Governance, Post-Task Local Auto-Commit, Release, and Deployment rule** for **@eggysh/docs** (`docs.eggy.sh`). Every AI coding agent and contributor **MUST** obey every rule below without exception.

---

## 1. Mandatory Per-Prompt Local Auto-Commit (`1 Prompt Completed = 1 New Commit` via `eggy commit`) vs. Zero Unauthorized Push/Deploy

1. **Mandatory Per-Prompt Remote-First Base-Sync, Conflict Resolution, Fast Re-Check, & Local Auto-Commit (`1 Prompt Completed = 1 New Commit Whenever Files Changed`):**
   - **Strict Per-Prompt Rule:** Every single time an AI coding agent finishes executing **any** user prompt that modifies, adds, or deletes any file (`git status --porcelain` non-empty; pure read-only Q&A with 0 changed files skips committing) on a governed work branch (`<type>/<slug>` branched from `dev`, or non-breaking `fix/<slug>` branched from `release/v*` / `hotfix/v*`) and **100% of unit tests, security checks, link/XSS checks, and governance verifiers have passed**:
     0. **Ensure Governed Work Branch & Enforce `release/*` / `hotfix/v*` `fix/*`-ONLY Routing:** Never create branches manually with `git checkout -b`, `git switch -c`, or `git branch`. `release/v*` and `hotfix/v*` strictly accept **ONLY** non-breaking `fix/*` (`fix: <summary>`) bug-fix tasks (`eggy task fix "<bug>" --release` or `eggy hotfix "<bug>"`). Whenever any non-`fix` task (`feat`, `docs`, `refactor`, `perf`, `test`, `chore`, `ci`, `build`, `style`, `security`, `revert`) or any breaking `!` task (including `fix!:`) is requested — even while checked out on `release/*`, `hotfix/v*`, `main`, `dev`, or an active `fix/*` staging/hotfix branch — immediately run `eggy task <type> "<summary>"` (passing `--breaking` for breaking changes, `--carry` when moving dirty edits belonging to the new task, or `--no-carry` to keep unrelated dirty edits in `git stash list`) to create the 1:1 GitHub Issue and create-or-checkout `<type>/<slug>` (or `<type>-breaking/<slug>`) from `origin/dev`.
     1. **Always Sync from Base Branch First (Remote-First Priority):** Preserve uncommitted task changes first (e.g., via `git stash push --include-untracked`), fetch and sync/pull from the remote base branch (`origin/<baseBranch>`, e.g., `origin/dev`, `origin/release/v*`, or `origin/hotfix/v*`, falling back to local `<baseBranch>` only when offline), and then restore the uncommitted changes (`git stash pop`).
     2. **Immediate Semantic Conflict Resolution:** If syncing from `<baseBranch>` or reapplying uncommitted changes encounters any conflict markers (`<<<<<<< / ======= / >>>>>>>`), immediately resolve every conflict semantically (preserving **both** upstream `<baseBranch>` changes and the task branch's intent — never blindly drop changes with `--ours`/`--theirs`).
     3. **Repository-Wide Re-Verification After Sync (100% Pass Required):** After base-branch sync (and after any conflict resolution), re-run the full repository-wide `pnpm verify` on the merged tree until **100% pass** across all checks (do **not** run `eggy commit --check` as a check-only step because it commits once checks pass). Checks scoped only to uncommitted or targeted changes are not sufficient: a base-branch change (e.g., a new link to a slug the task removed) can break the combined tree even when both branches pass on their own.
     4. **Automatic Local Task-Branch Commit (`eggy commit`):** Before ending your reply to the user, immediately auto-commit locally on the active task branch via `eggy commit --check --title "<type>[(<scope>)]: <summary>" --desc "<concise change description>"` (or `npx --yes @eggysh/cli commit --check ...` if `eggy` is not globally in `PATH`). Follow the task's scope (`<type>(<scope>): <summary>`) when the task was created with a scope and the modified code pertains to that scope; omit the scope (`<type>: <summary>`) when the task has no scope or when the committed changes are unrelated to the task's scope. Producing **1 clean local commit per completed prompt** squashes into a single verified commit upon PR merge into `dev`.
2. **Never Push, Tag, Merge Into Protected Branches, Release, or Deploy Without Explicit User Instruction:**
   - Local auto-commit applies **only** to `eggy commit` on active task branches (`<type>/<slug>`).
   - Unless the user **explicitly** requests that exact action in the current prompt, you **MUST NEVER** execute `git push`, `git tag`, `git merge` into protected branches, `eggy push`, `eggy release`, `eggy production`, `vercel deploy`, `vercel --prod`, or any out-of-band deployment command.

---

## 2. Governed 4-Stage Documentation Domains (`docs.eggy.sh`) & Zero Out-of-Band Deployments

- **Development (`dev` -> `https://docs-dev.eggy.sh`):** Updated exclusively by governed Squash Merges from `<type>/<slug>` PRs or zero-diff back-sync from `main`.
- **Release Staging (`fix/<slug> -> release/v*` -> `https://docs-stg.eggy.sh`):** Cut exclusively from `dev` (`eggy release`), accepts **only** non-breaking `fix/*` UAT bug-fix PRs (`eggy task fix "<bug>" --release` + `eggy push`; all non-`fix` tasks branch from `dev` via `eggy task <type> "<summary>"`), verified on `stg`, promoted into `main`, and automatically deleted upon merge.
- **Hotfix Staging (`fix/<slug> -> hotfix/v*` -> `https://docs-hot.eggy.sh`):** Cut exclusively from `main` (`eggy hotfix`), accepts **only** non-breaking `fix/*` urgent bug-fix PRs, verified on `hot`, promoted into `main`, and automatically deleted upon merge.
- **Default Release Freeze & Pre-Flight `main -> dev` Sync Gate:** Once `release/v*` or `hotfix/v*` is active, newer commits merged into `dev` are strictly excluded by default. `eggy release` blocks while any `release/v*` or `hotfix/v*` is in flight OR while `dev` has not synced 100% of `main` commits (`dev` behind `main` or open `chore/sync-main-*` PR). `eggy production` promotes only the frozen `release/v*` or `hotfix/v*` (active `hotfix/v*` takes strict priority over `release/v*`) and syncs `main -> dev`; `eggy release --resume` advances a frozen Draft `release/v*` without pulling newer `dev` commits. `--sync-dev` (strictly forbidden on `hotfix/v*`; strictly non-breaking `fix` delta commits only on `release/v*`) and `eggy task fix "<bug>" --release|--hotfix --cherry-pick <fix-sha>` are explicitly `[NOT RECOMMENDED]` escape hatches requiring full CI/Codecov/CodeRabbit re-verification.
- **Production (`main` -> `https://docs.eggy.sh`):** Updated exclusively by merging a verified `release/v*` or `hotfix/v*` PR into `main` via GitHub-Verified Merge Commit.

---

## 3. Protected Branch, Hook, & Signature Integrity

1. **Never Commit Directly on Protected Branches & Enforce `release/*` / `hotfix/v*` `fix/*`-ONLY Routing:**
   - Direct local commits and local merges on `main`, `dev`, `release/*`, and `hotfix/*` are strictly forbidden, as is manual `git checkout -b` / `git switch -c`.
   - `release/*` and `hotfix/v*` accept **ONLY** non-breaking `fix/*` (`fix: <summary>`) tasks; any non-`fix` prompt must auto-run `eggy task <type> "<summary>"` to create the 1:1 GitHub Issue and create-or-checkout `<type>/<slug>` from `origin/dev`.
2. **Never Bypass Git Hooks or Branch Protections:**
   - `--no-verify`, `--force`, `--force-with-lease` on shared/protected refs, disabling `.githooks/*`, or weakening `.github/eggy.json` / GitHub Rulesets to bypass checks are strictly forbidden.
