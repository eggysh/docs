---
title: "eggy task, commit, push, status & sync"
description: "Complete CLI reference and all flags for daily governed delivery: eggy task, eggy commit, eggy push, eggy status, eggy watch, eggy sync, and eggy stash."
slug: "/cli/delivery"
order: 11
---

# Daily Governed Delivery Commands

Complete flag-by-flag reference for day-to-day Eggy development: creating linked task branches, running local remote-first synced & verified commits, shipping gated Draft PRs, inspecting governance state, and synchronizing clones.

## `eggy task`

**Aliases:** `branch`, `issue`

```sh
eggy task [<commit-convention>] ["<task-title>"] [--scope <scope-name>] [--desc <description|file|@file>] [options]
```

Supported conventions: `feat`, `fix` (default `dev`, or `--hotfix` / `--release`), `security`, `perf`, `refactor`, `docs`, `build`, `ci`, `chore`, `test`, `style`, `revert` (or custom `allowedTypes` in `.github/eggy.json`).

### Automated 10-Step Task Bootstrap

1. Fails closed if unresolved local Git conflicts exist.
2. Auto-stashes any uncommitted local changes via `git stash push --include-untracked`.
3. Checks out the target base branch (`dev`, `hotfix`, or active `release/v*`).
4. Creates GitHub Issue `<type>[(<scope>)]: <task-title>` using `--desc` (inline or external file) and automatically embeds Eggy's **5 Strict Mandatory Task Rules** Definition-of-Done checklist (`<!-- eggy-task-dod: v1 -->`) — identical across `eggy task`, `eggy hotfix`, and Eggy Studio.
5. Assigns the newly created Issue to its creator.
6. Creates 1:1 linked remote branch `<type>/[<scope>/]<task-slug>` (or `<type>-breaking/...`) on GitHub.
7. Runs `git fetch --all --prune` and `git pull --all --prune --ff-only`.
8. Verifies local base branch matches `origin/<base>` and the new branch is fetched.
9. Prunes stale local branches whose remote tracking branches were deleted.
10. Checks out the new branch, marks `branch.<name>.eggyTaskStrictRules=v1`, re-applies stashed edits by default (unless `--no-carry`), and prints the 5 mandatory task rules.

### Mandatory 5 Strict Eggy Task Rules

1. **Always Add Automated Tests:** Add or update **unit tests**, **component tests** covering every UI component and view, **integration tests**, and **E2E tests** so 100% of source files remain tested for every new task created by Eggy.
2. **Always Update `README.md` When Relevant:** Update `README.md` whenever the task relates to anything already written in `README.md` or affects repository users or readers.
3. **Always Run All Test Suites at Task Completion:** Execute **unit tests**, **integration tests**, **component tests**, and **E2E tests** via `pnpm test` at the end of every task with **100% pass**.
4. **Always Run Code Lint Check:** Execute mandatory code lint verification using **ESLint** `--max-warnings=0` by default via `pnpm lint` with zero errors and zero warnings.
5. **Always Run Security Check:** Execute zero-risk security checks via `pnpm check:security` — scanning staged secrets, Trojan-Source CVE-2021-42574 BiDi characters, `scripts/verify-security.mjs`, and `scripts/verify-production-readiness.mjs` with zero findings.

