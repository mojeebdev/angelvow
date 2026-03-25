import { cn } from "@/lib/utils/cn"

interface ProgressProps {
  value: number // 0-100
  className?: string
}

export function Progress({ value, className }: ProgressProps) {
  return (
    <div className={cn("w-full h-1.5 bg-[rgba(245,166,35,0.1)] rounded-full overflow-hidden", className)}>
      <div
        className="h-full bg-gold rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}
