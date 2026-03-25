import { cn } from "@/lib/utils/cn"

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-[rgba(245,166,35,0.08)]",
        className
      )}
    />
  )
}