### All `eggy task` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `-s, --scope <scope-name>` | — | Optional Conventional Commit scope (`a-z`, `0-9`, `-`; max 32 chars). |
| `-b, --breaking` | `false` | Mark task as Conventional Commits 1.0.0 breaking change (`<type>!` & `<type>-breaking/...`). |
| `--hotfix` | `false` | (`eggy task fix` only) Cut `fix/*` branch from `<hotfix-branch>` instead of `<dev-branch>`. |
| `--release [vX.Y.Z]` | `false` | (`eggy task fix` only) Cut `fix/*` branch from active `release/v*` branch instead of `<dev-branch>`. |
| `--release-branch <name>` | — | (`eggy task fix` only) Explicit `release/v<semver>` branch target. |
| `--cherry-pick <sha>` | — | (`eggy task fix --release\|--hotfix` only, `[NOT RECOMMENDED]`) Cherry-pick a non-breaking fix commit onto the newly created branch before full CI/CodeRabbit verification. |
| `--carry`, `--pop-stash` | `true` *(default)* | Automatically re-apply stashed local changes onto the newly checked-out branch (`--no-carry` keeps stash). |
| `--offline` | `false` | Create a governed local `<type>/<slug>` branch offline and defer 1:1 GitHub Issue creation until the first online `eggy push`. |
| `-d, --desc <text\|file\|@file>` | — | Issue description text or path to a Markdown/text file (alias: `--description`). |
| `--desc-file <path>` | — | Explicitly read Issue description from a file path. |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override. |
| `--dev-branch <name>` | From `.github/eggy.json` or `dev` | Integration branch override. |
| `--dry-run` | `false` | Preview validated Issue title, linked branch name, and base target without calling APIs. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `-y, --yes` | `false` | Non-interactive parity flag. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy commit`

**Aliases:** `ci-local`, `checkpoint`

```sh
eggy commit [options] ["<summary>" | <file>...]
```

Executes governed local staging, remote-first `origin/<base>` sync with offline fallback, fast incremental verification via `--check`, NUL-delimited staged supply-chain scanning for secrets, 50 MiB size limits, symlink escapes, orphan nested `.git` gitlinks, Trojan Source BiDi characters, and conflict markers, plus Conventional Commit & diff-summary generation strictly **without pushing**.

### All `eggy commit` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `-t, --title <summary>` | Auto-derived | Explicit Conventional Commit header or plain summary (auto-prefixed with branch type). |
| `-m, --message <summary>` | — | Alias for `--title`. |
| `-d, --desc <text>` | Auto-summarized | Explicit multi-line commit body description (alias: `--description`). |
| `-s, --scope <scope-name>` | Inherited when relevant | Explicit Conventional Commit scope override. |
| `--no-scope` | `false` | Omit Conventional Commit scope even when task branch has a scope. |
| `-b, --breaking` | `false` | Mark commit as breaking change (`!` + `BREAKING CHANGE:` footer). |
| `--ai` | `false` | Synthesize commit summary & description via configured AI provider (`gemini-3.5-flash-lite` primary, `gemini-4-hydrogen` fallback, `claude-sonnet-4-6`, `gpt-4.1-mini`, with secret redaction, multi-key failover, `--dry-run --ai` preview, and automatic deterministic fallback). |
| `--staged` | `false` | Commit only pre-staged Git index files instead of running `git add -A`. |
| `-u, --tracked` | `false` | Stage & commit only modified/deleted tracked files (`git add -u`), leaving untracked files untouched. |
| `-f, --file <path>` | *(repeatable)* | Stage & commit only the specified repository file/path. |
| `--check` | `false` | Run full task-completion checks on uncommitted/affected workspaces before committing (deduplicating identical test scripts so aliased starter suites execute once): TypeScript (`tsc --noEmit`), mandatory code lint (**ESLint** `--max-warnings=0` by default, flat & legacy configs, plus `lint`), 100% unit/integration/component/E2E test suites (zero untested code), zero-risk security checks (`check:security`, `verify-security.mjs`, `verify-production-readiness.mjs`, Trojan-Source/secret scan), and `README.md` / test-presence hygiene (`requireTaskTests`). |
| `--skip-verify` | `false` | Skip fast local governance & syntax verifier checks before committing. |
| `--no-sync` | `false` | Skip fetching/merging latest base branch before committing. |
| `--allow-empty` | `false` | Allow creating an empty checkpoint commit when no files changed. |
| `--set-task-title` | `false` | Persist explicit `--title` as the branch's canonical PR/Squash task title (must match branch `<type>/`). |
| `--base <name>` | Auto-detected | Target base branch override (`branch.<name>.eggyBase` or `dev`). |
| `--hotfix` | `false` | Target the configured hotfix branch (requires a `fix/<slug>` work branch). |
| `--dev-branch <name>` | From `.github/eggy.json` or `dev` | Integration branch override. |
| `-C, --cwd <dir>` | Current directory | Run as if started in `<dir>`. |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override. |
| `--dry-run` | `false` | Preview resolved commit title, description, scope decision, & files without committing. |
| `-y, --yes` | `false` | Non-interactive parity flag. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy push`

**Aliases:** `pr`, `ship`

```sh
eggy push [options]
```

Runs `eggy commit` first, pushes the branch to `origin`, synchronizes `1 Issue = 1 Branch = 1 PR`, opens/updates a **Draft PR**, gates CI & Codecov with live progress heartbeats, promotes to **Ready for Review**, gates configured **Universal Multi-Reviewer** AI & human reviews (CodeRabbit default, Greptile, Cursor Bugbot, GitHub Copilot, Gemini Code Assist, Claude, or `none`) on the **exact current `headSha`** using 3-signal verification (completion signal, explicit review state, and active inline thread severity under `min_blocking_severity: "major"`, treating `Minor`/`Trivial` notes as non-blocking and enforcing the Hard 2-Round Circuit Breaker; or hands off to Eggy Cloud via `--async`), squash-merges into `<dev-branch>`, deletes the remote branch, checks out `<dev-branch>`, fetches & prunes, and cleans stale local branches.

