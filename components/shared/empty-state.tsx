import Link from "next/link"

interface EmptyStateProps {
  title: string
  description?: string
  action?: { label: string; href: string }
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 0", textAlign: "center" }}>
      <div style={{
        width: 64, height: 64, borderRadius: "50%",
        border: "1.5px dashed rgba(224,123,57,0.3)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 20,
      }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 5v7m0 3v1M4 11a7 7 0 1 0 14 0A7 7 0 0 0 4 11Z" stroke="#E07B39" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
        </svg>
      </div>
      <p style={{
        fontFamily: "var(--font-playfair), serif",
        fontSize: 24, fontWeight: 400, color: "rgba(26,20,16,0.3)",
        marginBottom: 8,
      }}>
        {title}
      </p>
      {description && (
        <p style={{ fontSize: 13, color: "rgba(26,20,16,0.4)", marginBottom: 16 }}>{description}</p>
      )}
      {action && (
        <Link href={action.href} style={{
          fontSize: 13, fontWeight: 600, color: "#E07B39", textDecoration: "none",
          display: "inline-flex", alignItems: "center", gap: 6,
        }}>
          {action.label}
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M2 6.5h9M7.5 3l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      )}
    </div>
  )
}
