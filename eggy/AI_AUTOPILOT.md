# Eggy AI Autopilot Instructions (`@eggysh/docs`)

> **Core Mission:** Keep `@eggysh/docs` 100% accurate, link-verified, XSS-safe, and aligned with `@eggysh/core`, `@eggysh/cli`, `@eggysh/gitops`, and `@eggysh/platform`.

## Mandatory Post-Task Base-Branch Sync, Fast Re-Check, & Local Auto-Commit Protocol

1. Run `pnpm verify` (`node scripts/verify-production-readiness.mjs`, `pnpm build`, and `node --test`) and ensure **100% pass** across all link, frontmatter, XSS, and security checks.
2. Always sync/pull from the base branch first — prioritizing remote `origin/dev` (falling back to local `dev` only when offline).
3. If any merge conflicts (`<<<<<<< / ======= / >>>>>>>`) occur, resolve them immediately and semantically (preserving both upstream `origin/dev` changes and the task branch's intent).
4. Re-check **only the uncommitted / newly affected changes** (`eggy commit --check` & targeted checks) so verification stays fast and passes **100%**.
5. Auto-commit locally on the active work branch via `eggy commit` (following the task's scope when applicable or omitting scope when unscoped/unrelated). Never run `eggy push`, `git push`, `eggy release`, or `vercel deploy` unless explicitly requested by the user.
