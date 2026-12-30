# Eggy Docs Technical Code Invariants (`.coderabbit/CODE_INVARIANTS.md`)

Copyright (c) 2026 Eggy. Author: [Muhammad Rendra](https://github.com/mnrendra).

1. **First-Party Latest-Version Policy (`eggy/EGGYSH_LATEST_VERSION_POLICY.md`):** CLI examples must invoke `npx @eggysh/cli@latest` (never stale cached `npx @eggysh/cli` or pinned `@^0.1.x`), and GitHub Actions workflow examples must pin `eggysh/gitops@<40-char-sha> # vX.Y.Z` matching `.github/workflows/{issue,pr,release}.yml`.
2. **Eggy First-Party UI Shell & Locked Design System (`eggy/DESIGN_SYSTEM.md`):** Preserve `shadcn/ui` preset `b44FiwNyC` (`rtl: false`), untouched `src/components/ui/*` primitives, top-left brand link to the Eggy landing page (`/surface?to=landing`), zero environment badges in the header, and standardized `<SiteLegalFooter />` across every page and error boundary.
3. **100% Cloud-Signed Release Tags (`api.eggy.sh`):** Release tags (`vX.Y.Z`, `vX.Y`, `vX`) are signed in the cloud via Ed25519 `SSHSIG` over Git Smart-HTTP (`POST /api/tag-sign`). Never instruct users to configure local GPG or SSH signing keys.
4. **Unprotected Private Repository Warn-and-Allow Policy:** Preserve accurate documentation of GitHub Free private repository warn-and-allow compatibility alongside the 5 compensating software guards (`delete_branch_on_merge: false`, software CI/review gates, `.githooks/*`, plan-scoped Draft PR fallback, and `main`-only `/api/tag-sign`).
5. **Security & International Legal Alignment (`eggy/PRODUCTION_READINESS.md`):** Enforce `redirect: "error"` and `AbortSignal.timeout(...)` on outbound `fetch` calls, escape JSON-LD `<` as `\u003c`, honor *Planet49* opt-in cookies + `Sec-GPC: 1`, and keep legal references aligned with Singapore governing law and Singapore-seated SIAC arbitration.
