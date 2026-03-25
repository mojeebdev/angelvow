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

const FILTERS = ["All", "Urgent", "Almost Funded", "Newest"]

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function daysLeft(deadline: string | null) {
  if (!deadline) return null
  const diff = new Date(deadline).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

function WishCard({ wish, index }: { wish: Wish; index: number }) {
  const progress = pct(wish.raisedAmount, wish.goalAmount)
  const days = daysLeft(wish.deadline)
  const almostFunded = progress >= 75

  return (
    <Link href={`/wish/${wish.id}`} className="group block">
      <article className="relative h-full flex flex-col transition-all duration-300 group-hover:-translate-y-0.5"
        style={{
          background: "#0D1117",
          border: `1px solid ${wish.isUrgent ? "rgba(232,113,42,0.3)" : "rgba(245,166,35,0.08)"}`,
          outline: wish.isUrgent ? "1px solid rgba(232,113,42,0.08)" : "none",
          outlineOffset: "3px",
        }}>
        {/* Index number — mechanical touch */}
        <div className="absolute top-5 right-5 font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.12)", letterSpacing: "0.1em" }}>
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="flex flex-col flex-1 p-6 gap-5">
          {/* Tags */}
          <div className="flex items-center gap-2">
            {wish.isUrgent && (
              <span className="text-[9px] font-mono tracking-widest uppercase px-2 py-0.5"
                style={{ background: "rgba(232,113,42,0.1)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.25)" }}>
                Urgent
              </span>
            )}
            {almostFunded && !wish.isUrgent && (
              <span className="text-[9px] font-mono tracking-widest uppercase px-2 py-0.5"
                style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.7)", border: "1px solid rgba(245,166,35,0.2)" }}>
                Almost funded
              </span>
            )}
            {wish.vault && (
              <span className="text-[9px] font-mono tracking-widest uppercase px-2 py-0.5"
                style={{ background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.25)", border: "1px solid rgba(255,255,255,0.06)" }}>
                ⬡ {wish.vault.name}
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-xl leading-snug font-light"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3", letterSpacing: "0.01em" }}>
            {wish.title}
          </h2>

          {/* Description */}
          <p className="text-xs font-mono leading-relaxed line-clamp-3" style={{ color: "rgba(255,255,255,0.35)" }}>
            {wish.description}
          </p>

          {/* Progress */}
          <div className="mt-auto flex flex-col gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
            <div className="flex justify-between items-baseline">
              <span className="font-mono text-sm" style={{ color: "#F5A623" }}>
                {Number(wish.raisedAmount).toLocaleString()}
                <span className="text-[10px] ml-1" style={{ color: "rgba(245,166,35,0.45)" }}>USDC</span>
              </span>
              <span className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>
                / {Number(wish.goalAmount).toLocaleString()} goal
              </span>
            </div>

            {/* Progress bar — segmented mechanical style */}
            <div className="flex gap-0.5 h-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="flex-1 h-full"
                  style={{ background: (i / 20) * 100 < progress ? (almostFunded ? "#F5A623" : "rgba(245,166,35,0.5)") : "rgba(255,255,255,0.06)" }} />
              ))}
            </div>

            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono" style={{ color: "rgba(255,255,255,0.25)" }}>
                {wish.user.name ?? "Anonymous"} · {wish._count.donations} donors
              </span>
              {days !== null && (
                <span className="text-[10px] font-mono" style={{ color: days <= 3 ? "#E8712A" : "rgba(255,255,255,0.25)" }}>
                  {days === 0 ? "ends today" : `${days}d left`}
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
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    fetch("/api/wishes")
      .then((r) => r.json())
      .then((data) => setWishes(data.wishes ?? []))
      .finally(() => setLoading(false))
  }, [])

  const filtered = [...wishes].sort((a, b) => {
    if (filter === "Urgent") return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0)
    if (filter === "Almost Funded") return pct(b.raisedAmount, b.goalAmount) - pct(a.raisedAmount, a.goalAmount)
    if (filter === "Newest") return new Date(b.deadline ?? 0).getTime() - new Date(a.deadline ?? 0).getTime()
    return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0)
  })

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1" style={{ background: "rgba(245,166,35,0.15)" }} />
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "rgba(245,166,35,0.5)" }}>
            Active Wishes
          </span>
          <div className="h-px flex-1" style={{ background: "rgba(245,166,35,0.15)" }} />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-6xl sm:text-7xl font-light leading-none tracking-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
              The Feed
            </h1>
            <p className="mt-3 font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.05em" }}>
              Real people. Real needs. Funded on-chain.
            </p>
          </div>
          <Link href="/wish/create"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-mono tracking-widest uppercase transition-all hover:brightness-110 active:scale-95 shrink-0"
            style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 700 }}>
            + Make a Wish
          </Link>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-0 mb-10 overflow-x-auto"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className="px-5 py-3 text-[10px] font-mono tracking-widest uppercase whitespace-nowrap transition-all"
            style={{
              color: filter === f ? "#F5A623" : "rgba(255,255,255,0.3)",
              borderBottom: filter === f ? "1px solid #F5A623" : "1px solid transparent",
              marginBottom: "-1px",
              background: "transparent",
            }}>
            {f}
          </button>
        ))}
        <div className="ml-auto font-mono text-[10px] px-4 py-3" style={{ color: "rgba(255,255,255,0.2)" }}>
          {filtered.length} wishes
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(245,166,35,0.05)" }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-72 animate-pulse" style={{ background: "#0D1117" }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-32 text-center">
          <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
            NO WISHES YET
          </p>
          <Link href="/wish/create" className="inline-block mt-6 font-mono text-xs underline"
            style={{ color: "rgba(245,166,35,0.5)" }}>
            Be the first →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(245,166,35,0.06)" }}>
          {filtered.map((wish, i) => <WishCard key={wish.id} wish={wish} index={i} />)}
        </div>
      )}
    </div>
  )
}
