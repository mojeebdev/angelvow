"use client"

import { useState, useEffect } from "react"
import { useAccount } from "wagmi"
import { EmptyState } from "@/components/shared/empty-state"
import { formatAddress } from "@/lib/utils/format"

type Donation = {
  id: string
  amount: string
  txHash: string | null
  createdAt: string
  wish: { id: string; title: string }
}

export function TransactionHistory() {
  const { address } = useAccount()
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!address) { setLoading(false); return }
    fetch(`/api/donations?wallet=${address}`)
      .then((r) => r.json())
      .then((d) => setDonations(d.donations ?? []))
      .finally(() => setLoading(false))
  }, [address])

  if (!address) return (
    <EmptyState title="No wallet connected" description="Connect your wallet to see transaction history." />
  )
  if (loading) return (
    <div className="flex flex-col gap-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-14 rounded-xl animate-pulse" style={{ background: "rgba(255,255,255,0.03)" }} />
      ))}
    </div>
  )
  if (donations.length === 0) return (
    <EmptyState title="No transactions" description="Your on-chain donations will appear here." />
  )

  return (
    <div className="flex flex-col gap-3">
      {donations.map((d) => (
        <div key={d.id} className="flex items-center justify-between px-4 py-3 rounded-xl"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
          <div>
            <p className="text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
              {d.wish.title}
            </p>
            {d.txHash && (
              <a href={`https://basescan.org/tx/${d.txHash}`} target="_blank" rel="noopener noreferrer"
                className="text-[10px] font-mono underline" style={{ color: "rgba(245,166,35,0.4)" }}>
                {formatAddress(d.txHash)} ↗
              </a>
            )}
          </div>
          <span className="font-mono text-sm shrink-0" style={{ color: "#F5A623" }}>
            +{Number(d.amount).toLocaleString()} USDC
          </span>
        </div>
      ))}
    </div>
  )
}
