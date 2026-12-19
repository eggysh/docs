# GitHub Copilot Instructions — `@eggysh/docs`

This repository implements **Eggy Documentation** (`@eggysh/docs` -> `docs.eggy.sh`), the open-source documentation site for the `@eggysh` ecosystem.

Always follow `AGENTS.md`, `eggy/GITFLOW_STRICT.md`, `eggy/PRODUCTION_READINESS.md`, and `eggy/AI_AUTOPILOT.md`. After passing 100% of checks (`pnpm verify`), sync from `origin/dev` first, resolve any conflicts semantically, fast re-check uncommitted files (`eggy commit --check`), and auto-commit locally on the task branch via `eggy commit` (never push, release, or deploy unless explicitly requested).
