# Eggy Documentation (`@eggysh/docs`)

Official Eggy guides, tutorials, and product documentation.

*Open-source documentation site for the Eggy ecosystem ([`docs.eggy.sh`](https://docs.eggy.sh)), built with Next.js 16 App Router, React 19, Tailwind CSS v4, and the untouched official `shadcn/ui` preset `b44FiwNyC` (`base-maia`, `@base-ui/react`, `neutral` + `pink`, `Outfit` + `Geist_Mono`, `lucide-react`, `pointer: true`, `rtl: false`).*

## 3-Pane Documentation UI Architecture

- **Left Pane (Main Navigation)**: Official `<Sidebar variant="inset" collapsible="icon">` with primary-branded `Eggy Docs` header (`EggyBrandMark` wired to the Eggy Landing Page), collapsible groups (`Overview`, `Core Guides`, `CLI Commands`), and `<SidebarFooter>` displaying `v<version>` + lowercase non-production stage (`local`, `dev`, `stg`, `hot`; hidden on `PROD`).
- **Center Pane (Interactive Article Surface)**: Deterministic GFM Markdown renderer with escape- and backtick-aware table cell parsing, build-time column-count validation, recursive inline formatting (`**\`code\`**`, links, emphasis), `<Separator />` thematic breaks, column-count-aware `<Table>` horizontal scroll guards (zero mid-word column crushing across all screen sizes), automatic transparent monochrome SVG brand icons for external links and provider tables, `⌘K` / `Ctrl+K` full-text Search `<Dialog>` (`24,000`-char normalized body index), header links (`GitHub @eggysh`, `NPM @eggysh`), Light/Dark theme toggle, and standardized `<SiteLegalFooter />` with inline Feedback dialog (`POST /api/feedback`).
- **Right Pane (`On this page` Sub-Navigation)**: Sticky `<ScrollArea>` Table of Contents with live `useSyncExternalStore` scroll-spy, reading progress bar, quick `Top` / `Bottom` scroll buttons, and `Previous` / `Next` guide navigation.

## Documentation Coverage (21 Guides · 40 CLI Commands)

Covers every repository and capability across the `@eggysh` ecosystem:

- [`@eggysh/platform`](https://eggy.sh) — Eggy Studio (`/create`, `/git-graph`, `/releases`, **73-provider 12-category Integrations Hub + 14 Social OAuth providers**), Zero-PAT OIDC Token Broker (`POST /api/token`), and `@eggyshbot` Ed25519 `SSHSIG` Cloud Tag Signer (`POST /api/tag-sign`).
- [`@eggysh/cli`](https://github.com/eggysh/cli) — Complete flag-by-flag reference for all **40 commands** (`create`, `clone`, `init`, `task`, `commit`, `push`, `status`, `watch`, `sync`, `stash`, `release`, `production`, `hotfix`, `rollback`, `deps`, `dependabot`, `vercel`, `coolify`, `slack`, `npm`, 11 Studio Cloud CLI commands, and 10 Account/Device/Daemon/Manual commands).
- [`@eggysh/gitops`](https://github.com/eggysh/gitops) — Unified zero-dependency Node 24 GitHub Marketplace Action (`uses: eggysh/gitops@<40-char-sha>`), all 26 inputs, 13 outputs, 7 execution modes, and 5-environment GitHub Apps.
- [`@eggysh/core`](https://github.com/eggysh/core) — Zero-dependency Single Source of Truth library (14 subpath exports) for SemVer 2.0, 3-Tier Zero-Sync-Commit GitFlow, unprotected GitHub Free Private repository warn-and-allow compatibility (with 5 compensating software guards), 9-character preset tokens, WebAuthn MFA, Cloud `SSHSIG` tag signing, turnkey VPN-only Backoffice + `$0` Serverless Tailscale OAuth scaffolding, and blueprint generators.

## 5-Stage Documentation Environments

| Stage | Branch / Trigger | URL |
| :--- | :--- | :--- |
| **PROD** | `main` | `https://docs.eggy.sh` |
| **STG** | `release/v*` | `https://docs-stg.eggy.sh` |
| **HOT** | `hotfix/v*` | `https://docs-hot.eggy.sh` |
| **DEV** | `dev` | `https://docs-dev.eggy.sh` |
| **LOCAL** | `pnpm dev` | `http://localhost:3002` |

## Local Development, Zero-Untested-Code Coverage & Verification

Every task enforces Eggy's **5 Strict Mandatory Task Rules**: 100% automated test coverage across unit, UI component, integration, and E2E suites (zero untested `src/**` files), `README.md` synchronization, 100% test execution pass, mandatory ESLint v10 (`--max-warnings=0`), and zero-risk security verification (`pnpm check:security`).

```sh
pnpm install
pnpm dev              # Start Eggy Docs locally at http://localhost:3002
pnpm check:security   # Run verify-security.mjs (secrets, BiDi CVE-2021-42574, eval/shell, XSS) + verify-production-readiness.mjs
pnpm lint             # Run ESLint v10 flat config with --max-warnings=0
pnpm test             # Run 100% unit + UI component + integration + E2E + Markdown/manifest suites
pnpm verify           # Full gate: check:security, check:ui, check:nextjs, syntax check, lint, typecheck, build, and test
```

## Contributing & Governance

Community pull requests for guides, CLI references, and typo fixes are welcome via linked topic branches targeting `dev` (`docs: <summary>`). See [Strict Eggy GitFlow](./eggy/GITFLOW_STRICT.md), [Design System](./eggy/DESIGN_SYSTEM.md), and [Contributing Guidelines](./CONTRIBUTING.md).

## License & Trademarks

Copyright (c) 2026 Eggy. Author: [Muhammad Rendra](https://github.com/mnrendra). Licensed under the [MIT License](./LICENSE). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

All third-party product names and brand marks displayed for technical documentation (including GitHub, Google, Apple, Microsoft, Meta, AWS, Vercel, Supabase, Neon, Cloudflare, Resend, Polar.sh, Stripe, Coolify, Slack, Docker, npm, CodeRabbit, Codecov, and Tauri) are trademarks of their respective owners and are excluded from the MIT license grant. Eggy is an independent platform and is not affiliated with, sponsored by, or endorsed by any third-party provider.
