import { toast as sonnerToast } from "sonner"

export type EggyToast = typeof sonnerToast & {
  /** Semantic alias for `toast.error` (renders danger/destructive preset color). */
  danger: typeof sonnerToast.error
}

export const toast: EggyToast = Object.assign(
  ((...args: Parameters<typeof sonnerToast>) =>
    sonnerToast(...args)) as typeof sonnerToast,
  sonnerToast,
  {
    danger: sonnerToast.error,
  }
)
