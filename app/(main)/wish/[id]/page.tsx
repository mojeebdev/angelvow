"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { DonateModal } from "@/components/wishes/donate-modal"
import { formatDate } from "@/lib/utils/format"

type WishDetail = {
  id: string
  title: string
  description: string
  goalAmount: string
  raisedAmount: string
  deadline: string | null
  isUrgent: boolean
  status: string
  createdAt: string
  userId: string
  vaultId: string | null
  imageUrl: string | null
  updatedAt: string
  user: { name: string | null; username: string | null; image: string | null }
  donations: {
    id: string
    amount: string
    message: string | null
    donorWallet: string | null
    createdAt: string
  }[]
  _count: { donations: number }
}

function progressPercent(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function daysLeft(deadline: string | null) {
  if (!deadline) return null
  const diff = new Date(deadline).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export default function WishPage() {
  const params = useParams()
  const [wish, setWish] = useState<WishDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [donateOpen, setDonateOpen] = useState(false)

  useEffect(() => {
    fetch(`/api/wishes/${params.id}`)
      .then((r) => r.json())
      .then((data) => setWish(data.wish ?? null))
      .finally(() => setLoading(false))
  }, [params.id])

  if (loading) return (
    <div className="max-w-2xl mx-auto py-4 flex flex-col gap-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-20 rounded-2xl animate-pulse" style={{ background: "rgba(255,255,255,0.03)" }} />
      ))}
    </div>
  )

  if (!wish) return (
    <div className="max-w-2xl mx-auto py-24 text-center">
      <p className="font-mono text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>Wish not found.</p>
    </div>
  )

  const pct = progressPercent(wish.raisedAmount, wish.goalAmount)
  const days = daysLeft(wish.deadline)
  const remaining = Math.max(0, Number(wish.goalAmount) - Number(wish.raisedAmount))

  return (
    <div className="max-w-2xl mx-auto py-4">
      <p className="font-mono text-xs mb-8" style={{ color: "rgba(255,255,255,0.25)" }}>
        <a href="/feed" style={{ color: "rgba(245,166,35,0.5)" }}>Feed</a> / {wish.title.slice(0, 32)}...
      </p>

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          {wish.isUrgent && (
            <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
              style={{ background: "rgba(232,113,42,0.15)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.3)" }}>
              Urgent
            </span>
          )}
          <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
            style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.6)", border: "1px solid rgba(245,166,35,0.12)" }}>
            {wish.status}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-3"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          {wish.title}
        </h1>
        <p className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>
          By {wish.user.name ?? "Anonymous"} · Posted {formatDate(wish.createdAt)}
        </p>
      </div>

      <div className="rounded-2xl p-6 mb-8"
        style={{ background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)", border: "1px solid rgba(245,166,35,0.12)" }}>
        <div className="flex justify-between items-baseline mb-3">
          <span className="font-mono text-2xl font-medium" style={{ color: "#F5A623" }}>
            {Number(wish.raisedAmount).toLocaleString()}{" "}
            <span className="text-sm" style={{ color: "rgba(245,166,35,0.5)" }}>USDC</span>
          </span>
          <span className="font-mono text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
            of {Number(wish.goalAmount).toLocaleString()} goal
          </span>
        </div>
        <div className="h-2 w-full rounded-full overflow-hidden mb-3" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, background: "linear-gradient(90deg, #F5A623, #E8712A)" }} />
        </div>
        <div className="flex justify-between items-center mb-6">
          <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            {pct}% funded · {wish._count.donations} donors
          </span>
          {days !== null && (
            <span className="font-mono text-xs" style={{ color: days <= 3 ? "#E8712A" : "rgba(255,255,255,0.3)" }}>
              {days === 0 ? "Ends today" : `${days} days left`}
            </span>
          )}
        </div>
        <button onClick={() => setDonateOpen(true)}
          className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold tracking-wide transition-all hover:brightness-110 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
          Fulfill this wish — {remaining.toLocaleString()} USDC needed
        </button>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          The story
        </h2>
        <div className="flex flex-col gap-4">
          {wish.description.split("\n\n").map((para, i) => (
            <p key={i} className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{para}</p>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          Donors ({wish._count.donations})
        </h2>
        {wish.donations.length === 0 ? (
          <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>No donations yet. Be the first.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {wish.donations.map((d) => (
              <div key={d.id} className="flex items-start gap-3 px-4 py-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-mono text-xs"
                  style={{ background: "rgba(245,166,35,0.1)", color: "rgba(245,166,35,0.6)" }}>✦</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>
                      {d.donorWallet ? `${d.donorWallet.slice(0, 6)}...${d.donorWallet.slice(-4)}` : "Anonymous"}
                    </span>
                    <span className="text-xs font-mono shrink-0" style={{ color: "#F5A623" }}>
                      {Number(d.amount).toLocaleString()} USDC
                    </span>
                  </div>
                  {d.message && (
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: "rgba(255,255,255,0.3)" }}>&quot;{d.message}&quot;</p>
                  )}
                  <p className="text-[10px] font-mono mt-1" style={{ color: "rgba(255,255,255,0.2)" }}>
                    {formatDate(d.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {donateOpen && (
        <DonateModal
          wish={wish}
          onClose={() => setDonateOpen(false)}
          onSuccess={() => {
            setDonateOpen(false)
            fetch(`/api/wishes/${params.id}`)
              .then((r) => r.json())
              .then((data) => setWish(data.wish ?? null))
          }}
        />
      )}
    </div>
  )
}
