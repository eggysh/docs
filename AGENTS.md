@eggy/COPYRIGHT_AND_AUTHOR.md
@eggy/LEGAL_COMPLIANCE.md
@eggy/EGGYSH_LATEST_VERSION_POLICY.md
@eggy/GITFLOW_STRICT.md
@eggy/AI_AUTOPILOT.md
@eggy/PRODUCTION_READINESS.md
@eggy/THIRD_PARTY_STACK.md
@eggy/DESIGN_SYSTEM.md
@eggy/NEXTJS_BEST_PRACTICES.md

# AGENTS.md

Instructions for AI coding agents working in **@eggysh/docs** (the official open-source Next.js 16 + strict `shadcn` `b44FiwNyC` documentation repository for `docs.eggy.sh`, `docs-stg.eggy.sh`, `docs-hot.eggy.sh`, and `docs-dev.eggy.sh`).

Mandatory specifications referenced by this repository:
- `eggy/LEGAL_COMPLIANCE.md` (Mandatory Pre-Execution Legal Confirmation Gate — STOP and ask the user for confirmation before executing any prompt that could violate international legal, IP, privacy, billing, or compliance rules)
- `eggy/EGGYSH_LATEST_VERSION_POLICY.md` (Mandatory Immediate Latest-Version Policy for all `https://github.com/eggysh` `eggysh/*` and `@eggysh/*` sources & zero-cooldown Dependabot `exclude`)
- `eggy/GITFLOW_STRICT.md`
- `eggy/PRODUCTION_READINESS.md`
- `eggy/AI_AUTOPILOT.md`
- `eggy/DESIGN_SYSTEM.md`
- `eggy/NEXTJS_BEST_PRACTICES.md`

## Repository Layout

- `package.json` — Package metadata (`@eggysh/docs`), Node 24 engine constraint, Next.js 16 App Router + official `shadcn` preset `b44FiwNyC` dependencies, ESLint v10 flat-config toolchain, and scripts (`dev`, `build`, `build:static`, `lint`, `typecheck`, `check`, `check:security`, `check:ui`, `check:nextjs`, `check:production`, `test:unit`, `test:component`, `test:integration`, `test:e2e`, `test`, `verify`).
- `eslint.config.mjs` — Strict zero-warning ESLint v10 flat configuration (`eslint --max-warnings=0 .`) powered by `@eslint/js`, `@babel/eslint-parser`, `@babel/preset-typescript`, `@next/eslint-plugin-next` (`core-web-vitals`), `eslint-plugin-react-hooks`, and `eslint-config-prettier`.
- `content/` — Structured Markdown guides (`index.md`, `guides/*.md`, `cli/*.md`) with strict frontmatter (`title`, `description`, `slug`, `order`).
- `src/app/` — Next.js 16 App Router Server Components & Route Handlers (`layout.tsx`, `page.tsx`, `[...slug]/page.tsx`, `terms/page.tsx`, `privacy/page.tsx`, `api/health/route.ts`, `api/feedback/route.ts`, `robots.ts`, `sitemap.ts`, `manifest.ts`, `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx`, `globals.css`).
- `src/components/` — Official untouched `shadcn` `base-maia` primitives (`src/components/ui/*`) and 3-pane documentation shell (`src/components/docs/*`: Left Main Navigation `<Sidebar>`, Center Article + Search `<Dialog>`, Right Sticky Sub-Navigation `<ScrollArea>` with scroll-spy & scroll-up/scroll-down controls).
- `src/build-docs.mjs` — Deterministic Node 24 Markdown validator, HTML escaper, heading extractor, and static/public manifest generator (`search-manifest.json`, `version.json`, `health.json`).
- `scripts/` — Automated security & governance verifiers (`verify-security.mjs`, `verify-production-readiness.mjs`, `verify-design-system.mjs`, `verify-nextjs-best-practices.mjs`).
- `test/` — Node 24 TypeScript/TSX loader (`tsx-loader.mjs`) and 100% zero-untested-code suites (`test/unit/docs-lib-and-build.unit.test.tsx`, `test/component/docs-components.component.test.tsx` rendering every custom component, every `src/components/ui/*.tsx` primitive, and every App Router view, `test/integration/docs-api-and-routes.integration.test.ts`, `test/e2e/docs-journeys.e2e.test.tsx`, and `test/docs.test.mjs`).

## Non-Negotiable Rules

