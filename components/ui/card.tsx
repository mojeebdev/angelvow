import { cn } from "@/lib/utils/cn"

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[rgba(245,166,35,0.15)] bg-[rgba(245,166,35,0.03)] p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
