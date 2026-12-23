---
title: "Zero-PAT OIDC Security & Cloud Tag Signing"
description: "Eliminate long-lived Personal Access Tokens and local GPG keys using short-lived GitHub Actions OIDC JWTs, cloud Ed25519 SSHSIG annotated tag signing, tokenless NPM OIDC, and local commit supply-chain guards."
slug: "/guides/security-oidc"
order: 7
---

# Zero-PAT OIDC Security & Cloud Tag Signing

Eggy never stores long-lived Personal Access Tokens (PATs) in GitHub Secrets and never requires developers to configure local GPG or SSH signing keys.

## 1. Short-Lived Single-Repo Installation Tokens (`POST /api/token`)

1. **Short-Lived OIDC Minting**: GitHub Actions mints a signed OIDC JWT (`permissions: id-token: write`) cryptographically bound to `repository_id`, `repository_owner_id`, `job_workflow_ref`, `ref`, `sha`, and a unique single-use `jti`.
2. **JWKS Verification & Replay Defense**: `POST https://api.eggy.sh/api/token` verifies the JWT signature against GitHub's live JWKS, rejects replayed `jti` identifiers, validates that `aud` matches the broker's `OIDC_AUDIENCE`, and evaluates `.github/eggy-token-policy.json`.
3. **Single-Repository Least-Privilege Token**: The broker returns an ephemeral GitHub App installation access token scoped strictly to that single repository and only the minimal permissions permitted for the calling workflow.
4. **Automatic Masking & Guaranteed Revocation**: `@eggysh/gitops` masks the token immediately via `::add-mask::` and revokes it inside `action/post.mjs` (`post-if: always()`), even if an earlier workflow step fails or times out.

### Policy Configuration (`.github/eggy-token-policy.json`)

Repositories govern which workflows, branches, and permissions may mint tokens via `.github/eggy-token-policy.json` (protected by `.github/CODEOWNERS` and testable offline via `eggy config simulate`):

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

## 2. Cloud-Signed Annotated Release Tags (`@eggyshbot`, Zero Local User GPG)

GitHub only renders the green `Verified` checkmark next to the **tag name** on `/releases` (as well as `/tags`) when `refs/tags/vX.Y.Z` points to a cryptographically signed **annotated Git tag object** (`object.type === "tag"`). Because GitHub's REST `POST /git/tags` endpoint leaves bot tags unsigned, Eggy performs tag signing 100% in the cloud:

1. `https://api.eggy.sh` (`POST /api/webhook` and OIDC-authenticated `POST /api/tag-sign`) constructs the canonical Git annotated tag object in pure Node 24 (`node:crypto` + `node:zlib`), signs it with OpenSSH `SSHSIG` (Ed25519) under the dedicated `@eggyshbot` GitHub Signing Key identity (configured via `EGGY_TAG_SIGNER_EMAIL` in secret environment variables), and pushes the single-object Git packfile over HTTPS Smart-HTTP (`git-receive-pack`) using the repository's short-lived GitHub App installation token.
2. Both exact SemVer tags (`vX.Y.Z`) and floating tags (`vX.Y`, `vX`) display GitHub's green `Verified` badge on `/releases` and `/tags` with zero local GPG/SSH key setup required from any user.

## 3. Tokenless `npmjs.com` OIDC, SLSA v1.0 & Keyless Sigstore Cosign

- **NPM Trusted Publishing (`eggy npm trust`)**: Run `eggy npm trust` once on Day 0 to bind your package to GitHub Actions OIDC directly from the terminal (zero `NPM_TOKEN` secrets and zero manual `npmjs.com/package/<pkg>/access` browser setup). Every subsequent `eggy production` release omits `registry-url` from `actions/setup-node`, enforces `npm >= 11.15.0`, publishes via `npm publish --provenance --access public` with Sigstore Provenance under Eggy's 0-bypass signed `main` Ruleset, and automatically falls back to `npm stage publish` on `403 OIDC permission denied for this action` (approvable via `eggy npm approve`).
- **OCI Docker Keyless Signing**: Multi-arch container builds (`linux/amd64`, `linux/arm64`) attach SLSA v1.0 build provenance attestations (`actions/attest-build-provenance`) and keyless Sigstore **Cosign** OIDC signatures (`sigstore/cosign-installer`).
- **40-Char Immutable Action Pinning**: `scripts/verify-production-readiness.mjs` enforces that every external `uses:` in `.github/workflows/*.yml` is pinned to a 40-character commit SHA (never mutable `@v4` or `@main`), every `actions/checkout` sets `persist-credentials: false`, every job declares `timeout-minutes:`, and zero untrusted GitHub event expressions are interpolated inside `run:`.

## 4. Network, SSRF & Runtime Hardening (`@eggysh/core`, `@eggysh/cli`, `@eggysh/gitops`)

- **Zero npm Runtime Dependencies**: `@eggysh/core`, `@eggysh/cli`, and `@eggysh/gitops` run exclusively on Node 24 built-ins, eliminating transitive supply-chain attack surface.
- **Strict Fetch & SSRF Defenses**: Every outbound HTTP call enforces `redirect: "error"`, `AbortSignal.timeout(...)`, HTTPS-only origins (except loopback `127.0.0.1` / `localhost` / `[::1]`), and DNS public-IP resolution checks (`assertPublicDnsResolution`) to block private-network/DNS-rebinding SSRF.
- **Zero Shell Injection**: All subprocess execution uses `execFile` / `spawn` with argument arrays and `shell: false`; secret environment variables (`GH_TOKEN`, `GITHUB_TOKEN`, `VERCEL_TOKEN`, `COOLIFY_API_TOKEN`, `NPM_TOKEN`, etc.) are scrubbed from local Git/pager probe environments.
- **Strict `0600` Credential & `0700` Config Permissions**: Local credentials (`~/.config/eggy/credentials.json`), daemon state (`daemon.json`), generated Ed25519 SSH keys, and bootstrapped `.env` files enforce `0600` permissions and refuse symlink overwrites.

## 5. Local Staged Supply-Chain Guard (`eggy commit`)

Every time `eggy commit` (or `eggy push`) stages files, it scans NUL-delimited staged paths and diffs before creating a commit, blocking:

- Hardcoded API keys, tokens, private key blocks, and high-entropy secret patterns.
- Oversized binary blobs exceeding `50 MiB`.
- Symlink path escapes pointing outside the repository root.
- Orphan nested `.git` gitlinks.
- **Trojan Source** bidirectional Unicode (BiDi) control characters (`U+202A`–`U+202E`, `U+2066`–`U+2069`).
- Unresolved Git merge conflict markers (`<<<<<<< / ======= / >>>>>>>`).

Explore deployment isolation and tokenless `npmjs.com` OIDC publishing in [4-Stage Distribution (`prod`, `dev`, `stg`, `hot`)](/guides/distribution).
