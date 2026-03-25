"use client"
import { useConnect, useAccount, useDisconnect } from "wagmi"
import { useRouter } from "next/navigation"

export function ConnectWallet() {
  const { connect, connectors, isPending } = useConnect()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const router = useRouter()

  if (isConnected && address) {
    return (
      <div className="flex flex-col gap-2">
        <div className="w-full flex items-center justify-between px-4 py-3 rounded-xl border font-mono text-xs"
          style={{ borderColor: "rgba(245,166,35,0.2)", background: "rgba(245,166,35,0.05)", color: "#F5A623" }}>
          <span>{address.slice(0, 6)}...{address.slice(-4)}</span>
          <button onClick={() => disconnect()} style={{ color: "rgba(255,255,255,0.4)" }}>
            Disconnect
          </button>
        </div>
        <button onClick={() => router.push("/feed")}
          className="w-full px-4 py-3 rounded-xl font-mono text-sm font-semibold transition-all hover:brightness-110"
          style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
          Enter AngelVow →
        </button>
      </div>
    )
  }

  // Fixed the broken characters here
  const ICONS: Record<string, string> = {
    MetaMask: "🦊",
    "Coinbase Wallet": "💙",
    injected: "🔌",
  }

  return (
    <div className="flex flex-col gap-2">
      {connectors.map((connector) => (
        <button
          key={connector.uid}
          onClick={() => connect({ connector })}
          disabled={isPending}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-sm transition-all hover:brightness-110 disabled:opacity-50"
          style={{
            border: "1px solid rgba(245,166,35,0.2)",
            background: "rgba(245,166,35,0.05)",
            color: "#F0E6D3",
          }}
        >
          {/* Fixed the fallback character here too */}
          <span>{ICONS[connector.name] ?? "✨"}</span>
          {isPending ? "Connecting..." : `Connect ${connector.name}`}
        </button>
      ))}
    </div>
  )
}
