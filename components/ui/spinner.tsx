import { cn } from "@/lib/utils/cn"

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin",
        className
      )}
    />
  )
}
