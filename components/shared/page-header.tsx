import Link from "next/link"

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  action?: { label: string; href: string }
}

export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
      <div>
        {eyebrow && (
          <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: "rgba(245,166,35,0.6)" }}>
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl sm:text-5xl font-semibold leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-sm font-mono" style={{ color: "rgba(255,255,255,0.35)" }}>{description}</p>
        )}
      </div>
      {action && (
        <Link href={action.href}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-mono tracking-wide transition-all hover:brightness-110 shrink-0"
          style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 600 }}>
          {action.label}
        </Link>
      )}
    </div>
  )
}
