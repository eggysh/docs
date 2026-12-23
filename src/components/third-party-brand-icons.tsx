/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 *
 * TRADEMARK NOTICE: Third-party company names, logos, and SVG brand marks in
 * this file remain the exclusive trademarks and intellectual property of their
 * respective owners and are explicitly excluded from the repository MIT license
 * grant. Marks are rendered strictly for nominative technical interoperability
 * identification without implying sponsorship, endorsement, or affiliation.
 */
import * as React from "react"
import { EggyBrandIcon } from "@/components/eggy-brand-mark"
import { cn } from "@/lib/utils"

export type BrandIconProps = React.SVGProps<SVGSVGElement>
export type BrandIconComponent = React.ComponentType<{ className?: string }>

function iconClass(className?: string) {
  return cn("size-4 shrink-0 bg-transparent", className)
}

/**
 * Official monochrome transparent vector brand marks (`fill="currentColor"`,
 * `bg-transparent`) for GitHub and all 3rd-party services across Eggy Docs.
 * Zero external icon packages and zero hardcoded palette classes — adapts
 * seamlessly to Light and Dark semantic `shadcn/ui` tokens (`b44FiwNyC`).
 */

// ---------------------------------------------------------------------------
// Core 14 Social OAuth & Ecosystem Official Marks (aligned with Eggy Platform)
// ---------------------------------------------------------------------------

export function GitHubBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 .5C5.649.5.5 5.649.5 12c0 5.084 3.297 9.396 7.868 10.918.575.105.786-.25.786-.555 0-.274-.01-1-.016-1.963-3.2.695-3.875-1.542-3.875-1.542-.523-1.329-1.278-1.683-1.278-1.683-1.044-.714.079-.699.079-.699 1.155.081 1.763 1.186 1.763 1.186 1.026 1.759 2.693 1.251 3.349.956.104-.743.401-1.251.73-1.538-2.555-.291-5.242-1.278-5.242-5.686 0-1.256.449-2.283 1.184-3.088-.119-.29-.513-1.461.112-3.046 0 0 .966-.309 3.165 1.18A11.01 11.01 0 0 1 12 6.068c.978.005 1.963.132 2.883.388 2.197-1.489 3.161-1.18 3.161-1.18.628 1.585.234 2.756.115 3.046.737.805 1.183 1.832 1.183 3.088 0 4.419-2.692 5.392-5.255 5.677.413.356.781 1.057.781 2.131 0 1.538-.014 2.779-.014 3.157 0 .308.207.666.792.553C20.207 21.392 23.5 17.082 23.5 12 23.5 5.649 18.351.5 12 .5Z" />
    </svg>
  )
}

export function GoogleBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  )
}

export function AppleBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  )
}

export function MicrosoftBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M2 2h9.5v9.5H2V2zm10.5 0H22v9.5h-9.5V2zM2 12.5h9.5V22H2v-9.5zm10.5 0H22V22h-9.5v-9.5z" />
    </svg>
  )
}

export function MetaBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z" />
    </svg>
  )
}

export function GitLabBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="m23.6 9.59-.03-.09-3.25-8.48a.84.84 0 0 0-.33-.4.87.87 0 0 0-.99.05.87.87 0 0 0-.29.43l-2.2 6.74H7.5l-2.2-6.74a.85.85 0 0 0-.29-.43.87.87 0 0 0-.99-.05.84.84 0 0 0-.33.4L.43 9.5l-.03.09a6.05 6.05 0 0 0 2.01 6.99l.01.01.03.02 4.96 3.72 2.46 1.86 1.5 1.13a1.01 1.01 0 0 0 1.22 0l1.5-1.13 2.46-1.86 5-3.74.01-.01a6.05 6.05 0 0 0 2.04-6.99Z" />
    </svg>
  )
}

export function BitbucketBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M.778 1.213a.768.768 0 0 0-.768.892l3.263 19.81c.084.5.515.868 1.022.873H19.95a.772.772 0 0 0 .77-.646l3.27-20.03a.768.768 0 0 0-.768-.891zM14.52 15.53H9.522L8.17 8.466h7.561z" />
    </svg>
  )
}

export function LinkedInBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function SlackBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
    </svg>
  )
}

export function DiscordBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export function XBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  )
}

export function AmazonBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M14.458 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705a.66.66 0 0 1-.753.075c-1.057-.879-1.247-1.286-1.826-2.122-1.744 1.778-2.98 2.311-5.242 2.311-2.676 0-4.756-1.651-4.756-4.957 0-2.581 1.401-4.337 3.394-5.197 1.729-.759 4.145-.896 5.998-1.105v-.412c0-.758.059-1.65-.387-2.304-.388-.588-1.132-.831-1.788-.831-1.216 0-2.301.624-2.568 1.919-.054.285-.265.567-.553.581l-3.093-.333c-.26-.058-.548-.266-.474-.66C6.065 1.787 8.936.96 11.675.96c1.491 0 3.439.397 4.616 1.525 1.491 1.391 1.348 3.245 1.348 5.266v4.769c0 1.434.595 2.063 1.155 2.838.197.275.241.606-.01.81-.625.522-1.737 1.492-2.346 2.037l.206-.41zM21.424 20.51c-2.55 1.88-6.25 2.88-9.44 2.88-4.47 0-8.49-1.65-11.53-4.4-.24-.22-.03-.51.26-.34 3.28 1.91 7.34 3.06 11.54 3.06 2.83 0 5.94-.59 8.81-1.8.43-.19.79.28.36.6zm1.07-1.22c-.32-.42-2.15-.2-2.98-.1-.25.03-.29-.19-.06-.35 1.46-1.03 3.86-.73 4.14-.39.28.35-.07 2.75-1.45 3.9-.21.18-.41.08-.32-.15.31-.78 1-2.5.67-2.91z" />
    </svg>
  )
}

export function FigmaBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 1 1 0-7zm3.5 0h3.5a3.5 3.5 0 1 1 0 7H12V2zm3.5 7a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5zm0 7A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
    </svg>
  )
}

export function VercelBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 1.608 24 22.392H0L12 1.608Z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// GitOps, QA, Cloud, Containers, Packages & Frameworks Official Marks
// ---------------------------------------------------------------------------

export function DependabotBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M10.75 2a1.25 1.25 0 0 1 2.5 0v2h3.25A3.5 3.5 0 0 1 20 7.5v2h1.25a1.25 1.25 0 0 1 0 2.5H20v4.5a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5V12H2.75a1.25 1.25 0 0 1 0-2.5H4v-2A3.5 3.5 0 0 1 7.5 4h3.25V2ZM7.5 6.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-9Zm1.97 3.72a.75.75 0 0 1 1.06 0l1.22 1.22 1.22-1.22a.75.75 0 1 1 1.06 1.06l-1.22 1.22 1.22 1.22a.75.75 0 1 1-1.06 1.06l-1.22-1.22-1.22 1.22a.75.75 0 0 1-1.06-1.06l1.22-1.22-1.22-1.22a.75.75 0 0 1 0-1.06Z" />
    </svg>
  )
}

export function CodeRabbitBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M9.1 2.2c-1.2.4-1.8 1.9-1.3 3.7l1 3.3c-.9.5-1.7 1.3-2.2 2.2-.8-.3-1.8-.1-2.5.6-.9.9-.9 2.4 0 3.3.5.5 1.2.7 1.9.6.6 2.8 3.2 5.1 6.4 5.1 3.7 0 6.7-2.8 6.7-6.3 0-2.2-1.2-4.2-3.1-5.3l1.2-3.5c.6-1.7 0-3.3-1.2-3.7-1.2-.4-2.5.5-3.1 2.2l-1 3.1a6.4 6.4 0 0 0-1.1-.1l-1-3.1c-.5-1.7-1.8-2.6-3-2.1Zm1.4 10.6a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Zm4.6 0a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Zm-2.3 3.3c.7 0 1.3.4 1.3.9s-.6.9-1.3.9-1.3-.4-1.3-.9.6-.9 1.3-.9Z" />
    </svg>
  )
}

export function CodecovBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2.5C6.2 2.5 1.5 7.2 1.5 13c0 .8.7 1.4 1.5 1.2 1.1-.3 2.3-.3 3.4.2.5.2 1.1-.1 1.2-.6.5-1.9 2.3-3.3 4.4-3.3s3.9 1.4 4.4 3.3c.1.5.7.8 1.2.6 1.1-.5 2.3-.5 3.4-.2.8.2 1.5-.4 1.5-1.2 0-5.8-4.7-10.5-10.5-10.5Zm0 10.5a1.25 1.25 0 0 0-1.25 1.25v4.5a1.5 1.5 0 0 1-3 0 .75.75 0 0 0-1.5 0 3 3 0 0 0 6 0v-4.5A1.25 1.25 0 0 0 12 13Z" />
    </svg>
  )
}

export function MergifyBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M5.5 3a2.5 2.5 0 1 0 1.25 4.66v8.68a2.5 2.5 0 1 0 2.5 0V12.5c2.25 0 4.35-.74 5.93-2.16l2.07 2.07V7h-5.41l1.92 1.92c-1.15.98-2.75 1.58-4.51 1.58V7.66A2.5 2.5 0 0 0 5.5 3Zm13 12a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
    </svg>
  )
}

export function PlaywrightBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M9.6 4.2 2.4 6.5c-.6.2-.9.8-.7 1.4l2.1 6.7c.9 2.9 4 4.5 6.9 3.6.7-.2 1.4-.6 1.9-1.1-.8-1.4-1.1-3-.9-4.7l.7-5.9c.1-.7.4-1.3.9-1.8l-3.7-.5Zm4.8 2.1-.8 6.4c-.4 3.2 1.8 6.1 5 6.5 3.2.4 6.1-1.8 6.5-5l.8-6.4c.1-.7-.4-1.3-1-1.4l-9.1-1.1c-.7-.1-1.3.4-1.4 1Zm2.7 3.8a1.1 1.1 0 1 1-.3 2.2 1.1 1.1 0 0 1 .3-2.2Zm4.4.5a1.1 1.1 0 1 1-.3 2.2 1.1 1.1 0 0 1 .3-2.2Zm-4.9 3.8c1.4 1.1 3.4 1.3 5 .6-.6 1.5-2.1 2.4-3.7 2.2-1.6-.2-2.8-1.3-3-2.9.6.1 1.2.1 1.7.1Z" />
    </svg>
  )
}

export function NpmBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0H1.763ZM5.13 5.323h13.837v13.692h-3.449V8.772h-3.449v10.243H5.13V5.323Z" />
    </svg>
  )
}

export function DockerBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
    </svg>
  )
}

export function CloudflareBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M16.509 16.953a.69.69 0 0 0 .14-.648.708.708 0 0 0-.65-.45l-8.174-.102a.217.217 0 0 1-.182-.096.22.22 0 0 1-.024-.206.305.305 0 0 1 .272-.194l8.25-.103c.98-.045 2.04-.84 2.41-1.808l.47-1.233a.444.444 0 0 0 .02-.252A5.367 5.367 0 0 0 13.84 7.66c-2.414 0-4.462 1.6-5.134 3.802a2.417 2.417 0 0 0-1.72-.47 2.444 2.444 0 0 0-2.15 2.148c-.02.224-.01.448.03.666A3.467 3.467 0 0 0 1.5 17.27c0 .157.012.313.038.468a.165.165 0 0 0 .162.138h14.48a.296.296 0 0 0 .282-.21l.047-.713Zm3.356-4.53c-.11 0-.22.004-.328.012a.157.157 0 0 0-.143.112l-.32 1.106a.69.69 0 0 0 .14.648.708.708 0 0 0 .65.45l1.425.086c.084.004.16.046.208.114a.22.22 0 0 1 .024.205.306.306 0 0 1-.272.195l-1.482.086c-.983.046-2.043.84-2.413 1.807l-.107.28a.114.114 0 0 0 .106.155h5.084a.193.193 0 0 0 .187-.141 3.748 3.748 0 0 0 .168-1.116 3.998 3.998 0 0 0-2.927-3.999Z" />
    </svg>
  )
}

export function TailscaleBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <circle cx="5" cy="5" r="2.2" opacity="0.4" />
      <circle cx="12" cy="5" r="2.2" opacity="0.4" />
      <circle cx="19" cy="5" r="2.2" opacity="0.4" />
      <circle cx="5" cy="12" r="2.2" />
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="19" cy="12" r="2.2" />
      <circle cx="5" cy="19" r="2.2" opacity="0.4" />
      <circle cx="12" cy="19" r="2.2" />
      <circle cx="19" cy="19" r="2.2" opacity="0.4" />
    </svg>
  )
}

export function CoolifyBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2Zm0 3.2 5.9 3.4v6.8L12 18.8l-5.9-3.4V8.6L12 5.2Zm0 2.5a4.3 4.3 0 1 0 3.72 6.45l-2-1.15a2 2 0 1 1 0-2l2-1.15A4.28 4.28 0 0 0 12 7.7Z" />
    </svg>
  )
}

export function DigitalOceanBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12.04 0C5.408-.02.005 5.37 0 11.992h4.638c0-4.923 4.882-8.731 10.064-6.855a6.95 6.95 0 0 1 4.147 4.148c1.889 5.18-1.919 10.063-6.835 10.063v-4.637H7.376v4.637h4.638v4.638c6.632.02 12.026-5.37 12.026-11.994C24.04 5.38 18.652.019 12.04 0ZM4.04 19.348h3.336v-3.336H4.04v3.336Zm-2.548 2.548H4.04v-2.548H1.492v2.548Z" />
    </svg>
  )
}

export function HetznerBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M3 3h18v18H3V3Zm3.5 3.5v11h3.2v-4.1h4.6v4.1h3.2v-11h-3.2v3.9H9.7V6.5H6.5Z" />
    </svg>
  )
}

export function GoogleCloudBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12.19 5.8a6.38 6.38 0 0 1 5.99 4.21l.23.62h.66a4.43 4.43 0 0 1 .48 8.83H6.74a5.24 5.24 0 0 1-.5-10.45l.65-.06.25-.6A6.38 6.38 0 0 1 12.19 5.8Zm0-2.5a8.88 8.88 0 0 0-8.1 5.28A7.74 7.74 0 0 0 6.74 21.96h12.81a6.93 6.93 0 0 0 .8-13.81A8.89 8.89 0 0 0 12.19 3.3Z" />
    </svg>
  )
}

export function AzureBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M13.05 4.24 6.56 18.05 2 18l5.09-8.76 5.96-5zm.65.94-2.77 7.83 5.31 6.75L5.2 21.5h16.8L13.7 5.18z" />
    </svg>
  )
}

export function ExpoBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 3.2c-.8 0-1.4.4-1.9 1.2L2.3 18.8c-.6 1.1-.1 2.2 1 2.2.8 0 1.4-.4 1.9-1.2l6.1-10.5c.3-.5 1.1-.5 1.4 0l6.1 10.5c.5.8 1.1 1.2 1.9 1.2 1.1 0 1.6-1.1 1-2.2L13.9 4.4c-.5-.8-1.1-1.2-1.9-1.2Z" />
    </svg>
  )
}

export function NestJsBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2.5C6.8 2.5 2.5 6.5 2.5 11.7c0 3.7 2.1 6.9 5.3 8.4-.4-1.2-.5-2.6-.1-4 .6-2.1 2.3-3.8 4.4-4.4 2.4-.7 4.7-.1 6.2 1.4-.1-1.8-.9-3.6-2.4-4.7-2.2-1.7-5.4-1.5-7.6.2 1.7-2.8 5.2-4.1 8.4-3.1 1.9.6 3.5 1.9 4.5 3.6.2-.7.3-1.4.3-2.1 0-2.5-4.3-4.5-9.5-4.5Zm1.7 10.7c-2.1 0-3.8 1.7-3.8 3.8 0 1.9 1.4 3.5 3.2 3.8 3.6-.3 6.7-2.5 8-5.7-1.6 1.2-3.7 1.3-5.4.1-.6-.4-1.3-2-2-2Z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Databases, Cache & Queues Official Marks
// ---------------------------------------------------------------------------

export function SupabaseBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642l-.049-7.509Z" />
    </svg>
  )
}

export function NeonBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3.6a1.4 1.4 0 0 1-1.4-1.4v-6.9L8.4 19.8A1.4 1.4 0 0 1 7.2 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2.5 3.5v8.8l5.8-7.4a1.5 1.5 0 0 1 2.7.9v7.7h1.5v-10H7.5Z" />
    </svg>
  )
}

export function MongoDbBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 1.2c-.5 1.1-5.6 5.2-5.6 11.4 0 4.3 2.9 7.2 4.8 8.3l.3 2.1h1l.3-2.1c1.9-1.1 4.8-4 4.8-8.3C17.6 6.4 12.5 2.3 12 1.2Zm0 4.1c.2 2.4.6 9.5.4 13.7-.3.1-.5.1-.8 0-.2-4.2.2-11.3.4-13.7Z" />
    </svg>
  )
}

export function RailwayBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 2.02.6 3.9 1.63 5.47h16.74A9.95 9.95 0 0 0 22 12c0-5.52-4.48-10-10-10Zm-4.9 9.2c.6-2.4 2.7-4.2 5.3-4.2 2.9 0 5.3 2.2 5.6 5H7.1v-.8Zm11.7 8.1H5.2A9.96 9.96 0 0 0 12 22a9.96 9.96 0 0 0 6.8-2.7Z" />
    </svg>
  )
}

export function RedisBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2.5 2 7.2 12 11.9 22 7.2 12 2.5Zm-10 8.5v2.7L12 18.4l10-4.7V11L12 15.7 2 11Zm0 4.8v2.7L12 23.2l10-4.7v-2.7L12 20.5 2 15.8Z" />
    </svg>
  )
}

export function UpstashBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 3a9 9 0 0 1 9 9h-3a6 6 0 0 0-6-6V3Zm0 4.5a4.5 4.5 0 0 1 4.5 4.5h-3A1.5 1.5 0 0 0 12 10.5v-3ZM12 21a9 9 0 0 1-9-9h3a6 6 0 0 0 6 6v3Zm0-4.5A4.5 4.5 0 0 1 7.5 12h3a1.5 1.5 0 0 0 1.5 1.5v3Z" />
    </svg>
  )
}

export function InngestBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M4 5.5A2.5 2.5 0 1 1 6.5 8 2.5 2.5 0 0 1 4 5.5Zm0 7.5a2.5 2.5 0 0 1 2.5-2.5H13a2 2 0 0 1 2 2v6.5h-3v-5.5H6.5A2.5 2.5 0 0 1 4 13Zm13.5-7.5A2.5 2.5 0 1 1 20 8a2.5 2.5 0 0 1-2.5-2.5Zm0 5H20v8.5h-2.5v-8.5Z" />
    </svg>
  )
}

export function TriggerDevBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M13.2 2.5 4.5 13.5h6.1l-1.8 8 10.7-11h-6.1l-.2-8Z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// AI, Collaboration & Project Management Official Marks
// ---------------------------------------------------------------------------

export function GeminiBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 1.5c.8 5.6 4.9 9.7 10.5 10.5-5.6.8-9.7 4.9-10.5 10.5-.8-5.6-4.9-9.7-10.5-10.5C7.1 11.2 11.2 7.1 12 1.5Z" />
    </svg>
  )
}

export function ClaudeBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2.2 13.6 9l5.8-4.1-3.9 5.9 6.3 2.4-6.7.8 3.6 5.9-5.4-4.4-1.3 6.3-1.3-6.3-5.4 4.4 3.6-5.9-6.7-.8 6.3-2.4-3.9-5.9L10.4 9 12 2.2Z" />
    </svg>
  )
}

export function OpenAiBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073ZM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494ZM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646ZM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872Zm16.597 3.855-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667Zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66Zm-12.64 4.135-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681Zm1.097-2.365 2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
    </svg>
  )
}

export function LinearBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M2.28 13.72a10 10 0 0 0 8 8l-8-8Zm-.22-2.76 10.98 10.98c.64-.08 1.26-.23 1.85-.44L2.5 9.11c-.21.59-.36 1.21-.44 1.85Zm1.42-3.43L16.47 20.52a10 10 0 0 0 1.48-.98L4.46 6.05a10 10 0 0 0-.98 1.48ZM5.64 4.88 19.12 18.36A10 10 0 1 0 5.64 4.88Z" />
    </svg>
  )
}

export function NotionBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M4.46 4.21c.67.55.92.51 2.18.42L18.5 3.92c.25 0 .04-.25-.04-.3L16.48 2.2c-.5-.38-1.18-.84-2.44-.75L2.55 2.28c-.42.04-.5.25-.34.42l2.25 1.51Zm.72 2.86v12.48c0 .67.33.92 1.09.88l13.03-.76c.75-.04.84-.5.84-1.05V6.23c0-.54-.21-.84-.67-.8l-13.62.8c-.5.04-.67.3-.67.84Zm12.82.67c.08.38 0 .76-.38.8l-.63.13v9.2c-.55.3-1.05.46-1.47.46-.67 0-.84-.21-1.35-.84l-4.12-6.47v6.26l1.3.3s0 .76-1.05.76l-2.9.17c-.08-.17 0-.59.29-.67l.76-.21V9.34l-1.05-.09c-.08-.38.13-.92.71-.96l3.11-.21 4.29 6.56V8.83l-1.09-.13c-.08-.46.25-.8.67-.84l2.91-.12Z" />
    </svg>
  )
}

export function ClickUpBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 3.1 4.4 9.5l2.2 2.6L12 7.5l5.4 4.6 2.2-2.6L12 3.1ZM4.6 15.9l2.6-2a6.4 6.4 0 0 0 9.6 0l2.6 2a9.6 9.6 0 0 1-14.8 0Z" />
    </svg>
  )
}

export function JiraBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M11.57 2.43 2 12l9.57 9.57 2.86-2.86L7.72 12l6.71-6.71-2.86-2.86Zm4.86 4.86L11.72 12l4.71 4.71L21.14 12l-4.71-4.71Z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Email, Messaging, Realtime & Storage Official Marks
// ---------------------------------------------------------------------------

export function ResendBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M5 4h8.6c3.2 0 5.4 1.9 5.4 4.8 0 2.1-1.2 3.8-3.2 4.4L19.6 20h-4l-3.4-6.2H8.6V20H5V4Zm3.6 3v4h4.7c1.3 0 2.1-.8 2.1-2s-.8-2-2.1-2H8.6Z" />
    </svg>
  )
}

export function WhatsAppBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12.03 2C6.51 2 2.04 6.47 2.04 12c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35A9.94 9.94 0 0 0 12.03 22c5.52 0 9.99-4.47 9.99-10S17.55 2 12.03 2Zm5.82 14.12c-.25.7-1.44 1.34-1.98 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37h.58c.18 0 .43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.43Z" />
    </svg>
  )
}

export function TwilioBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 17.2A7.2 7.2 0 1 1 19.2 12 7.2 7.2 0 0 1 12 19.2Zm-2.5-9.7a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Zm5 0a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Zm-5 5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Zm5 0a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Z" />
    </svg>
  )
}

export function TelnyxBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M4 5h16v3.5h-6.2V19h-3.6V8.5H4V5Z" />
    </svg>
  )
}

export function VonageBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M3 4.5h3.9l4.2 10.7L15.4 4.5H19l-6.2 15h-3.4L3 4.5Zm14.8 0H21l-5.6 13.7c-.6 1.4-1.6 2.3-3.1 2.3h-.9l6.4-16Z" />
    </svg>
  )
}

export function ZenzivaBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M4.5 4.5h15v3.2l-9.9 8.6h9.9v3.2h-15v-3.2l9.9-8.6H4.5V4.5Z" />
    </svg>
  )
}

export function TelegramBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M21.94 3.61a1.1 1.1 0 0 0-1.15-.18L2.64 10.67a1.05 1.05 0 0 0 .06 1.98l4.53 1.54 1.72 5.29a.8.8 0 0 0 1.33.32l2.58-2.5 4.52 3.31a1.1 1.1 0 0 0 1.72-.67l3.08-15.17a1.1 1.1 0 0 0-.24-1.16ZM18.1 7.6l-7.9 7.12-.31 3.12-1.13-3.51 9.34-6.73Z" />
    </svg>
  )
}

export function AblyBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 3 2.8 19.6h3.5L12 9.2l5.7 10.4h3.5L12 3Zm0 9.6-3.1 5.4h6.2L12 12.6Z" />
    </svg>
  )
}

export function PusherBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M6 3.5h7.2a5.3 5.3 0 0 1 0 10.6H9.6V20.5H6v-17Zm3.6 3.3v4h3.5a2 2 0 1 0 0-4H9.6Z" />
    </svg>
  )
}

export function WebPushBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5v3.6L3.8 15a1 1 0 0 0 .82 1.56h14.76a1 1 0 0 0 .82-1.56l-1.7-2.4V9A6.5 6.5 0 0 0 12 2.5Zm-2.4 16a2.4 2.4 0 0 0 4.8 0H9.6Z" />
    </svg>
  )
}

export function UploadThingBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 3 5.5 9.5h4.2V16h4.6V9.5h4.2L12 3ZM4 18.2h16V21H4v-2.8Z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Observability, Analytics, Billing & Payment Gateways Official Marks
// ---------------------------------------------------------------------------

export function SentryBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M13.91 2.94a2.21 2.21 0 0 0-3.82 0L2.3 16.43A2.2 2.2 0 0 0 4.21 19.7h4.24v-2.16H4.21l7.79-13.49 7.79 13.49h-3.17a10.45 10.45 0 0 0-5.16-8.46l-1.08 1.87a8.3 8.3 0 0 1 4.08 6.59h-2.17a6.12 6.12 0 0 0-3-4.73l-1.08 1.87a3.96 3.96 0 0 1 1.92 2.86H7.65v2.16h12.14a2.2 2.2 0 0 0 1.91-3.27L13.91 2.94Z" />
    </svg>
  )
}

export function OpenTelemetryBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M16.9 2.3 13.4 5.8l4.8 4.8 3.5-3.5-4.8-4.8Zm-4.9 4.9-5.8 5.8 4.8 4.8 5.8-5.8-4.8-4.8ZM5.5 14.7a3.8 3.8 0 1 0 3.8 3.8 3.8 3.8 0 0 0-3.8-3.8Zm0 2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z" />
    </svg>
  )
}

export function BetterStackBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2.5 2.5 7.7 12 12.9l9.5-5.2L12 2.5Zm0 12.5L4.5 10.9 2.5 12 12 17.2l9.5-5.2-2-1.1L12 15Zm0 4L4.5 14.9 2.5 16 12 21.2l9.5-5.2-2-1.1L12 19Z" />
    </svg>
  )
}

export function ChecklyBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.6 7.4-5.4 6a1.1 1.1 0 0 1-1.6.05l-2.6-2.6a1.1 1.1 0 0 1 1.56-1.56l1.77 1.77 4.62-5.14a1.1 1.1 0 1 1 1.65 1.48Z" />
    </svg>
  )
}

export function PostHogBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M3 16.5c0-5 4-9 9-9 2.1 0 4 .7 5.5 1.9l2.4-1.5-.8 3.2c1.2 1.5 1.9 3.4 1.9 5.4v2H3v-2Zm4.2-1.5h2.2v-2.2H7.2V15Zm4.2 0h2.2v-4.2h-2.2V15Zm4.2 0h2.2v-2.8h-2.2V15Z" />
    </svg>
  )
}

export function PlausibleBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M5 18.5v-5.2h3.4v5.2H5Zm5.3 0V8.8h3.4v9.7h-3.4Zm5.3 0V5.5H19v13h-3.4Z" />
    </svg>
  )
}

export function PolarBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 3.2c2.1 0 3.8 3 3.8 6.8s-1.7 6.8-3.8 6.8S8.2 15.8 8.2 12 9.9 5.2 12 5.2Z" />
    </svg>
  )
}

export function StripeBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M13.98 10.62c-1.88-.68-2.98-1.18-2.98-2.06 0-.72.62-1.18 1.72-1.18 1.54 0 3.1.58 4.26 1.2l.84-3.32C16.58 4.62 14.88 4 12.64 4 8.9 4 6.5 5.96 6.5 8.86c0 3.26 2.54 4.44 5.04 5.34 1.98.7 2.62 1.22 2.62 2.08 0 .82-.74 1.32-1.96 1.32-1.64 0-3.54-.72-4.88-1.56L6.42 19.4c1.38.86 3.54 1.6 5.84 1.6 3.92 0 6.38-1.92 6.38-4.96 0-3.36-2.4-4.56-4.66-5.42Z" />
    </svg>
  )
}

export function LemonSqueezyBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M18.6 5.4C15.5 2.3 9.7 3 6.3 6.3 3 9.7 2.3 15.5 5.4 18.6s8.9 2.4 12.3-.9c3.3-3.4 4-9.2.9-12.3ZM8.9 15.1c-1.5-1.5-1.2-4.4.8-6.4 2-2 4.9-2.3 6.4-.8 1.5 1.5 1.2 4.4-.8 6.4-2 2-4.9 2.3-6.4.8Z" />
    </svg>
  )
}

export function PayPalBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M7.08 21.5H4.4a.7.7 0 0 1-.69-.82L6.3 4.3a1 1 0 0 1 .99-.84h6.37c2.97 0 4.96 1.48 4.45 4.54-.52 3.1-2.66 4.74-5.76 4.74h-2.1l-.96 5.98a.9.9 0 0 1-.89.78H7.08Zm10.7-12.1c-.46 2.82-2.48 4.52-5.46 4.52h-1.44l-.98 6.1a.65.65 0 0 0 .64.75h2.25a.85.85 0 0 0 .84-.72l.66-4.14h1.74c2.6 0 4.43-1.36 4.86-4.08.28-1.74-.24-2.88-1.45-3.48a6.3 6.3 0 0 1-1.66 1.05Z" />
    </svg>
  )
}

export function PaddleBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M5.5 3.5h8.1a5.4 5.4 0 0 1 0 10.8H9.2v6.2H5.5v-17Zm3.7 3.4v4h4.3a2 2 0 0 0 0-4H9.2Z" />
    </svg>
  )
}

export function XenditBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M4.2 4h4.2l3.6 5.3L15.6 4h4.2l-5.6 8 5.8 8h-4.2L12 14.5 8.2 20H4l5.8-8L4.2 4Z" />
    </svg>
  )
}

export function MidtransBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M3.5 18.5v-13h3.4l5.1 7.2 5.1-7.2h3.4v13h-3.3V11l-5.2 7.1L6.8 11v7.5H3.5Z" />
    </svg>
  )
}

export function DokuBrandIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass(className)} {...props}>
      <path d="M5 4h6.8c4.6 0 7.7 3.1 7.7 8s-3.1 8-7.7 8H5V4Zm3.6 3.3v9.4h3.1c2.5 0 4.1-1.7 4.1-4.7s-1.6-4.7-4.1-4.7H8.6Z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Deterministic External Link & Provider Name Resolvers
// ---------------------------------------------------------------------------

export function resolveExternalLinkBrandIcon(
  href: string,
  label = ""
): BrandIconComponent | null {
  const cleanLabel = label.trim().toLowerCase()
  if (cleanLabel.includes("eggy studio")) {
    return EggyBrandIcon
  }

  let host: string
  try {
    const parsed = new URL(href)
    host = parsed.hostname.toLowerCase()
    if (host === "localhost" && parsed.port === "3000") {
      return EggyBrandIcon
    }
  } catch {
    return null
  }

  if (
    host === "eggy.sh" ||
    host === "stg.eggy.sh" ||
    host === "hot.eggy.sh" ||
    host === "dev.eggy.sh"
  ) {
    return EggyBrandIcon
  }
  if (host === "github.com" || host.endsWith(".github.com")) return GitHubBrandIcon
  if (host === "npmjs.com" || host === "www.npmjs.com" || host === "npmjs.org" || host === "www.npmjs.org") return NpmBrandIcon
  if (host === "vercel.com" || host.endsWith(".vercel.com") || host.endsWith(".vercel.app")) return VercelBrandIcon
  if (host === "coolify.io" || host.endsWith(".coolify.io")) return CoolifyBrandIcon
  if (host === "cloudflare.com" || host.endsWith(".cloudflare.com")) return CloudflareBrandIcon
  if (host === "supabase.com" || host.endsWith(".supabase.com")) return SupabaseBrandIcon
  if (host === "neon.tech" || host.endsWith(".neon.tech")) return NeonBrandIcon
  if (host === "tailscale.com" || host.endsWith(".tailscale.com")) return TailscaleBrandIcon
  if (host === "resend.com" || host.endsWith(".resend.com")) return ResendBrandIcon
  if (host === "sentry.io" || host.endsWith(".sentry.io")) return SentryBrandIcon
  if (host === "polar.sh" || host.endsWith(".polar.sh")) return PolarBrandIcon
  if (host === "stripe.com" || host.endsWith(".stripe.com")) return StripeBrandIcon
  if (host === "coderabbit.ai" || host.endsWith(".coderabbit.ai")) return CodeRabbitBrandIcon
  if (host === "codecov.io" || host.endsWith(".codecov.io")) return CodecovBrandIcon
  if (host === "mergify.com" || host.endsWith(".mergify.com")) return MergifyBrandIcon
  if (host === "upstash.com" || host.endsWith(".upstash.com")) return UpstashBrandIcon
  if (host === "inngest.com" || host.endsWith(".inngest.com")) return InngestBrandIcon
  if (host === "posthog.com" || host.endsWith(".posthog.com")) return PostHogBrandIcon
  if (host === "docker.com" || host.endsWith(".docker.com")) return DockerBrandIcon
  if (host === "cloud.google.com") return GoogleCloudBrandIcon
  if (host === "aws.amazon.com") return AmazonBrandIcon
  if (host === "digitalocean.com" || host.endsWith(".digitalocean.com")) return DigitalOceanBrandIcon
  if (host === "azure.microsoft.com") return AzureBrandIcon
  if (host === "hetzner.com" || host.endsWith(".hetzner.com")) return HetznerBrandIcon
  return null
}

const PROVIDER_PATTERNS: ReadonlyArray<[RegExp, BrandIconComponent]> = [
  [/\beggy(?:\s+studio|\s+github\s+app|\s+cloud|\s+built-?in|sh)?\b/, EggyBrandIcon],
  [/\bdependabot\b/, DependabotBrandIcon],
  [/\bcoderabbit\b/, CodeRabbitBrandIcon],
  [/\bcodecov\b/, CodecovBrandIcon],
  [/\bmergify\b/, MergifyBrandIcon],
  [/\bgithub\b|\bcodeql\b|\bghcr\b/, GitHubBrandIcon],
  [/\bgitlab\b/, GitLabBrandIcon],
  [/\bbitbucket\b/, BitbucketBrandIcon],
  [/\bvercel\b/, VercelBrandIcon],
  [/\bcoolify\b/, CoolifyBrandIcon],
  [/\bnestjs\b|\bmau\b/, NestJsBrandIcon],
  [/\bdigitalocean\b/, DigitalOceanBrandIcon],
  [/\bhetzner\b/, HetznerBrandIcon],
  [/\bgoogle\s+cloud\b|\bcloud\s+sql\b|\bgcp\b/, GoogleCloudBrandIcon],
  [/\bgemini\b/, GeminiBrandIcon],
  [/\bgoogle\b/, GoogleBrandIcon],
  [/\bazure\b/, AzureBrandIcon],
  [/\bmicrosoft\b|\bwindows\s+store\b/, MicrosoftBrandIcon],
  [/\baws\b|\bamazon\b|\brds\b/, AmazonBrandIcon],
  [/\bapple\b|\bmac\s+app\s+store\b|\bios\b/, AppleBrandIcon],
  [/\bexpo\b/, ExpoBrandIcon],
  [/\bnpm\b|\bnpmjs\b/, NpmBrandIcon],
  [/\bdocker\b/, DockerBrandIcon],
  [/\btailscale\b/, TailscaleBrandIcon],
  [/\bcloudflare\b|\bturnstile\b/, CloudflareBrandIcon],
  [/\bsupabase\b/, SupabaseBrandIcon],
  [/\bneon\b/, NeonBrandIcon],
  [/\bmongodb\b/, MongoDbBrandIcon],
  [/\brailway\b/, RailwayBrandIcon],
  [/\bupstash\b|\bqstash\b/, UpstashBrandIcon],
  [/\bredis\b/, RedisBrandIcon],
  [/\binngest\b/, InngestBrandIcon],
  [/\btrigger\.?dev\b/, TriggerDevBrandIcon],
  [/\bclaude\b|\banthropic\b/, ClaudeBrandIcon],
  [/\bchatgpt\b|\bopenai\b/, OpenAiBrandIcon],
  [/\bslack\b/, SlackBrandIcon],
  [/\bdiscord\b/, DiscordBrandIcon],
  [/\blinear\b/, LinearBrandIcon],
  [/\bnotion\b/, NotionBrandIcon],
  [/\bclickup\b/, ClickUpBrandIcon],
  [/\bjira\b|\batlassian\b/, JiraBrandIcon],
  [/\bresend\b|\bsvix\b/, ResendBrandIcon],
  [/\bwhatsapp\b/, WhatsAppBrandIcon],
  [/\bmeta\b|\bfacebook\b/, MetaBrandIcon],
  [/\btwilio\b/, TwilioBrandIcon],
  [/\btelnyx\b/, TelnyxBrandIcon],
  [/\bvonage\b|\bnexmo\b/, VonageBrandIcon],
  [/\bzenziva\b/, ZenzivaBrandIcon],
  [/\btelegram\b/, TelegramBrandIcon],
  [/\bably\b/, AblyBrandIcon],
  [/\bpusher\b/, PusherBrandIcon],
  [/\bweb\s+push\b|\bvapid\b/, WebPushBrandIcon],
  [/\buploadthing\b/, UploadThingBrandIcon],
  [/\bsentry\b/, SentryBrandIcon],
  [/\bopentelemetry\b|\botel\b/, OpenTelemetryBrandIcon],
  [/\bbetter\s*stack\b/, BetterStackBrandIcon],
  [/\bcheckly\b/, ChecklyBrandIcon],
  [/\bposthog\b/, PostHogBrandIcon],
  [/\bplausible\b/, PlausibleBrandIcon],
  [/\bpolar\b/, PolarBrandIcon],
  [/\bstripe\b/, StripeBrandIcon],
  [/\blemon\s*squeezy\b/, LemonSqueezyBrandIcon],
  [/\bpaypal\b/, PayPalBrandIcon],
  [/\bpaddle\b/, PaddleBrandIcon],
  [/\bxendit\b/, XenditBrandIcon],
  [/\bmidtrans\b/, MidtransBrandIcon],
  [/\bdoku\b/, DokuBrandIcon],
  [/\bplaywright\b/, PlaywrightBrandIcon],
  [/\blinkedin\b/, LinkedInBrandIcon],
  [/\bfigma\b/, FigmaBrandIcon],
  [/^x(?:\s*\(twitter\))?$|\btwitter\b/, XBrandIcon],
]

export function resolveProviderNameBrandIcon(
  rawCellText: string
): BrandIconComponent | null {
  const normalized = rawCellText
    .replace(/[`*_~]/g, "")
    .trim()
    .toLowerCase()
  if (!normalized) return null

  for (const [pattern, Icon] of PROVIDER_PATTERNS) {
    if (pattern.test(normalized)) {
      return Icon
    }
  }
  return null
}
