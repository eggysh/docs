# GitHub & Production Readiness Specification (Non-Negotiable)

This document defines the **immutable, zero-exception GitHub Supply-Chain, Repository Governance, Security, and Production Readiness specification** for **@eggysh/docs** (`docs.eggy.sh`). Every AI coding agent and human contributor **MUST** obey every rule in this specification and pass `node scripts/verify-production-readiness.mjs`.

---

## 1. GitHub Repository & Actions Best Practices

1. **40-Char Commit SHA Pinning (`uses: owner/repo@<40-hex-sha> # vX.Y.Z`):**
   - Every external GitHub Action in `.github/workflows/*.yml` **MUST** be pinned to an immutable 40-character hexadecimal commit SHA (never mutable `@v4`, `@latest`, or `@main` refs).
2. **Least-Privilege `GITHUB_TOKEN`, Timeouts, & Zero Persisted Credentials:**
   - Declare minimal explicit `permissions:` (`contents: read` by default), explicit `timeout-minutes:` on every job, `concurrency:` groups, and `persist-credentials: false` on every `actions/checkout` step.
3. **Zero Workflow Script Injection:**
   - Never interpolate untrusted GitHub event expressions (`github.event.issue.title`, `github.event.issue.body`, `github.event.pull_request.title`, `github.event.pull_request.body`, `github.event.comment.body`, `github.head_ref`) directly inside `run:` shell scripts. Pass values exclusively through `env:` variables or verified Node 24 actions.
4. **Automated SAST (`CodeQL`), Dependency Review, & Dependabot:**
   - Keep `.github/workflows/codeql.yml` (CodeQL static analysis), PR `dependency-review` in `.github/workflows/ci.yml`, and weekly `.github/dependabot.yml` updates active.
5. **Repository Governance & Signed GitOps Discipline:**
   - Protect critical paths (`/eggy/`, `/.github/`, `/.githooks/`, `/scripts/verify-production-readiness.mjs`, `/scripts/verify-security.mjs`, `/eslint.config.mjs`) via `.github/CODEOWNERS`, maintain private vulnerability reporting instructions in `SECURITY.md`, enforce signed commits + branch/tag rulesets across `dev` and `main`, and run `.githooks/pre-commit` locally (`git config core.hooksPath .githooks`).

---

## 2. Production Documentation Security, Design System, & Reliability Invariants (`@eggysh/docs`)

1. **Strict `shadcn` (`b44FiwNyC`) Design System & Next.js 16 App Router Security:**
   - Obey `eggy/DESIGN_SYSTEM.md` (`base-maia`, `@base-ui/react`, `neutral` + `pink`, `Outfit`, `lucide-react`, `rtl: false`, untouched `src/components/ui/*` primitives) and `eggy/NEXTJS_BEST_PRACTICES.md` (`reactStrictMode: true`, `poweredByHeader: false`, HSTS + CSP + `X-Frame-Options: DENY`, non-production `X-Robots-Tag: noindex`, Server Components first), forbid `package-lock.json` and `yarn.lock`, and pass `pnpm check:ui` + `pnpm check:nextjs`.
2. **Deterministic Frontmatter, Internal Link Integrity, XSS Escaping, & Secret Hygiene:**
   - Keep `src/build-docs.mjs` strictly on Node 24 built-ins for Markdown frontmatter validation (`title`, `description`, `slug`, numeric `order`), unique slug verification, zero broken internal links, safe link schemes (`/`, `#`, `https://`, `http://`), strict HTML escaping (`escapeHtml`), and public manifest generation (`search-manifest.json`, `version.json`, `health.json`); never include real private credentials or tokens in documentation examples.
3. **Governed 4-Stage Vercel Hosting (`docs.eggy.sh`):**
   - Deploy exclusively via Eggy GitFlow (`main -> docs.eggy.sh`, `release/v* -> docs-stg.eggy.sh`, `hotfix/v* -> docs-hot.eggy.sh`, `dev -> docs-dev.eggy.sh`) using `vercel.json` (`framework: "nextjs"`, `installCommand: "pnpm install --frozen-lockfile"`, `buildCommand: "pnpm run build"`).
4. **Zero-Risk Security Gate (`pnpm check:security`), Zero-Warning ESLint (`--max-warnings=0`), & Zero Untested Code:**
   - Enforce `scripts/verify-security.mjs` (`pnpm check:security`) on every commit and CI run: zero hardcoded private keys/API tokens, zero Trojan Source BiDi control characters (`CVE-2021-42574`), zero tracked sensitive files (`git ls-files`), zero `eval(`/`new Function(`/`shell: true`, and zero unescaped `dangerouslySetInnerHTML`.
   - Enforce ESLint v10 (`eslint --max-warnings=0 .` via `pnpm lint`) alongside `tsc --noEmit` (`pnpm typecheck`) and 100% filesystem test coverage across `test/unit`, `test/component` (rendering every UI component & App Router view), `test/integration`, and `test/e2e`.
5. **Unprotected Private Repository Compatibility (`eggy/GITFLOW_STRICT.md` Section 4):**
   - Preserve accurate documentation for Eggy's warn-and-allow policy on unprotected repositories (especially GitHub Free Private repos without Pro/Team/Enterprise Rulesets), persistent push/deploy upgrade warnings, and all 5 compensating software guards without breaking the 20-guide slug contract or `All 26 Inputs` / `All 13 Outputs` tables.
6. **Opt-In Pre-Release AI Security Auditing (Vercel Labs Deepsec):**
   - Run full-repo Next.js & documentation app audits on-demand before releases via `pnpm security:deepsec` (`pnpm dlx deepsec init --max-cost-usd 10 --max-duration 30m`) or `eggy vercel deepsec`; keep `.deepsec/` strictly gitignored (`scripts/verify-security.mjs` & `eggy commit` fail closed if tracked) and never run unbudgeted AI scans in per-commit hooks or PR CI.