### All `eggy push` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `-C, --cwd <dir>` | Current directory | Run as if started in `<dir>`. |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override. |
| `--base <name>` | Auto-detected | Target base branch override (`dev`, `hotfix`, or `release/v*`). |
| `--hotfix` | `false` | Target configured hotfix branch (requires `fix/<slug>`). |
| `--dev-branch <name>` | From `.github/eggy.json` or `dev` | Integration branch override. |
| `-t, --title <summary>` | — | Override Conventional Commit / Issue / PR / Squash title (alias: `-m, --message`). |
| `-d, --desc <text>` | — | Explicit multi-line commit body description (alias: `--description`). |
| `-s, --scope <scope-name>` | — | Explicit Conventional Commit scope override. |
| `--no-scope` | `false` | Omit Conventional Commit scope. |
| `-b, --breaking` | `false` | Mark commit/PR as a breaking change (`!`). |
| `--ai` | `false` | Synthesize commit summary & description from scrubbed staged diff. |
| `--staged` | `false` | Commit only pre-staged Git index files. |
| `-u, --tracked` | `false` | Commit only modified/deleted tracked files (`git add -u`). |
| `-f, --file <path>` | *(repeatable)* | Commit only the specified repository file/path. |
| `--check` | `false` | Run incremental TypeScript, ESLint, & targeted unit tests before pushing. |
| `--skip-verify` | `false` | Skip fast local governance verifier scripts before pushing. |
| `--[no-]coderabbit-cli` | `false` | Opt-in pre-push local `coderabbit review` execution (disabled by default so normal Micro-PR pushes rely on fast Cloud auto-approvals). |
| `--next <type/slug>` | — | Automatically check out a fresh local work branch after squash-merging. |
| `--draft-only` | `false` | Commit, push, and open/update Draft PR without waiting for checks or merging. |
| `--ready-only` | `false` | Gate CI/Codecov & CodeRabbit and mark Ready for Review without auto-merging (ideal for org human reviews). |
| `--async` | `false` | Commit, push, open/update Draft PR, and return immediately while Eggy Cloud Auto-Merge completes in background. |
| `--dry-run` | `false` | Validate branch governance, conflicts, and planned PR/Squash title without committing or calling APIs. |
| `--[no-]create-issue` | `true` | Auto-create matching Issue when none exists. |
| `--wait-timeout-ms <ms>` | `900000` | Max wait time per CI/review gate in milliseconds. |
| `--poll-interval-ms <ms>` | `5000` | Polling interval in milliseconds. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `-y, --yes` | `false` | Non-interactive parity flag. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

> **Unprotected Repository Warnings (`eggy push`):** When pushing to an unprotected branch (such as a Private repository on GitHub Free), `eggy push` proceeds under Eggy's software CI, base-drift, and Organization peer-review guards (with automatic non-Draft PR fallback on Free org repos) while printing a persistent warning reminding you to upgrade GitHub (Pro/Team) or run `eggy init`. You can also monitor active PR CI and CodeRabbit review completion from the terminal via the `eggy watch <pr-number> [--repo <owner/repo>] [--auto-trigger] [--interval-sec 5] [--timeout-sec 1800] [--json]` shorthand.

---

## `eggy status`

**Aliases:** `st`, `info`

```sh
eggy status [options]
```

Displays active local branch, working-tree cleanliness, linked GitHub Issue, ahead/behind commit counts vs `dev`, active `dev` merge-queue lock state, latest published release tag, and next calculated monotonic SemVer tag.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--repo <owner/repo>` | Auto-detected | Target GitHub repository override. |
| `--dev-branch <name>` | `dev` | Integration branch to compare against. |
| `--offline` | `false` | Inspect local Git & tag state only with zero network requests. |
| `--timeout-ms <ms>` | `15000` | Per-request HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON snapshot. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy watch`

```sh
eggy watch <pr-number> [options]
```

