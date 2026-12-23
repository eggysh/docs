/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/lib/toast"
import { cn } from "@/lib/utils"
import { MessageSquareHeartIcon, SendIcon } from "lucide-react"

type FeedbackCategory = "idea" | "question" | "bug" | "praise"

const CATEGORY_OPTIONS: readonly { id: FeedbackCategory; label: string }[] = [
  { id: "idea", label: "Idea" },
  { id: "question", label: "Question" },
  { id: "bug", label: "Bug" },
  { id: "praise", label: "Praise" },
]

export interface FeedbackActionLinkProps {
  className?: string
  label?: string
  defaultEmail?: string
  surface?: "docs-shell" | "docs-footer" | "docs-legal" | "docs-error"
}

export function FeedbackActionLink({
  className,
  label = "Feedback",
  defaultEmail = "",
  surface = "docs-footer",
}: FeedbackActionLinkProps) {
  const [open, setOpen] = React.useState(false)
  const [category, setCategory] = React.useState<FeedbackCategory>("idea")
  const [message, setMessage] = React.useState("")
  const [email, setEmail] = React.useState(defaultEmail)
  const [emailEdited, setEmailEdited] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)

  const resolvedEmail = emailEdited ? email : email || defaultEmail
  const messageId = React.useId()
  const emailId = React.useId()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = message.trim()
    if (trimmed.length < 3) {
      setErrorMsg("Please share at least a few words of feedback.")
      return
    }

    setSubmitting(true)
    setErrorMsg(null)
    try {
      const pagePath =
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.hash}`
          : "/"
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category,
          message: trimmed,
          email: resolvedEmail.trim(),
          pagePath,
          surface,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
      }

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Could not send feedback right now. Please try again or visit https://support.eggy.sh."
        )
        return
      }

      toast.success("Thank you! Your feedback has been sent to the Eggy team.")
      setMessage("")
      setErrorMsg(null)
      setOpen(false)
    } catch {
      setErrorMsg(
        "Network error while sending feedback. Please try again or visit https://support.eggy.sh."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <a
        href="https://support.eggy.sh/?tab=ticket"
        onClick={(event) => {
          event.preventDefault()
          setErrorMsg(null)
          setOpen(true)
        }}
        className={cn(
          "underline-offset-4 transition-colors hover:text-foreground hover:underline",
          className
        )}
      >
        {label}
      </a>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[min(90svh,calc(100vh-2rem))] overflow-y-auto overflow-x-hidden sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-heading text-lg">
              <MessageSquareHeartIcon className="size-4 text-primary" />
              <span>Send Feedback</span>
            </DialogTitle>
            <DialogDescription>
              Tell us what helped, what felt unclear, or what guide you want
              next. Every note goes straight to the Eggy team.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Topic
              </span>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_OPTIONS.map((item) => (
                  <Button
                    key={item.id}
                    type="button"
                    size="xs"
                    variant={category === item.id ? "default" : "outline"}
                    onClick={() => setCategory(item.id)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor={messageId}>Your message</Label>
              <Textarea
                id={messageId}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share your idea, question, or documentation suggestion..."
                rows={4}
                maxLength={2000}
                required
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor={emailId}>Email (optional, for follow-up)</Label>
              <Input
                id={emailId}
                type="email"
                value={resolvedEmail}
                onChange={(event) => {
                  setEmailEdited(true)
                  setEmail(event.target.value)
                }}
                placeholder="you@example.com"
                maxLength={254}
              />
            </div>

            {errorMsg && (
              <Alert variant="destructive">
                <AlertTitle>Could not send feedback</AlertTitle>
                <AlertDescription>{errorMsg}</AlertDescription>
              </Alert>
            )}

            <DialogFooter className="flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <a
                href="https://support.eggy.sh/?tab=ticket"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Or open Eggy Support
              </a>
              <div className="flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setOpen(false)}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={submitting || message.trim().length < 3}
                >
                  <SendIcon data-icon="inline-start" />
                  {submitting ? "Sending..." : "Send Feedback"}
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
