import Link from "next/link"
import { EggyBrandIcon } from "@/components/eggy-brand-mark"
import { FeedbackActionLink } from "@/components/feedback-action-dialog"
import { GitHubBrandIcon } from "@/components/third-party-brand-icons"
import { cn } from "@/lib/utils"
import { SITE_NAME } from "@/lib/site-config"

export interface SiteLegalFooterProps {
  variant?: "standalone" | "dashboard"
  className?: string
}

export function SiteLegalFooter({
  variant = "standalone",
  className,
}: SiteLegalFooterProps) {
  const currentYear = new Date().getFullYear()
  const isDashboard = variant === "dashboard"

  return (
    <footer
      className={cn(
        "mt-auto w-full shrink-0 border-t text-xs text-muted-foreground",
        isDashboard ? "bg-background/60 px-4 py-3 md:rounded-b-xl" : "py-4",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-x-4 gap-y-2",
          isDashboard ? "w-full" : "mx-auto w-full max-w-5xl px-4 sm:px-6"
        )}
      >
        <span>
          &copy; {currentYear} {SITE_NAME}. All rights reserved.
        </span>

        <nav
          aria-label="Legal and policy links"
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href="https://eggy.sh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            <EggyBrandIcon className="size-3.5 bg-transparent" />
            <span>Eggy Studio</span>
          </a>
          <a
            href="https://github.com/eggysh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            <GitHubBrandIcon className="size-3.5 bg-transparent" />
            <span>GitHub</span>
          </a>
          <Link
            href="/terms"
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Terms of Service
          </Link>
          <Link
            href="/privacy"
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Privacy Policy
          </Link>
          <FeedbackActionLink
            surface={isDashboard ? "docs-shell" : "docs-footer"}
          />
        </nav>
      </div>
    </footer>
  )
}
