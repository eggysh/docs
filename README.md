# Eggy Documentation (`@eggysh/docs`)

Official Eggy guides, tutorials, and product documentation.

*Open-source documentation site for the Eggy ecosystem ([`docs.eggy.sh`](https://docs.eggy.sh)), built with Next.js 16 App Router, React 19, Tailwind CSS v4, and the untouched official `shadcn/ui` preset `b44FiwNyC` (`base-maia`, `@base-ui/react`, `neutral` + `pink`, `Outfit` + `Geist_Mono`, `lucide-react`, `pointer: true`, `rtl: false`).*

## 3-Pane Documentation UI Architecture

- **Left Pane (Main Navigation)**: Official `<Sidebar variant="inset" collapsible="icon">` with primary-branded `Eggy Docs` header (`EggyBrandMark`), collapsible groups (`Overview`, `Core Guides`, `CLI Commands`), and transparent external links (`Eggy Studio` with `<EggyBrandIcon />`, `GitHub @eggysh` with `<GitHubBrandIcon />`, `NPM @eggysh` with `<NpmBrandIcon />`).
- **Center Pane (Interactive Article Surface)**: Deterministic Markdown/GFM renderer with automatic official transparent monochrome SVG brand icons for external links and provider tables, `⌘K` / `Ctrl+K` full-text Search `<Dialog>` (`24,000`-char normalized body index), 5-stage Environment Switcher (`PROD`, `STG`, `HOT`, `DEV`, `LOCAL`), and Light/Dark theme toggle.
- **Right Pane (`On this page` Sub-Navigation)**: Sticky `<ScrollArea>` Table of Contents with live `useSyncExternalStore` scroll-spy, reading progress bar, quick `Top` / `Bottom` scroll buttons, and `Previous` / `Next` guide navigation.

## Documentation Coverage (20 Guides · 37 CLI Commands)

Covers every repository and capability across the `@eggysh` ecosystem:

- [`@eggysh/platform`](https://eggy.sh) — Eggy Studio (`/create`, `/git-graph`, `/releases`, **73-provider 12-category Integrations Hub + 14 Social OAuth providers**), Zero-PAT OIDC Token Broker (`POST /api/token`), and `@eggyshbot` Ed25519 `SSHSIG` Cloud Tag Signer (`POST /api/tag-sign`).
- [`@eggysh/cli`](https://github.com/eggysh/cli) — Complete flag-by-flag reference for all **37 commands** (`create`, `clone`, `init`, `task`, `commit`, `push`, `status`, `sync`, `release`, `production`, `hotfix`, `rollback`, `deps`, `dependabot`, `vercel`, `coolify`, `npm`, 11 Studio Cloud CLI commands, and 10 Account/Device/Daemon/Manual commands).
- [`@eggysh/gitops`](https://github.com/eggysh/gitops) — Unified zero-dependency Node 24 GitHub Marketplace Action (`uses: eggysh/gitops@<40-char-sha>`), all 24 inputs, 11 outputs, 7 execution modes, and 5-environment GitHub Apps.
- [`@eggysh/core`](https://github.com/eggysh/core) — Zero-dependency Single Source of Truth library for SemVer 2.0, 3-Tier Zero-Sync-Commit GitFlow, 9-character preset tokens, and scaffolding blueprints.

## 5-Stage Documentation Environments

| Stage | Branch / Trigger | URL |
| :--- | :--- | :--- |
| **PROD** | `main` | `https://docs.eggy.sh` |
| **STG** | `release/v*` | `https://docs-stg.eggy.sh` |
| **HOT** | `hotfix/v*` | `https://docs-hot.eggy.sh` |
| **DEV** | `dev` | `https://docs-dev.eggy.sh` |
| **LOCAL** | `pnpm dev` | `http://localhost:3002` |

## Local Development & Verification

```sh
pnpm install
pnpm dev      # Start Eggy Docs locally at http://localhost:3002
pnpm verify   # Runs Production Readiness, Design System (b44FiwNyC), Next.js checks, Markdown/link validator, typecheck, Next.js build, and unit tests
```

## Contributing & Governance

Community pull requests for guides, CLI references, and typo fixes are welcome via linked topic branches targeting `dev` (`docs: <summary>`). See [Strict Eggy GitFlow](./eggy/GITFLOW_STRICT.md), [Design System](./eggy/DESIGN_SYSTEM.md), and [Contributing Guidelines](./CONTRIBUTING.md).

## License

Copyright (c) 2026 Eggy. Author: [Muhammad Rendra](https://github.com/mnrendra). Licensed under the [MIT License](./LICENSE).
