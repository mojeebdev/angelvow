import Link from "next/link"
import { FundingProgress } from "@/components/wishes/funding-progress"
import { UrgencyBadge } from "@/components/wishes/urgency-badge"
import type { Wish } from "@/types/wish"

type WishWithMeta = Wish & {
  user: { name: string | null; username: string | null }
  vault?: { name: string } | null
  _count?: { donations: number }
}

export function WishCard({ wish }: { wish: WishWithMeta }) {
  const pct = Math.min(Math.round((Number(wish.raisedAmount) / Number(wish.goalAmount)) * 100), 100)
  const almostFunded = pct >= 75

  return (
    <Link href={`/wish/${wish.id}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
      <article style={{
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
          ;(e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(26,20,16,0.1)"
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)"
          ;(e.currentTarget as HTMLElement).style.boxShadow = "0 1px 3px rgba(26,20,16,0.05)"
        }}
      >
        {/* Top: avatar + badges */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
              background: wish.isUrgent ? "#FEE8E0" : almostFunded ? "#E3F5E8" : "#F0EBE3",
              color: wish.isUrgent ? "#C44E1A" : almostFunded ? "#1F7A3A" : "#8B6914",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700,
            }}>
              {wish.user.name?.[0]?.toUpperCase() ?? "?"}
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: "rgba(26,20,16,0.55)" }}>
              {wish.user.name ?? "Anonymous"}
            </span>
          </div>
          <div style={{ display: "flex", gap: 5 }}>
            <UrgencyBadge urgent={wish.isUrgent} />
            {wish.vault && (
              <span className="badge badge-vault">⬡ {wish.vault.name}</span>
            )}
          </div>
        </div>

        {/* Title */}
        <h2 style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: 18, fontWeight: 400, lineHeight: 1.3,
          color: "#1A1410", marginBottom: 8,
        }}>
          {wish.title}
        </h2>

        {/* Description */}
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

        {/* Progress */}
        <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid rgba(26,20,16,0.06)" }}>
          <FundingProgress raised={wish.raisedAmount} goal={wish.goalAmount} />
          <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(26,20,16,0.35)" }}>
            <span>{wish._count?.donations ?? 0} donor{(wish._count?.donations ?? 0) !== 1 ? "s" : ""}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
