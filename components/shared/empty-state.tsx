import Link from "next/link"

interface EmptyStateProps {
  title: string
  description?: string
  action?: { label: string; href: string }
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
      <p className="text-2xl font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(255,255,255,0.3)" }}>
        {title}
      </p>
      {description && (
        <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>{description}</p>
      )}
      {action && (
        <Link href={action.href} className="mt-2 font-mono text-xs underline" style={{ color: "rgba(245,166,35,0.6)" }}>
          {action.label} →
        </Link>
      )}
    </div>
  )
}
