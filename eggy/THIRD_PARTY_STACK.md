# Zero-Cost Documentation Stack — `@eggysh/docs` (`docs.eggy.sh`)

`@eggysh/docs` runs Next.js 16 App Router with the locked Eggy `shadcn/ui` preset `b44FiwNyC` (`base-maia`, `@base-ui/react`, `Outfit`, `lucide-react`, `rtl: false`) and a deterministic Node 24 Markdown content validator (`src/build-docs.mjs`) on a `$0` Free-Tier First stack:

| Layer | Selected Provider | Cost / Free-Tier Allowance | Config Location |
| --- | --- | --- | --- |
| **Web Hosting & Edge CDN** | **Vercel** (`docs.eggy.sh`, `docs-stg.eggy.sh`, `docs-hot.eggy.sh`, `docs-dev.eggy.sh`) | Hobby Free Tier | `vercel.json` + `next.config.ts` + `.github/eggy.json` |
| **UI Design System** | **Official `shadcn` (`b44FiwNyC`)** + **Tailwind CSS v4** | Open Source (`$0`) | `components.json` + `eggy/DESIGN_SYSTEM.md` |
| **GitOps & Governance** | **Eggy (`https://eggy.sh`)** | Free for public & solo | `.github/eggy.json` + Signed Rulesets |
| **AI Code Review** | **CodeRabbit (`coderabbitai`)** | Free Plan | `.coderabbit.yaml` (auto-reviews Ready PRs) |
| **Test Coverage Reporting** | **Codecov (`codecov`)** | Free Plan (configured via OIDC tokenless, non-blocking; CI runs `node --test` without generating a coverage report file yet) | `codecov.yml` + `.github/workflows/ci.yml` |
| **Static Security (SAST)** | **GitHub CodeQL & Dependency Review** | Free for public repos | `.github/workflows/codeql.yml` & `.github/workflows/ci.yml` |
