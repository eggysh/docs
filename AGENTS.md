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
3. **Strict Eggy GitFlow & per-prompt local auto-commit (`1 prompt completed = 1 new commit` via `eggy commit` — `eggy/GITFLOW_STRICT.md`).** Never commit directly on protected branches (`main`, `dev`, `release/*`, `hotfix/*`) and never push, tag, release, or deploy unless explicitly requested by the user. Every single time you finish executing **any** user prompt that modifies, adds, or deletes any file (`git status --porcelain` non-empty; pure read-only Q&A skips committing) and passes 100% of checks (`pnpm verify`), always sync from `origin/dev` first, resolve any conflicts semantically, re-run the full repository-wide `pnpm verify` on the merged tree and `eggy commit --check` until 100% pass, and **before ending your reply**, auto-commit locally via `eggy commit --check` (or `npx --yes @eggysh/cli commit --check` if `eggy` is not globally in `PATH`, without pushing).
