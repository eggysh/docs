# Eggy Governance & Architecture Directory (`@eggysh/docs` — `docs.eggy.sh`)

This `eggy/` directory centralizes the AI instructions, static documentation build specifications, 4-stage domain topology (`docs.eggy.sh` / `docs-stg.eggy.sh` / `docs-hot.eggy.sh` / `docs-dev.eggy.sh`), and production readiness rules for `@eggysh/docs`.

## 4-Stage Documentation Domains (Single-Level TLS Subdomains on `eggy.sh`)

| Stage | Branch Trigger | Domain |
| --- | --- | --- |
| **Production (`prod`)** | `main` (`release: vX.Y.Z`) | `https://docs.eggy.sh` |
| **Release Staging (`stg`)** | `release/v*` | `https://docs-stg.eggy.sh` |
| **Hotfix Staging (`hot`)** | `hotfix/v*` | `https://docs-hot.eggy.sh` |
| **Development (`dev`)** | `dev` | `https://docs-dev.eggy.sh` |