1. **Strict adherence to `eggy/DESIGN_SYSTEM.md` & `eggy/NEXTJS_BEST_PRACTICES.md` (`b44FiwNyC`, `rtl: false`).** Keep official `shadcn` primitives under `src/components/ui/*` untouched, never use raw HTML controls (including raw `<table>` — always use official `<Table>` wrapped in `min-w-0 max-w-full overflow-hidden`) or hardcoded Tailwind palettes, ensure every wide/tall content area is cleanly scrollable, **never render environment/stage badges or switchers in any header** (stage belongs only in left `<SidebarFooter>` beside `{APP_VERSION}`, hidden on `PROD`), **never double-name `"Eggy Docs"`/`"Docs"` in header left `<Breadcrumb>`**, **never add redundant left-sidebar `Surfaces`/`Ecosystem` groups** (already in `<SiteLegalFooter />`), **always wire top-left Brand click to the Eggy Landing Page**, keep `<SiteLegalFooter />` standardized across every page including `not-found.tsx`, `error.tsx`, and `global-error.tsx`, keep `page.tsx` and `layout.tsx` as thin Server Components with Client-Side First interactive islands, and pass `pnpm check:ui` + `pnpm check:nextjs`.
2. **Zero broken links or unescaped HTML.** Every Markdown document in `content/` must include valid frontmatter and pass `pnpm verify`.
3. **Never expose private SaaS secrets or internal credentials.** Keep all examples using safe placeholders (`<40-char-sha>`, `eggy_cli_...`, `https://api.eggy.sh`).
4. **Strict Eggy GitFlow, 5 Strict Mandatory Task Rules (Zero Untested Code), `release/*` & `hotfix/v*` `fix/*`-ONLY Rule, Default Release Freeze, Mandatory Auto-`dev` Task Creation, & per-prompt local auto-commit (`1 prompt completed = 1 new commit` via `eggy commit` — `eggy/GITFLOW_STRICT.md`).** For every task started via `eggy task` or Eggy Studio, ALWAYS enforce zero untested code: (1) add/update **unit tests**, **UI component tests** (covering every custom component, UI primitive, and App Router view), **integration tests**, and **E2E tests** so 100% of `src/**` files remain covered; (2) update `README.md` whenever changes relate to documented behavior or affect users/readers; (3) run unit, component, integration, and E2E test suites (`pnpm test`) at task completion with **100% pass**; (4) run mandatory ESLint checks (`pnpm lint` / `eslint --max-warnings=0 .`, zero errors and zero warnings); and (5) run zero-risk security checks (`pnpm check:security` executing `scripts/verify-security.mjs` + `scripts/verify-production-readiness.mjs` + secret/Trojan-Source scan). Never commit directly on protected branches (`main`, `dev`, `release/*`, `hotfix/*`), never create local branches manually with `git checkout -b` / `git switch -c`, and never push, tag, release, or deploy unless explicitly requested by the user. **`release/*` and `hotfix/v*` strictly accept ONLY non-breaking `fix/*` (`fix: <summary>`) changes** (`eggy task fix "<bug>" --release` or `eggy hotfix "<bug>"`) — whenever the user asks for ANY non-`fix` task (`feat`, `docs`, `refactor`, `perf`, `test`, `chore`, `ci`, `build`, `style`, `security`, `revert`) or any breaking `!` task (including `fix!:`), even while checked out on `release/*`, `hotfix/v*`, `main`, `dev`, or an active `fix/*` staging/hotfix branch, record `git status --porcelain` first and immediately run `eggy task <type> "<summary>"` (adding `--breaking` for breaking changes, `--carry` if moving dirty edits for that new task, or `--no-carry` to keep unrelated dirty edits stashed) to create the 1:1 GitHub Issue and create-or-checkout `<type>/<slug>` (or `<type>-breaking/<slug>`) from `origin/dev`. **Default Release Freeze:** newer `dev` commits are strictly excluded from active `release/v*` / `hotfix/v*` by default; `eggy release` blocks while any `release/v*` or `hotfix/v*` is active or `dev` is behind `main`; `eggy production` promotes only the frozen release/hotfix (active `hotfix/v*` takes strict priority) and syncs `main -> dev`; `--resume` advances a frozen Draft `release/v*` without pulling `dev`; `--sync-dev` (on `release/v*` only, strictly forbidden on `hotfix/v*`) and `--cherry-pick <fix-sha>` are `[NOT RECOMMENDED]` non-breaking `fix`-only escape hatches. Every single time you finish executing **any** user prompt that modifies, adds, or deletes any file (`git status --porcelain` non-empty; pure read-only Q&A skips committing) and passes 100% of checks (`pnpm verify`), always sync from the task's actual remote base branch first (`origin/dev`, `origin/release/v*`, or `origin/hotfix/v*`, falling back to local `<baseBranch>` only when offline), resolve any conflicts semantically, re-run the full repository-wide `pnpm verify` on the merged tree until 100% pass (do not run `eggy commit --check` as a check-only step because it commits), and **before ending your reply**, auto-commit locally via `eggy commit --check` (or `npx --yes @eggysh/cli commit --check` if `eggy` is not globally in `PATH`, without pushing).
5. **Zero-Garbage-Branch & Worktree Hygiene.** After any explicit `eggy push`, `eggy production`, or `eggy sync --clean`, ensure all merged/squash-merged local branches, remote merged/orphan garbage branches (with 0 open PRs and 0 open linked Issues), and abandoned linked `git worktree` directories (`git worktree prune`) are cleaned up so an idle local workspace stays on `dev` with **only `main` and `dev`** locally.
6. **Unprotected Private Repository Warn-and-Allow Policy (`eggy/GITFLOW_STRICT.md` Section 4).** Future AI agents & auditors MUST preserve Eggy's documented warn-and-allow compatibility for unprotected repositories (especially GitHub Free Private repos without Pro/Team/Enterprise Rulesets), persistent push/deploy upgrade warnings, and the 5 compensating software guards across `content/guides/{gitflow,provisioning,gitops}.md` and `content/cli/{setup,delivery,release}.md` while maintaining the exact 20-guide slug structure.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
