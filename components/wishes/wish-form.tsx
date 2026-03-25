"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useAccount, useWriteContract } from "wagmi"
import { parseUnits } from "viem"
import { base } from "wagmi/chains"
import { ANGELVOW_WISH_ADDRESS, ANGELVOW_WISH_ABI, USDC_ADDRESS, USDC_ABI } from "@/lib/blockchain/contracts"

const CATEGORIES = ["Medical", "Education", "Business", "Creative", "Emergency", "Other"]

export function WishForm() {
  const router = useRouter()
  const { data: session } = useSession()
  const { address, isConnected } = useAccount()
  const { writeContractAsync } = useWriteContract()

  const [step, setStep] = useState<"idle" | "approving" | "creating" | "saving">("idle")
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: "",
    description: "",
    goalAmount: "",
    deadline: "",
    category: "",
    isUrgent: false,
    isAnonymous: false,
  })

  function set(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const loading = step !== "idle"

  const buttonLabel = () => {
    if (step === "approving") return "Approving USDC..."
    if (step === "creating") return "Creating on-chain..."
    if (step === "saving") return "Saving wish..."
    return "Publish Wish →"
  }

  async function handleSubmit() {
    if (!session?.user) { router.push("/login"); return }
    if (!form.title || !form.description || !form.goalAmount) {
      setError("Title, description, and goal amount are required.")
      return
    }
    if (!isConnected || !address) {
      setError("Connect your wallet to publish a wish on-chain.")
      return
    }
    if (!form.deadline) {
      setError("A deadline is required for on-chain wishes.")
      return
    }

    setError(null)

    try {
      const goalAmountRaw = parseUnits(form.goalAmount, 6)
      const deadlineTimestamp = BigInt(Math.floor(new Date(form.deadline).getTime() / 1000))

      // Step 1: Approve USDC (not needed for createWish — no USDC transfer on creation)
      // Step 1: Create wish on-chain
      setStep("creating")
      const tx = await writeContractAsync({
        address: ANGELVOW_WISH_ADDRESS,
        abi: ANGELVOW_WISH_ABI,
        functionName: "createWish",
        args: [goalAmountRaw, deadlineTimestamp],
        chainId: base.id,
      })

      // Step 2: Save off-chain with txHash — onChainId will be resolved from events
      setStep("saving")
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          txHash: tx,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message ?? "Failed to save wish")

      router.push(`/wish/${data.id}`)
    } catch (err: any) {
      setError(err.shortMessage ?? err.message ?? "Something went wrong")
      setStep("idle")
    }
  }

  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(245,166,35,0.15)",
    borderRadius: "10px",
    color: "#F0E6D3",
    fontFamily: "var(--font-dm-mono), monospace",
    fontSize: "0.8rem",
    padding: "12px 14px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  }

  const labelStyle = {
    display: "block",
    fontFamily: "var(--font-dm-mono), monospace",
    fontSize: "0.65rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "rgba(245,166,35,0.6)",
    marginBottom: "6px",
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <label style={labelStyle}>Wish title *</label>
        <input type="text" placeholder="e.g. Hip surgery for my mother"
          value={form.title} onChange={(e) => set("title", e.target.value)}
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
      </div>

      <div>
        <label style={labelStyle}>Tell your story *</label>
        <textarea placeholder="Explain what you need, why you need it, and how the funds will be used..."
          value={form.description} onChange={(e) => set("description", e.target.value)}
          rows={5} style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label style={labelStyle}>Goal amount (USDC) *</label>
          <div className="relative">
            <input type="number" placeholder="0.00" min="1" step="0.01"
              value={form.goalAmount} onChange={(e) => set("goalAmount", e.target.value)}
              style={{ ...inputStyle, paddingRight: "56px" }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono"
              style={{ color: "rgba(245,166,35,0.5)" }}>USDC</span>
          </div>
        </div>
        <div>
          <label style={labelStyle}>Deadline *</label>
          <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)}
            style={{ ...inputStyle, colorScheme: "dark" }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Category</label>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => set("category", form.category === cat ? "" : cat)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all"
              style={{
                background: form.category === cat ? "rgba(245,166,35,0.15)" : "rgba(255,255,255,0.04)",
                color: form.category === cat ? "#F5A623" : "rgba(255,255,255,0.4)",
                border: form.category === cat ? "1px solid rgba(245,166,35,0.3)" : "1px solid rgba(255,255,255,0.06)",
              }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {[
          { key: "isUrgent", label: "Mark as urgent", sub: "Highlights your wish in the feed" },
          { key: "isAnonymous", label: "Post anonymously", sub: "Your name won't appear on the wish" },
        ].map(({ key, label, sub }) => (
          <button key={key} onClick={() => set(key, !form[key as keyof typeof form])}
            className="flex items-center justify-between px-4 py-3 rounded-xl transition-colors"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(245,166,35,0.1)" }}>
            <div className="text-left">
              <p className="text-sm font-mono" style={{ color: "#F0E6D3" }}>{label}</p>
              <p className="text-xs font-mono mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{sub}</p>
            </div>
            <div className="w-10 h-5 rounded-full transition-all relative shrink-0"
              style={{ background: form[key as keyof typeof form] ? "linear-gradient(135deg, #F5A623, #E8712A)" : "rgba(255,255,255,0.1)" }}>
              <div className="absolute top-0.5 w-4 h-4 rounded-full transition-all"
                style={{ background: "#fff", left: form[key as keyof typeof form] ? "22px" : "2px" }} />
            </div>
          </button>
        ))}
      </div>

      {!isConnected && (
        <p className="text-xs font-mono px-4 py-3 rounded-lg"
          style={{ background: "rgba(232,113,42,0.08)", color: "rgba(232,113,42,0.8)", border: "1px solid rgba(232,113,42,0.15)" }}>
          Connect your wallet — wishes are created on Base Mainnet.
        </p>
      )}

      {error && (
        <p className="text-xs font-mono px-4 py-3 rounded-lg"
          style={{ background: "rgba(232,113,42,0.1)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.2)" }}>
          {error}
        </p>
      )}

      <button onClick={handleSubmit} disabled={loading}
        className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold tracking-wide transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-50"
        style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
        {buttonLabel()}
      </button>

      <p className="text-center text-xs font-mono" style={{ color: "rgba(255,255,255,0.2)" }}>
        Creates a wish on Base Mainnet · 1 transaction required
      </p>
    </div>
  )
}
