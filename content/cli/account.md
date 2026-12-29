---
title: "Account, Profile, Billing, Daemon & Manual"
description: "Complete CLI reference and all flags for login, whoami, logout, profile, billing, device, daemon, version, help, and man."
slug: "/cli/account"
order: 20
---

# Account, Profile, Billing, Daemon & Reference Commands

Complete flag-by-flag reference for workstation authentication, security & identity management, the local IPC daemon, and offline diagnostics & manuals.

## `eggy login`

**Aliases:** `auth`, `signin`

```sh
eggy login [options]
```

Authenticates your workstation with [Eggy Studio](https://eggy.sh) via OAuth 2.0 Device Code authorization and stores credentials with strict 0600 permissions at `~/.config/eggy/credentials.json` — enabling `--async` cloud handoff, Studio CLI commands, and real-time notifications.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--url <origin>` | `https://api.eggy.sh` | Custom Eggy SaaS API origin (HTTPS or loopback). |
| `--client-name <label>` | Hostname | Workstation label shown in your Eggy security profile. |
| `--no-browser` | `false` | Print verification URL & device code without opening a browser. |
| `--json` | `false` | Output structured JSON session metadata. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy whoami`

**Alias:** `me`

```sh
eggy whoami [options]
```

Displays your active Eggy SaaS Cloud user identity, email, workspace plan tier, and connected API origin.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--offline` | `false` | Read cached local session without making an online verification call. |
| `--json` | `false` | Output structured JSON session status. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy logout`

**Alias:** `signout`

```sh
eggy logout [options]
```

Revokes your active Eggy SaaS Cloud session online and deletes local credentials at `~/.config/eggy/credentials.json`.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--offline` | `false` | Remove local credentials without making an online revocation call. |
| `--json` | `false` | Output structured JSON confirmation. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy profile`

**Alias:** `account`

```sh
eggy profile <show|update|avatar|oauth|passkey|mfa|phone|telegram|password|delete-account> [sub-action] [options]
```

Manages your Eggy account profile, 14 Social OAuth connections, WebAuthn Passkeys, RFC 6238 Authenticator App 2FA, Multi-Channel Phone OTP (SMS + WhatsApp + Telegram + `@eggyshbot`), password rotation (reading `EGGY_CURRENT_PASSWORD` & `EGGY_NEW_PASSWORD` strictly from environment variables), and explicit account deletion.

### Subcommands

| Subcommand | Sub-Actions / Behavior |
| :--- | :--- |
| **`show`** | Show authenticated profile, linked OAuth providers, MFA status, & phone channels. |
| **`update`** | Update display name, `@username`, bio, company, or location. |
| **`avatar`** | Interactive Canvas avatar cropper (emits Eggy Desktop App GUI notice). |
| **`oauth`** | `list` or `unlink` a connected Social Identity Provider (`--provider <id>`). |
| **`passkey`** | `list`, `add` (biometric GUI notice), `rename`, or `delete` WebAuthn Passkeys. |
| **`mfa`** | `status`, `setup`, `enable`, `disable`, or `recovery` for RFC 6238 2FA Authenticator App & recovery codes. |
| **`phone`** | `status`, `send-code`, `verify`, `preferences`, `remove-channel`, or `remove` for SMS/WhatsApp/Telegram phone security. |
| **`telegram`** | `connect`, `verify`, or `disconnect` official `@eggyshbot` instant alerts. |
| **`password`** | Rotate password safely using `EGGY_CURRENT_PASSWORD` & `EGGY_NEW_PASSWORD` env vars. |
| **`delete-account`** | Permanently delete account with explicit `--confirm "<phrase>"`. |

### All `eggy profile` Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--name <text>` | — | Display name or Passkey label. |
| `--username <handle>` | — | New `@username`. |
| `--bio <text>` | — | Profile bio. |
| `--company <text>` | — | Profile company. |
| `--location <text>` | — | Profile location. |
| `--provider <id>` | — | Social OAuth provider ID (from the 14 supported providers). |
| `--id <credential-id>` | — | Passkey credential ID. |
| `--phone <e164>` | — | E.164 phone number (e.g., `+6281234567890`). |
| `--channel <ch>` | `auto` | Phone channel: `auto`, `whatsapp`, `sms`, `telegram`. |
| `--code <digits>` | — | 6-digit verification or TOTP code. |
| `--security-alerts <on\|off>` | `off` | Toggle High-Priority Security Alerts on phone channels. |
| `--backup-mfa <on\|off>` | `off` | Toggle Backup 2FA Sign-In Codes on phone channels. |
| `--release-alerts <on\|off>` | `off` | Toggle Release & Incident Notifications on phone channels. |
| `--confirm <phrase>` | — | Explicit confirmation phrase for `delete-account`. |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy billing`

**Alias:** `plan`

```sh
eggy billing <status|plans|upgrade|cancel> [options]
```

Inspects your active Eggy SaaS subscription tier, repository seat entitlements, generates a secure checkout session URL, or cancels an active subscription via self-service Click-to-Cancel (`cancel`).

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--plan <free\|pro\|enterprise>` | `pro` | Target plan tier for `upgrade`. |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy device`

**Alias:** `devices`

```sh
eggy device <list|revoke> [device-id] [options]
```

Inspects active Eggy CLI & Eggy Desktop device sessions authorized on your account or revokes a workstation token.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--id <device-id>` | Positional `[device-id]` | Device session ID to revoke. |
| `--url <origin>` | Stored session origin | Eggy SaaS API origin override. |
| `--timeout-ms <ms>` | `12000` | HTTP timeout in milliseconds. |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy daemon`

```sh
eggy daemon <start|stop|status|list|workspaces|register|unregister|run> [dir] [options]
```

Manages the optional local loopback IPC daemon on `127.0.0.1`, bearer-authenticated on protocol v1.0, that powers real-time workspace telemetry and Eggy Desktop. Never started automatically by `eggy create` — runs strictly on explicit user command.

| Subcommand | Description |
| :--- | :--- |
| **`start`** | Launch the detached background daemon on `127.0.0.1`. |
| **`stop`** | Gracefully stop the running local daemon. |
| **`status`** | Inspect daemon health, PID, loopback port, tray state (`attention-required` when `conflictAutoStashCount > 0` or `redundantStashCount > 0`), and registered workspace count. |
| **`list`** / **`workspaces`** | List registered local workspaces with active branch, cleanliness, ahead/behind counts, and stash telemetry (`stashCount`, `eggyAutoStashCount`, `conflictAutoStashCount`, `redundantStashCount`). |
| **`register [dir]`** | Register a local Eggy repository path (defaults to current directory); supports desktop IPC actions `stash-list`, `stash-clean`, `stash-apply`, and `stash-drop`. |
| **`unregister [dir]`** | Unregister a local Eggy repository path. |
| **`run`** | Run the daemon server in the foreground (for process supervisors). |

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--json` | `false` | Output structured JSON response. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy version`

**Alias:** `doctor` (Global flags: `-v`, `--version`)

```sh
eggy version [options]
```

Displays the installed `@eggysh/cli` SemVer version or runs offline toolchain & workspace governance diagnostics for Node 24+, Git, GitHub CLI, optional local `coderabbit` CLI readiness (with email/PII redacted from auth status output), and `.github/eggy.json` with zero network requests and credential-scrubbed subprocess probes.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `-s, --short` | `true` *(default)* | Print only the bare SemVer version string. |
| `-V, --verbose` | `false` | Show Node 24+ engine status, OS/arch, OpenSSL, Git, GitHub CLI, & optional CodeRabbit CLI status, and workspace governance. |
| `--doctor` | `false` | Verify local toolchain readiness for Node 24+, Git, and GitHub CLI (exiting non-zero if a required tool is missing) plus non-blocking optional `coderabbit` CLI & auth status. |
| `--json` | `false` | Output structured JSON metadata. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy help`

Global flags: `-h`, `--help`

```sh
eggy help [command] [options]
```

Displays detailed usage, workflow behavior, options, and examples for any Eggy CLI command, prints the complete consolidated manual, or exports a machine-readable catalog for AI agents.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `-a, --all` | `false` | Print the complete consolidated help reference for every CLI command. |
| `--json` | `false` | Output machine-readable JSON command & help metadata. |
| `-h, --help` | `false` | Show command help. |

---

## `eggy man`

**Alias:** `manual`

```sh
eggy man [command] [options]
```

Opens the Eggy CLI manual page (`eggy.1`) via `man` with a credential-stripped pager environment, or prints plain-text / troff manual output directly.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--raw` | `false` | Print raw troff manual source (`eggy.1`). |
| `--plain`, `--no-pager` | `false` | Print formatted plain-text manual without launching an interactive pager. |
| `--json` | `false` | Output structured JSON manual metadata. |
| `-h, --help` | `false` | Show command help. |
