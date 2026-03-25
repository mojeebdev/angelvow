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
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1" style={{ background: "rgba(245,166,35,0.15)" }} />
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "rgba(245,166,35,0.5)" }}>
            On-chain Pools
          </span>
          <div className="h-px flex-1" style={{ background: "rgba(245,166,35,0.15)" }} />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-6xl sm:text-7xl font-light leading-none"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
              Vaults
            </h1>
            <p className="mt-3 font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.05em" }}>
              Shared pools. Join one or create your own.
            </p>
          </div>
          <Link href="/vaults/create"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-mono tracking-widest uppercase transition-all hover:brightness-110 shrink-0"
            style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 700 }}>
            + Create Vault
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(245,166,35,0.05)" }}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 animate-pulse" style={{ background: "#0D1117" }} />
          ))}
        </div>
      ) : vaults.length === 0 ? (
        <div className="py-32 text-center">
          <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>NO VAULTS YET</p>
          <Link href="/vaults/create" className="inline-block mt-6 font-mono text-xs underline" style={{ color: "rgba(245,166,35,0.5)" }}>
            Create the first →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(245,166,35,0.06)" }}>
          {vaults.map((vault, i) => (
            <Link href={`/vaults/${vault.id}`} key={vault.id} className="group block">
              <article className="relative h-full flex flex-col p-6 gap-5 transition-all duration-200 group-hover:bg-white/[0.02]"
                style={{ background: "#0D1117" }}>
                <div className="absolute top-5 right-5 font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.1)" }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center text-base shrink-0"
                    style={{ border: "1px solid rgba(245,166,35,0.2)", color: "#F5A623" }}>⬡</div>
                  {vault.contractAddress && (
                    <span className="text-[9px] font-mono tracking-widest uppercase px-2 py-0.5"
                      style={{ border: "1px solid rgba(245,166,35,0.15)", color: "rgba(245,166,35,0.5)" }}>
                      On-chain
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-light leading-snug mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                    {vault.name}
                  </h3>
                  {vault.description && (
                    <p className="text-xs font-mono leading-relaxed line-clamp-2" style={{ color: "rgba(255,255,255,0.3)" }}>
                      {vault.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-6 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                  {[
                    { label: "Wishes", value: vault._count.wishes },
                    { label: "Members", value: vault._count.members },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="font-mono text-base" style={{ color: "#F5A623" }}>{value}</p>
                      <p className="font-mono text-[9px] tracking-widest uppercase mt-0.5" style={{ color: "rgba(255,255,255,0.2)" }}>{label}</p>
                    </div>
                  ))}
                  <div className="ml-auto font-mono text-[10px] group-hover:text-[#F5A623] transition-colors"
                    style={{ color: "rgba(255,255,255,0.2)" }}>→</div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
