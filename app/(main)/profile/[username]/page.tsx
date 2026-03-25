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
  wishes: {
    id: string
    title: string
    goalAmount: string
    raisedAmount: string
    status: string
    isUrgent: boolean
    createdAt: string
  }[]
  donations: {
    id: string
    amount: string
    createdAt: string
    wish: { id: string; title: string }
  }[]
  vaults: {
    id: string
    name: string
    _count: { members: number }
  }[]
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
    <div className="max-w-2xl mx-auto py-4 flex flex-col gap-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: "rgba(255,255,255,0.03)" }} />
      ))}
    </div>
  )

  if (!profile) return (
    <div className="max-w-2xl mx-auto py-24 text-center">
      <p className="font-mono text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>User not found.</p>
    </div>
  )

  const totalRaised = profile.wishes.reduce((acc, w) => acc + Number(w.raisedAmount), 0)
  const totalDonated = profile.donations.reduce((acc, d) => acc + Number(d.amount), 0)

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="rounded-2xl p-6 mb-8 flex items-start gap-5"
        style={{ background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)", border: "1px solid rgba(245,166,35,0.1)" }}>
        {profile.image ? (
          <Image src={profile.image} alt="" width={64} height={64} className="w-16 h-16 rounded-full shrink-0" />
        ) : (
          <div className="w-16 h-16 rounded-full shrink-0 flex items-center justify-center text-2xl font-semibold"
            style={{ background: "rgba(245,166,35,0.15)", color: "#F5A623", fontFamily: "'Cormorant Garamond', serif" }}>
            {(profile.name ?? "?")[0]}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            {profile.name ?? "Anonymous"}
          </h1>
          <p className="font-mono text-xs mt-0.5" style={{ color: "rgba(245,166,35,0.6)" }}>@{profile.username}</p>
          {profile.walletAddress && (
            <p className="font-mono text-[10px] mt-3" style={{ color: "rgba(255,255,255,0.2)" }}>
              {profile.walletAddress.slice(0, 10)}...{profile.walletAddress.slice(-6)}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: "Wishes", value: profile.wishes.length },
          { label: "Total raised", value: `$${totalRaised.toLocaleString()}` },
          { label: "Total donated", value: `$${totalDonated.toLocaleString()}` },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-xl px-4 py-4 text-center"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
            <p className="font-mono text-lg font-medium" style={{ color: "#F5A623" }}>{value}</p>
            <p className="font-mono text-[10px] mt-1" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
          </div>
        ))}
      </div>

      {profile.wishes.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            Wishes
          </h2>
          <div className="flex flex-col gap-3">
            {profile.wishes.map((w) => (
              <Link key={w.id} href={`/wish/${w.id}`}
                className="flex flex-col gap-3 px-5 py-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm font-medium" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                    {w.title}
                  </span>
                  {w.isUrgent && (
                    <span className="text-[10px] font-mono shrink-0 px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(232,113,42,0.15)", color: "#E8712A" }}>Urgent</span>
                  )}
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                    <span>{Number(w.raisedAmount).toLocaleString()} USDC raised</span>
                    <span>{pct(w.raisedAmount, w.goalAmount)}%</span>
                  </div>
                  <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div className="h-full rounded-full"
                      style={{ width: `${pct(w.raisedAmount, w.goalAmount)}%`, background: "linear-gradient(90deg, #F5A623, #E8712A)" }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {profile.donations.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            Donations made
          </h2>
          <div className="flex flex-col gap-3">
            {profile.donations.map((d) => (
              <Link key={d.id} href={`/wish/${d.wish.id}`}
                className="flex items-center justify-between px-5 py-3.5 rounded-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                <div>
                  <p className="text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>{d.wish.title}</p>
                  <p className="text-[10px] font-mono mt-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{formatDate(d.createdAt)}</p>
                </div>
                <span className="font-mono text-sm shrink-0" style={{ color: "#F5A623" }}>
                  +{Number(d.amount).toLocaleString()} USDC
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {profile.vaults.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            Vaults
          </h2>
          <div className="flex flex-col gap-3">
            {profile.vaults.map((v) => (
              <Link key={v.id} href={`/vaults/${v.id}`}
                className="flex items-center justify-between px-5 py-3.5 rounded-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="flex items-center gap-3">
                  <span style={{ color: "rgba(245,166,35,0.5)" }}>⬡</span>
                  <span className="text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>{v.name}</span>
                </div>
                <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{v._count.members} members</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
