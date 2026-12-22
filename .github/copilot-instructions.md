# GitHub Copilot Instructions — `@eggysh/docs`

This repository implements **Eggy Documentation** (`@eggysh/docs` -> `docs.eggy.sh`), the open-source documentation site for the `@eggysh` ecosystem.

Always follow `AGENTS.md`, `eggy/GITFLOW_STRICT.md`, `eggy/PRODUCTION_READINESS.md`, `eggy/AI_AUTOPILOT.md`, `eggy/DESIGN_SYSTEM.md`, and `eggy/NEXTJS_BEST_PRACTICES.md`. Every single time you finish executing **any** user prompt that changes files (`git status --porcelain` non-empty) and passes 100% of checks (`pnpm verify`), sync from `origin/dev` first, resolve any conflicts semantically, re-run the full repository-wide `pnpm verify` on the merged tree, and auto-commit locally before ending your reply via `eggy commit --check` (or `npx --yes @eggysh/cli commit --check` — `1 completed prompt = 1 new local commit`, never push/release/deploy unless explicitly requested).
