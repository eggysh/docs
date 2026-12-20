---
title: "3-Tier Zero-Sync-Commit GitFlow"
description: "How Eggy automates linked task branches, Pull Request validation, and zero-diff main-to-dev synchronization without synthetic merge commits."
slug: "/guides/gitflow"
order: 2
---

# 3-Tier Zero-Sync-Commit GitFlow

Eggy automates the full GitFlow lifecycle from task creation through signed production releases:

## Task, Branch, & Pull Request Lifecycle

- **Task & Linked Branch**: Opening a Conventional Commit Issue (or running `eggy task <type> "<title>"`) automatically provisions a dedicated topic branch from `dev` (or from `hotfix/v*` / `release/v*` for targeted `fix` tasks).
- **Pull Request Gate & Auto-Close**: Each Pull Request links to its corresponding open Issue with a matching Conventional Commit title, validates against the repository branch matrix without untrusted code checkout, squash-merges cleanly, and closes the linked Issue automatically.

## 3-Tier Zero-Sync-Commit Protocol

Eggy eliminates synthetic `Merge branch 'main' into dev` pollution after every release or hotfix:

1. **Tier 1 (Atomic Fast-Forward)**: When `dev` has no unshipped commits ahead of `main`, `dev` advances atomically to `main`'s exact release commit SHA.
2. **Tier 2 (Linear Verified Tree Replay)**: When `dev` already has new `feat/*` commits while a `release/v*` or `hotfix/v*` lands on `main`, Eggy replays those unique `dev` commits linearly onto `main`'s new SHA via GitHub's Git Data API (preserving `Verified` commit signatures) and cascade-replays open work PRs.
3. **Tier 3 (Fail-Closed Conflict Alert)**: If a true line-level conflict occurs during back-sync, Eggy opens an automated conflict-resolution Draft PR rather than corrupting history.

## Bot-Only Dependabot Pool (`chore/dependabot`)

To keep `dev` completely clean of dependency noise while retaining GitHub-signed commits:

- **Day-0 Pool Provisioning**: `eggy create` and `eggy init` (plus `eggy deps init-pool`) automatically create an open `chore: dependabot` tracking Issue, a 1:1 linked `chore/dependabot` branch from `dev`, and the 6th Ruleset (`Eggy dependabot Pool Protection`).
- **Bot-Only Isolation & Auto-Retarget**: Only verified dependency bots (`dependabot[bot]`) may merge into `chore/dependabot`; human commits directly to `chore/dependabot` are blocked. Dependabot Security Updates targeting `main` are automatically retargeted onto `chore/dependabot` and rebased.
- **CI-Gated Minor/Patch Pooling vs. Major Draft Parking**: Minor and patch bumps passing 100% of CI checks and 0 unresolved review threads auto-squash-merge into `chore/dependabot`. Major bumps (and `0.x` bumps) park as Draft PRs for explicit review; in the default rolling-PR mode, `chore/dependabot -> dev` never auto-merges without human promotion (`eggy deps promote --pool`), whereas repositories may explicitly opt in to `dependabotPromote.mode: "auto-merge"` as documented in the GitOps guide.
- **Continuous Zero-Sync Alignment & Reset**: Every push to `dev` syncs `dev -> chore/dependabot` via the same 3-Tier Zero-Sync-Commit protocol, and merging `chore/dependabot -> dev` cleanly recreates or atomically resets `chore/dependabot` to the new `dev` SHA.

See also [Eggy GitOps Marketplace Action (`@eggysh/gitops`)](/guides/gitops).
