# AGENTS.md

Instructions for AI coding agents working in **@eggysh/docs** (the official open-source documentation repository for `docs.eggy.sh`).

Mandatory specifications referenced by this repository:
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
3. **Follow GitOps discipline.** Do not commit, tag, or push unless explicitly requested by the user.
