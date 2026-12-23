/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { Skeleton } from "@/components/ui/skeleton"

export default function DocsLoading() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-5xl flex-col gap-6 p-8">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-5 w-full max-w-2xl" />
      <div className="space-y-3 pt-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  )
}
