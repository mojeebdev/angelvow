"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

type Vault = {
  id: string
  name: string
  description: string | null
  isPublic: boolean
  status: string
  contractAddress: string | null
  owner: { id: string; name: string | null; username: string | null }
  _count: { wishes: number; members: number }
}

export default function VaultsPage() {
  const [vaults, setVaults] = useState<Vault[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/vaults")
      .then((r) => r.json())
      .then((data) => setVaults(data.vaults ?? []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-4xl mx-auto py-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: "rgba(245,166,35,0.6)" }}>
            Charity pools
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-none"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            Vaults
          </h1>
          <p className="mt-3 text-sm font-mono" style={{ color: "rgba(255,255,255,0.35)" }}>
            Shared on-chain pools. Join one or create your own.
          </p>
        </div>
        <Link href="/vaults/create"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-mono tracking-wide transition-all hover:brightness-110 shrink-0"
          style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 600 }}>
          + Create Vault
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 rounded-2xl animate-pulse" style={{ background: "rgba(255,255,255,0.03)" }} />
          ))}
        </div>
      ) : vaults.length === 0 ? (
        <div className="text-center py-24" style={{ color: "rgba(255,255,255,0.3)" }}>
          <p className="font-mono text-sm">No vaults yet.</p>
          <Link href="/vaults/create" className="inline-block mt-4 font-mono text-xs underline" style={{ color: "rgba(245,166,35,0.6)" }}>
            Create the first one →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {vaults.map((vault) => (
            <Link href={`/vaults/${vault.id}`} key={vault.id} className="group block">
              <article className="relative flex flex-col h-full rounded-2xl p-6 gap-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl"
                style={{
                  background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)",
                  border: "1px solid rgba(245,166,35,0.1)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
                }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623" }}>⬡</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold leading-snug mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                    {vault.name}
                  </h3>
                  {vault.description && (
                    <p className="text-xs font-mono leading-relaxed line-clamp-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {vault.description}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                  {[
                    { label: "Wishes", value: vault._count.wishes },
                    { label: "Members", value: vault._count.members },
                  ].map(({ label, value }) => (
                    <div key={label} className="text-center">
                      <p className="font-mono text-sm font-medium" style={{ color: "#F5A623" }}>{value}</p>
                      <p className="font-mono text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
                    </div>
                  ))}
                </div>
                {vault.contractAddress && (
                  <div className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full self-start"
                    style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.5)", border: "1px solid rgba(245,166,35,0.12)" }}>
                    On-chain ✓
                  </div>
                )}
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
