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
  status: string
  user: { id: string; name: string | null; username: string | null; image: string | null }
  vault: { id: string; name: string } | null
  _count: { donations: number }
}

const CATEGORIES = ["All", "Medical", "Education", "Business", "Creative", "Emergency"]

function progressPercent(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function daysLeft(deadline: string | null) {
  if (!deadline) return null
  const diff = new Date(deadline).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

function WishCard({ wish }: { wish: Wish }) {
  const pct = progressPercent(wish.raisedAmount, wish.goalAmount)
  const days = daysLeft(wish.deadline)
  const almostFunded = pct >= 75

  return (
    <Link href={`/wish/${wish.id}`} className="group block">
      <article
        className="relative flex flex-col h-full rounded-2xl overflow-hidden border transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl"
        style={{
          background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)",
          borderColor: wish.isUrgent ? "rgba(232,113,42,0.4)" : "rgba(245,166,35,0.12)",
          boxShadow: wish.isUrgent
            ? "0 0 0 1px rgba(232,113,42,0.15), 0 4px 24px rgba(0,0,0,0.4)"
            : "0 4px 24px rgba(0,0,0,0.3)",
        }}
      >
        {wish.isUrgent && (
          <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
            style={{ background: "rgba(232,113,42,0.15)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.3)" }}>
            Urgent
          </div>
        )}
        {almostFunded && !wish.isUrgent && (
          <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
            style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.25)" }}>
            Almost funded
          </div>
        )}
        <div className="flex flex-col flex-1 p-6 gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            {wish.vault && (
              <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded"
                style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)" }}>
                ⬡ {wish.vault.name}
              </span>
            )}
          </div>
          <h2 className="text-xl leading-snug font-semibold"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            {wish.title}
          </h2>
          <p className="text-sm leading-relaxed line-clamp-3" style={{ color: "rgba(255,255,255,0.45)" }}>
            {wish.description}
          </p>
          <div className="mt-auto pt-2 flex flex-col gap-2">
            <div className="flex justify-between items-baseline">
              <span className="font-mono text-base" style={{ color: "#F5A623" }}>
                {Number(wish.raisedAmount).toLocaleString()}{" "}
                <span style={{ color: "rgba(245,166,35,0.5)", fontSize: "0.7rem" }}>USDC</span>
              </span>
              <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                of {Number(wish.goalAmount).toLocaleString()} goal
              </span>
            </div>
            <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${pct}%`,
                  background: almostFunded
                    ? "linear-gradient(90deg, #F5A623, #E8712A)"
                    : "linear-gradient(90deg, rgba(245,166,35,0.5), rgba(245,166,35,0.8))",
                }} />
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>
                {wish.user.name ?? "Anonymous"} · {wish._count.donations} donors
              </span>
              {days !== null && (
                <span className="text-xs font-mono" style={{ color: days <= 3 ? "#E8712A" : "rgba(255,255,255,0.3)" }}>
                  {days === 0 ? "Ends today" : `${days}d left`}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default function FeedPage() {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState("All")
  const [sortBy, setSortBy] = useState<"urgent" | "newest" | "almost">("urgent")

  useEffect(() => {
    fetch("/api/wishes")
      .then((r) => r.json())
      .then((data) => setWishes(data.wishes ?? []))
      .finally(() => setLoading(false))
  }, [])

  const filtered = wishes
    .sort((a, b) => {
      if (sortBy === "urgent") return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0)
      if (sortBy === "almost")
        return progressPercent(b.raisedAmount, b.goalAmount) - progressPercent(a.raisedAmount, a.goalAmount)
      return new Date(b.deadline ?? 0).getTime() - new Date(a.deadline ?? 0).getTime()
    })

  return (
    <main className="min-h-screen" style={{ background: "#0D1117", color: "#F0E6D3" }}>
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(ellipse, #F5A623 0%, transparent 70%)" }} />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: "rgba(245,166,35,0.6)" }}>
              Active Wishes
            </p>
            <h1 className="text-5xl sm:text-6xl font-semibold leading-none"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              The Feed
            </h1>
            <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
              Real people. Real needs. Funded on-chain.
            </p>
          </div>
          <Link href="/wish/create"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-mono tracking-wide transition-all hover:brightness-110 active:scale-95 shrink-0"
            style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 600 }}>
            + Make a Wish
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className="px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all"
                style={{
                  background: activeCategory === cat ? "rgba(245,166,35,0.15)" : "rgba(255,255,255,0.04)",
                  color: activeCategory === cat ? "#F5A623" : "rgba(255,255,255,0.4)",
                  border: activeCategory === cat ? "1px solid rgba(245,166,35,0.3)" : "1px solid rgba(255,255,255,0.06)",
                }}>
                {cat}
              </button>
            ))}
          </div>
          <div className="sm:ml-auto flex gap-2">
            {(["urgent", "almost", "newest"] as const).map((s) => (
              <button key={s} onClick={() => setSortBy(s)}
                className="px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all capitalize"
                style={{
                  background: sortBy === s ? "rgba(255,255,255,0.08)" : "transparent",
                  color: sortBy === s ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}>
                {s === "almost" ? "Almost funded" : s}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 rounded-2xl animate-pulse"
                style={{ background: "rgba(255,255,255,0.03)" }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24" style={{ color: "rgba(255,255,255,0.3)" }}>
            <p className="font-mono text-sm">No wishes yet. Be the first.</p>
            <Link href="/wish/create" className="inline-block mt-4 font-mono text-xs underline" style={{ color: "rgba(245,166,35,0.6)" }}>
              Make a wish →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((wish) => <WishCard key={wish.id} wish={wish} />)}
          </div>
        )}

        <div className="mt-20 text-center">
          <p className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.2)" }}>
            All donations are USDC transfers on Base Mainnet · Powered by AngelVow
          </p>
        </div>
      </div>
    </main>
  )
}
