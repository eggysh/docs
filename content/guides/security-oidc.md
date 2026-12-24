---
title: "Zero-PAT OIDC Security & Cloud Tag Signing"
description: "Eliminate long-lived Personal Access Tokens and local GPG keys using short-lived GitHub Actions OIDC JWTs, cloud Ed25519 SSHSIG annotated tag signing, tokenless NPM OIDC, and local commit supply-chain guards."
slug: "/guides/security-oidc"
order: 7
---

# Zero-PAT OIDC Security & Cloud Tag Signing

Eggy never stores long-lived Personal Access Tokens (PATs) in GitHub Secrets and never requires developers to configure local GPG or SSH signing keys.

## 1. Short-Lived Single-Repo Installation Tokens

1. **Short-Lived OIDC Minting**: GitHub Actions mints a signed OIDC JWT (`id-token: write`) cryptographically bound to `repository_id`, `repository_owner_id`, `job_workflow_ref`, `ref`, `sha`, and a unique single-use `jti`.
2. **JWKS Verification & Replay Defense**: `POST https://api.eggy.sh/api/token` verifies the JWT signature against GitHub's live JWKS, rejects replayed `jti` identifiers, validates that `aud` matches the broker's `OIDC_AUDIENCE`, and evaluates `.github/eggy-token-policy.json`.
3. **Single-Repository Least-Privilege Token**: The broker returns an ephemeral GitHub App installation access token scoped strictly to that single repository and only the minimal permissions permitted for the calling workflow.
4. **Automatic Masking & Guaranteed Revocation**: `@eggysh/gitops` masks the token immediately via `::add-mask::` and revokes it in `action/post.mjs` even if an earlier workflow step fails or times out.

### Policy Configuration

Repositories govern which workflows, branches, and permissions may mint tokens via `.github/eggy-token-policy.json`:

```json
{
  "policies": [
    {
      "workflow": "issue.yml",
      "branch": "main",
      "events": ["issues"],
      "permissions": {
        "contents": "write",
        "issues": "write"
      }
    },
    {
      "workflow": "pr.yml",
      "branch": "main",
      "events": ["issue_comment"],
      "permissions": {
        "checks": "write",
        "contents": "write",
        "issues": "write",
        "pull_requests": "write",
        "statuses": "read"
      }
    },
    {
      "workflow": "release.yml",
      "branch": "main",
      "events": ["push"],
      "permissions": {
        "contents": "write",
        "issues": "write",
        "pull_requests": "write"
      }
    }
  ]
}
```

## 2. Cloud-Signed Annotated Release Tags

GitHub only renders the green `Verified` checkmark next to the **tag name** on `/releases` and `/tags` when `refs/tags/vX.Y.Z` points to a cryptographically signed **annotated Git tag object**. Because GitHub's REST `POST /git/tags` endpoint leaves bot tags unsigned, Eggy performs tag signing 100% in the cloud:

1. `https://api.eggy.sh` constructs the canonical Git annotated tag object in pure Node 24, signs it with OpenSSH SSHSIG (Ed25519) under the dedicated `@eggyshbot` GitHub Signing Key identity, and pushes the single-object Git packfile over HTTPS Smart-HTTP using the repository's short-lived GitHub App installation token.
2. Both exact SemVer tags (`vX.Y.Z`) and floating tags (`vX.Y`, `vX`) display GitHub's green `Verified` badge on `/releases` and `/tags` with zero local GPG/SSH key setup required.

## 3. Tokenless `npmjs.com` OIDC, SLSA v1.0 & Keyless Sigstore Cosign

- **NPM Trusted Publishing**: Run `eggy npm trust` once on Day 0 to bind your package to GitHub Actions OIDC directly from the terminal without long-lived `NPM_TOKEN` secrets. Every subsequent `eggy production` release omits `registry-url` from `actions/setup-node`, enforces `npm >= 11.15.0`, publishes via `npm publish --provenance --access public` with Sigstore Provenance under Eggy's 0-bypass signed `main` Ruleset, and falls back to `npm stage publish` if staged approval is enabled.
- **OCI Docker Keyless Signing**: Multi-arch container builds (`linux/amd64`, `linux/arm64`) attach SLSA v1.0 build provenance attestations and keyless Sigstore **Cosign** OIDC signatures.
- **40-Char Immutable Action Pinning**: `scripts/verify-production-readiness.mjs` enforces that every external `uses:` in `.github/workflows/*.yml` is pinned to a 40-character commit SHA, every `actions/checkout` sets `persist-credentials: false`, every job declares `timeout-minutes:`, and zero untrusted GitHub event expressions are interpolated inside `run:`.

## 4. Network, SSRF & Runtime Hardening

- **Zero npm Runtime Dependencies**: `@eggysh/core`, `@eggysh/cli`, and `@eggysh/gitops` run exclusively on Node 24 built-ins, eliminating transitive supply-chain attack surface.
- **Strict Fetch & SSRF Defenses**: Every outbound HTTP call enforces `redirect: "error"`, `AbortSignal.timeout(...)`, HTTPS-only origins (except loopback), and DNS public-IP resolution checks to block private-network and DNS-rebinding SSRF.
- **Zero Shell Injection**: All subprocess execution uses `execFile` / `spawn` with argument arrays and `shell: false`; secret environment variables are scrubbed from local Git and pager probe environments.
- **Strict Private File Permissions**: Local credentials (`~/.config/eggy/credentials.json`), daemon state, generated Ed25519 SSH keys, and bootstrapped `.env` files enforce 0600 permissions inside 0700 directories and refuse symlink overwrites.

## 5. Local Staged Supply-Chain Guard

Every time `eggy commit` or `eggy push` stages files, it scans NUL-delimited staged paths and diffs before creating a commit, blocking:

- Hardcoded API keys, tokens, private key blocks, and high-entropy secret patterns.
- Oversized binary blobs exceeding 50 MiB.
- Symlink path escapes pointing outside the repository root.
- Orphan nested `.git` gitlinks.
- **Trojan Source** bidirectional Unicode control characters.
- **Unignored `.deepsec/` audit artifacts** (prevents leaking local Vercel Labs Deepsec findings and AI Gateway credential links).
- Unresolved Git merge conflict markers.

## 6. Always-Private Secrets & Pre-Release Deepsec AI Audits

1. **Always-Private Secrets (`eggy/SECRET_ENV_POLICY.md`)**: Every secret and unrecognized server-side environment variable defaults fail-closed to private across all 3rd-party providers (`type: "sensitive"` with isolated `production` on Vercel via `eggy vercel env set` / `eggy vercel harden-secrets --all`, `gh secret set` on GitHub Actions, `is_shown_once: true` runtime-only on Coolify v4, `secret_text` on Cloudflare, and `--visibility secret` on Expo EAS).
2. **Opt-In Pre-Release AI Auditing (`eggy vercel deepsec` / `pnpm security:deepsec`)**: Scaffolded Next.js and Vercel repositories include `.deepsec/` in `.gitignore` + `.dockerignore`, a fail-closed `.deepsec/` tracking guard in `scripts/verify-security.mjs`, and a pre-configured `security:deepsec` script (`pnpm dlx deepsec init --max-cost-usd 10 --max-duration 30m`) for on-demand full-codebase Next.js App Router auditing without unbounded token spend or per-commit latency.

Explore deployment isolation and tokenless `npmjs.com` OIDC publishing in [4-Stage Multi-Target Distribution](/guides/distribution).
