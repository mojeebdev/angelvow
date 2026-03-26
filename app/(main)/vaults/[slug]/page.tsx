"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { useAccount } from "wagmi"
import { 
  useJoinVault, 
  useDistributeVault, 
  useVaultRefund, 
  useVaultOnChain, 
  useIsMember, 
  useIsWinner, 
  useVaultWinners 
} from "@/hooks/use-vault-contract"
import { formatAddress } from "@/lib/utils/format"

type VaultDetail = {
  id: string
  slug: string // Added slug to type
  name: string
  description: string | null
  isPublic: boolean
  status: string
  contractAddress: string | null
  chainId: number | null
  createdAt: string
  owner: { id: string; name: string | null; username: string | null }
  _count: { wishes: number; members: number }
}

function daysLeft(deadline: number) {
  const diff = (deadline * 1000) - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export default function VaultDetailPage() {
  const params = useParams()
  const slug = params.slug as string // Using slug instead of id
  const { address, isConnected } = useAccount()
  const [vault, setVault] = useState<VaultDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [txError, setTxError] = useState<string | null>(null)
  const [txSuccess, setTxSuccess] = useState<string | null>(null)

  // Use the database vault id for on-chain logic if needed, or update to onChainId
  const onChainVaultId = vault?.contractAddress ? BigInt(1) : undefined

  const { data: onChainVault } = useVaultOnChain(onChainVaultId)
  const { data: isMember } = useIsMember(onChainVaultId, address)
  const { data: isWinner } = useIsWinner(onChainVaultId, address)
  const { data: winners } = useVaultWinners(onChainVaultId)

  const { join, isPending: isJoining } = useJoinVault()
  const { distribute, isPending: isDistributing } = useDistributeVault()
  const { refund, isPending: isRefunding } = useVaultRefund()

  useEffect(() => {
    if (!slug) return
    // Updated fetch URL to use slug
    fetch(`/api/vaults/${slug}`)
      .then((r) => r.json())
      .then((data) => setVault(data.vault ?? null))
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false))
  }, [slug])

  async function handleJoin() {
    if (!onChainVaultId || !onChainVault) return
    setTxError(null)
    try {
      await join(onChainVaultId, onChainVault.contributionAmount)
      setTxSuccess("Joined vault successfully!")
    } catch (err: any) {
      setTxError(err.shortMessage ?? err.message)
    }
  }

  async function handleDistribute() {
    if (!onChainVaultId) return
    setTxError(null)
    try {
      await distribute(onChainVaultId)
      setTxSuccess("Vault distributed! Winners have been paid.")
    } catch (err: any) {
      setTxError(err.shortMessage ?? err.message)
    }
  }

  async function handleRefund() {
    if (!onChainVaultId) return
    setTxError(null)
    try {
      await refund(onChainVaultId)
      setTxSuccess("Refund claimed successfully.")
    } catch (err: any) {
      setTxError(err.shortMessage ?? err.message)
    }
  }

  if (loading) return (
    <div className="max-w-2xl mx-auto py-4 flex flex-col gap-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: "rgba(255,255,255,0.03)" }} />
      ))}
    </div>
  )

  if (!vault) return (
    <div className="max-w-2xl mx-auto py-24 text-center">
      <p className="font-mono text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>Vault not found.</p>
    </div>
  )

  const deadline = onChainVault ? Number(onChainVault.deadline) : null
  const days = deadline ? daysLeft(deadline) : null
  const isExpired = deadline ? Date.now() > deadline * 1000 : false
  const isDistributed = onChainVault?.distributed ?? false
  const balance = onChainVault ? Number(onChainVault.balance) / 1e6 : 0
  const memberCount = onChainVault ? Number(onChainVault.maxMembers) : vault._count.members
  const currentMembers = vault._count.members
  const contribution = onChainVault ? Number(onChainVault.contributionAmount) / 1e6 : 0
  const winnerCount = onChainVault ? Number(onChainVault.winnerCount) : 0

  return (
    <div className="max-w-2xl mx-auto py-4">
      <p className="font-mono text-xs mb-8" style={{ color: "rgba(255,255,255,0.25)" }}>
        <Link href="/vaults" style={{ color: "rgba(245,166,35,0.5)" }}>Vaults</Link> / {vault.name}
      </p>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
            style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.6)", border: "1px solid rgba(245,166,35,0.12)" }}>
            {isDistributed ? "Distributed" : isExpired ? "Expired" : "Active"}
          </span>
          {vault.contractAddress && (
            <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
              style={{ background: "rgba(245,166,35,0.05)", color: "rgba(245,166,35,0.4)", border: "1px solid rgba(245,166,35,0.1)" }}>
              On-chain ✓
            </span>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-2"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          {vault.name}
        </h1>
        {vault.description && (
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
            {vault.description}
          </p>
        )}
      </div>

      {/* Stats card */}
      <div className="rounded-2xl p-6 mb-8"
        style={{ background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)", border: "1px solid rgba(245,166,35,0.12)" }}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Pool balance", value: `${balance.toFixed(2)} USDC` },
            { label: "Members", value: `${currentMembers} / ${memberCount}` },
            { label: "Winners", value: winnerCount || vault._count.members },
            { label: "Entry fee", value: contribution ? `${contribution} USDC` : "—" },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="font-mono text-base font-medium" style={{ color: "#F5A623" }}>{value}</p>
              <p className="font-mono text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
            </div>
          ))}
        </div>

        {days !== null && !isDistributed && (
          <p className="text-center font-mono text-xs mb-5"
            style={{ color: days <= 3 ? "#E8712A" : "rgba(255,255,255,0.3)" }}>
            {days === 0 ? "Deadline passed" : `${days} days until distribution`}
          </p>
        )}

        {/* Action buttons */}
        {txSuccess ? (
          <div className="px-4 py-3 rounded-xl text-sm font-mono text-center"
            style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.2)" }}>
            {txSuccess}
          </div>
        ) : !isConnected ? (
          <p className="text-center text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>
            Connect wallet to interact with this vault.
          </p>
        ) : isDistributed ? (
          <div className="text-center">
            {isWinner && (
              <p className="font-mono text-sm" style={{ color: "#F5A623" }}>✦ You won this vault!</p>
            )}
          </div>
        ) : isExpired ? (
          <div className="flex flex-col gap-3">
            <button onClick={handleDistribute} disabled={isDistributing}
              className="w-full py-3 rounded-xl text-sm font-mono font-semibold transition-all hover:brightness-110 disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
              {isDistributing ? "Distributing..." : "Trigger Distribution →"}
            </button>
            {isMember && (
              <button onClick={handleRefund} disabled={isRefunding}
                className="w-full py-3 rounded-xl text-sm font-mono font-semibold transition-all hover:brightness-110 disabled:opacity-50"
                style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
                {isRefunding ? "Refunding..." : "Claim Refund"}
              </button>
            )}
          </div>
        ) : !isMember ? (
          <button onClick={handleJoin} disabled={isJoining}
            className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold transition-all hover:brightness-110 disabled:opacity-50"
            style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
            {isJoining ? "Joining..." : `Join Vault — ${contribution} USDC`}
          </button>
        ) : (
          <div className="text-center px-4 py-3 rounded-xl"
            style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.15)" }}>
            <p className="font-mono text-xs" style={{ color: "rgba(245,166,35,0.8)" }}>✓ You are a member of this vault</p>
          </div>
        )}

        {txError && (
          <p className="mt-3 text-xs font-mono px-3 py-2 rounded-lg"
            style={{ background: "rgba(232,113,42,0.1)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.2)" }}>
            {txError}
          </p>
        )}
      </div>

      {/* Winners */}
      {isDistributed && winners && (winners as any).length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            Winners
          </h2>
          <div className="flex flex-col gap-2">
            {(winners as string[]).map((w, i) => (
              <div key={w} className="flex items-center justify-between px-4 py-3 rounded-xl"
                style={{ background: "rgba(245,166,35,0.05)", border: "1px solid rgba(245,166,35,0.1)" }}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs" style={{ color: "rgba(245,166,35,0.5)" }}>#{i + 1}</span>
                  <span className="font-mono text-xs" style={{ color: "#F0E6D3" }}>{formatAddress(w)}</span>
                  {w.toLowerCase() === address?.toLowerCase() && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(245,166,35,0.15)", color: "#F5A623" }}>You</span>
                  )}
                </div>
                <a href={`https://basescan.org/address/${w}`} target="_blank" rel="noopener noreferrer"
                  className="text-[10px] font-mono" style={{ color: "rgba(245,166,35,0.4)" }}>
                  Basescan ↗
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Info */}
      <div className="rounded-xl px-5 py-4"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
        <p className="text-xs font-mono leading-relaxed" style={{ color: "rgba(255,255,255,0.3)" }}>
          ⬡ This vault is fully on-chain on Base Mainnet. Anyone can trigger distribution after the deadline. Winners are selected randomly. All transactions are verifiable on Basescan.
        </p>
        {vault.contractAddress && (
          <a href={`https://basescan.org/address/${vault.contractAddress}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-block mt-2 text-[10px] font-mono underline"
            style={{ color: "rgba(245,166,35,0.4)" }}>
            View contract on Basescan ↗
          </a>
        )}
      </div>
    </div>
  )
}