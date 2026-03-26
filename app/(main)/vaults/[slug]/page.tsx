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
  useVaultWinners,
} from "@/hooks/use-vault-contract"
import { formatAddress } from "@/lib/utils/format"

type VaultDetail = {
  id: string
  slug: string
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
  const diff = deadline * 1000 - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export default function VaultDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const { address, isConnected } = useAccount()
  const [vault, setVault] = useState<VaultDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [txError, setTxError] = useState<string | null>(null)
  const [txSuccess, setTxSuccess] = useState<string | null>(null)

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
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 28px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{
            height: i === 0 ? 48 : i === 1 ? 120 : 64,
            borderRadius: 8,
            background: "rgba(26,20,16,0.04)",
            animation: "pulse 1.5s ease-in-out infinite",
          }} />
        ))}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  )

  if (!vault) return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "96px 28px", textAlign: "center" }}>
      <p style={{
        fontFamily: "var(--font-mono), monospace",
        fontSize: 11, letterSpacing: "0.16em",
        textTransform: "uppercase", color: "rgba(26,20,16,0.25)",
      }}>
        Vault not found
      </p>
      <Link href="/vaults" style={{
        display: "inline-block", marginTop: 16,
        fontFamily: "var(--font-mono), monospace",
        fontSize: 11, color: "#F5A623", textDecoration: "none",
      }}>
        ← Back to vaults
      </Link>
    </div>
  )

  const deadline = onChainVault ? Number(onChainVault.deadline) : null
  const days = deadline ? daysLeft(deadline) : null
  const isExpired = deadline ? Date.now() > deadline * 1000 : false
  const isDistributed = onChainVault?.distributed ?? false
  const balance = onChainVault ? Number(onChainVault.balance) / 1e6 : 0
  const maxMembers = onChainVault ? Number(onChainVault.maxMembers) : vault._count.members
  const currentMembers = vault._count.members
  const contribution = onChainVault ? Number(onChainVault.contributionAmount) / 1e6 : 0
  const winnerCount = onChainVault ? Number(onChainVault.winnerCount) : 0
  const isPublic = vault.isPublic !== false

  const statusLabel = isDistributed ? "Distributed" : isExpired ? "Expired" : "Active"
  const statusColor = isDistributed
    ? { bg: "rgba(31,122,58,0.1)", color: "#1F7A3A", border: "rgba(31,122,58,0.25)" }
    : isExpired
    ? { bg: "rgba(26,20,16,0.06)", color: "rgba(26,20,16,0.4)", border: "rgba(26,20,16,0.12)" }
    : { bg: "rgba(245,166,35,0.1)", color: "#B8880F", border: "rgba(245,166,35,0.25)" }

  return (
    <div style={{ background: "#FBF7F2", minHeight: "100vh" }}>

      {/* Hero header */}
      <div style={{
        background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
        borderBottom: "0.5px solid rgba(26,20,16,0.08)",
        padding: "40px 28px 36px",
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>

          {/* Breadcrumb */}
          <div style={{
            display: "flex", alignItems: "center", gap: 6, marginBottom: 24,
            fontFamily: "var(--font-mono), monospace",
            fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
            color: "rgba(26,20,16,0.3)",
          }}>
            <Link href="/vaults" style={{ color: "#E07B39", textDecoration: "none" }}>Vaults</Link>
            <span>/</span>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 260 }}>
              {vault.name}
            </span>
          </div>

          {/* Badges */}
          <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 9, fontWeight: 500, letterSpacing: "0.12em",
              textTransform: "uppercase", padding: "3px 10px", borderRadius: 4,
              background: statusColor.bg, color: statusColor.color,
              border: `0.5px solid ${statusColor.border}`,
            }}>{statusLabel}</span>

            {vault.contractAddress && (
              <span style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 9, fontWeight: 500, letterSpacing: "0.12em",
                textTransform: "uppercase", padding: "3px 10px", borderRadius: 4,
                background: "rgba(245,166,35,0.08)", color: "#B8880F",
                border: "0.5px solid rgba(245,166,35,0.2)",
              }}>⬡ On-chain</span>
            )}

            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 9, fontWeight: 500, letterSpacing: "0.12em",
              textTransform: "uppercase", padding: "3px 10px", borderRadius: 4,
              background: "rgba(26,20,16,0.05)", color: "rgba(26,20,16,0.4)",
              border: "0.5px solid rgba(26,20,16,0.1)",
            }}>{isPublic ? "Public" : "Private"}</span>
          </div>

          {/* Vault icon + title */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ flexShrink: 0 }}>
              <path d="M24 4L42 14V34L24 44L6 34V14L24 4Z"
                stroke="#F5A623" strokeWidth="0.8" fill="rgba(245,166,35,0.07)" />
              <path d="M24 11L35 17.5V30.5L24 37L13 30.5V17.5L24 11Z"
                stroke="#F5A623" strokeWidth="0.5" fill="rgba(245,166,35,0.04)" />
            </svg>
            <h1 style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 400, lineHeight: 1.1,
              color: "#1A1410", letterSpacing: "-0.01em",
              margin: 0,
            }}>
              {vault.name}
            </h1>
          </div>

          {vault.description && (
            <p style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 12, fontWeight: 300, lineHeight: 1.7,
              color: "rgba(26,20,16,0.5)", margin: 0,
              maxWidth: 560,
            }}>
              {vault.description}
            </p>
          )}

          {vault.owner?.name && (
            <p style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 10, color: "rgba(26,20,16,0.35)",
              marginTop: 12, letterSpacing: "0.04em",
            }}>
              Curated by <span style={{ color: "#F5A623" }}>{vault.owner.name}</span>
            </p>
          )}
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "32px 28px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Stats card */}
          <div style={{
            background: "#fff",
            border: "0.5px solid rgba(26,20,16,0.08)",
            borderRadius: 14, padding: 24,
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: "linear-gradient(90deg, #F5A623, #E8712A)",
              borderRadius: "14px 14px 0 0",
            }} />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: 0,
              marginBottom: days !== null && !isDistributed ? 20 : 0,
            }}>
              {[
                { label: "Pool balance", value: `$${balance.toFixed(2)}`, sub: "USDC" },
                { label: "Members", value: `${currentMembers}`, sub: `of ${maxMembers}` },
                { label: "Winners", value: `${winnerCount || vault._count.members}` },
                { label: "Entry fee", value: contribution ? `$${contribution}` : "—", sub: contribution ? "USDC" : undefined },
              ].map(({ label, value, sub }, i) => (
                <div key={label} style={{
                  textAlign: "center", padding: "12px 8px",
                  borderLeft: i > 0 ? "0.5px solid rgba(26,20,16,0.07)" : "none",
                }}>
                  <div style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 20, fontWeight: 500,
                    color: "#F5A623", letterSpacing: "-0.02em",
                  }}>
                    {value}
                    {sub && (
                      <span style={{ fontSize: 9, marginLeft: 3, color: "rgba(26,20,16,0.3)", letterSpacing: "0.06em" }}>
                        {sub}
                      </span>
                    )}
                  </div>
                  <div style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 9, letterSpacing: "0.1em",
                    textTransform: "uppercase", color: "rgba(26,20,16,0.35)",
                    marginTop: 3,
                  }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {days !== null && !isDistributed && (
              <div style={{
                textAlign: "center", marginBottom: 20,
                fontFamily: "var(--font-mono), monospace",
                fontSize: 10, letterSpacing: "0.04em",
                color: days <= 3 ? "#E8712A" : "rgba(26,20,16,0.35)",
              }}>
                {days === 0 ? "Deadline passed" : `${days} days until distribution`}
              </div>
            )}

            {/* Actions */}
            {txSuccess ? (
              <div style={{
                padding: "14px 16px", borderRadius: 10, textAlign: "center",
                background: "rgba(31,122,58,0.08)",
                border: "0.5px solid rgba(31,122,58,0.2)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11, color: "#1F7A3A", letterSpacing: "0.04em",
              }}>
                ✓ {txSuccess}
              </div>
            ) : !isConnected ? (
              <p style={{
                textAlign: "center",
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11, color: "rgba(26,20,16,0.3)", letterSpacing: "0.04em",
              }}>
                Connect wallet to interact with this vault.
              </p>
            ) : isDistributed ? (
              isWinner ? (
                <div style={{
                  textAlign: "center", padding: "14px 16px", borderRadius: 10,
                  background: "rgba(245,166,35,0.08)",
                  border: "0.5px solid rgba(245,166,35,0.2)",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 11, color: "#B8880F", letterSpacing: "0.06em",
                }}>
                  ✦ You won this vault
                </div>
              ) : null
            ) : isExpired ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <button
                  onClick={handleDistribute}
                  disabled={isDistributing}
                  style={{
                    width: "100%", padding: "15px 24px",
                    background: "linear-gradient(135deg, #F5A623, #E8712A)",
                    border: "none", borderRadius: 10, cursor: "pointer",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 11, fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: "#1A1410", opacity: isDistributing ? 0.6 : 1,
                    transition: "filter 0.15s ease",
                  }}
                >
                  {isDistributing ? "Distributing…" : "Trigger Distribution →"}
                </button>
                {isMember && (
                  <button
                    onClick={handleRefund}
                    disabled={isRefunding}
                    style={{
                      width: "100%", padding: "14px 24px",
                      background: "transparent",
                      border: "0.5px solid rgba(26,20,16,0.15)",
                      borderRadius: 10, cursor: "pointer",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: 11, fontWeight: 500,
                      letterSpacing: "0.08em", textTransform: "uppercase",
                      color: "rgba(26,20,16,0.5)", opacity: isRefunding ? 0.6 : 1,
                      transition: "border-color 0.15s ease, color 0.15s ease",
                    }}
                  >
                    {isRefunding ? "Refunding…" : "Claim Refund"}
                  </button>
                )}
              </div>
            ) : !isMember ? (
              <button
                onClick={handleJoin}
                disabled={isJoining}
                style={{
                  width: "100%", padding: "15px 24px",
                  background: "linear-gradient(135deg, #F5A623, #E8712A)",
                  border: "none", borderRadius: 10, cursor: "pointer",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 11, fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: "#1A1410", opacity: isJoining ? 0.6 : 1,
                  transition: "filter 0.15s ease",
                }}
              >
                {isJoining ? "Joining…" : `Join Vault — ${contribution} USDC`}
              </button>
            ) : (
              <div style={{
                textAlign: "center", padding: "14px 16px", borderRadius: 10,
                background: "rgba(245,166,35,0.06)",
                border: "0.5px solid rgba(245,166,35,0.2)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11, color: "#B8880F", letterSpacing: "0.06em",
              }}>
                ✓ You are a member of this vault
              </div>
            )}

            {txError && (
              <div style={{
                marginTop: 12, padding: "10px 14px", borderRadius: 8,
                background: "rgba(232,113,42,0.08)",
                border: "0.5px solid rgba(232,113,42,0.25)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: 10, color: "#E8712A", letterSpacing: "0.02em",
              }}>
                {txError}
              </div>
            )}
          </div>

          {/* Winners */}
          {isDistributed && winners && (winners as any).length > 0 && (
            <div style={{
              background: "#fff",
              border: "0.5px solid rgba(26,20,16,0.08)",
              borderRadius: 14, padding: 24,
            }}>
              <div style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 9, fontWeight: 500,
                letterSpacing: "0.16em", textTransform: "uppercase",
                color: "rgba(26,20,16,0.3)", marginBottom: 20,
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F5A623", display: "inline-block" }} />
                Winners
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {(winners as string[]).map((w, i) => (
                  <div key={w} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "12px 14px", borderRadius: 8,
                    background: "rgba(245,166,35,0.04)",
                    border: "0.5px solid rgba(245,166,35,0.12)",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: 10, color: "rgba(26,20,16,0.3)",
                        letterSpacing: "0.06em",
                      }}>#{i + 1}</span>
                      <span style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: 12, color: "#1A1410",
                      }}>
                        {formatAddress(w)}
                      </span>
                      {w.toLowerCase() === address?.toLowerCase() && (
                        <span style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: 9, padding: "2px 8px", borderRadius: 4,
                          background: "rgba(245,166,35,0.12)", color: "#B8880F",
                          border: "0.5px solid rgba(245,166,35,0.25)",
                        }}>You</span>
                      )}
                    </div>
                    <a
                      href={`https://basescan.org/address/${w}`}
                      target="_blank" rel="noopener noreferrer"
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: 9, color: "rgba(26,20,16,0.3)",
                        textDecoration: "none", letterSpacing: "0.06em",
                      }}
                    >
                      Basescan ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* On-chain info */}
          <div style={{
            background: "#fff",
            border: "0.5px solid rgba(26,20,16,0.08)",
            borderRadius: 14, padding: 20,
          }}>
            <div style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 9, fontWeight: 500,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "rgba(26,20,16,0.3)", marginBottom: 12,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F5A623", display: "inline-block" }} />
              On-chain info
            </div>
            <p style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 11, fontWeight: 300, lineHeight: 1.7,
              color: "rgba(26,20,16,0.4)", margin: 0,
            }}>
              ⬡ This vault is fully on-chain on Base Mainnet. Anyone can trigger distribution after the deadline.
              Winners are selected randomly. All transactions are verifiable on Basescan.
            </p>
            {vault.contractAddress && (
              <a
                href={`https://basescan.org/address/${vault.contractAddress}`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: "inline-block", marginTop: 10,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 10, color: "#F5A623",
                  textDecoration: "none", letterSpacing: "0.04em",
                }}
              >
                View contract on Basescan ↗
              </a>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}