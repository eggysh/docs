"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { FeedbackActionLink } from "@/components/feedback-action-dialog"
import { cn } from "@/lib/utils"
import {
  APP_VERSION,
  getStatusUrl,
  getStudioUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
  SITE_NAME,
  type RuntimeStageLabel,
} from "@/lib/site-config"

export interface SiteLegalFooterProps {
  variant?: "standalone" | "dashboard"
  stage?: RuntimeStageLabel
  className?: string
}

export function SiteLegalFooter({
  variant = "standalone",
  stage,
  className,
}: SiteLegalFooterProps) {
  const currentYear = new Date().getFullYear()
  const isDashboard = variant === "dashboard"
  const resolvedStage = stage ?? resolveRuntimeStageLabel()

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
        <div className="flex flex-wrap items-center gap-2">
          <span>
            &copy; {currentYear} {SITE_NAME}. All rights reserved.
          </span>
          <Badge
            variant="outline"
            className="h-5 px-2 font-mono text-[11px] font-normal text-muted-foreground"
          >
            {APP_VERSION}
          </Badge>
        </div>

        <nav
          aria-label="Eggy surfaces and legal links"
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href={getStudioUrl("/surface?to=dashboard", resolvedStage)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Studio
          </a>
          <a
            href={getSupportUrl("/", resolvedStage)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Support
          </a>
          <a
            href={getStatusUrl("/", resolvedStage)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Status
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
