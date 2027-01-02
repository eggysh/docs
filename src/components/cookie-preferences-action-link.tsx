/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
"use client"

import * as React from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/lib/toast"
import { CheckIcon, CookieIcon, ShieldCheckIcon } from "lucide-react"

export const COOKIE_CONSENT_NAME = "eggy_cookie_consent"
export const COOKIE_CONSENT_UPDATED_EVENT = "eggy:cookie-consent-updated"
const COOKIE_CONSENT_MAX_AGE_SECONDS = 365 * 24 * 60 * 60

export function isBrowserGlobalPrivacyControlEnabled(): boolean {
  if (typeof navigator === "undefined") return false
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean | string; doNotTrack?: string }
  return nav.globalPrivacyControl === true || nav.globalPrivacyControl === "1"
}

export function clearNonEssentialPreferenceStorage(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem("theme")
    } catch {
      // Ignore restricted storage contexts
    }
  }
  if (typeof document !== "undefined") {
    document.cookie = "sidebar_state=; Path=/; Max-Age=0; SameSite=Lax"
  }
}

export function readStoredPreferenceFlag(): boolean {
  if (isBrowserGlobalPrivacyControlEnabled()) return false
  if (typeof document === "undefined") return false
  const prefix = `${COOKIE_CONSENT_NAME}=`
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim()
    if (!trimmed.startsWith(prefix)) continue
    const raw = trimmed.slice(prefix.length).trim()
    const match = /^v1\.p([01])\.a([01])\.(\d{9,12})$/.exec(raw)
    if (match) return match[1] === "1"
  }
  return false
}

export function readStoredSidebarOpenState(defaultOpen = true): boolean {
  if (!readStoredPreferenceFlag() || typeof document === "undefined") {
    return defaultOpen
  }
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim()
    if (trimmed === "sidebar_state=false") return false
    if (trimmed === "sidebar_state=true") return true
  }
  return defaultOpen
}

export function writeStoredPreferenceFlag(preferences: boolean): void {
  const effectivePreferences = isBrowserGlobalPrivacyControlEnabled()
    ? false
    : preferences
  if (typeof document === "undefined") return
  const unixSec = Math.floor(Date.now() / 1000)
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : ""
  document.cookie = `${COOKIE_CONSENT_NAME}=v1.p${effectivePreferences ? "1" : "0"}.a0.${unixSec}; Path=/; Max-Age=${COOKIE_CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secure}`
  if (!effectivePreferences) {
    clearNonEssentialPreferenceStorage()
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_UPDATED_EVENT, {
        detail: { preferences: effectivePreferences },
      })
    )
  }
}

export interface CookiePreferencesActionLinkProps {
  /** Test helper to render dialog body inline without DOM portal during `renderToStaticMarkup`. */
  renderInlineForTest?: boolean
}

export function CookiePreferencesActionLink({
  renderInlineForTest = false,
}: CookiePreferencesActionLinkProps) {
  const [open, setOpen] = React.useState(false)
  const [preferencesEnabled, setPreferencesEnabled] = React.useState(false)
  const gpcActive = isBrowserGlobalPrivacyControlEnabled()

  function handleOpen(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    setPreferencesEnabled(gpcActive ? false : readStoredPreferenceFlag())
    setOpen(true)
  }

  function handleSave(nextPreferences: boolean, message: string) {
    const effective = gpcActive ? false : nextPreferences
    writeStoredPreferenceFlag(effective)
    setPreferencesEnabled(effective)
    setOpen(false)
    toast.success(message)
  }

  const controlsBody = (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-muted/30 p-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-foreground">
              Essential &amp; Security
            </span>
            <Badge variant="outline">Always Active</Badge>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Required for core page delivery and feedback anti-abuse protection.
          </p>
        </div>
        <Badge variant="secondary">On</Badge>
      </div>

      <Separator />

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-medium text-foreground">
            UI &amp; Theme Preferences
          </span>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Remembers your color theme and documentation sidebar state.
          </p>
        </div>
        <Button
          type="button"
          size="xs"
          variant={!gpcActive && preferencesEnabled ? "secondary" : "outline"}
          role="switch"
          disabled={gpcActive}
          aria-checked={!gpcActive && preferencesEnabled}
          aria-label="UI and theme preference cookies"
          onClick={() => {
            if (!gpcActive) setPreferencesEnabled((prev) => !prev)
          }}
        >
          {!gpcActive && preferencesEnabled ? "On" : "Off"}
        </Button>
      </div>

      <Separator />

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-foreground">
              Advertising &amp; Cross-Site Tracking
            </span>
            <Badge variant="outline">Always Off</Badge>
            <Badge variant="outline">Sec-GPC Honored</Badge>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Eggy Docs is cookie-free for reading, honors Global Privacy Control (Sec-GPC: 1), and never loads ad or tracking cookies.
          </p>
        </div>
        <Badge variant="outline">Off</Badge>
      </div>
    </div>
  )

  return (
    <>
      <a
        href="#cookie-preferences"
        aria-label="Cookie preferences"
        onClick={handleOpen}
        className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
      >
        Cookie
      </a>

      {renderInlineForTest ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Cookie Confirmation"
          data-position="bottom-right"
          data-blocking="false"
          data-slot="cookie-consent-dialog"
          className="flex w-full max-w-sm flex-col gap-3 rounded-4xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-border"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CookieIcon className="size-4 text-primary" />
              <span className="font-heading text-base font-medium">
                Cookie Confirmation
              </span>
            </div>
            <Badge variant="secondary">
              <ShieldCheckIcon data-icon="inline-start" />
              Privacy First
            </Badge>
          </div>
          {controlsBody}
        </div>
      ) : (
        <Dialog
          open={open}
          modal={false}
          disablePointerDismissal
          onOpenChange={setOpen}
        >
          <DialogContent
            showOverlay={false}
            showCloseButton
            data-position="bottom-right"
            data-blocking="false"
            data-slot="cookie-consent-dialog"
            className="top-auto right-4 bottom-4 left-auto grid-cols-1 max-h-[85svh] w-[calc(100%-2rem)] max-w-sm translate-x-0 translate-y-0 gap-3 overflow-x-hidden overflow-y-auto p-4 shadow-2xl ring-1 ring-border sm:right-6 sm:bottom-6"
          >
            <DialogHeader className="min-w-0 gap-2 pr-8">
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CookieIcon className="size-4" />
                  </div>
                  <DialogTitle>Cookie Confirmation</DialogTitle>
                </div>
                <Badge variant="secondary">
                  <ShieldCheckIcon data-icon="inline-start" />
                  Privacy First
                </Badge>
              </div>
              <DialogDescription className="text-xs leading-relaxed">
                Eggy Docs uses zero tracking cookies. Manage optional UI
                preferences or read our{" "}
                <Link href="/privacy" className="font-medium text-foreground">
                  Privacy Policy
                </Link>
                .
              </DialogDescription>
            </DialogHeader>

            {controlsBody}

            <DialogFooter className="sm:flex-wrap">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  handleSave(false, "Saved essential cookies only.")
                }
              >
                Essential Only
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() =>
                  handleSave(preferencesEnabled, "Cookie preferences saved.")
                }
              >
                <CheckIcon data-icon="inline-start" />
                Save Preferences
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
