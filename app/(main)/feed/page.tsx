"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { WishCard } from "@/components/wishes/wish-card"

type Wish = {
  id: string
  slug: string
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

type Stats = {
  totalWishes: number
  totalRaised: number
  totalDonations: number
}

const FILTERS = ["All", "Urgent", "Almost Funded", "Newest"]

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function formatRaised(amount: number) {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`
  return `$${amount.toLocaleString()}`
}

export default function FeedPage() {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [stats, setStats] = useState<Stats>({ totalWishes: 0, totalRaised: 0, totalDonations: 0 })
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    fetch("/api/wishes")
      .then(r => r.json())
      .then(data => {
        setWishes(data.wishes ?? [])
        if (data.stats) setStats(data.stats)
      })
      .catch(err => console.error("Feed error:", err))
      .finally(() => setLoading(false))
  }, [])

  const filtered = [...wishes].sort((a, b) => {
    if (filter === "Urgent") return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0)
    if (filter === "Almost Funded") return pct(b.raisedAmount, b.goalAmount) - pct(a.raisedAmount, a.goalAmount)
    if (filter === "Newest") return new Date(b.deadline ?? 0).getTime() - new Date(a.deadline ?? 0).getTime()
    return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0)
  })

  return (
    <div>
      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
        padding: "56px 28px 48px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", right: -80, top: -80,
          width: 380, height: 380, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(224,123,57,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 11, fontWeight: 600, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "#E07B39", marginBottom: 14,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#E07B39", display: "inline-block" }} />
            Active Wishes
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
            <div>
              <h1 style={{
                fontFamily: "var(--font-playfair), serif",
                fontSize: "clamp(44px, 6vw, 64px)",
                fontWeight: 400, lineHeight: 1.05,
                color: "#1A1410", marginBottom: 12,
              }}>
                The Feed
              </h1>
              <p style={{ fontSize: 14, color: "rgba(26,20,16,0.5)", letterSpacing: "0.02em" }}>
                Real people.&nbsp;&nbsp;Real needs.&nbsp;&nbsp;Funded on-chain.
              </p>
            </div>

            <Link href="/wish/create" className="btn-primary" style={{ flexShrink: 0 }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M6.5 1v11M1 6.5h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              Make a Wish
            </Link>
          </div>

          <div style={{
            display: "flex", gap: 36, marginTop: 36,
            paddingTop: 28, borderTop: "1px solid rgba(26,20,16,0.08)",
            flexWrap: "wrap",
          }}>
            {[
              {
                num: loading ? "—" : `${stats.totalWishes.toLocaleString()}`,
                label: "Wishes made",
              },
              {
                num: loading ? "—" : formatRaised(stats.totalRaised),
                label: "Funded on-chain",
              },
              {
                num: loading ? "—" : `${stats.totalDonations.toLocaleString()}`,
                label: "Total donations",
              },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "var(--font-playfair), serif", fontSize: 26, fontWeight: 400, color: "#1A1410" }}>
                  {s.num}
                </div>
                <div style={{ fontSize: 11, color: "rgba(26,20,16,0.4)", letterSpacing: "0.06em", marginTop: 2 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Filter Bar */}
      <div style={{
        borderBottom: "1px solid rgba(26,20,16,0.08)",
        background: "#FBF7F2",
        position: "sticky", top: 60, zIndex: 30,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", overflowX: "auto" }}>
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: "15px 18px",
                fontSize: 12, fontWeight: 500,
                color: filter === f ? "#E07B39" : "rgba(26,20,16,0.4)",
                background: "transparent",
                border: "none",
                borderBottom: filter === f ? "2px solid #E07B39" : "2px solid transparent",
                marginBottom: -1,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "color 0.15s",
              }}>
                {f}
              </button>
            ))}
          </div>
          <span style={{
            fontSize: 11, fontWeight: 500,
            padding: "4px 12px",
            background: "rgba(26,20,16,0.05)",
            borderRadius: 100,
            color: "rgba(26,20,16,0.35)",
            whiteSpace: "nowrap",
          }}>
            {filtered.length} wishes
          </span>
        </div>
      </div>

      {/* Grid Content */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 28px 80px" }}>
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{
                height: 280, borderRadius: 16,
                background: "rgba(26,20,16,0.04)",
                animation: "pulse 1.5s ease-in-out infinite",
              }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "100px 0", textAlign: "center" }}>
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
            <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: 26, fontWeight: 400, color: "rgba(26,20,16,0.3)", marginBottom: 12 }}>
              No wishes yet
            </p>
            <Link href="/wish/create" style={{
              fontSize: 13, fontWeight: 600, color: "#E07B39",
              textDecoration: "none", display: "flex", alignItems: "center", gap: 6,
            }}>
              Be the first
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {filtered.map((wish, i) => (
              <WishCard
                key={wish.id}
                wish={wish}
                index={i}
              />
            ))}
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}