Streams zero-token Pull Request CI checks and 3-signal Universal Multi-Reviewer gates (CodeRabbit, Greptile, Cursor Bugbot, GitHub Copilot, Gemini Code Assist, Claude) until the Pull Request is merged, ready, or blocked — exiting non-zero whenever CI fails or active `Critical`/`Major` review findings remain, with Anti-Flip-Flop resolved-thread memory and Hard 2-Round Circuit Breaker enforcement.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--pr <number>` | Positional `<pr-number>` | Explicit Pull Request number to monitor. |
| `--repo <owner/repo>` | Auto-detected | Target GitHub repository override. |
| `--reviewer <csv>` | From `.github/eggy.json` or `coderabbit` | Comma-separated active AI PR reviewer providers (`coderabbit`, `greptile`, `cursor`, `copilot`, `gemini`, `claude`, or `none`). |
| `--auto-trigger` | `false` | Automatically post the configured reviewer trigger comment once CI passes and the PR is Ready for Review. |
| `--interval-sec <sec>` | `5` | Polling interval in seconds. |
| `--timeout-sec <sec>` | `1800` | Maximum watch duration in seconds before timing out. |
| `-y, --yes` | `false` | Non-interactive parity flag. |
| `--json` | `false` | Output structured JSON result including blocking findings and resolved-file memory. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy sync`

**Alias:** `pull`

```sh
eggy sync [options]
```

Fetches and prunes remote-tracking refs & tags across `origin`, prunes stale worktrees & unlocks clean secondary worktrees holding standing branches, fast-forwards local `main` and `dev`, prunes squash-merged and remote-deleted local branches plus stale remote merged/orphan branches with 0 open PRs and 0 open linked Issues, self-heals disabled Eggy Rulesets, and safely carries uncommitted working-tree changes by default.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--dev-branch <name>` | `dev` | Integration branch to fast-forward & check out. |
| `--carry` | `true` | Auto-stash and re-apply uncommitted changes. |
| `--no-carry` | `false` | Keep uncommitted changes stashed without re-applying. |
| `--clean` | `false` | Also prune never-pushed local branches with 0 unmerged changes and 100%-redundant manual stashes while preserving any unique unmerged work. |
| `--prune-remote` | `true` (online) | Prune stale merged/orphan/already-released remote branches on `origin` that have 0 open PRs and 0 open linked Issues. |
| `--no-prune-remote` | `false` | Skip remote garbage-branch pruning on `origin`. |
| `--resolve [auto\|ours\|theirs]` | — | Check out active Tier-3 `chore/sync-<main>-*` branch and linearly cherry-pick remaining `dev` commits (optional mode: `auto`, `ours`, or `theirs`). |
| `--dry-run` | `false` | Preview local branch & stash plan without fetching or mutating refs. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy stash`

**Alias:** `stashes`

```sh
eggy stash [list|show|clean|apply|pop|drop|branch] [options]
```

Pure non-AI local Zero-Orphan-Stash manager powered by read-only 3-parent (`S` working tree, `S^2` staged index, `S^3` untracked/all tree) cryptographic equivalence against `origin/dev` and `origin/main`:

- **`eggy stash list`**: Classifies every stash entry as `[REDUNDANT]`, `[EGGY-CONFLICT]`, `[EGGY-PARKED]`, or `[MANUAL]`, with changed file counts.
- **`eggy stash show [index|stash@{i}]`**: Displays the tracked diff and any untracked `S^3` file list.
- **`eggy stash clean`**: Drops **only** stashes mathematically proven 100% redundant in `origin/dev` or `origin/main` using TOCTOU-safe reverse-order OID verification (strictly protecting ignored files from `git stash -a`, staged-only `S^2` edits, and any non-redundant work).
- **`eggy stash apply` / `eggy stash pop [index]`**: Applies (and OID-verified drops on `pop`) onto an active governed work branch (blocks applying directly onto `main`).
- **`eggy stash drop <index|stash@{i}>`**: OID-verified drop (requires confirmation or `--force` for non-redundant manual stashes).
- **`eggy stash branch <type> "<title>" [--stash <index>]`**: Creates a governed 1:1 GitHub Issue + remote task branch via `eggy task` and restores the exact stash OID onto it.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--stash <index\|ref>` | `stash@{0}` | Target stash index or selector for `eggy stash branch`. |
| `--eggy-only` | `false` | With `clean`: prune only redundant Eggy auto-stashes (leave redundant manual stashes). |
| `-f, --force` | `false` | With `drop`: allow dropping a non-redundant manual stash non-interactively. |
| `-s, --scope <scope>` | — | With `branch`: optional Conventional Commit scope. |
| `-b, --breaking` | `false` | With `branch`: create a breaking (`<type>-breaking/*`) governed branch. |
| `--dry-run` | `false` | With `clean`, `apply`, `pop`, `drop`, or `branch`: preview planned stash actions locally without mutating Git refs or stashes. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |
