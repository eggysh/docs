/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import * as React from "react"
import { cn } from "@/lib/utils"
import { RocketIcon } from "lucide-react"

export type EggyBrandMarkSize = "sm" | "md" | "lg" | "sidebar"

export interface EggyBrandMarkProps {
  size?: EggyBrandMarkSize
  className?: string
}

const CONTAINER_CLASSES: Record<EggyBrandMarkSize, string> = {
  sm: "flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground",
  md: "flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm",
  lg: "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm",
  sidebar:
    "flex aspect-square size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs",
}

const ICON_CLASSES: Record<EggyBrandMarkSize, string> = {
  sm: "size-4",
  md: "size-4.5",
  lg: "size-5",
  sidebar: "size-4",
}

/**
 * Primary Eggy brand emblem (`bg-primary text-primary-foreground`) reserved for
 * the main Eggy Docs brand header, legal headers, 404 screen, and OG/favicon.
 */
export function EggyBrandMark({ size = "md", className }: EggyBrandMarkProps) {
  return (
    <div className={cn(CONTAINER_CLASSES[size], className)}>
      <RocketIcon className={ICON_CLASSES[size]} />
    </div>
  )
}

/**
 * Transparent Eggy brand mark (`bg-transparent`, inherits `currentColor`) used
 * everywhere an icon represents Eggy Studio or secondary Eggy ecosystem items.
 */
export function EggyBrandIcon({
  className,
  ...props
}: React.ComponentProps<typeof RocketIcon>) {
  return (
    <RocketIcon
      aria-hidden="true"
      className={cn("size-4 shrink-0 bg-transparent", className)}
      {...props}
    />
  )
}

export interface EggyOgBrandBadgeProps {
  size?: number
  radius?: number
  iconSize?: number
}

export function EggyOgBrandBadge({
  size = 52,
  radius = 9999,
  iconSize = 42,
}: EggyOgBrandBadgeProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${radius}px`,
        backgroundColor: "hsl(338, 78%, 48%)",
        color: "hsl(340, 100%, 98%)",
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="1.35 0.85 21.8 21.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    </div>
  )
}
