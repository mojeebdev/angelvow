"use client"

import { useWallet } from "@/hooks/use-wallet"

export function WalletBalance() {
  const { balance, isConnected } = useWallet()
  if (!isConnected || !balance) return null
  return (
    <span className="font-mono text-xs px-2 py-1 rounded-lg"
      style={{ background: "rgba(245,166,35,0.08)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.15)" }}>
      {balance.formatted} USDC
    </span>
  )
}
