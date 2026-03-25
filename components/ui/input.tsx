import { cn } from "@/lib/utils/cn"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="font-mono text-xs text-muted uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full px-4 py-3 rounded-lg bg-[rgba(245,166,35,0.05)] border border-[rgba(245,166,35,0.15)] focus:border-gold focus:outline-none font-mono text-sm text-foreground placeholder:text-muted transition-colors",
          error && "border-red-500",
          className
        )}
        {...props}
      />
      {error && <span className="font-mono text-xs text-red-400">{error}</span>}
    </div>
  )
}
