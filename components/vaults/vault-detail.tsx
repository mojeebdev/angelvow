"use client"

import { useAccount } from "wagmi"
import { useJoinVault, useDistributeVault, useVaultRefund, useIsMember, useIsWinner, useVaultWinners, useVaultOnChain } from "@/hooks/use-vault-contract"
import { JoinVaultButton } from "@/components/vaults/join-vault-button"
import { DistributionStatus } from "@/components/vaults/distribution-status"
import { VaultStats } from "@/components/vaults/vault-stats"
import { formatAddress } from "@/lib/utils/format"
import { useState } from "react"

type VaultDetailProps = {
  vaultId: string
  onChainId?: bigint
  contractAddress?: string | null
  name: string
  description?: string | null
}

function daysLeft(deadline: number) {
  const diff = (deadline * 1000) - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export function VaultDetail({ vaultId, onChainId, contractAddress, name, description }: VaultDetailProps) {
  const { address, isConnected } = useAccount()
  const [txError, setTxError] = useState<string | null>(null)
  const [txSuccess, setTxSuccess] = useState<string | null>(null)

  const { data: onChainVault } = useVaultOnChain(onChainId)
  const { data: isMember } = useIsMember(onChainId, address)
  const { data: isWinner } = useIsWinner(onChainId, address)
  const { data: winners } = useVaultWinners(onChainId)

  const { join, isPending: isJoining } = useJoinVault()
  const { distribute, isPending: isDistributing } = useDistributeVault()
  const { refund, isPending: isRefunding } = useVaultRefund()

  const deadline = onChainVault ? Number(onChainVault.deadline) : null
  const days = deadline ? daysLeft(deadline) : null
  const isExpired = deadline ? Date.now() > deadline * 1000 : false
  const isDistributed = onChainVault?.distributed ?? false
  const balance = onChainVault ? Number(onChainVault.balance) / 1e6 : 0
  const contribution = onChainVault ? Number(onChainVault.contributionAmount) / 1e6 : 0
  const maxMembers = onChainVault ? Number(onChainVault.maxMembers) : 0
  const winnerCount = onChainVault ? Number(onChainVault.winnerCount) : 0

  async function handleJoin() {
    if (!onChainId || !onChainVault) return
    setTxError(null)
    try {
      await join(onChainId, onChainVault.contributionAmount)
      setTxSuccess("Joined vault successfully!")
    } catch (err: any) {
      setTxError(err.shortMessage ?? err.message)
    }
  }

  async function handleDistribute() {
    if (!onChainId) return
    setTxError(null)
    try {
      await distribute(onChainId)
      setTxSuccess("Vault distributed! Winners have been paid.")
    } catch (err: any) {
      setTxError(err.shortMessage ?? err.message)
    }
  }

  async function handleRefund() {
    if (!onChainId) return
    setTxError(null)
    try {
      await refund(onChainId)
      setTxSuccess("Refund claimed successfully.")
    } catch (err: any) {
      setTxError(err.shortMessage ?? err.message)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <DistributionStatus distributed={isDistributed} expired={isExpired} daysLeft={days} />
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-2"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          {name}
        </h1>
        {description && (
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{description}</p>
        )}
      </div>

      {/* Stats */}
      {onChainVault && (
        <VaultStats
          balance={balance}
          memberCount={maxMembers}
          winnerCount={winnerCount}
          contributionAmount={contribution}
        />
      )}

      {/* Actions */}
      <div className="rounded-2xl p-6"
        style={{ background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)", border: "1px solid rgba(245,166,35,0.12)" }}>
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
          isWinner ? (
            <p className="font-mono text-sm text-center" style={{ color: "#F5A623" }}>✦ You won this vault!</p>
          ) : (
            <p className="font-mono text-xs text-center" style={{ color: "rgba(255,255,255,0.3)" }}>This vault has been distributed.</p>
          )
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
        ) : (
          <JoinVaultButton
            onJoin={handleJoin}
            isPending={isJoining}
            contributionAmount={contribution}
            isMember={!!isMember}
          />
        )}

        {txError && (
          <p className="mt-3 text-xs font-mono px-3 py-2 rounded-lg"
            style={{ background: "rgba(232,113,42,0.1)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.2)" }}>
            {txError}
          </p>
        )}
      </div>

      {/* Winners */}
      {isDistributed && winners && (winners as string[]).length > 0 && (
        <div>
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
        </div>
      )}

      {/* Contract info */}
      {contractAddress && (
        <div className="rounded-xl px-5 py-4"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
          <p className="text-xs font-mono leading-relaxed" style={{ color: "rgba(255,255,255,0.3)" }}>
            ⬡ Fully on-chain on Base Mainnet. Anyone can trigger distribution after the deadline.
          </p>
          <a href={`https://basescan.org/address/${contractAddress}`} target="_blank" rel="noopener noreferrer"
            className="inline-block mt-2 text-[10px] font-mono underline" style={{ color: "rgba(245,166,35,0.4)" }}>
            View contract on Basescan ↗
          </a>
        </div>
      )}
    </div>
  )
}
