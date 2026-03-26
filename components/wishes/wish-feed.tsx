"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

type Wish = {
  id: string
  title: string
  description: string
  goalAmount: string
  raisedAmount: string
  deadline: string | null
  isUrgent: boolean
  user: { name: string | null }
  vault: { name: string } | null
  _count: { donations: number }
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

export function WishFeed() {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/wishes")
      .then((r) => r.json())
      .then((d) => setWishes(d.wishes ?? []))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
        {[...Array(3)].map((_, i) => (
          <div key={i} style={{
            height: 280, borderRadius: 16,
            background: "rgba(26,20,16,0.04)",
            animation: "pulse 1.5s ease-in-out infinite",
          }} />
        ))}
      </div>
    )
  }

  if (wishes.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 0", textAlign: "center" }}>
        <div style={{
          width: 60, height: 60, borderRadius: "50%",
          border: "1.5px dashed rgba(224,123,57,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 18,
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v7m0 3v1M3 10a7 7 0 1 0 14 0A7 7 0 0 0 3 10Z" stroke="#E07B39" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
          </svg>
        </div>
        <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: 22, fontWeight: 400, color: "rgba(26,20,16,0.3)", marginBottom: 10 }}>
          No wishes yet
        </p>
        <Link href="/wish/create" style={{
          fontSize: 13, fontWeight: 600, color: "#E07B39", textDecoration: "none",
          display: "flex", alignItems: "center", gap: 6,
        }}>
          Be the first
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    )
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
      {wishes.map((w) => {
        const p = pct(w.raisedAmount, w.goalAmount)
        const almostFunded = p >= 75
        return (
          <Link key={w.id} href={`/wish/${w.id}`} style={{ textDecoration: "none", display: "block" }}>
            <article style={{
              background: "#fff",
              border: `1px solid ${w.isUrgent ? "rgba(196,78,26,0.2)" : "rgba(26,20,16,0.07)"}`,
              borderRadius: 16,
              padding: 22,
              display: "flex", flexDirection: "column", gap: 0,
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
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: w.isUrgent ? "#FEE8E0" : almostFunded ? "#E3F5E8" : "#F0EBE3",
                  color: w.isUrgent ? "#C44E1A" : almostFunded ? "#1F7A3A" : "#8B6914",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700,
                }}>
                  {w.user.name?.[0]?.toUpperCase() ?? "?"}
                </div>
                {w.isUrgent && (
                  <span className="badge badge-urgent">Urgent</span>
                )}
              </div>
              <h2 style={{
                fontFamily: "var(--font-playfair), serif",
                fontSize: 17, fontWeight: 400, lineHeight: 1.3,
                color: "#1A1410", marginBottom: 8,
              }}>
                {w.title}
              </h2>
              <p style={{
                fontSize: 12, lineHeight: 1.65, color: "rgba(26,20,16,0.5)",
                marginBottom: 16,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}>
                {w.description}
              </p>
              <div style={{ marginTop: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: almostFunded ? "#27AE60" : "#E07B39" }}>
                    ${Number(w.raisedAmount).toLocaleString()} <span style={{ fontSize: 10, fontWeight: 400, color: "rgba(26,20,16,0.3)" }}>USDC</span>
                  </span>
                  <span style={{ fontSize: 11, color: "rgba(26,20,16,0.35)" }}>of ${Number(w.goalAmount).toLocaleString()}</span>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill${almostFunded ? " funded" : ""}`} style={{ width: `${p}%` }} />
                </div>
                <div style={{ marginTop: 6, fontSize: 11, color: "rgba(26,20,16,0.35)" }}>
                  {w.user.name ?? "Anonymous"} · {w._count.donations} donors
                </div>
              </div>
            </article>
          </Link>
        )
      })}
    </div>
  )
}
