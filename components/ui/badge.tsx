import { cn } from "@/lib/utils/cn"

interface BadgeProps {
  variant?: "default" | "gold" | "orange" | "success" | "danger"
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "font-mono text-xs px-2 py-1 rounded-full",
        {
          "bg-[rgba(255,255,255,0.05)] text-muted": variant === "default",
          "bg-[rgba(245,166,35,0.15)] text-gold": variant === "gold",
          "bg-[rgba(232,113,42,0.15)] text-orange": variant === "orange",
          "bg-[rgba(34,197,94,0.15)] text-green-400": variant === "success",
          "bg-[rgba(239,68,68,0.15)] text-red-400": variant === "danger",
        },
        className
      )}
    >
      {children}
    </span>
  )
}
