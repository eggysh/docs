"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const SONNER_PRESET_STYLE = {
  fontFamily: "var(--font-sans)",
  "--normal-bg": "var(--popover)",
  "--normal-text": "var(--popover-foreground)",
  "--normal-border": "var(--border)",
  "--success-bg": "var(--toast-success-bg)",
  "--success-border": "var(--toast-success-border)",
  "--success-text": "var(--toast-success-fg)",
  "--warning-bg": "var(--toast-warning-bg)",
  "--warning-border": "var(--toast-warning-border)",
  "--warning-text": "var(--toast-warning-fg)",
  "--error-bg": "var(--toast-danger-bg)",
  "--error-border": "var(--toast-danger-border)",
  "--error-text": "var(--toast-danger-fg)",
  "--info-bg": "var(--toast-info-bg)",
  "--info-border": "var(--toast-info-border)",
  "--info-text": "var(--toast-info-fg)",
  "--border-radius": "var(--radius)",
} as const

const Toaster = ({
  richColors = true,
  style,
  toastOptions,
  ...props
}: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      richColors={richColors}
      className="toaster group font-sans"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          ...SONNER_PRESET_STYLE,
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast: "cn-toast font-sans",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  )
}

export { Toaster, SONNER_PRESET_STYLE }
