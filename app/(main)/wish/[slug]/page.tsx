"use client"
import { useState, useEffect, useCallback } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { DonateModal } from "@/components/wishes/donate-modal"
import { formatDate } from "@/lib/utils/format"

type WishDetail = {
  id: string; 
  slug: string; // Added slug to the type definition
  title: string; 
  description: string; 
  goalAmount: string;
  raisedAmount: string; 
  deadline: string | null; 
  isUrgent: boolean;
  status: string; 
  createdAt: string; 
  userId: string; 
  vaultId: string | null;
  imageUrl: string | null; 
  updatedAt: string;
  user: { name: string | null; username: string | null; image: string | null };
  donations: { id: string; amount: string; message: string | null; donorWallet: string | null; createdAt: string }[];
  _count: { donations: number };
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function daysLeft(deadline: string | null) {
  if (!deadline) return null
  return Math.max(0, Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000))
}

export default function WishPage() {
  const params = useParams()
  const slug = params.slug as string // Use slug instead of id
  const [wish, setWish] = useState<WishDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [donateOpen, setDonateOpen] = useState(false)

  const load = useCallback(async () => {
    if (!slug) return
    try {
      // API call now uses the slug parameter
      const r = await fetch(`/api/wishes/${slug}`)
      const d = await r.json()
      setWish(d.wish ?? null)
    } catch (error) {
      console.error("Failed to load wish:", error)
    }
  }, [slug])

  useEffect(() => { 
    load().finally(() => setLoading(false)) 
  }, [load])

  if (loading) return (
    <div className="max-w-2xl mx-auto py-12 flex flex-col gap-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-14 animate-pulse" style={{ background: "rgba(255,255,255,0.02)" }} />
      ))}
    </div>
  )
  
  if (!wish) return (
    <div className="max-w-2xl mx-auto py-32 text-center">
      <p className="font-mono text-xs tracking-widest" style={{ color: "rgba(255,255,255,0.2)" }}>WISH NOT FOUND</p>
    </div>
  )

  const progress = pct(wish.raisedAmount, wish.goalAmount)
  const days = daysLeft(wish.deadline)
  const remaining = Math.max(0, Number(wish.goalAmount) - Number(wish.raisedAmount))

  return (
    <div className="max-w-2xl mx-auto py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-10 font-mono text-[10px] tracking-widest uppercase"
        style={{ color: "rgba(255,255,255,0.2)" }}>
        <Link href="/feed" className="transition-colors hover:text-[#F5A623]" style={{ color: "rgba(245,166,35,0.4)" }}>Feed</Link>
        <span>/</span>
        <span className="truncate">{wish.title.slice(0, 40)}</span>
      </div>

      {/* Header */}
      <div className="mb-10 pb-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-2 mb-4">
          {wish.isUrgent && (
            <span className="text-[9px] font-mono tracking-widest uppercase px-2 py-0.5"
              style={{ border: "1px solid rgba(232,113,42,0.3)", color: "#E8712A" }}>Urgent</span>
          )}
          <span className="text-[9px] font-mono tracking-widest uppercase px-2 py-0.5"
            style={{ border: "1px solid rgba(245,166,35,0.15)", color: "rgba(245,166,35,0.5)" }}>
            {wish.status}
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-light leading-tight mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3", letterSpacing: "0.01em" }}>
          {wish.title}
        </h1>
        <p className="font-mono text-[10px] tracking-widest" style={{ color: "rgba(255,255,255,0.25)" }}>
          By {wish.user.name ?? "Anonymous"} · {formatDate(wish.createdAt)}
        </p>
      </div>

      {/* Funding block */}
      <div className="mb-10 p-6" style={{ border: "1px solid rgba(245,166,35,0.12)", background: "rgba(245,166,35,0.02)" }}>
        <div className="flex justify-between items-baseline mb-4">
          <span className="font-mono text-3xl" style={{ color: "#F5A623" }}>
            {Number(wish.raisedAmount).toLocaleString()}
            <span className="text-sm ml-2" style={{ color: "rgba(245,166,35,0.4)" }}>USDC</span>
          </span>
          <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            of {Number(wish.goalAmount).toLocaleString()} goal
          </span>
        </div>

        <div className="flex gap-0.5 h-1.5 mb-4">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="flex-1"
              style={{ background: (i / 30) * 100 < progress ? "#F5A623" : "rgba(255,255,255,0.06)" }} />
          ))}
        </div>

        <div className="flex justify-between items-center mb-6 font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>
          <span>{progress}% funded · {wish._count.donations} donors</span>
          {days !== null && (
            <span style={{ color: days <= 3 ? "#E8712A" : "rgba(255,255,255,0.3)" }}>
              {days === 0 ? "ends today" : `${days} days left`}
            </span>
          )}
        </div>

        <button onClick={() => setDonateOpen(true)}
          className="w-full py-4 text-sm font-mono tracking-widest uppercase transition-all hover:brightness-110 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 700, letterSpacing: "0.08em" }}>
          Fulfill this wish — {remaining.toLocaleString()} USDC needed
        </button>
      </div>

      {/* Description Content */}
      <div className="mb-10 pb-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <h2 className="font-mono text-[10px] tracking-widest uppercase mb-6" style={{ color: "rgba(255,255,255,0.3)" }}>
          The Story
        </h2>
        <div className="flex flex-col gap-5">
          {wish.description.split("\n\n").map((para, i) => (
            <p key={i} className="text-base font-light leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(240,230,211,0.75)", fontSize: "1.05rem" }}>
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Donors List */}
      <div>
        <h2 className="font-mono text-[10px] tracking-widest uppercase mb-6" style={{ color: "rgba(255,255,255,0.3)" }}>
          Donors ({wish._count.donations})
        </h2>
        {wish.donations.length === 0 ? (
          <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>No donations yet. Be the first.</p>
        ) : (
          <div className="flex flex-col gap-px" style={{ background: "rgba(255,255,255,0.03)" }}>
            {wish.donations.map((d) => (
              <div key={d.id} className="flex items-start gap-4 px-5 py-4" style={{ background: "#0D1117" }}>
                <div className="w-7 h-7 shrink-0 flex items-center justify-center font-mono text-xs mt-0.5"
                  style={{ border: "1px solid rgba(245,166,35,0.15)", color: "rgba(245,166,35,0.5)" }}>✦</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {d.donorWallet ? `${d.donorWallet.slice(0, 6)}...${d.donorWallet.slice(-4)}` : "Anonymous"}
                    </span>
                    <span className="font-mono text-sm shrink-0" style={{ color: "#F5A623" }}>
                      {Number(d.amount).toLocaleString()} USDC
                    </span>
                  </div>
                  {d.message && (
                    <p className="font-mono text-xs mt-1.5 leading-relaxed" style={{ color: "rgba(255,255,255,0.25)" }}>
                      &quot;{d.message}&quot;
                    </p>
                  )}
                  <p className="font-mono text-[10px] mt-1" style={{ color: "rgba(255,255,255,0.15)" }}>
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
          onSuccess={() => load()} 
        />
      )}
    </div>
  )
}