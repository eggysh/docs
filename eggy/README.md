# Eggy Governance & Architecture Directory (`@eggysh/docs` — `docs.eggy.sh`)

This `eggy/` directory centralizes the AI instructions, static documentation build specifications, 4-stage domain topology (`docs.eggy.sh` / `docs-stg.eggy.sh` / `docs-hot.eggy.sh` / `docs-dev.eggy.sh`), and production readiness rules for `@eggysh/docs`.

## 4-Stage Documentation Domains (Single-Level TLS Subdomains on `eggy.sh`)

| Stage | Branch Trigger | Domain |
| --- | --- | --- |
| **Production (`prod`)** | `main` (`release: vX.Y.Z`) | `https://docs.eggy.sh` |
| **Release Staging (`stg`)** | `release/v*` | `https://docs-stg.eggy.sh` |
| **Hotfix Staging (`hot`)** | `hotfix/v*` | `https://docs-hot.eggy.sh` |
| **Development (`dev`)** | `dev` | `https://docs-dev.eggy.sh` |

- [`LEGAL_COMPLIANCE.md`](./LEGAL_COMPLIANCE.md) — **International Legal, IP, Privacy & Regulatory Compliance Policy** (mandatory Pre-Execution AI Confirmation Gate — STOP and confirm with the user first whenever a prompt could violate any legal rule).
- [`COPYRIGHT_AND_AUTHOR.md`](./COPYRIGHT_AND_AUTHOR.md) — **Internal Eggy Copyright (`Eggy`), Author (`Muhammad Rendra`), & Zero-Exposed-Email Policy** (mandatory for every AI agent creating or editing Eggy repository files).
- [`EGGYSH_LATEST_VERSION_POLICY.md`](./EGGYSH_LATEST_VERSION_POLICY.md) — **Mandatory Immediate Latest-Version Policy for All `https://github.com/eggysh` Sources** (`eggysh/*` & `@eggysh/*` latest-version bump + Dependabot `cooldown.exclude`).
- [`GITFLOW_STRICT.md`](./GITFLOW_STRICT.md) — **Strict Eggy GitFlow, 5 Smart Engineering & Security Rules, & Per-Prompt Local Auto-Commit** (real behavioral tests + 100% `src/**` coverage, public-contract `README.md` sync, Two-Speed Verification `pnpm verify:fast` / `pnpm verify`, ESLint `--max-warnings=0`, `pnpm check:security`, and `eggy commit --check`).
- [`AI_AUTOPILOT.md`](./AI_AUTOPILOT.md) — **AI Autopilot Execution & Two-Speed Verification Protocol**.
- [`PRODUCTION_READINESS.md`](./PRODUCTION_READINESS.md) — **GitHub Supply-Chain, Zero-Risk Security (`scripts/verify-security.mjs`), & Production Readiness Specification**.
- [`SECRET_ENV_POLICY.md`](./SECRET_ENV_POLICY.md) — **Fail-Closed Always-Private / Sensitive Environment Storage Matrix**.
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — **Locked `shadcn/ui` Preset `b44FiwNyC` & 100% UI Component Verification Specification**.
- [`NEXTJS_BEST_PRACTICES.md`](./NEXTJS_BEST_PRACTICES.md) — **Next.js 16 App Router, React 19 Purity, CSP/HSTS, & Route Handler Specification**.
- [`THIRD_PARTY_STACK.md`](./THIRD_PARTY_STACK.md) & [`FEATURES_SETUP.md`](./FEATURES_SETUP.md) — **Third-Party Stack & Operational Setup Reference**.
