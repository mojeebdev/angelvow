"use client"

import { useConnect, useAccount, useDisconnect } from "wagmi"
import { coinbaseWallet } from "wagmi/connectors"
import { useRouter } from "next/navigation"

export function ConnectWallet() {
  const { connect, isPending } = useConnect()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const router = useRouter()

  if (isConnected && address) {
    return (
      <div className="flex flex-col gap-2">
        <div className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.05)] font-mono text-xs text-gold">
          <span>{address.slice(0, 6)}...{address.slice(-4)}</span>
          <button
            onClick={() => disconnect()}
            className="text-muted hover:text-orange transition-colors"
          >
            Disconnect
          </button>
        </div>
        <button
          onClick={() => router.push("/feed")}
          className="w-full px-4 py-3 rounded-lg bg-gold hover:bg-orange transition-colors font-mono text-sm text-background font-medium"
        >
          Enter AngelVow →
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() =>
        connect({
          connector: coinbaseWallet({
            appName: "AngelVow",
            preference: { options: "smartWalletOnly" },
          }),
        })
      }
      disabled={isPending}
      className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.05)] hover:bg-[rgba(245,166,35,0.1)] transition-colors font-mono text-sm text-foreground disabled:opacity-50"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="9" fill="#0052FF"/>
        <circle cx="9" cy="9" r="4.5" fill="white"/>
      </svg>
      {isPending ? "Connecting..." : "Connect Smart Wallet"}
    </button>
  )
}
