"use client"
import { useConnect, useAccount, useDisconnect, useSwitchChain } from "wagmi"
import { base } from "wagmi/chains"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { formatAddress } from "@/lib/utils/format"

export function ConnectWallet() {
  const { connect, connectors, isPending } = useConnect()
  const { address, isConnected, chainId } = useAccount()
  const { disconnect } = useDisconnect()
  const { switchChain } = useSwitchChain()
  const router = useRouter()

  
  useEffect(() => {
    if (isConnected && chainId !== base.id) {
      switchChain({ chainId: base.id })
    }
  }, [isConnected, chainId, switchChain])

  const isOnBase = chainId === base.id

  if (isConnected && address) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "10px 14px", borderRadius: 12,
          border: "1px solid rgba(224,123,57,0.2)",
          background: "rgba(224,123,57,0.05)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Base chain indicator */}
            <div style={{
              width: 8, height: 8, borderRadius: "50%",
              background: isOnBase ? "#27AE60" : "#E07B39",
            }} />
            <span style={{ fontFamily: "monospace", fontSize: 13, color: "#1A1410" }}>
              {formatAddress(address)}
            </span>
          </div>
          <button
            onClick={() => disconnect()}
            style={{ fontSize: 11, color: "rgba(26,20,16,0.4)", background: "none", border: "none", cursor: "pointer" }}>
            Disconnect
          </button>
        </div>

        {/* Show switching state */}
        {!isOnBase && (
          <p style={{ fontSize: 11, color: "#E07B39", textAlign: "center" }}>
            Switching to Base...
          </p>
        )}

        {isOnBase && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "6px 0" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#27AE60" }} />
            <span style={{ fontSize: 11, color: "#27AE60" }}>Connected on Base</span>
          </div>
        )}

        <button
          onClick={() => router.push("/feed")}
          style={{
            padding: "12px 16px", borderRadius: 12, fontSize: 13, fontWeight: 600,
            background: "linear-gradient(135deg, #E07B39, #C44E1A)",
            color: "#fff", border: "none", cursor: "pointer",
          }}>
          Enter AngelVow
        </button>
      </div>
    )
  }

  const CONNECTOR_LABELS: Record<string, string> = {
    "Coinbase Wallet": "Coinbase Wallet",
    "MetaMask": "MetaMask",
    "injected": "Browser Wallet",
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {connectors.map((connector) => (
        <button
          key={connector.uid}
          onClick={() => connect({ connector, chainId: base.id })}
          disabled={isPending}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "12px 16px", borderRadius: 12, fontSize: 13,
            border: "1px solid rgba(224,123,57,0.2)",
            background: "rgba(224,123,57,0.04)",
            color: "#1A1410", cursor: "pointer",
            opacity: isPending ? 0.6 : 1,
          }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#E07B39" }}>
            <rect x="2" y="7" width="20" height="14" rx="2"/>
            <path d="M16 3H6a2 2 0 0 0-2 2v2"/>
            <circle cx="17" cy="14" r="1" fill="#E07B39" stroke="none"/>
          </svg>
          {isPending ? "Connecting..." : (CONNECTOR_LABELS[connector.name] ?? connector.name)}
        </button>
      ))}
      <p style={{ fontSize: 11, color: "rgba(26,20,16,0.35)", textAlign: "center", marginTop: 4 }}>
        Will connect on Base Mainnet
      </p>
    </div>
  )
}