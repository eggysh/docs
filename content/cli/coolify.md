---
title: "eggy coolify — Self-Hosted Zero-Trust VPS"
description: "Complete CLI reference and all 37 flags for eggy coolify — provisioning and hardening self-hosted Coolify v4 Linux VPS infrastructure over Ed25519 SSH with Tailscale, Cloudflare Tunnel, Resend, and R2."
slug: "/cli/coolify"
order: 16
---

# `eggy coolify`

**Aliases:** `self-host`, `selfhost`, `vps`

```sh
eggy coolify [options]
```

Provisions, hardens, and wires a self-hosted Linux VPS running **Coolify v4** with Zero-Trust networking, off-server encrypted backups, 3rd-party integrations, and release-only auto-deployment exclusively when a verified release merges into `<main-branch>`.

## 4-Stage Automated VPS Provisioning Pipeline

1. **Server & Key Acquisition**: Prompts or reads IP/FQDN, SSH user/port, Ed25519 SSH private key (or auto-generates a dedicated `0600` keypair — SSH passwords over CLI are strictly disabled), domain, Tailscale/Cloudflare Tunnel settings, and stack options.
2. **BatchMode SSH Verification & Host Pinning**: Verifies Ed25519 key authentication (TOFU host-key pinning or explicit `--host-fingerprint SHA256:<base64>` MITM check), Linux distro, `root`/`sudo` privilege, RAM, and free disk space.
3. **Idempotent Hardened Bootstrap via SSH stdin**: Configures `2 GB` swap, `sshd` key-only authentication, **Fail2ban**, Docker log rotation (`10m x 3`), **UFW**, **Tailscale Zero-Trust Mesh VPN** (blocking public access to Coolify `:8000`), optional **Cloudflare Tunnel** (`0` open inbound ports), and **Coolify v4**.
4. **Release-Only CD & Secret Sync**: Emits hardened multi-stage `Dockerfile`, `.dockerignore`, `coolify.compose.yaml`, `eggy/COOLIFY_SELF_HOSTING.md`, and `.github/workflows/coolify-deploy.yml` (auto-deploying on `main` release merge + live `/api/health` probe), and syncs `COOLIFY_*` secrets via `gh secret set` stdin.

## All `eggy coolify` Flags (37 Options)

### Cloud VM & SSH Access Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--provider <cloud>` | `google-cloud` | Cloud host: `google-cloud`, `aws`, `digitalocean`, `azure`, `hetzner`, or `custom-server`. |
| `--region <region>` | Provider default | Cloud region/zone override (e.g., `us-central1-a`, `ap-southeast-1`, `sgp1`, `southeastasia`, `sin`). |
| `--instance-type <size>` | Provider default | Cloud VM size override (e.g., `e2-medium`, `e2-micro`, `t4g.small`, `s-2vcpu-4gb`, `Standard_B2pts_v2`, `cax11`). |
| `--instance-name <name>` | `<repo>-coolify` | Cloud VM instance name. |
| `--provision-vm` | `false` | Auto-create a brand-new Linux VM via REST API (`digitalocean`, `hetzner`) or cloud CLI (`gcloud`, `aws`, `az`). |
| `--host <ip\|fqdn>` | — | Target Linux server IPv4, IPv6, Tailscale MagicDNS, or FQDN. |
| `--user <username>` | `root` | SSH username with root or passwordless sudo. |
| `--port <1..65535>` | `22` | SSH daemon port. |
| `--ssh-key <path>` | Auto-detected in `~/.ssh` | Path to Ed25519 SSH private key. |
| `--generate-ssh-key` | `false` | Auto-generate a dedicated `0600` Ed25519 SSH keypair if missing. |
| `--host-fingerprint <sha256>` | TOFU | Pin expected server SSH fingerprint (`SHA256:<base64>`) against MITM attacks. |

### Domain, Zero-Trust Network & Coolify Control-Plane Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--user-domain <domain>` | Free `sslip.io` HTTPS | Custom root domain (alias: `--root-domain`) mapping `coolify.<domain>` & `app.<domain>`. |
| `--domain <fqdn>` | `app.<user-domain>` or `app.<ip>.sslip.io` | Production application domain override. |
| `--coolify-domain <fqdn>` | `coolify.<user-domain>` or `coolify.<ip>.sslip.io` | Coolify HTTPS dashboard domain override (`none` = private Tailscale/SSH-tunnel `:8000`). |
| `--coolify-url <url>` | — | Explicit Coolify API base URL override. |
| `--coolify-app-uuid <uuid>` | Auto-created on 1st run | Coolify Application UUID pinned to `<main-branch>`. |
| `--admin-email <email>` | `admin@<user-domain>` | Initial Coolify root admin email on 1st boot. |
| `--network-security <mode>` | `tailscale` | Control-plane Zero-Trust security: `tailscale` (pass `TAILSCALE_AUTH_KEY` via env) or `ufw-only`. |
| `--ingress <mode>` | `traefik` | Public ingress: `traefik` (Let's Encrypt 80/443) or `cloudflare-tunnel` (`0` open inbound ports). |
| `--app-port <1..65535>` | `3000` | Application container internal port. |

### Integrated Stack & Workflow Flags

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--db-mode <mode>` | `supabase` | Database mode: `supabase`, `coolify-postgres`, or `none`. |
| `--redis-mode <mode>` | `upstash-redis` | Redis mode: `upstash-redis`, `coolify-redis`, or `none`. |
| `--backup-provider <prov>` | `cloudflare-r2` | Off-server encrypted S3 backups: `cloudflare-r2` (zero egress) or `none`. |
| `--email-provider <prov>` | `resend` | SMTP & transactional email: `resend` (`smtp.resend.com:465`) or `none`. |
| `--billing-provider <prov>` | `polar` | Billing integration: `polar`, `stripe`, or `none`. |
| `--repo <owner/repo>` | Auto-detected | Explicit GitHub repository override. |
| `--main-branch <name>` | From `.github/eggy.json` or `main` | Release branch triggering auto-deploy. |
| `--no-browser` | `false` | Skip auto-opening `https://coolify.<user-domain>` in a browser tab after completion. |
| `--overwrite-dockerfile` | `false` | Replace an existing custom `Dockerfile` with Eggy's Node 24 multi-stage template. |
| `--scaffold-only` | `false` | Generate local Coolify Dockerfile/Compose/Workflow files without SSH connection. |
| `--no-scaffold` | `false` | Provision remote server only without writing local repository files. |
| `--no-sync-secrets` | `false` | Skip syncing `COOLIFY_*` secrets to GitHub Actions via `gh secret set`. |
| `--dry-run` | `false` | Preview full SSH, firewall, Coolify, & 3rd-party plan without executing. |
| `-y, --yes` | `false` | Non-interactive mode accepting defaults for unspecified prompts. |
| `--json` | `false` | Output structured JSON result. |
| `-h, --help` | `false` | Show command help. |

## Examples

```sh
eggy coolify
eggy coolify --host 203.0.113.55 --user-domain acme.io --generate-ssh-key
eggy coolify --provider digitalocean --provision-vm --ingress cloudflare-tunnel --yes
eggy coolify --provider google-cloud --provision-vm --dry-run
```

See also [Automated Provisioning](/guides/provisioning#4-self-hosted-coolify-v4-zero-trust-vps-provisioning-eggy-coolify) and [`eggy vercel`](/cli/vercel).
