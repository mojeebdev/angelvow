"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { EmptyState } from "@/components/shared/empty-state"
import { LoadingState } from "@/components/shared/loading-state"

type Vault = {
  id: string
  name: string
  description: string | null
  contractAddress: string | null
  _count: { wishes: number; members: number }
}

export function VaultList() {
  const [vaults, setVaults] = useState<Vault[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/vaults")
      .then((r) => r.json())
      .then((d) => setVaults(d.vaults ?? []))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingState rows={3} />
  if (vaults.length === 0) return (
    <EmptyState title="No vaults yet" description="Create the first one."
      action={{ label: "Create vault", href: "/vaults/create" }} />
  )

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {vaults.map((v) => (
        <Link key={v.id} href={`/vaults/${v.id}`} className="group block">
          <article className="flex flex-col h-full rounded-2xl p-6 gap-4 transition-all duration-300 group-hover:-translate-y-1"
            style={{ background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)", border: "1px solid rgba(245,166,35,0.1)" }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623" }}>⬡</div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>{v.name}</h3>
              {v.description && (
                <p className="text-xs font-mono line-clamp-2" style={{ color: "rgba(255,255,255,0.4)" }}>{v.description}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
              {[{ label: "Wishes", value: v._count.wishes }, { label: "Members", value: v._count.members }].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="font-mono text-sm font-medium" style={{ color: "#F5A623" }}>{value}</p>
                  <p className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
                </div>
              ))}
            </div>
            {v.contractAddress && (
              <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full self-start"
                style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.5)", border: "1px solid rgba(245,166,35,0.12)" }}>
                On-chain ✓
              </span>
            )}
          </article>
        </Link>
      ))}
    </div>
  )
}
