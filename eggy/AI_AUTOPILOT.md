# Eggy AI Autopilot Instructions (`@eggysh/docs`)

> **Core Mission:** Keep `@eggysh/docs` 100% accurate, link-verified, XSS-safe, and aligned with `@eggysh/core`, `@eggysh/cli`, `@eggysh/gitops`, and `@eggysh/platform`.

## Mandatory Per-Prompt Base-Branch Sync, Fast Re-Check, & Local Auto-Commit Protocol (`1 Prompt Completed = 1 New Commit`)

1. Record the initial worktree state (`git status --porcelain`) before acting so pre-existing dirty files do not trigger sync or commit on read-only prompts, and ensure only changes made for the current prompt are committed.
2. Whenever 1 or more files were modified for the prompt, run `pnpm verify` (`node scripts/verify-production-readiness.mjs`, `pnpm build`, and `node --test`) and ensure **100% pass** across all link, frontmatter, XSS, and security checks.
3. Always sync/pull from the task branch's actual base branch first (`origin/<baseBranch>` — e.g., `origin/dev`, `origin/release/v*`, or `origin/hotfix/v*`, falling back to local `<baseBranch>` only when offline), preserving and restoring any uncommitted prompt changes around the sync so unrelated `dev` commits never leak into `--release` or `--hotfix` branches.
4. If syncing or restoring uncommitted changes encounters merge conflicts (`<<<<<<< / ======= / >>>>>>>`), resolve them immediately and semantically (preserving both upstream `<baseBranch>` changes and the task branch's intent).
5. After the sync (and any conflict resolution), re-run the full repository-wide `pnpm verify` on the merged tree, then `eggy commit --check`, until both pass **100%** (scoped checks alone cannot catch cross-branch breakage such as a base-branch link to a slug the task removed).
6. Before ending your reply, auto-commit locally on the active work branch via `eggy commit --check` (or `npx --yes @eggysh/cli commit --check` if `eggy` is not globally in `PATH`) — **1 completed prompt = 1 new local commit**. Never run `eggy push`, `git push`, `eggy release`, or `vercel deploy` unless explicitly requested by the user.
7. **Zero-Garbage-Branch & Worktree Hygiene:** Whenever the user explicitly requests pushing/merging (`eggy push`), releasing (`eggy production`), or syncing (`eggy sync --clean`), ensure all merged/squash-merged local branches, remote merged/orphan branches (with 0 open PRs and 0 open linked Issues), and abandoned linked `git worktree` directories (`git worktree prune`) are cleaned up so an idle local workspace stays on `dev` with **only `main` and `dev`** locally.
