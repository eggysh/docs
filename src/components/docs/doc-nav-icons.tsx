/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import type * as React from "react"
import { EggyBrandIcon } from "@/components/eggy-brand-mark"
import {
  CoolifyBrandIcon,
  DependabotBrandIcon,
  GitHubBrandIcon,
  NpmBrandIcon,
  SlackBrandIcon,
  VercelBrandIcon,
} from "@/components/third-party-brand-icons"
import {
  BookOpenIcon,
  FolderGit2Icon,
  GitBranchIcon,
  GitPullRequestIcon,
  GlobeIcon,
  KeyRoundIcon,
  LayersIcon,
  PackageCheckIcon,
  PlugZapIcon,
  ServerCogIcon,
  ShieldCheckIcon,
  TagIcon,
  TerminalIcon,
  ZapIcon,
} from "lucide-react"

export type DocNavIconComponent = React.ComponentType<{ className?: string }>

/**
 * Resolves the canonical transparent icon for every documentation route across
 * Left Sidebar navigation, `⌘K` Search Dialog, and Home Page explore cards.
 *
 * - Eggy Studio routes use transparent `<EggyBrandIcon />`.
 * - GitHub & 3rd-party routes use their official transparent SVG brand icons.
 * - Generic documentation guides use `lucide-react` icons (never `RocketIcon`,
 *   which is reserved exclusively for Eggy brand marks).
 */
export function resolveDocIcon(slug: string): DocNavIconComponent {
  switch (slug) {
    case "/":
      return BookOpenIcon
    case "/guides/quickstart":
      return ZapIcon
    case "/guides/gitflow":
      return GitBranchIcon
    case "/guides/scaffolding":
      return LayersIcon
    case "/guides/provisioning":
      return ServerCogIcon
    case "/guides/integrations":
      return PlugZapIcon
    case "/guides/gitops":
      return GitHubBrandIcon
    case "/guides/security-oidc":
      return ShieldCheckIcon
    case "/guides/distribution":
      return GlobeIcon
    case "/guides/cli":
      return TerminalIcon
    case "/cli/setup":
      return FolderGit2Icon
    case "/cli/delivery":
      return GitPullRequestIcon
    case "/cli/release":
      return TagIcon
    case "/cli/deps":
      return PackageCheckIcon
    case "/cli/dependabot":
      return DependabotBrandIcon
    case "/cli/vercel":
      return VercelBrandIcon
    case "/cli/coolify":
      return CoolifyBrandIcon
    case "/cli/slack":
      return SlackBrandIcon
    case "/cli/npm":
      return NpmBrandIcon
    case "/cli/studio":
      return EggyBrandIcon
    case "/cli/account":
      return KeyRoundIcon
    default:
      return BookOpenIcon
  }
}
