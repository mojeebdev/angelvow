import Link from "next/link"
import Image from "next/image"

type Wish = {
  id: string
  slug: string // Added slug for routing
  title: string
  description: string
  goalAmount: string
  raisedAmount: string
  deadline: string | null
  isUrgent: boolean
  status: string
  user: { id: string; name: string | null; username: string | null; image: string | null }
  vault: { id: string; name: string } | null
  _count: { donations: number }
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function daysLeft(deadline: string | null) {
  if (!deadline) return null
  const diff = new Date(deadline).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export function WishCard({ wish, index }: { wish: Wish; index: number }) {
  const progress = pct(wish.raisedAmount, wish.goalAmount)
  const days = daysLeft(wish.deadline)
  const almostFunded = progress >= 75

  return (
    <Link href={`/wish/${wish.slug}`} style={{ textDecoration: "none", display: "block" }}>
      <article 
        className={`fade-up fade-up-${Math.min(index + 1, 3)}`} 
        style={{
          background: "#fff",
          border: "1px solid rgba(26,20,16,0.07)",
          borderRadius: 16,
          padding: 22,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 1px 3px rgba(26,20,16,0.05)",
          transition: "transform 0.2s, box-shadow 0.2s",
          cursor: "pointer",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"
          (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(26,20,16,0.1)"
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)"
          (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 3px rgba(26,20,16,0.05)"
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {wish.user.image ? (
              <Image 
                src={wish.user.image} 
                alt="" 
                width={38} 
                height={38} 
                style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} 
              />
            ) : (
              <div style={{
                width: 38, height: 38, borderRadius: "50%", flexShrink: 0,
                background: wish.isUrgent ? "#FEE8E0" : almostFunded ? "#E3F5E8" : "#F0EBE3",
                color: wish.isUrgent ? "#C44E1A" : almostFunded ? "#1F7A3A" : "#8B6914",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700,
              }}>
                {wish.user.name?.[0]?.toUpperCase() ?? "?"}
              </div>
            )}
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#1A1410" }}>
                {wish.user.name ?? "Anonymous"}
              </div>
              <div style={{ fontSize: 11, color: "rgba(26,20,16,0.4)" }}>
                {wish._count.donations} donor{wish._count.donations !== 1 ? "s" : ""}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {wish.isUrgent && <span className="badge badge-urgent">Urgent</span>}
            {almostFunded && !wish.isUrgent && <span className="badge badge-funded">Almost funded</span>}
            {wish.vault && <span className="badge badge-vault">&#x2B21; {wish.vault.name}</span>}
          </div>
        </div>

        <h2 style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: 18, fontWeight: 400, lineHeight: 1.3,
          color: "#1A1410", marginBottom: 8,
        }}>
          {wish.title}
        </h2>

        <p style={{
          fontSize: 12, lineHeight: 1.65, color: "rgba(26,20,16,0.5)",
          marginBottom: 18,
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}>
          {wish.description}
        </p>

        <div style={{ marginTop: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: almostFunded ? "#1F7A3A" : "#E07B39" }}>
              ${Number(wish.raisedAmount).toLocaleString()}
              <span style={{ fontSize: 10, fontWeight: 400, marginLeft: 3, color: "rgba(26,20,16,0.35)" }}>USDC</span>
            </span>
            <span style={{ fontSize: 11, color: "rgba(26,20,16,0.35)" }}>
              of ${Number(wish.goalAmount).toLocaleString()}
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: 10 }}>
            <div className={`progress-fill${almostFunded ? " funded" : ""}`} style={{ width: `${progress}%` }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "rgba(26,20,16,0.35)" }}>{progress}% funded</span>
            {days !== null && (
              <span style={{
                fontSize: 11,
                color: days <= 3 ? "#C44E1A" : "rgba(26,20,16,0.35)",
                display: "flex", alignItems: "center", gap: 4,
              }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1"/>
                  <path d="M5 3v2l1.5 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                </svg>
                {days === 0 ? "Ends today" : `${days}d left`}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}