---
title: "3-Tier Zero-Sync-Commit GitFlow"
description: "How Eggy automates linked task branches, Pull Request validation, and zero-diff main-to-dev synchronization without synthetic merge commits."
slug: "/guides/gitflow"
order: 2
---

# 3-Tier Zero-Sync-Commit GitFlow

Eggy automates the full GitFlow lifecycle from task creation through signed production releases:

## Task, Branch, & Pull Request Lifecycle

- **Strict 1:1 Issue ↔ Branch ↔ PR Identity (Remote-First)**: On GitHub, opening a Conventional Commit Issue triggers Eggy to provision the 1:1 linked remote topic branch (`perf: fast github dashboard load` ⇄ `perf/fast-github-dashboard-load`). Locally, running `eggy task <type> "<title>"` creates the remote Issue and branch, fetches `origin`, and checks out the work branch locally (if you opened the Issue directly in the GitHub UI, run `git fetch origin && git checkout <branch>` to check it out locally). Individual commits inside the work branch may use distinct Conventional Commit messages (`eggy commit -m "..."`), while the Issue title, work branch slug, and Pull Request title remain locked 1:1.
- **Default Auto-Stash & Auto-Apply**: If unexpected uncommitted local edits exist when running `eggy task`, Eggy stashes them automatically and re-applies them onto the newly checked-out remote work branch by default (use `--no-carry` to keep edits in `git stash list`).
- **Pull Request Gate, Auto-Close, & Clean Local Workspace**: On GitHub, each Pull Request links to its corresponding open Issue with a matching 1:1 Conventional Commit title and work branch slug, validates against the repository branch matrix without untrusted code checkout, squash-merges cleanly, auto-closes the linked Issue, and auto-deletes the remote branch. Locally, `eggy push` (when merging) returns your local clone to `<devBranch>` (`dev`) and prunes ephemeral local `release/v*`, `hotfix/v*`, `chore/dependabot`, and merged task branches so **only `<mainBranch>` and `<devBranch>`** remain locally once all tasks are merged (preserving any unrelated local WIP branch that still has unpushed commits to prevent data loss); after an asynchronous merge in the GitHub UI, run `eggy sync` (or your next `eggy task`) to perform the same local cleanup.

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
