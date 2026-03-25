"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { EmptyState } from "@/components/shared/empty-state"
import { LoadingState } from "@/components/shared/loading-state"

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

  if (loading) return <LoadingState rows={3} />
  if (wishes.length === 0) return (
    <EmptyState title="No wishes yet" description="Be the first to make a wish."
      action={{ label: "Make a wish", href: "/wish/create" }} />
  )

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {wishes.map((w) => {
        const p = pct(w.raisedAmount, w.goalAmount)
        return (
          <Link key={w.id} href={`/wish/${w.id}`} className="group block">
            <article className="relative flex flex-col h-full rounded-2xl overflow-hidden border transition-all duration-300 group-hover:-translate-y-1"
              style={{
                background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)",
                borderColor: w.isUrgent ? "rgba(232,113,42,0.4)" : "rgba(245,166,35,0.12)",
              }}>
              {w.isUrgent && (
                <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
                  style={{ background: "rgba(232,113,42,0.15)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.3)" }}>
                  Urgent
                </div>
              )}
              <div className="flex flex-col flex-1 p-6 gap-4">
                <h2 className="text-xl leading-snug font-semibold pr-16"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                  {w.title}
                </h2>
                <p className="text-sm leading-relaxed line-clamp-2" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {w.description}
                </p>
                <div className="mt-auto flex flex-col gap-2">
                  <div className="flex justify-between items-baseline">
                    <span className="font-mono text-base" style={{ color: "#F5A623" }}>
                      {Number(w.raisedAmount).toLocaleString()} <span style={{ fontSize: "0.7rem", color: "rgba(245,166,35,0.5)" }}>USDC</span>
                    </span>
                    <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                      of {Number(w.goalAmount).toLocaleString()}
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div className="h-full rounded-full" style={{ width: `${p}%`, background: "linear-gradient(90deg, #F5A623, #E8712A)" }} />
                  </div>
                  <div className="flex justify-between text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>
                    <span>{w.user.name ?? "Anonymous"} · {w._count.donations} donors</span>
                  </div>
                </div>
              </div>
            </article>
          </Link>
        )
      })}
    </div>
  )
}
