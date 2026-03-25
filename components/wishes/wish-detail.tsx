"use client"

import { useState } from "react"
import { DonateModal } from "@/components/wishes/donate-modal"
import { FundingProgress } from "@/components/wishes/funding-progress"
import { UrgencyBadge } from "@/components/wishes/urgency-badge"
import { formatDate } from "@/lib/utils/format"
import type { Wish } from "@/types/wish"

type WishDetailProps = {
  wish: Wish & {
    user: { name: string | null; username: string | null; image: string | null }
    donations: {
      id: string
      amount: string
      message: string | null
      donorWallet: string | null
      createdAt: string | Date
    }[]
    _count: { donations: number }
  }
  onDonateSuccess?: () => void
}

export function WishDetail({ wish, onDonateSuccess }: WishDetailProps) {
  const [donateOpen, setDonateOpen] = useState(false)
  const remaining = Math.max(0, Number(wish.goalAmount) - Number(wish.raisedAmount))

  return (
    <div className="flex flex-col gap-8">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <UrgencyBadge urgent={wish.isUrgent} />
          <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
            style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.6)", border: "1px solid rgba(245,166,35,0.12)" }}>
            {wish.status}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-2"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          {wish.title}
        </h1>
        <p className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>
          By {wish.user.name ?? "Anonymous"} · Posted {formatDate(wish.createdAt as string)}
        </p>
      </div>

      {/* Progress + donate */}
      <div className="rounded-2xl p-6"
        style={{ background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)", border: "1px solid rgba(245,166,35,0.12)" }}>
        <div className="mb-4">
          <FundingProgress raised={wish.raisedAmount} goal={wish.goalAmount} />
        </div>
        <div className="flex justify-between items-center mb-6">
          <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            {wish._count.donations} donors
          </span>
        </div>
        <button onClick={() => setDonateOpen(true)}
          className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold tracking-wide transition-all hover:brightness-110 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
          Fulfill this wish — {remaining.toLocaleString()} USDC needed
        </button>
      </div>

      {/* Story */}
      <div>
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

      {/* Donors */}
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
                    {formatDate(d.createdAt as string)}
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
          onSuccess={() => { setDonateOpen(false); onDonateSuccess?.() }}
        />
      )}
    </div>
  )
}
