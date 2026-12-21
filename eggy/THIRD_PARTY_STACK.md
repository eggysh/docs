# Zero-Cost Static Documentation Stack — `@eggysh/docs` (`docs.eggy.sh`)

`@eggysh/docs` builds static documentation with **zero npm runtime dependencies** (`node src/build-docs.mjs` -> `dist/`) and runs on a `$0` Free-Tier First hosting and governance stack:

| Layer | Selected Provider | Cost / Free-Tier Allowance | Config Location |
| --- | --- | --- | --- |
| **Static Hosting & Edge CDN** | **Vercel** (`docs.eggy.sh`, `docs-stg.eggy.sh`, `docs-hot.eggy.sh`, `docs-dev.eggy.sh`) | Hobby Free Tier | `vercel.json` + `.github/eggy.json` |
| **GitOps & Governance** | **Eggy (`https://eggy.sh`)** | Free for public & solo | `.github/eggy.json` + Signed Rulesets |
| **AI Code Review** | **CodeRabbit (`coderabbitai`)** | Free Plan | `.coderabbit.yaml` (auto-reviews Ready PRs) |
| **Test Coverage Reporting** | **Codecov (`codecov`)** | Free Plan (configured via OIDC tokenless, non-blocking; CI runs `node --test` without generating a coverage report file yet) | `codecov.yml` + `.github/workflows/ci.yml` |
| **Static Security (SAST)** | **GitHub CodeQL & Dependency Review** | Free for public repos | `.github/workflows/codeql.yml` & `.github/workflows/ci.yml` |
