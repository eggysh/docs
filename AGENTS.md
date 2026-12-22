@eggy/GITFLOW_STRICT.md
@eggy/AI_AUTOPILOT.md
@eggy/PRODUCTION_READINESS.md
@eggy/THIRD_PARTY_STACK.md

# AGENTS.md

Instructions for AI coding agents working in **@eggysh/docs** (the official open-source documentation repository for `docs.eggy.sh`).

Mandatory specifications referenced by this repository:
- `eggy/GITFLOW_STRICT.md`
- `eggy/PRODUCTION_READINESS.md`
- `eggy/AI_AUTOPILOT.md`

## Repository Layout

- `package.json` — Package metadata (`@eggysh/docs`), Node 24 engine constraint, and scripts (`build`, `check`, `check:production`, `test`, `verify`).
- `content/` — Structured Markdown guides (`index.md` and `guides/*.md`) with strict frontmatter (`title`, `description`, `slug`, `order`).
- `src/build-docs.mjs` — Deterministic Node 24 static site & search manifest generator (`dist/`) with HTML escaping and internal link validation.
- `test/docs.test.mjs` — Automated frontmatter, cross-link, XSS-escaping, and search-manifest tests (`node:test`).

## Non-Negotiable Rules

1. **Zero broken links or unescaped HTML.** Every Markdown document in `content/` must include valid frontmatter and pass `pnpm verify`.
2. **Never expose private SaaS secrets or internal credentials.** Keep all examples using safe placeholders (`<40-char-sha>`, `eggy_cli_...`, `https://api.eggy.sh`).
3. **Strict Eggy GitFlow, `release/*` & `hotfix/v*` `fix/*`-ONLY Rule, Default Release Freeze, Mandatory Auto-`dev` Task Creation, & per-prompt local auto-commit (`1 prompt completed = 1 new commit` via `eggy commit` — `eggy/GITFLOW_STRICT.md`).** Never commit directly on protected branches (`main`, `dev`, `release/*`, `hotfix/*`), never create local branches manually with `git checkout -b` / `git switch -c`, and never push, tag, release, or deploy unless explicitly requested by the user. **`release/*` and `hotfix/v*` strictly accept ONLY non-breaking `fix/*` (`fix: <summary>`) changes** (`eggy task fix "<bug>" --release` or `eggy hotfix "<bug>"`) — whenever the user asks for ANY non-`fix` task (`feat`, `docs`, `refactor`, `perf`, `test`, `chore`, `ci`, `build`, `style`, `security`, `revert`) or any breaking `!` task (including `fix!:`), even while checked out on `release/*`, `hotfix/v*`, `main`, `dev`, or an active `fix/*` staging/hotfix branch, record `git status --porcelain` first and immediately run `eggy task <type> "<summary>"` (adding `--breaking` for breaking changes, `--carry` if moving dirty edits for that new task, or `--no-carry` to keep unrelated dirty edits stashed) to create the 1:1 GitHub Issue and create-or-checkout `<type>/<slug>` (or `<type>-breaking/<slug>`) from `origin/dev`. **Default Release Freeze:** newer `dev` commits are strictly excluded from active `release/v*` / `hotfix/v*` by default; `eggy release` blocks while any `release/v*` or `hotfix/v*` is active or `dev` is behind `main`; `eggy production` promotes only the frozen release/hotfix (active `hotfix/v*` takes strict priority) and syncs `main -> dev`; `--resume` advances a frozen Draft `release/v*` without pulling `dev`; `--sync-dev` (on `release/v*` only, strictly forbidden on `hotfix/v*`) and `--cherry-pick <fix-sha>` are `[NOT RECOMMENDED]` non-breaking `fix`-only escape hatches. Every single time you finish executing **any** user prompt that modifies, adds, or deletes any file (`git status --porcelain` non-empty; pure read-only Q&A skips committing) and passes 100% of checks (`pnpm verify`), always sync from the task's actual remote base branch first (`origin/dev`, `origin/release/v*`, or `origin/hotfix/v*`, falling back to local `<baseBranch>` only when offline), resolve any conflicts semantically, re-run the full repository-wide `pnpm verify` on the merged tree until 100% pass (do not run `eggy commit --check` as a check-only step because it commits), and **before ending your reply**, auto-commit locally via `eggy commit --check` (or `npx --yes @eggysh/cli commit --check` if `eggy` is not globally in `PATH`, without pushing).
4. **Zero-Garbage-Branch & Worktree Hygiene.** After any explicit `eggy push`, `eggy production`, or `eggy sync --clean`, ensure all merged/squash-merged local branches, remote merged/orphan garbage branches (with 0 open PRs and 0 open linked Issues), and abandoned linked `git worktree` directories (`git worktree prune`) are cleaned up so an idle local workspace stays on `dev` with **only `main` and `dev`** locally.
