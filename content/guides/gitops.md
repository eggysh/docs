---
title: "Eggy GitOps Marketplace Action"
description: "Complete reference for eggysh/gitops — all 26 action inputs, 13 outputs, 7 execution modes, automated Marketplace releases, cloud-signed Verified SemVer tags, Dependabot pool automation, and 5-environment GitHub App isolation."
slug: "/guides/gitops"
order: 6
---

# Eggy GitOps Marketplace Action

`@eggysh/gitops` (listed on [GitHub Marketplace](https://github.com/marketplace/actions/eggysh-gitops)) is a zero-runtime-dependency Node 24 GitHub Action that enforces Eggy's 3-Tier Zero-Sync-Commit GitFlow, validates Pull Requests without checking out untrusted fork code, mints and auto-revokes Zero-PAT OIDC tokens, and publishes Cloud-Signed Verified SemVer releases.

## Pinned Caller Workflow Example

Always pin `eggysh/gitops` to an immutable 40-character commit SHA and declare least-privilege top-level `permissions:` and job `timeout-minutes:`:

```yaml
permissions:
  contents: read
  id-token: write

jobs:
  gitops:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - id: gitops
        uses: eggysh/gitops@63eaf6b43676872642694ee259d6188c3e43b8f1 # v0.5.10
        with:
          use-oidc: "true"
          github-token: ${{ github.token }}
          mode: "auto"
```

`@eggysh/gitops` automatically reads `.github/eggy.json` unless explicit workflow inputs override a branch rule, and its `post` hook (`action/post.mjs`, `post-if: always()`) automatically revokes any OIDC-minted installation token when the job completes or fails.

## Automated Marketplace Release Pipeline & Cloud Tag Signing

- **Automated Verification, Cloud-Signed Tags, & SLSA Attestation**: On every `release: vX.Y.Z` merge to `main`, `.github/workflows/release.yml` validates `action.yml` Marketplace metadata, requests cloud-signed annotated SemVer (`vX.Y.Z`) and floating (`vX.Y`, `vX`) tags via `https://api.eggy.sh/api/tag-sign` (`@eggyshbot` Ed25519 `SSHSIG`, zero local user GPG), publishes the GitHub Release, attaches a SLSA-attested source archive (`actions/attest` + `SHA256SUMS.txt`), and writes a 1-click Marketplace version-picker link to `$GITHUB_STEP_SUMMARY`.
- **GitHub Marketplace Catalog Version Picker Note**: Downstream workflows referencing floating tags (`v0`, `v0.1`) or commit SHAs update automatically on release. GitHub does not expose a REST/GraphQL API for the web UI *"Publish this Action to the GitHub Marketplace"* checkbox on `/releases/edit/<tag>`, so Eggy never uses unsafe credential-scraping browser scripts and instead prints the direct 1-click edit link in the release summary.

## 7 Execution Modes

| Mode | Trigger / Use Case | Behavior |
| :--- | :--- | :--- |
| **`auto`** *(default)* | Any GitHub event | Automatically inspects `GITHUB_EVENT_NAME` and routes to `issue`, `pr-validate`, `pr-merge`, `pr-close`, or `release`. |
| **`token`** | Composite / downstream jobs | Exchanges GitHub Actions OIDC JWT at `broker-url` for a masked, single-repository installation token and revokes it in `post`. |
| **`issue`** | `issues` events | Validates author association and Conventional Commit Issue title, then provisions the 1:1 linked topic branch from `dev-branch` (honoring `eggy-task-base` on `release/v*` or `hotfix/v*` strictly for non-breaking `fix` Issues only). |
| **`pr-validate`** | `pull_request_target` / `pull_request` | Enforces the strict branch matrix, 1:1 Issue linkage, and trusted bot rules without checking out untrusted code. |
| **`pr-merge`** | `/release`, `/production`, or `/sync-dev` comment | Verifies `required-checks`, merges via the ruleset-required merge method, updates tags, and executes 3-Tier Zero-Sync-Commit back-sync. |
| **`pr-close`** | `pull_request` close | Cleans up merged remote branches, closes linked Issues, and updates pool status. |
| **`release`** | `push` to `main` / release merge | Validates `release: v<version>`, publishes Cloud-Signed Annotated Tag + GitHub Release, updates floating `vX` / `vX.Y` tags, and triggers 3-Tier `main -> dev` sync. |

## Complete Action Inputs Reference (All 26 Inputs)

| Input | Default | Description |
| :--- | :--- | :--- |
| **`mode`** | `"auto"` | Execution mode: `auto`, `token`, `issue`, `pr-validate`, `pr-merge`, `pr-close`, or `release`. |
| **`use-oidc`** | `"auto"` | Mint a short-lived single-repo Verified GitHub App token via OIDC Broker (`auto`, `true`, or `false`). |
| **`broker-url`** | `"https://api.eggy.sh"` | Origin of the Eggy OIDC Token Broker (HTTPS, origin-only with no path/query/fragment). |
| **`audience`** | `""` *(broker origin)* | OIDC audience requested from GitHub; must equal the broker's `OIDC_AUDIENCE`. |
| **`revoke`** | `"true"` | Automatically revoke any OIDC-minted installation token in `post` (`true` or `false`). |
| **`github-token`** | `""` | Explicit GitHub token override when OIDC is disabled or unavailable (falls back to `GITHUB_TOKEN`). |
| **`trusted-api-host`** | `""` | Optional exact hostname allowlist (e.g., `github.internal`) for self-hosted GitHub Enterprise Server API/GraphQL endpoints. |
| **`main-branch`** | `""` *(`.github/eggy.json` or `main`)* | Production branch into which release PRs merge via `release: v<version>`. |
| **`dev-branch`** | `""` *(`.github/eggy.json` or `dev`)* | Integration branch (`development` accepted automatically as an alias). |
| **`release-branch`** | `""` *(`.github/eggy.json` or `release/v*`)* | Versioned staging release branch pattern. |
| **`hotfix-branch`** | `""` *(`.github/eggy.json` or `hotfix` / `hotfix/v*`)* | Hotfix target branch or pattern such as `hotfix/v*`; set to `none` to disable. |
| **`main-allowed-sources`** | `""` *(`[hotfix]` when `hotfix-branch` is enabled; `[]` when `none` or set empty in `.github/eggy.json`)* | Comma-separated exact same-repo branches allowed to open PRs into `main-branch` (scaffolded `.github/eggy.json` sets `mainAllowedSources: []` so `dev -> main` is forbidden and promotions use `release/v*` or `hotfix/v*`). |
| **`main-allowed-prefixes`** | `""` *(`release/,hotfix/`)* | Comma-separated same-repo branch prefixes allowed to open PRs into `main-branch`. |
| **`dev-allowed-sources`** | `""` *(`main`)* | Comma-separated exact same-repo branches allowed to open special-case PRs into `dev-branch` (`none` to disable). |
| **`dev-allowed-prefixes`** | `""` *(`<type>/`, `<type>-breaking/`)* | Comma-separated source prefixes allowed for work PRs into `dev-branch`. |
| **`hotfix-allowed-prefixes`** | `""` *(`.github/eggy.json` or `fix/` — immutable)* | Comma-separated source prefixes allowed to open PRs into `release/v*` and `hotfix-branch` (hard-clamped to non-breaking `fix/` only). |
| **`dev-allowed-bots`** | `""` *(`dependabot[bot]:dependabot/,renovate[bot]:renovate/,step-security-bot[bot]:stepsecurity/`)* | Comma-separated trusted bot rules (`bot-login:prefix/` or `prefix/`); set to `none` to disable. |
| **`branch-matrix`** | `""` | Optional JSON object overriding or adding custom target-branch rules. |
| **`allowed-types`** | `""` *(12 canonical types)* | Comma-separated Conventional Commit types allowed for work Issues and PRs. |
| **`sync-floating-tags`** | `""` *(`true`)* | Automatically create/update floating `v<major>` and `v<major>.<minor>` tags on stable releases (`true` or `false`). |
| **`branch-author-associations`** | `""` *(`OWNER,MEMBER,COLLABORATOR`)* | Comma-separated `author_association` values allowed to auto-create branches on Issue creation, or `ALL`. |
| **`required-checks`** | `""` | Optional comma-separated CI check-run or commit-status names required before `/release` merges. |
| **`timeout-ms`** | `"15000"` | HTTP request timeout in milliseconds (1000–120000). |
| **`ssh-signing-key`** | `""` | Optional Ed25519 SSH/PKCS#8 private key (masked line-by-line in logs) for direct cloud-signed annotated Git tags when not using Eggy OIDC `/api/tag-sign`. |
| **`tagger-name`** | `"Eggy Bot"` | Optional Git tagger display name when using `ssh-signing-key`. |
| **`tagger-email`** | `""` | Verified GitHub email matching the SSH signing key account (required when `ssh-signing-key` is supplied unless `EGGY_TAG_SIGNER_EMAIL` is set). |

## Complete Action Outputs Reference (All 13 Outputs)

| Output | Available In | Description |
| :--- | :--- | :--- |
| **`mode`** | All modes | Resolved execution mode that executed. |
| **`token`** | `token` / OIDC enabled | Short-lived GitHub App installation access token (automatically masked via `::add-mask::`). |
| **`expires-at`** | `token` / OIDC enabled | ISO 8601 expiration timestamp of the OIDC-minted token. |
| **`repository`** | `token` / OIDC enabled | Repository (`owner/repo`) the minted token is scoped to. |
| **`branch`** | `issue` | Linked branch name provisioned from `dev-branch`. |
| **`version`** | `release`, `pr-merge` | Published SemVer version without the `v` prefix (e.g., `1.2.0`). |
| **`tag`** | `release`, `pr-merge` | Published Git tag name (e.g., `v1.2.0`). |
| **`major-tag`** | `release`, `pr-merge` | Floating major tag updated on stable release (e.g., `v1` or `v0`). |
| **`minor-tag`** | `release`, `pr-merge` | Floating minor tag updated on stable release (e.g., `v1.2` or `v0.2`). |
| **`release-url`** | `release` | HTML URL of the published GitHub Release. |
| **`merged-sha`** | `pr-merge` | Merge commit SHA created on `main-branch` (for `/release` or `/production`), or synchronized `dev-branch` SHA (for `/sync-dev`). |
| **`skipped`** | All modes | Set to `"true"` (or `"gitops-mode-app"` when `auto` mode skips a repository configured with `gitopsMode="app"`) when the event was intentionally skipped without performing mutations. |
| **`dev-sync-status`** | `release`, `pr-merge` | Result status of the 3-Tier Zero-Sync-Commit `main -> dev` synchronization. |

## Dependabot Pool & 5-Environment GitHub App Matrix

- **Dependabot Governance Modes (`dependabotMode` & `dependabotPromote`)**: Defaults to `'branch-pool'` (`chore/dependabot`) in Eggy App mode and `'draft-pool'` (`dev`) in standalone Actions mode (`'auto-merge'` also supported). Scaffolded `.github/dependabot.yml` includes a `7-day` supply-chain `cooldown`, and `.github/eggy.json` defaults to `dependabotPromote` (`mode: 'rolling-pr'`, `schedule: 'weekly'`, `day: 'wednesday'`) so Eggy opens/updates 1 idempotent Rolling PR to `dev` (with immediate Security Advisory fast-track) without blind auto-merging; opt-in `mode: 'auto-merge'` (`biweekly`/`monthly`, Mon–Thu) enforces 6 hard security guardrails and never bypasses required human reviews.
- **5-Environment GitHub App Isolation**: Hosted SaaS deployments isolate each GitFlow stage with dedicated GitHub Apps and API origins:

| GitHub App | Stage Scope | API Origin | Governed Branches / Events |
| :--- | :--- | :--- | :--- |
| **`eggysh`** | Production | `https://api.eggy.sh` | `main`, Cloud SSHSIG Tag Signing, & Production webhooks |
| **`eggysh-stg`** | Staging | `https://api-stg.eggy.sh` | `release/v*` staging UAT PRs & checks |
| **`eggysh-hot`** | Hotfix | `https://api-hot.eggy.sh` | `hotfix/v*` urgent production repair flow |
| **`eggysh-dev`** | Development | `https://api-dev.eggy.sh` | `dev`, `<type>/*` work PRs, & `chore/dependabot` pool |
| **`eggysh-local`** | Local | `http://localhost:3001` | Local end-to-end platform webhook & Studio testing |

Stage-scoped routing across `issues`, `push`, `pull_request`, `pull_request_review`, `check_suite`, `check_run`, `issue_comment`, and `release` events is enforced via `EGGY_WEBHOOK_STAGE_SCOPE=auto` with multi-app `bypass_actors` only on `dev`, `release`, and `chore/dependabot` rulesets (keeping `main` and tags strictly at 0 bypasses).

## Repository Configuration (`.github/eggy.json`)

Both the Eggy GitHub App and `@eggysh/gitops` read `.github/eggy.json` as the repository-level governance contract (explicit workflow inputs override matching fields when set):

| Key | Default | Description |
| :--- | :--- | :--- |
| **`mainBranch`** | `"main"` | Production release branch accepting `release: v<version>` PRs. |
| **`devBranch`** | `"dev"` | Integration branch accepting `<type>/*` work PRs (`development` accepted as alias). |
| **`releaseBranch`** | `"release/v*"` | Versioned staging release branch pattern. |
| **`hotfixBranch`** | `"hotfix/v*"` | Hotfix branch or pattern (`"none"` or `null` disables hotfix routing). |
| **`gitopsMode`** | `"app"` | Active GitOps engine mode (`"app"`, `"actions"`, or `"unified-action"`). |
| **`accountType`** | `"personal"` | Ruleset review preset (`"personal"` or `"organization"`). |
| **`botReviewer`** | `"coderabbit"` | Automated PR reviewer slug (or `"none"` to disable). |
| **`devQueueLock`** | `"all"` | Serializes active feature PRs into `dev` (`"all"`, `"ready-only"`, or `"off"`). |
| **`dependabotMode`** | `"branch-pool"` | Dependency bot routing (`"branch-pool"`, `"draft-pool"`, or `"auto-merge"`). |
| **`dependabotPoolBranch`** | `"chore/dependabot"` | Isolated bot-only pool branch when `dependabotMode` is `"branch-pool"`. |
| **`dependabotPromote`** | `{ mode: "rolling-pr", schedule: "weekly", day: "wednesday" }` | Pool promotion policy (`mode`, `schedule`, `day`, `cooldownDays`, `poolSoakHours`, `dormancyDays`, `autoMergeOnlyMinorPatch`, `blockOnWorkflowScriptChange`). |
| **`allowedTypes`** | 12 canonical types | Allowed Conventional Commit `<type>` prefixes for Issues, branches, and PR titles. |
| **`requiredChecks`** | `[]` | Required CI check-run or commit-status names gated before `/release` or `/production` merges. |
| **`syncFloatingTags`** | `true` | Keep floating `v<major>` and `v<major>.<minor>` tags synced on stable releases. |
| **`autoMerge`** | `true` | Enable automated merge once required checks and reviews succeed. |
| **`branchMatrix`** | Built-in GitFlow matrix | Optional per-target branch allowlist override (`allowedSources`, `allowedPrefixes`, `allowedBots`). |

Read [Zero-PAT OIDC Security & Cloud Tag Signing](/guides/security-oidc) for token-broker and cloud tag signing details.

---

## Unprotected Private Repository Warnings & Plan-Scoped Fallbacks

Starting with `@eggysh/gitops >= v0.5.0`, in `pr-validate`, `pr-merge`, and `release` modes, `@eggysh/gitops` inspects the protection status of your configured `mainBranch` and `devBranch` on GitHub (earlier `v0.4.0` pins do not emit the step-summary warning or plan-scoped Draft conversion fallback):

- **Non-Blocking Persistent Warnings (`>= v0.5.0`)**: When `mainBranch` or `devBranch` is unprotected (including GitHub Free private repositories returning HTTP `403` on `/rulesets`), the action emits a GitHub Actions `::warning::` annotation, appends a warning callout to `$GITHUB_STEP_SUMMARY`, upserts a persistent PR protection warning comment, and appends the upgrade/protection reminder to merge comments without failing the workflow.
- **OIDC Token Fallback (Non-`token` / Non-`pr-merge` Modes)**: When `use-oidc: "true"` cannot exchange an Eggy installation token in non-`token`, non-`pr-merge` modes (such as `pr-validate`, `issue`, `pr-close`, or `release`) **and** `github-token` (or runner `GITHUB_TOKEN`) is available, `@eggysh/gitops` falls back to that token so private Free repositories stay operational. `mode: pr-merge` intentionally stays fail-closed on OIDC because merges made with `GITHUB_TOKEN` suppress push-triggered `release.yml` workflows.
- **Plan-Scoped Draft PR Fallback (`>= v0.5.0`)**: If GitHub rejects `convertPullRequestToDraft` or `draft: true` specifically due to GitHub Free private organization plan restrictions (or `GITHUB_TOKEN` GraphQL restriction on isolated `chore/dependabot` pool PRs), `@eggysh/gitops` degrades cleanly without failing while keeping generic `403` permission errors on integration branches fail-closed.
