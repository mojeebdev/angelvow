import { cn } from "@/lib/utils/cn"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger"
  size?: "sm" | "md" | "lg"
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "font-mono transition-colors rounded-lg disabled:opacity-50",
        {
          "bg-gold hover:bg-orange text-background font-medium": variant === "primary",
          "border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.05)] hover:bg-[rgba(245,166,35,0.1)] text-foreground": variant === "secondary",
          "hover:text-gold text-muted": variant === "ghost",
          "bg-red-500 hover:bg-red-600 text-white": variant === "danger",
        },
        {
          "text-xs px-3 py-2": size === "sm",
          "text-sm px-4 py-3": size === "md",
          "text-base px-6 py-4": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
