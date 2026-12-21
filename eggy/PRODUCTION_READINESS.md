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
   - Protect critical paths (`/eggy/`, `/.github/`, `/.githooks/`, `/scripts/verify-production-readiness.mjs`) via `.github/CODEOWNERS`, maintain private vulnerability reporting instructions in `SECURITY.md`, enforce signed commits + branch/tag rulesets across `dev` and `main`, and run `.githooks/pre-commit` locally (`git config core.hooksPath .githooks`).

---

## 2. Production Static Documentation Security & Reliability Invariants (`@eggysh/docs`)

1. **Zero-Dependency Static HTML Generator & Strict XSS Escaping:**
   - Keep `src/build-docs.mjs` strictly on Node 24 built-ins with zero npm runtime dependencies, forbid `package-lock.json` and `yarn.lock`, escape all rendered HTML text/attributes (`escapeHtml`), and allow only safe link schemes (`/`, `#`, `https://`, `http://`).
2. **Deterministic Frontmatter, Internal Link Integrity, & Secret Hygiene:**
   - Validate every Markdown document under `content/` for required frontmatter (`title`, `description`, `slug`, numeric `order`), unique slugs, and zero broken internal links; never include real private credentials or tokens in documentation examples.
3. **Governed 4-Stage Vercel Static Hosting (`docs.eggy.sh`):**
   - Deploy exclusively via Eggy GitFlow (`main -> docs.eggy.sh`, `release/v* -> docs-stg.eggy.sh`, `hotfix/v* -> docs-hot.eggy.sh`, `dev -> docs-dev.eggy.sh`) using `vercel.json` (`buildCommand: "node src/build-docs.mjs"`, `outputDirectory: "dist"`).
