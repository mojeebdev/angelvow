interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  action?: React.ReactNode
}

export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
      padding: "52px 28px 44px",
      marginBottom: 0,
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {eyebrow && (
          <p style={{
            fontSize: 11, fontWeight: 600, letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#E07B39", marginBottom: 12,
          }}>
            {eyebrow}
          </p>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
          <div>
            <h1 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 400, lineHeight: 1.1,
              color: "#1A1410",
            }}>
              {title}
            </h1>
            {description && (
              <p style={{ marginTop: 10, fontSize: 14, color: "rgba(26,20,16,0.5)" }}>{description}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      </div>
    </div>
  )
}
