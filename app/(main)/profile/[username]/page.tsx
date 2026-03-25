"use client"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { formatDate } from "@/lib/utils/format"

type Profile = {
  id: string
  name: string | null
  username: string | null
  image: string | null
  walletAddress: string | null
  createdAt: string
  wishes: { id: string; title: string; goalAmount: string; raisedAmount: string; status: string; isUrgent: boolean; createdAt: string }[]
  donations: { id: string; amount: string; createdAt: string; wish: { id: string; title: string } }[]
  vaults: { id: string; name: string; _count: { members: number } }[]
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

export default function ProfilePage() {
  const params = useParams()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/users?username=${params.username}`)
      .then((r) => r.json())
      .then((data) => setProfile(data.user ?? null))
      .finally(() => setLoading(false))
  }, [params.username])

  if (loading) return (
    <div className="max-w-2xl mx-auto py-12 flex flex-col gap-3">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-16 animate-pulse" style={{ background: "rgba(255,255,255,0.02)" }} />
      ))}
    </div>
  )

  if (!profile) return (
    <div className="max-w-2xl mx-auto py-32 text-center">
      <p className="font-mono text-xs tracking-widest" style={{ color: "rgba(255,255,255,0.2)" }}>USER NOT FOUND</p>
    </div>
  )

  const totalRaised = profile.wishes.reduce((acc, w) => acc + Number(w.raisedAmount), 0)
  const totalDonated = profile.donations.reduce((acc, d) => acc + Number(d.amount), 0)

  return (
    <div className="max-w-2xl mx-auto py-12">
      {/* Identity */}
      <div className="flex items-center gap-5 mb-10 pb-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {profile.image ? (
          <Image src={profile.image} alt="" width={64} height={64} className="shrink-0" style={{ border: "1px solid rgba(245,166,35,0.15)" }} />
        ) : (
          <div className="w-16 h-16 shrink-0 flex items-center justify-center text-2xl font-light"
            style={{ border: "1px solid rgba(245,166,35,0.2)", color: "#F5A623", fontFamily: "'Cormorant Garamond', serif" }}>
            {(profile.name ?? "?")[0]}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            {profile.name ?? "Anonymous"}
          </h1>
          <p className="font-mono text-xs mt-1" style={{ color: "rgba(245,166,35,0.5)", letterSpacing: "0.05em" }}>
            @{profile.username}
          </p>
          {profile.walletAddress && (
            <p className="font-mono text-[10px] mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
              {profile.walletAddress.slice(0, 10)}...{profile.walletAddress.slice(-6)}
            </p>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 mb-10">
        {[
          { label: "Wishes", value: profile.wishes.length },
          { label: "Raised", value: `${totalRaised.toLocaleString()} USDC` },
          { label: "Donated", value: `${totalDonated.toLocaleString()} USDC` },
        ].map(({ label, value }, i) => (
          <div key={label} className="py-4 text-center" style={{ borderRight: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
            <p className="font-mono text-lg" style={{ color: "#F5A623" }}>{value}</p>
            <p className="font-mono text-[9px] tracking-widest uppercase mt-1" style={{ color: "rgba(255,255,255,0.2)" }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Wishes */}
      {profile.wishes.length > 0 && (
        <section className="mb-10">
          <h2 className="font-mono text-[10px] tracking-widest uppercase mb-4 pb-3"
            style={{ color: "rgba(255,255,255,0.3)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            Wishes
          </h2>
          <div className="flex flex-col gap-px" style={{ background: "rgba(255,255,255,0.03)" }}>
            {profile.wishes.map((w) => (
              <Link key={w.id} href={`/wish/${w.id}`}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02]"
                style={{ background: "#0D1117" }}>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                    {w.title}
                  </span>
                  {w.isUrgent && (
                    <span className="text-[9px] font-mono shrink-0 px-2 py-0.5 tracking-widest uppercase"
                      style={{ border: "1px solid rgba(232,113,42,0.3)", color: "#E8712A" }}>Urgent</span>
                  )}
                </div>
                <div className="flex gap-0.5 h-0.5">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="flex-1"
                      style={{ background: (i / 20) * 100 < pct(w.raisedAmount, w.goalAmount) ? "rgba(245,166,35,0.6)" : "rgba(255,255,255,0.06)" }} />
                  ))}
                </div>
                <div className="flex justify-between font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>
                  <span>{Number(w.raisedAmount).toLocaleString()} USDC raised</span>
                  <span>{pct(w.raisedAmount, w.goalAmount)}%</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Donations */}
      {profile.donations.length > 0 && (
        <section className="mb-10">
          <h2 className="font-mono text-[10px] tracking-widest uppercase mb-4 pb-3"
            style={{ color: "rgba(255,255,255,0.3)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            Donations Made
          </h2>
          <div className="flex flex-col gap-px" style={{ background: "rgba(255,255,255,0.03)" }}>
            {profile.donations.map((d) => (
              <Link key={d.id} href={`/wish/${d.wish.id}`}
                className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-white/[0.02]"
                style={{ background: "#0D1117" }}>
                <div>
                  <p className="text-sm font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                    {d.wish.title}
                  </p>
                  <p className="font-mono text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.2)" }}>
                    {formatDate(d.createdAt)}
                  </p>
                </div>
                <span className="font-mono text-sm shrink-0" style={{ color: "#F5A623" }}>
                  +{Number(d.amount).toLocaleString()} USDC
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Vaults */}
      {profile.vaults.length > 0 && (
        <section>
          <h2 className="font-mono text-[10px] tracking-widest uppercase mb-4 pb-3"
            style={{ color: "rgba(255,255,255,0.3)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            Vaults
          </h2>
          <div className="flex flex-col gap-px" style={{ background: "rgba(255,255,255,0.03)" }}>
            {profile.vaults.map((v) => (
              <Link key={v.id} href={`/vaults/${v.id}`}
                className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-white/[0.02]"
                style={{ background: "#0D1117" }}>
                <div className="flex items-center gap-3">
                  <span style={{ color: "rgba(245,166,35,0.4)", fontSize: 14 }}>⬡</span>
                  <span className="text-sm font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                    {v.name}
                  </span>
                </div>
                <span className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>
                  {v._count.members} members
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
