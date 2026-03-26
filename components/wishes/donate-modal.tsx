"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { useDonateToWish } from "@/hooks/use-wish-contract"
import type { Wish } from "@/types/wish"

interface DonateModalProps {
  wish: Wish & { user?: { name: string | null } }
  onClose: () => void
  onSuccess?: () => void
}

const QUICK_AMOUNTS = [5, 10, 25, 50, 100]

export function DonateModal({ wish, onClose, onSuccess }: DonateModalProps) {
  const { address, isConnected } = useAccount()
  const { donate, isPending } = useDonateToWish()
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")
  const [anonymous, setAnonymous] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [txHash, setTxHash] = useState<string | null>(null)
  const [step, setStep] = useState<"idle" | "approving" | "donating" | "recording">("idle")

  const remaining = Math.max(0, Number(wish.goalAmount) - Number(wish.raisedAmount))

  async function handleDonate() {
    if (!amount || Number(amount) <= 0) { 
      setError("Enter a valid amount.")
      return 
    }
    if (!isConnected || !address) { 
      setError("Connect your wallet to donate.")
      return 
    }

    setError(null)
    try {
      setStep("approving")
      
      // Step 1: On-chain transaction using the numeric onChainId
      const { donateTx } = await donate(BigInt((wish as any).onChainId ?? 1), amount)
      
      setStep("recording")

      // Step 2: Record in database using the internal UUID (wish.id)
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wishId: wish.id,
          amount,
          message: message.trim(),
          anonymous,
          donorWallet: address,
          txHash: donateTx,
        }),
      })

      if (!res.ok) throw new Error("Failed to record donation on server")

      setTxHash(donateTx)
      setStep("idle")
      
      // Call onSuccess to trigger re-validation of the feed data
      if (onSuccess) onSuccess()
      
    } catch (err: any) {
      console.error("Donation flow error:", err)
      setError(err.shortMessage ?? err.message ?? "Transaction failed")
      setStep("idle")
    }
  }

  const buttonLabel = () => {
    if (step === "approving") return "Approving USDC..."
    if (step === "donating") return "Sending donation..."
    if (step === "recording") return "Confirming..."
    return `Donate ${amount ? `${amount} USDC` : ""} →`
  }

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(245,166,35,0.15)",
    borderRadius: "10px",
    color: "#F0E6D3",
    fontFamily: "var(--font-dm-mono), monospace",
    fontSize: "0.8rem",
    padding: "12px 14px",
    width: "100%",
    outline: "none",
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-md rounded-2xl overflow-hidden"
        style={{ background: "#111827", border: "1px solid rgba(245,166,35,0.15)", boxShadow: "0 24px 64px rgba(0,0,0,0.6)" }}>

        {txHash ? (
          <div className="flex flex-col items-center gap-4 p-8 text-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
              style={{ background: "rgba(245,166,35,0.15)" }}>✦</div>
            <h3 className="text-2xl font-semibold"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5A623" }}>
              Wish fulfilled
            </h3>
            <p className="text-sm font-mono" style={{ color: "rgba(255,255,255,0.4)" }}>
              Your {amount} USDC donation is on-chain.
            </p>
            <a href={`https://basescan.org/tx/${txHash}`} target="_blank" rel="noopener noreferrer"
              className="text-xs font-mono underline" style={{ color: "rgba(245,166,35,0.6)" }}>
              View on Basescan ↗
            </a>
            <button onClick={onClose}
              className="mt-2 w-full py-3 rounded-xl text-sm font-mono font-semibold"
              style={{ background: "rgba(255,255,255,0.06)", color: "#F0E6D3" }}>
              Close
            </button>
          </div>
        ) : (
          <div className="p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: "rgba(245,166,35,0.6)" }}>
                  Fulfilling a wish
                </p>
                <h3 className="text-xl font-semibold leading-snug"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
                  {wish.title}
                </h3>
                <p className="text-xs font-mono mt-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                  {Number(remaining).toFixed(2)} USDC still needed
                </p>
              </div>
              <button onClick={onClose} style={{ color: "rgba(255,255,255,0.3)", fontSize: "1.2rem" }}>✕</button>
            </div>

            <div>
              <p className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color: "rgba(245,166,35,0.5)" }}>
                Quick amounts
              </p>
              <div className="flex gap-2 flex-wrap">
                {QUICK_AMOUNTS.map((q) => (
                  <button key={q} onClick={() => setAmount(String(q))}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
                    style={{
                      background: amount === String(q) ? "rgba(245,166,35,0.15)" : "rgba(255,255,255,0.04)",
                      color: amount === String(q) ? "#F5A623" : "rgba(255,255,255,0.5)",
                      border: amount === String(q) ? "1px solid rgba(245,166,35,0.3)" : "1px solid rgba(255,255,255,0.06)",
                    }}>
                    ${q}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <input type="number" placeholder="Custom amount" min="1" step="0.01"
                value={amount} onChange={(e) => setAmount(e.target.value)}
                style={{ ...inputStyle, paddingRight: "56px" }} />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono"
                style={{ color: "rgba(245,166,35,0.5)" }}>USDC</span>
            </div>

            <textarea placeholder="Leave a message (optional)" value={message}
              onChange={(e) => setMessage(e.target.value)} rows={2}
              style={{ ...inputStyle, resize: "none" }} />

            <button onClick={() => setAnonymous(!anonymous)}
              className="flex items-center justify-between px-4 py-2.5 rounded-xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(245,166,35,0.08)" }}>
              <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>Donate anonymously</span>
              <div className="w-8 h-4 rounded-full relative transition-all"
                style={{ background: anonymous ? "linear-gradient(135deg,#F5A623,#E8712A)" : "rgba(255,255,255,0.1)" }}>
                <div className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all"
                  style={{ left: anonymous ? "17px" : "2px" }} />
              </div>
            </button>

            {!isConnected && (
              <p className="text-xs font-mono px-3 py-2 rounded-lg"
                style={{ background: "rgba(232,113,42,0.08)", color: "rgba(232,113,42,0.8)", border: "1px solid rgba(232,113,42,0.15)" }}>
                Connect your wallet to donate on-chain.
              </p>
            )}

            {error && (
              <p className="text-xs font-mono px-3 py-2 rounded-lg"
                style={{ background: "rgba(232,113,42,0.1)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.2)" }}>
                {error}
              </p>
            )}

            <button onClick={handleDonate} disabled={isPending || step !== "idle" || !amount}
              className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold tracking-wide transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-40"
              style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
              {buttonLabel()}
            </button>

            <p className="text-center text-[10px] font-mono" style={{ color: "rgba(255,255,255,0.2)" }}>
              Approve + donate — 2 transactions on Base Mainnet
            </p>
          </div>
        )}
      </div>
    </div>
  )
}