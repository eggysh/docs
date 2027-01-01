# AGENTS.md

Instructions for AI coding agents working in **@eggysh/docs** (official open-source Next.js 16 + locked `shadcn/ui` `b44FiwNyC` documentation suite for `docs.eggy.sh`, `docs-stg.eggy.sh`, `docs-hot.eggy.sh`, and `docs-dev.eggy.sh`).

On-demand domain specifications (read only the spec relevant to the domain you are editing):
- [eggy/LEGAL_COMPLIANCE.md](./eggy/LEGAL_COMPLIANCE.md) — Mandatory Pre-Execution Legal Confirmation Gate (STOP and ask the user before any change risking legal, IP, privacy, or compliance exposure; Singapore governing law + SIAC Singapore arbitration)
- [eggy/COPYRIGHT_AND_AUTHOR.md](./eggy/COPYRIGHT_AND_AUTHOR.md) — Copyright Eggy & Author Muhammad Rendra (`@license MIT`, zero exposed emails)
- [eggy/EGGYSH_LATEST_VERSION_POLICY.md](./eggy/EGGYSH_LATEST_VERSION_POLICY.md) — Immediate latest-version policy for `eggysh/*` 40-char SHAs & `@eggysh/*` (`@eggysh/cli@latest`)
- [eggy/GITFLOW_STRICT.md](./eggy/GITFLOW_STRICT.md) — Strict Eggy GitFlow, standing-branch hygiene, & zero out-of-band deployments
- [eggy/PRODUCTION_READINESS.md](./eggy/PRODUCTION_READINESS.md) — Supply-chain, 40-char Action SHA pinning, & security invariants
- [eggy/SECRET_ENV_POLICY.md](./eggy/SECRET_ENV_POLICY.md) — Fail-closed private/sensitive secret storage matrix
- [eggy/AI_AUTOPILOT.md](./eggy/AI_AUTOPILOT.md) & [eggy/THIRD_PARTY_STACK.md](./eggy/THIRD_PARTY_STACK.md)
- [eggy/DESIGN_SYSTEM.md](./eggy/DESIGN_SYSTEM.md) & [eggy/NEXTJS_BEST_PRACTICES.md](./eggy/NEXTJS_BEST_PRACTICES.md)

## Repository Layout

- `content/` — 21 structured Markdown guides (`index.md`, `guides/*.md`, `cli/*.md`) covering all 40 `@eggysh/cli` commands with validated frontmatter (`title`, `description`, `slug`, `order`).
- `src/app/` & `src/components/` — Next.js 16 App Router Server Components, `/api/health` & `/api/feedback` Route Handlers, untouched `src/components/ui/*` primitives, 3-pane `src/components/docs/*` shell, *Planet49* / `Sec-GPC: 1` cookie controls, and bilingual `/terms` & `/privacy` pages.
- `src/build-docs.mjs` & `scripts/` — Zero-dependency Node 24 Markdown/XSS/link builder (`search-manifest.json`, `version.json`, `health.json`) and security/UI/Next.js/production verifiers.
- `test/` — Node 24 SWC loader (`tsx-loader.mjs` with inline source maps) and behavioral suites (`test/{unit,component,integration,e2e}` + `test/docs.test.mjs`).

## Two-Speed Verification Commands

```sh
pnpm verify:fast      # Fast (< 30s) security, UI/Next.js verifiers, syntax check, lint, typecheck, & behavioral tests
pnpm check:security   # Security, secret/Trojan-Source scan, & production readiness verifier
pnpm lint             # ESLint v10 --max-warnings=0
pnpm verify           # Full pre-push / pre-release gate (verify:fast + production Next.js build)
```

## Non-Negotiable Rules

1. **Exclusive `pnpm` & UI/Next.js Standards (`eggy/DESIGN_SYSTEM.md`, `eggy/NEXTJS_BEST_PRACTICES.md`).** Preserve `shadcn` preset `b44FiwNyC` (`rtl: false`), untouched `src/components/ui/*`, official `<Table>` inside `min-w-0 max-w-full overflow-hidden`, zero header stage badges (stage only in left `<SidebarFooter>`, hidden on `PROD`), zero header double-naming, zero redundant left-sidebar `Surfaces`/`Ecosystem` groups, top-left Brand -> Eggy Landing Page, standardized `<SiteLegalFooter />` across every route & error boundary, thin Server Component `page.tsx`/`layout.tsx`, and pass `pnpm check:ui` + `pnpm check:nextjs`.
2. **Markdown Integrity, Privacy, & Secret Hygiene (`eggy/PRODUCTION_READINESS.md`, `eggy/SECRET_ENV_POLICY.md`).** Maintain valid frontmatter, zero broken internal links/anchors, strict HTML/JSON-LD escaping, safe credential placeholders only, *Planet49* opt-in preference storage, and active runtime `Sec-GPC: 1` enforcement.
3. **Strict Eggy GitFlow, 5 Smart Engineering & Security Rules, & Per-Prompt Local Auto-Commit (`eggy/GITFLOW_STRICT.md`).**
   - **Branch & Deploy Discipline:** Never commit on `main`, `dev`, `release/*`, or `hotfix/*`; never run `git checkout -b` / `git switch -c`; never push, tag, release, or deploy unless explicitly requested. `release/*` and `hotfix/v*` accept **ONLY** non-breaking `fix/*` branches (`eggy task fix "<bug>" --release` / `eggy hotfix "<bug>"`); route any non-`fix` or breaking `!` task to `origin/dev` via `eggy task <type> "<summary>"`. Newer `dev` commits stay frozen out of active releases by default.
   - **5 Smart Rules:** (1) Add/update real behavioral tests across `test/{unit,component,integration,e2e}` keeping 100% of `src/**` covered; (2) update `README.md` only on public contract changes; (3) use Two-Speed Verification (`pnpm verify:fast` locally, full `pnpm verify` before `eggy push` / `eggy release`); (4) pass `pnpm lint` (`--max-warnings=0`); and (5) pass `pnpm check:security`.
   - **Zero Over-Engineering, Reviewer Circuit Breaker, & Local Commit (`1 prompt = 1 commit`):** Keep Micro-PRs `<= 350` net source LOC; fix only active `Critical`/`Major` review blockers (`0` lines for `Minor`/`Nitpick`, max 2 review-fix rounds); finish every file-modifying prompt with `eggy commit --check` locally without pushing; and retain **only `main` and `dev`** locally once merged.
4. **Unprotected Private Repository Warn-and-Allow Policy (`eggy/GITFLOW_STRICT.md` Section 4).** Preserve accurate documentation for GitHub Free private repo warn-and-allow compatibility, persistent upgrade warnings, and the 5 compensating software guards across the 21-guide slug map.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
