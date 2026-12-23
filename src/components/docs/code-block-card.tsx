/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { toast } from "@/lib/toast"
import { CheckIcon, CopyIcon, TerminalIcon } from "lucide-react"

export function CodeBlockCard({
  code,
  lang = "text",
}: {
  code: string
  lang?: string
}) {
  const [copied, setCopied] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      toast.success("Copied snippet to clipboard")
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false)
        timerRef.current = null
      }, 1800)
    } catch {
      toast.error("Failed to copy snippet")
    }
  }

  return (
    <div className="my-4 w-full min-w-0 max-w-full overflow-hidden rounded-2xl border bg-muted/40">
      <div className="flex items-center justify-between gap-2 border-b bg-muted/60 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <TerminalIcon className="size-3.5 shrink-0 text-muted-foreground" />
          <Badge variant="secondary" className="font-mono text-[11px] uppercase">
            {lang || "text"}
          </Badge>
        </div>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Copy code snippet"
                onClick={handleCopy}
              >
                {copied ? (
                  <CheckIcon className="text-primary" />
                ) : (
                  <CopyIcon />
                )}
              </Button>
            }
          />
          <TooltipContent>{copied ? "Copied" : "Copy code"}</TooltipContent>
        </Tooltip>
      </div>
      <pre className="min-w-0 max-w-full overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  )
}
